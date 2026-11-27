// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const siteUrl = 'https://www.ptitsplatsdenonor.fr';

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
		}),
	],
});
