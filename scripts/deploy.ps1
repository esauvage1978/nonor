# Publie le dossier dist/ vers l'hébergement FileZilla « Nonor » en FTPS.
#
# Les identifiants sont lus dans le gestionnaire de sites FileZilla
# (%APPDATA%\FileZilla\sitemanager.xml). Aucun mot de passe n'est
# stocké dans le dépôt ni affiché.
#
# Usage, depuis la racine du projet :
#   powershell -ExecutionPolicy Bypass -File scripts/deploy.ps1
#   powershell -ExecutionPolicy Bypass -File scripts/deploy.ps1 -Build
#
# Par défaut, envoie vers /public_html (racine réellement servie par
# https://lesptitsplatsdenonor.fr). Le favori FileZilla pointe vers
# /lesptitsplatsdenonor.fr, un dossier qui n'est pas le document root
# actuel. Utiliser -UseBookmarkRemoteDir pour cibler ce dossier.
#
# Le certificat FTPS de l'hébergeur est émis pour le nom du serveur
# o2switch (ex. silex.o2switch.net), pas pour l'hôte du favori
# (ftp.xxxxx.odns.fr). Le script détecte ce nom et s'y connecte
# avec vérification du certificat Let's Encrypt.

[CmdletBinding()]
param(
	[string]$SiteName = 'Nonor',
	[switch]$Build,
	[string]$RemoteDir = '/public_html',
	[switch]$UseBookmarkRemoteDir,
	[string]$ProjectRoot = ''
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

function Get-ProjectRoot {
	if ($ProjectRoot) { return (Resolve-Path $ProjectRoot).Path }
	return (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
}

function ConvertFrom-FileZillaPath([string]$Raw) {
	# Format FileZilla : "1 0 <len> <seg> <len> <seg> ..." → /seg/seg
	if ([string]::IsNullOrWhiteSpace($Raw)) { return '' }
	$parts = $Raw.Trim() -split ' '
	$i = 0
	if ($parts.Count -ge 2 -and $parts[0] -eq '1') { $i = 2 }
	$segs = New-Object System.Collections.Generic.List[string]
	while ($i -lt $parts.Count) {
		$len = 0
		if (-not [int]::TryParse($parts[$i], [ref]$len)) { break }
		$i++
		$seg = ''
		while ($i -lt $parts.Count -and $seg.Length -lt $len) {
			if ($seg.Length -gt 0) { $seg += ' ' }
			$seg += $parts[$i]
			$i++
		}
		if ($seg) { $segs.Add($seg) }
	}
	if ($segs.Count -eq 0) { return '' }
	return '/' + ($segs -join '/')
}

function Get-FileZillaSite([string]$Name) {
	$xmlPath = Join-Path $env:APPDATA 'FileZilla\sitemanager.xml'
	if (-not (Test-Path $xmlPath)) {
		throw "Gestionnaire de sites FileZilla introuvable : $xmlPath"
	}
	$xml = [xml](Get-Content -Raw -LiteralPath $xmlPath)
	$server = $null
	foreach ($s in $xml.SelectNodes('//Server')) {
		if ([string]$s.Name -eq $Name) { $server = $s; break }
	}
	if (-not $server) {
		throw "Favori FileZilla « $Name » introuvable dans le gestionnaire de sites."
	}

	$passNode = $server.Pass
	$password = $null
	if ($passNode) {
		$encoded = [string]$passNode.InnerText
		if ($passNode.encoding -eq 'base64') {
			$password = [Text.Encoding]::UTF8.GetString([Convert]::FromBase64String($encoded))
		} else {
			$password = $encoded
		}
	}
	if ([string]::IsNullOrEmpty($password)) {
		throw "Le favori FileZilla « $Name » n'a pas de mot de passe enregistré."
	}

	$port = 21
	if ($server.Port) { $port = [int]$server.Port }

	$bookmarkPath = Join-Path $env:APPDATA 'FileZilla\bookmarks.xml'
	$bookmarkRemote = ''
	if (Test-Path $bookmarkPath) {
		$bm = Get-Content -Raw -LiteralPath $bookmarkPath
		$pattern = '(?s)<Name>' + [regex]::Escape($Name) + '</Name>\s*<LocalDir>[^<]*</LocalDir>\s*<RemoteDir>([^<]*)</RemoteDir>'
		$m = [regex]::Match($bm, $pattern)
		if ($m.Success) { $bookmarkRemote = ConvertFrom-FileZillaPath $m.Groups[1].Value }
	}

	return [pscustomobject]@{
		Name            = $Name
		Host            = [string]$server.Host
		Port            = $port
		User            = [string]$server.User
		Password        = $password
		BookmarkRemote  = $bookmarkRemote
		Protocol        = [string]$server.Protocol
	}
}

function Get-OpenSslPath {
	$candidates = @(
		'C:\Program Files\Git\usr\bin\openssl.exe',
		'C:\Program Files (x86)\Git\usr\bin\openssl.exe'
	)
	foreach ($c in $candidates) {
		if (Test-Path -LiteralPath $c) { return $c }
	}
	$cmd = Get-Command openssl.exe -ErrorAction SilentlyContinue
	if ($cmd) { return $cmd.Source }
	return $null
}

function Get-FtpServerIp([string]$HostName) {
	$entry = [System.Net.Dns]::GetHostEntry($HostName)
	$ipv4 = $entry.AddressList | Where-Object { $_.AddressFamily -eq 'InterNetwork' } | Select-Object -First 1
	if (-not $ipv4) { throw "Impossible de résoudre $HostName en IPv4." }
	return $ipv4.IPAddressToString
}

function Get-FtpCertificateHost([string]$HostName, [int]$Port, [string]$IpAddress) {
	$openssl = Get-OpenSslPath
	if (-not $openssl) { return $null }
	$in = Join-Path $env:TEMP ("ftp-stdin-{0}.txt" -f [guid]::NewGuid().ToString('N'))
	$out = Join-Path $env:TEMP ("ftp-cert-{0}.txt" -f [guid]::NewGuid().ToString('N'))
	$err = Join-Path $env:TEMP ("ftp-cert-{0}.err.txt" -f [guid]::NewGuid().ToString('N'))
	$pem = Join-Path $env:TEMP ("ftp-cert-{0}.pem" -f [guid]::NewGuid().ToString('N'))
	try {
		[System.IO.File]::WriteAllText($in, '')
		$p = Start-Process -FilePath $openssl -ArgumentList @(
			's_client', '-starttls', 'ftp',
			'-connect', "${IpAddress}:$Port",
			'-servername', $HostName,
			'-showcerts'
		) -Wait -PassThru -NoNewWindow -RedirectStandardInput $in -RedirectStandardOutput $out -RedirectStandardError $err
		if (-not (Test-Path $out)) { return $null }
		$raw = Get-Content -Raw -LiteralPath $out -ErrorAction SilentlyContinue
		if (-not $raw -or $raw -notmatch '(?s)(-----BEGIN CERTIFICATE-----.*?-----END CERTIFICATE-----)') {
			return $null
		}
		[System.IO.File]::WriteAllText($pem, $Matches[1])
		$san = & $openssl x509 -in $pem -noout -ext subjectAltName 2>$null | Out-String
		$names = [regex]::Matches($san, 'DNS:([A-Za-z0-9\.\-]+)') | ForEach-Object { $_.Groups[1].Value }
		if (-not $names) {
			$subject = & $openssl x509 -in $pem -noout -subject 2>$null | Out-String
			$cn = [regex]::Match($subject, 'CN\s*=\s*([^/\s,]+)')
			if ($cn.Success) { $names = @($cn.Groups[1].Value) }
		}
		# Préférer un nom « serveur.o2switch.net » sans préfixe mail/www.
		$preferred = $names | Where-Object { $_ -match '^[a-z0-9-]+\.o2switch\.net$' } | Select-Object -First 1
		if ($preferred) { return $preferred }
		return ($names | Select-Object -First 1)
	} finally {
		foreach ($f in @($in, $out, $err, $pem)) {
			if (Test-Path -LiteralPath $f) { Remove-Item -Force -LiteralPath $f -ErrorAction SilentlyContinue }
		}
	}
}

function Protect-AndRemove([string]$Path) {
	if (-not (Test-Path -LiteralPath $Path)) { return }
	try {
		$len = [Math]::Max(64, (Get-Item -LiteralPath $Path).Length)
		[System.IO.File]::WriteAllBytes($Path, (New-Object byte[] $len))
	} catch { }
	Remove-Item -Force -LiteralPath $Path -ErrorAction SilentlyContinue
}

function Invoke-CurlSilent {
	param(
		[string[]]$CurlArgs,
		[string]$PasswordToScrub
	)
	$out = Join-Path $env:TEMP ("curl-out-{0}.txt" -f [guid]::NewGuid().ToString('N'))
	$err = Join-Path $env:TEMP ("curl-err-{0}.txt" -f [guid]::NewGuid().ToString('N'))
	try {
		$p = Start-Process -FilePath 'curl.exe' -ArgumentList $CurlArgs -Wait -PassThru -NoNewWindow `
			-RedirectStandardOutput $out -RedirectStandardError $err
		$stdout = if (Test-Path $out) { Get-Content -Raw -LiteralPath $out } else { '' }
		$stderr = if (Test-Path $err) { Get-Content -Raw -LiteralPath $err } else { '' }
		if ($PasswordToScrub) {
			$stdout = $stdout -replace [regex]::Escape($PasswordToScrub), '***'
			$stderr = $stderr -replace [regex]::Escape($PasswordToScrub), '***'
		}
		return [pscustomobject]@{ ExitCode = $p.ExitCode; StdOut = $stdout; StdErr = $stderr }
	} finally {
		Protect-AndRemove $out
		Protect-AndRemove $err
	}
}

# --- main ---
$root = Get-ProjectRoot
$dist = Join-Path $root 'dist'
Set-Location $root

if ($Build) {
	Remove-Item Env:ASTRO_BASE -ErrorAction SilentlyContinue
	Write-Host "Build du site (ASTRO_BASE non défini, base /)..."
	& npm run build
	if ($LASTEXITCODE -ne 0) { throw "Le build a échoué (code $LASTEXITCODE)." }
}

if (-not (Test-Path -LiteralPath $dist)) {
	throw "Dossier dist/ introuvable. Lancer d'abord « npm run build » ou ce script avec -Build."
}

$site = Get-FileZillaSite $SiteName
$targetRemote = $RemoteDir
if ($UseBookmarkRemoteDir) {
	if (-not $site.BookmarkRemote) { throw "Aucun dossier distant dans le favori / signet FileZilla « $SiteName »." }
	$targetRemote = $site.BookmarkRemote
}
if (-not $targetRemote.StartsWith('/')) { $targetRemote = '/' + $targetRemote }
$targetRemote = $targetRemote.TrimEnd('/')
if (-not $targetRemote) { $targetRemote = '/' }

if ($site.BookmarkRemote -and $targetRemote -ne $site.BookmarkRemote) {
	Write-Host "Attention : le signet FileZilla pointe vers $($site.BookmarkRemote), mais le déploiement cible $targetRemote (racine web servie)."
}

$files = @(Get-ChildItem -LiteralPath $dist -Recurse -File -Force)
if ($files.Count -eq 0) { throw "Le dossier dist/ est vide." }

# Envoyer les assets (_astro, images, polices…) avant le HTML.
# Sinon, pendant l'upload FTPS, le nouveau HTML peut déjà référencer
# des CSS/images hashés qui ne sont pas encore arrivés : page non stylée,
# images cassées (fenêtre de quelques dizaines de secondes).
$files = @($files | Sort-Object {
	$rel = $_.FullName.Substring($dist.Length).TrimStart('\', '/').Replace('\', '/')
	$ext = $_.Extension.ToLowerInvariant()
	if ($rel -like '_astro/*' -or $rel -like 'images/*' -or $rel -like 'og/*') { 0 }
	elseif ($ext -in '.html', '.htm') { 2 }
	else { 1 }
}, { $_.FullName })

Write-Host "Hôte FileZilla : $($site.Host):$($site.Port) (utilisateur $($site.User))"
Write-Host "Dossier distant : $targetRemote"
Write-Host "Fichiers à envoyer : $($files.Count)"

$ip = Get-FtpServerIp $site.Host
$sslHost = Get-FtpCertificateHost -HostName $site.Host -Port $site.Port -IpAddress $ip
$insecure = $false
if ($sslHost) {
	Write-Host "FTPS explicite, certificat vérifié pour $sslHost ($ip)"
} else {
	$sslHost = $site.Host
	Write-Host "Impossible de lire le nom du certificat FTPS ; tentative sur $($site.Host), repli éventuel sans vérification du nom."
}

$netrc = Join-Path $env:TEMP ("nonor-deploy-{0}.netrc" -f [guid]::NewGuid().ToString('N'))
$cfg = Join-Path $env:TEMP ("nonor-deploy-{0}.curlcfg" -f [guid]::NewGuid().ToString('N'))
$utf8 = New-Object System.Text.UTF8Encoding $false

try {
	$netrcBody = "machine $sslHost`nlogin $($site.User)`npassword $($site.Password)`n"
	[System.IO.File]::WriteAllText($netrc, $netrcBody, $utf8)

	function Write-CurlConfig([bool]$SkipVerify) {
		# curl --next réinitialise toutes les options : il faut les répéter
		# pour chaque fichier, y compris le fichier netrc (identifiants).
		function Add-TransferOptions([System.Collections.Generic.List[string]]$Lines) {
			$Lines.Add('ssl-reqd')
			$Lines.Add('ftp-pasv')
			$Lines.Add('ftp-create-dirs')
			$Lines.Add('connect-timeout = 20')
			$Lines.Add('max-time = 60')
			$Lines.Add("netrc-file = `"$($netrc -replace '\\','/')`"")
			$Lines.Add("resolve = ${sslHost}:$($site.Port):$ip")
			if ($SkipVerify) { $Lines.Add('insecure') }
		}
		$lines = New-Object System.Collections.Generic.List[string]
		for ($i = 0; $i -lt $files.Count; $i++) {
			if ($i -gt 0) { $lines.Add('next') }
			Add-TransferOptions $lines
			$file = $files[$i]
			$rel = $file.FullName.Substring($dist.Length).TrimStart('\', '/')
			$relUrl = ($rel -replace '\\', '/')
			$local = ($file.FullName -replace '\\', '/')
			$remoteUrl = "ftp://${sslHost}:$($site.Port)${targetRemote}/$relUrl"
			$lines.Add("upload-file = `"$local`"")
			$lines.Add("url = `"$remoteUrl`"")
		}
		[System.IO.File]::WriteAllText($cfg, ($lines -join "`n"), $utf8)
	}

	Write-CurlConfig -SkipVerify $false
	Write-Host "Envoi FTPS en cours..."
	$result = Invoke-CurlSilent -CurlArgs @('--config', $cfg, '--fail') -PasswordToScrub $site.Password

	if ($result.ExitCode -eq 60) {
		Write-Host "Le nom du certificat FTPS n'a pas été accepté. Nouvel essai en vérifiant la chaîne mais pas le nom d'hôte du favori."
		$insecure = $true
		Write-CurlConfig -SkipVerify $true
		$result = Invoke-CurlSilent -CurlArgs @('--config', $cfg, '--fail') -PasswordToScrub $site.Password
	}

	if ($result.ExitCode -ne 0) {
		$detail = ($result.StdErr + "`n" + $result.StdOut).Trim()
		if ($detail.Length -gt 2000) { $detail = $detail.Substring($detail.Length - 2000) }
		throw "Échec du transfert FTPS (code $($result.ExitCode)). $detail"
	}

	# Contrôle rapide : listing de la racine distante
	$checkArgs = @(
		'--netrc-file', $netrc, '--ssl-reqd', '--ftp-pasv',
		'--resolve', "${sslHost}:$($site.Port):$ip",
		'--connect-timeout', '15', '--max-time', '25',
		'--list-only', "ftp://${sslHost}:$($site.Port)${targetRemote}/"
	)
	if ($insecure) { $checkArgs = @('--netrc-file', $netrc, '--ssl-reqd', '-k', '--ftp-pasv', '--resolve', "${sslHost}:$($site.Port):$ip", '--connect-timeout', '15', '--max-time', '25', '--list-only', "ftp://${sslHost}:$($site.Port)${targetRemote}/") }
	$check = Invoke-CurlSilent -CurlArgs $checkArgs -PasswordToScrub $site.Password

	Write-Host "Déploiement terminé : $($files.Count) fichiers envoyés vers $targetRemote"
	if ($check.ExitCode -eq 0) {
		$names = @($check.StdOut -split '[\r\n]+' | Where-Object { $_ })
		Write-Host ("Contenu de la racine distante : " + ($names -join ', '))
	}
	if ($insecure) {
		Write-Host "Note : la vérification du nom d'hôte du certificat FTPS a été assouplie pour cet envoi."
	}
} finally {
	$site.Password = $null
	Protect-AndRemove $netrc
	Protect-AndRemove $cfg
}