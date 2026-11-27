/**
 * Télécharge les photos de la page Facebook via l'API Graph.
 *
 * Prérequis :
 * 1. Créer une app sur https://developers.facebook.com
 * 2. Obtenir un Page Access Token pour la page Nonor59930
 * 3. Définir la variable d'environnement FACEBOOK_ACCESS_TOKEN
 *
 * Usage :
 *   set FACEBOOK_ACCESS_TOKEN=votre_token
 *   node scripts/download-fb-photos.mjs
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PAGE_ID = 'Nonor59930';
const OUTPUT_DIR = path.join(__dirname, '../public/images/gallery');
const TOKEN = process.env.FACEBOOK_ACCESS_TOKEN;

if (!TOKEN) {
	console.error('Erreur : définissez FACEBOOK_ACCESS_TOKEN.');
	console.error('Exemple : set FACEBOOK_ACCESS_TOKEN=votre_token && node scripts/download-fb-photos.mjs');
	process.exit(1);
}

fs.mkdirSync(OUTPUT_DIR, { recursive: true });

async function fetchJson(url) {
	const res = await fetch(url);
	const data = await res.json();
	if (data.error) throw new Error(data.error.message);
	return data;
}

async function downloadImage(url, filename) {
	const res = await fetch(url);
	if (!res.ok) throw new Error(`Échec téléchargement ${url}`);
	const buffer = Buffer.from(await res.arrayBuffer());
	fs.writeFileSync(path.join(OUTPUT_DIR, filename), buffer);
}

async function main() {
	console.log('Récupération des photos...');
	let url = `https://graph.facebook.com/v21.0/${PAGE_ID}/photos?type=uploaded&fields=images,created_time&limit=50&access_token=${TOKEN}`;
	let index = 1;
	const manifest = [];

	while (url) {
		const data = await fetchJson(url);

		for (const photo of data.data ?? []) {
			const best = photo.images?.sort((a, b) => b.width - a.width)[0];
			if (!best?.source) continue;

			const filename = `photo-${String(index).padStart(3, '0')}.jpg`;
			console.log(`  Téléchargement ${filename}...`);
			await downloadImage(best.source, filename);
			manifest.push({ file: filename, date: photo.created_time });
			index++;
		}

		url = data.paging?.next ?? null;
	}

	fs.writeFileSync(
		path.join(OUTPUT_DIR, 'manifest.json'),
		JSON.stringify(manifest, null, 2),
	);

	console.log(`\n${manifest.length} photo(s) téléchargée(s) dans public/images/gallery/`);
}

main().catch((err) => {
	console.error('Erreur :', err.message);
	process.exit(1);
});
