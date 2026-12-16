import type { Locale } from './config';

export type RouteId =
	| 'home'
	| 'prestations'
	| 'contact'
	| 'zone'
	| 'carte-fin-annee'
	| 'carte-annuelle'
	| 'location-materiel'
	| 'prestation-petit-dejeuner'
	| 'prestation-planches'
	| 'prestation-menus'
	| 'prestation-mariage'
	| 'mentions-legales'
	| 'politique-de-confidentialite'
	| 'cgv'
	| 'cgu'
	| '404';

export const routes: Record<RouteId, Record<Locale, string>> = {
	home: { fr: '/', en: '/en/' },
	prestations: { fr: '/prestations/', en: '/en/services/' },
	contact: { fr: '/contact/', en: '/en/contact/' },
	zone: { fr: '/zone-de-livraison/', en: '/en/delivery-area/' },
	'carte-fin-annee': { fr: '/carte-fin-annee/', en: '/en/year-end-menu/' },
	'carte-annuelle': { fr: '/carte/', en: '/en/menu/' },
	'location-materiel': { fr: '/location-materiel/', en: '/en/equipment-rental/' },
	'prestation-petit-dejeuner': {
		fr: '/prestations/petit-dejeuner/',
		en: '/en/services/breakfast/',
	},
	'prestation-planches': {
		fr: '/prestations/planches/',
		en: '/en/services/cheese-boards/',
	},
	'prestation-menus': {
		fr: '/prestations/menus/',
		en: '/en/services/party-menus/',
	},
	'prestation-mariage': {
		fr: '/prestations/mariage/',
		en: '/en/services/weddings/',
	},
	'mentions-legales': { fr: '/mentions-legales/', en: '/en/legal-notice/' },
	'politique-de-confidentialite': {
		fr: '/politique-de-confidentialite/',
		en: '/en/privacy-policy/',
	},
	cgv: { fr: '/cgv/', en: '/en/terms-of-sale/' },
	cgu: { fr: '/cgu/', en: '/en/terms-of-use/' },
	'404': { fr: '/404/', en: '/en/404/' },
};

/** Slug interne → identifiant de route prestation */
export const prestationSlugToRoute: Record<string, RouteId> = {
	'petit-dejeuner': 'prestation-petit-dejeuner',
	planches: 'prestation-planches',
	menus: 'prestation-menus',
	mariage: 'prestation-mariage',
	breakfast: 'prestation-petit-dejeuner',
	'cheese-boards': 'prestation-planches',
	'party-menus': 'prestation-menus',
	weddings: 'prestation-mariage',
};

const pathToRoute = new Map<string, RouteId>();

for (const [routeId, paths] of Object.entries(routes) as [RouteId, Record<Locale, string>][]) {
	for (const path of Object.values(paths)) {
		pathToRoute.set(normalizePath(path), routeId);
	}
}

function normalizePath(path: string): string {
	const cleaned = path.replace(/\/+$/, '') || '/';
	return cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
}

export function getRoutePath(routeId: RouteId, locale: Locale): string {
	return routes[routeId][locale];
}

export function getLocaleFromPath(pathname: string): Locale {
	return normalizePath(pathname).startsWith('/en') ? 'en' : 'fr';
}

export function getRouteFromPath(pathname: string): RouteId | null {
	const normalized = normalizePath(pathname);

	if (pathToRoute.has(normalized)) {
		return pathToRoute.get(normalized)!;
	}

	const prestationMatch = normalized.match(/\/prestations\/([^/]+)$/);
	if (prestationMatch) {
		return prestationSlugToRoute[prestationMatch[1]] ?? null;
	}

	const enServiceMatch = normalized.match(/\/en\/services\/([^/]+)$/);
	if (enServiceMatch) {
		return prestationSlugToRoute[enServiceMatch[1]] ?? null;
	}

	return null;
}

export function getAlternateLocalePath(pathname: string, targetLocale: Locale): string {
	const routeId = getRouteFromPath(pathname);
	if (routeId) {
		return getRoutePath(routeId, targetLocale);
	}
	return targetLocale === 'en' ? '/en/' : '/';
}
