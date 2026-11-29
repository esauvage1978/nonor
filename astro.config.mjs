// @ts-check
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const siteUrl = 'https://lesptitsplatsdenonor.fr';

// Pour un déploiement en sous-dossier (ex. WAMP : /site_vitrine/nonor/dist/)
// définir la variable d'environnement ASTRO_BASE avant le build.
// Exemple : set ASTRO_BASE=/site_vitrine/nonor/dist/ && npm run build
const base = process.env.ASTRO_BASE ?? '/';

// https://astro.build/config
export default defineConfig({
	site: siteUrl,
	base,
	trailingSlash: 'always',
	integrations: [
		sitemap({
			filter: (page) => !page.includes('/404'),
			// Date de génération du build : le site est statique, sans date éditoriale par page.
			lastmod: new Date(),
		}),
		flattenErrorPages(),
	],
});

/**
 * Astro écrit la 404 française en /404.html, mais la 404 anglaise en
 * /en/404/index.html (trailingSlash: always). Un dossier /404/ ou /en/404/
 * est servi en 200, et entre en conflit avec ErrorDocument sur Apache.
 * On ne garde qu'un fichier 404.html, renvoyé avec le statut 404.
 */
function flattenErrorPages() {
	return {
		name: 'flatten-error-pages',
		hooks: {
			'astro:build:done': ({ dir }) => {
				const dist = fileURLToPath(dir);
				materializeErrorPage(path.join(dist, '404'), path.join(dist, '404.html'));
				materializeErrorPage(path.join(dist, 'en', '404'), path.join(dist, 'en', '404.html'));
			},
		},
	};
}

function materializeErrorPage(pageDir, targetFile) {
	const index = path.join(pageDir, 'index.html');
	if (!fs.existsSync(targetFile)) {
		if (!fs.existsSync(index)) {
			throw new Error(`Page 404 introuvable pour ${targetFile}`);
		}
		fs.copyFileSync(index, targetFile);
	}
	if (fs.existsSync(pageDir)) {
		fs.rmSync(pageDir, { recursive: true, force: true });
	}
}
