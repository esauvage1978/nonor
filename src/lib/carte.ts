import { getEntry } from 'astro:content';
import type { Locale } from '../i18n/config';
import { getRoutePath } from '../i18n/routes';
import { site } from '../data/site';

export const CARTE_ID = 'fin-annee-2026';

export async function getCarte(id = CARTE_ID) {
	const entry = await getEntry('cartes', id);
	return entry?.data.publie ? entry.data : undefined;
}

export type Carte = NonNullable<Awaited<ReturnType<typeof getCarte>>>;

export function formatPrix(prix: number, locale: Locale) {
	return new Intl.NumberFormat(locale === 'fr' ? 'fr-FR' : 'en-GB', {
		style: 'currency',
		currency: 'EUR',
		minimumFractionDigits: Number.isInteger(prix) ? 0 : 2,
	}).format(prix);
}

export function formatJour(date: Date, locale: Locale, withWeekday = true) {
	return new Intl.DateTimeFormat(locale === 'fr' ? 'fr-FR' : 'en-GB', {
		...(withWeekday ? { weekday: 'long' } : {}),
		day: 'numeric',
		month: 'long',
		timeZone: 'Europe/Paris',
	}).format(date);
}

/** Données structurées schema.org Menu (uniquement les prix réellement indiqués sur la carte) */
export function carteJsonLd(carte: Carte, locale: Locale) {
	const url = `${site.url}${getRoutePath('carte-fin-annee', locale)}`;
	return {
		'@context': 'https://schema.org',
		'@type': 'Menu',
		name: carte.titre[locale],
		url,
		inLanguage: locale,
		provider: { '@id': `${site.url}/#entreprise`, '@type': 'FoodEstablishment', name: site.name },
		hasMenuSection: carte.sections.map((section) => ({
			'@type': 'MenuSection',
			name: section.titre[locale],
			...(section.note?.[locale] ? { description: section.note[locale] } : {}),
			hasMenuItem: section.items.map((item) => {
				const offers = item.tarifs
					.filter((tarif) => tarif.prix !== null)
					.map((tarif) => ({
						'@type': 'Offer',
						price: tarif.prix!.toFixed(2),
						priceCurrency: 'EUR',
						...(tarif.libelle?.[locale] || item.unite?.[locale]
							? { description: [tarif.libelle?.[locale], item.unite?.[locale]].filter(Boolean).join(', ') }
							: {}),
						availabilityEnds: carte.fin.toISOString().slice(0, 10),
					}));
				return {
					'@type': 'MenuItem',
					name: item.nom[locale],
					...(item.detail?.[locale] ? { description: item.detail[locale] } : {}),
					...(offers.length ? { offers: offers.length === 1 ? offers[0] : offers } : {}),
				};
			}),
		})),
	};
}
