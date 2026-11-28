<?php
/**
 * Traitement du formulaire de demande de devis (hébergement o2switch, PHP mail()).
 * Envoie la demande à l'adresse de Nonor puis renvoie le visiteur sur la page contact.
 * Protection : champ piège (honeypot), délai minimal de saisie, validation des champs,
 * neutralisation des retours à la ligne dans les en-têtes.
 */

declare(strict_types=1);

const DESTINATAIRE = 'lesptitsplatsdenonor59930@gmail.com';
const EXPEDITEUR = 'site@lesptitsplatsdenonor.fr';
const PRESTATIONS = [
	'petit-dejeuner' => 'Petit déjeuner',
	'planches' => 'Planches apéritives',
	'menus' => 'Menus de fête',
	'mariage' => 'Mariage / événement',
	'location-materiel' => 'Location de matériel',
	'autre' => 'Autre demande',
];

function champ(string $nom, int $max = 200): string
{
	$valeur = isset($_POST[$nom]) && is_string($_POST[$nom]) ? trim($_POST[$nom]) : '';
	return mb_substr($valeur, 0, $max);
}

function une_ligne(string $valeur): string
{
	return trim(preg_replace('/[\r\n\t]+/', ' ', $valeur) ?? '');
}

$retour = champ('retour', 200);
if (!preg_match('#^/[a-z0-9/_-]*$#i', $retour)) {
	$retour = '/contact/';
}

function rediriger(string $retour, string $etat): void
{
	header('Location: ' . $retour . '?' . $etat . '=1#formulaire', true, 303);
	exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
	rediriger($retour, 'erreur');
}

// Champ piège : rempli uniquement par les robots.
if (champ('site_web') !== '') {
	rediriger($retour, 'envoye');
}

// Un humain met plus de 3 secondes à remplir le formulaire.
$debut = (int) champ('t', 20);
if ($debut > 0 && (time() - intdiv($debut, 1000)) < 3) {
	rediriger($retour, 'envoye');
}

$nom = une_ligne(champ('name', 120));
$email = une_ligne(champ('email', 160));
$telephone = une_ligne(champ('phone', 40));
$prestation = champ('prestation', 40);
$date = une_ligne(champ('date', 20));
$invites = une_ligne(champ('guests', 10));
$message = champ('message', 5000);

if ($nom === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || !isset(PRESTATIONS[$prestation])) {
	rediriger($retour, 'erreur');
}

$corps = "Nouvelle demande depuis le site lesptitsplatsdenonor.fr\n\n"
	. "Nom : $nom\n"
	. "E-mail : $email\n"
	. 'Téléphone : ' . ($telephone !== '' ? $telephone : '—') . "\n"
	. 'Prestation : ' . PRESTATIONS[$prestation] . "\n"
	. 'Date souhaitée : ' . ($date !== '' ? $date : '—') . "\n"
	. "Nombre d'invités : " . ($invites !== '' ? $invites : '—') . "\n\n"
	. "Message :\n" . ($message !== '' ? $message : '—') . "\n";

$sujet = '=?UTF-8?B?' . base64_encode('Demande de devis — ' . PRESTATIONS[$prestation] . ' — ' . $nom) . '?=';
$entetes = implode("\r\n", [
	'From: Les P\'tits Plats de Nonor <' . EXPEDITEUR . '>',
	'Reply-To: ' . $email,
	'MIME-Version: 1.0',
	'Content-Type: text/plain; charset=UTF-8',
	'Content-Transfer-Encoding: 8bit',
]);

$ok = mail(DESTINATAIRE, $sujet, $corps, $entetes, '-f' . EXPEDITEUR);
rediriger($retour, $ok ? 'envoye' : 'erreur');
