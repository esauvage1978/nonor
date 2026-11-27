import { getCollection, getEntry } from 'astro:content';
import type { Locale } from '../i18n/config';
import { getRoutePath, routes, type RouteId } from '../i18n/routes';

export type Localized = { fr: string; en: string } | undefined;

/** Texte dans la langue de la page (chaîne vide si absent) */
export const tr = (value: Localized, locale: Locale): string => value?.[locale] ?? '';

/** Paragraphes séparés par une ligne vide dans le JSON */
export const paragraphs = (value: Localized, locale: Locale): string[] =>
	tr(value, locale)
		.split(/\n\s*\n/)
		.map((p) => p.trim())
		.filter(Boolean);

/**
 * Lien d'un appel à l'action : identifiant de route ("contact", "prestation-menus"),
 * ancre ("#faq") ou chemin ("/zone-de-livraison/").
 * `prestation` pré-remplit le formulaire de contact.
 */
export function ctaHref(route: string, locale: Locale, prestation?: string): string {
	let href: string;
	if (route in routes) {
		href = getRoutePath(route as RouteId, locale);
	} else {
		href = route;
	}
	if (prestation && route === 'contact') {
		href += `?prestation=${encodeURIComponent(prestation)}#formulaire`;
	}
	return href;
}

export const prestationRoute = (id: string): RouteId => `prestation-${id}` as RouteId;

/**
 * Les collections sont renvoyées triées par identifiant : on rétablit l'ordre
 * du fichier JSON, qui est l'ordre d'affichage choisi dans l'administration.
 */
const rawFiles = import.meta.glob<{ id: string }[]>('../content/*.json', { eager: true, import: 'default' });
const collectionFiles = {
	sections: 'accueil-sections.json',
	campagnes: 'campagnes.json',
	univers: 'univers.json',
	occasions: 'occasions.json',
	galerie: 'galerie.json',
	temoignages: 'temoignages.json',
	faq: 'faq.json',
} as const;
type OrderedCollection = keyof typeof collectionFiles;

export async function getOrdered<C extends OrderedCollection>(name: C) {
	const entries = await getCollection(name);
	const order = (rawFiles[`../content/${collectionFiles[name]}`] ?? []).map((item) => item.id);
	const rank = (id: string) => {
		const i = order.indexOf(id);
		return i === -1 ? Number.MAX_SAFE_INTEGER : i;
	};
	return [...entries].sort((a, b) => rank(a.id) - rank(b.id)).map((e) => e.data);
}

export async function getHomeSections() {
	return getOrdered('sections');
}

/**
 * Campagne saisonnière à afficher : statut "publie", date du jour comprise
 * entre debut et fin (inclus), la plus prioritaire en premier.
 * Le site étant statique, la date est celle du build ; un script côté
 * navigateur masque aussi la campagne si sa date de fin est dépassée.
 */
export async function getActiveCampaign(now = new Date()) {
	const active = (await getOrdered('campagnes'))
		.filter((c) => {
			if (c.statut !== 'publie') return false;
			const end = new Date(c.fin);
			end.setHours(23, 59, 59, 999);
			return c.debut <= now && now <= end;
		})
		.sort((a, b) => b.priorite - a.priorite);
	return active[0];
}

export async function getSettings() {
	const entry = await getEntry('reglages', 'site');
	if (!entry) throw new Error('src/content/reglages.json : entrée "site" manquante');
	return entry.data;
}

/** Photos de galerie visibles, et indicateur d'affichage de la section */
export async function getGallery() {
	const [entries, settings, sections] = await Promise.all([
		getOrdered('galerie'),
		getSettings(),
		getHomeSections(),
	]);
	const photos = entries.filter((p) => p.visible);
	const sectionOn = sections.find((s) => s.id === 'realisations')?.visible ?? false;
	return { photos, visible: sectionOn && photos.length >= settings.galerieMinPhotos };
}

/** Vrai seulement s'il existe de vrais avis à montrer (témoignages ou note Google complète) */
export async function hasReviews() {
	const reviews = (await getOrdered('temoignages')).filter((r) => r.visible);
	const s = await getSettings();
	return reviews.length > 0 || Boolean(s.googleAvisUrl && s.googleNote && s.googleNombreAvis);
}

export async function getPublishedFaq() {
	return (await getOrdered('faq')).filter((f) => f.publie);
}
