import type { Locale } from '../i18n/config';
import { getRoutePath } from '../i18n/routes';
import { getUi } from '../i18n/ui';
import reglagesData from '../content/reglages.json';
import { site } from './site';
import { zoneCenter, zoneRadiusDeliveryKm, zoneRadiusWeddingKm } from './zone';
import { getPrestations, type Prestation } from './prestations';

function absoluteUrl(path: string, locale: Locale): string {
	const base = locale === 'fr' ? `${site.url}/` : `${site.url}/en/`;
	return path === getRoutePath('home', locale) ? base : new URL(path, site.url).href;
}

function sameAsFromReglages(): string[] {
	const entry = reglagesData.find((r) => r.id === 'site');
	if (!entry) return [];
	const urls: string[] = [];
	for (const key of ['googleAvisUrl', 'instagram', 'facebook'] as const) {
		const value = entry[key]?.trim();
		if (value) urls.push(value);
	}
	return urls;
}

export type BreadcrumbItem = { name: string; url: string };

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: items.map((item, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			name: item.name,
			item: item.url,
		})),
	};
}

function homeBreadcrumb(locale: Locale): BreadcrumbItem {
	const ui = getUi(locale);
	return { name: ui.nav.home, url: absoluteUrl(getRoutePath('home', locale), locale) };
}

export function prestationsIndexBreadcrumbJsonLd(locale: Locale) {
	const ui = getUi(locale);
	return breadcrumbJsonLd([
		homeBreadcrumb(locale),
		{
			name: ui.prestationsPage.title,
			url: absoluteUrl(getRoutePath('prestations', locale), locale),
		},
	]);
}

export function prestationBreadcrumbJsonLd(locale: Locale, prestation: Prestation) {
	const ui = getUi(locale);
	const indexUrl = absoluteUrl(getRoutePath('prestations', locale), locale);
	return breadcrumbJsonLd([
		homeBreadcrumb(locale),
		{ name: ui.prestationsPage.title, url: indexUrl },
		{ name: prestation.title, url: new URL(prestation.href, site.url).href },
	]);
}

export function zoneBreadcrumbJsonLd(locale: Locale) {
	const ui = getUi(locale);
	return breadcrumbJsonLd([
		homeBreadcrumb(locale),
		{ name: ui.zonePage.title, url: absoluteUrl(getRoutePath('zone', locale), locale) },
	]);
}

export function contactBreadcrumbJsonLd(locale: Locale) {
	const ui = getUi(locale);
	return breadcrumbJsonLd([
		homeBreadcrumb(locale),
		{ name: ui.contactPage.title, url: absoluteUrl(getRoutePath('contact', locale), locale) },
	]);
}

/**
 * Données structurées de l'entreprise (schema.org), uniquement à partir
 * d'informations vérifiées dans src/data. L'adresse postale complète,
 * le SIRET et les horaires seront ajoutés quand ils seront confirmés.
 */
export function businessJsonLd(locale: Locale) {
	const url = locale === 'fr' ? `${site.url}/` : `${site.url}/en/`;
	const sameAs = sameAsFromReglages();
	const data: Record<string, unknown> = {
		'@context': 'https://schema.org',
		'@type': 'FoodEstablishment',
		'@id': `${site.url}/#entreprise`,
		name: site.name,
		url,
		image: `${site.url}/og/accueil.jpg`,
		logo: `${site.url}/apple-touch-icon.png`,
		telephone: '+33660593091',
		email: site.email,
		founder: { '@type': 'Person', name: site.owner },
		description:
			locale === 'fr'
				? "Traiteur fait maison près d'Armentières : petits déjeuners livrés, planches apéritives, menus de fête et mariages."
				: 'Homemade caterer near Armentières: breakfast delivery, aperitif boards, party menus and weddings.',
		address: {
			'@type': 'PostalAddress',
			addressLocality: zoneCenter.name,
			postalCode: '59930',
			addressRegion: 'Hauts-de-France',
			addressCountry: 'FR',
		},
		geo: { '@type': 'GeoCoordinates', latitude: zoneCenter.lat, longitude: zoneCenter.lng },
		areaServed: [
			{
				'@type': 'GeoCircle',
				geoMidpoint: { '@type': 'GeoCoordinates', latitude: zoneCenter.lat, longitude: zoneCenter.lng },
				geoRadius: zoneRadiusDeliveryKm * 1000,
				description: locale === 'fr' ? 'Livraison à domicile' : 'Home delivery',
			},
			{
				'@type': 'GeoCircle',
				geoMidpoint: { '@type': 'GeoCoordinates', latitude: zoneCenter.lat, longitude: zoneCenter.lng },
				geoRadius: zoneRadiusWeddingKm * 1000,
				description: locale === 'fr' ? 'Mariages et événements' : 'Weddings and events',
			},
		],
		hasOfferCatalog: {
			'@type': 'OfferCatalog',
			name: locale === 'fr' ? 'Prestations traiteur' : 'Catering services',
			itemListElement: getPrestations(locale).map((p) => ({
				'@type': 'Offer',
				itemOffered: { '@type': 'Service', name: p.title, url: `${site.url}${p.href}` },
			})),
		},
	};
	if (sameAs.length > 0) {
		data.sameAs = sameAs;
	}
	return data;
}

/**
 * Schéma Service d'une page prestation. Le provider pointe vers le
 * FoodEstablishment déjà publié sur l'accueil (`#entreprise`).
 */
export function serviceJsonLd(locale: Locale, prestation: Prestation, imagePath?: string) {
	const pageUrl = new URL(prestation.href, site.url).href;
	const data: Record<string, unknown> = {
		'@context': 'https://schema.org',
		'@type': 'Service',
		'@id': `${pageUrl}#service`,
		name: prestation.title,
		description: prestation.description,
		url: pageUrl,
		serviceType: prestation.cardTitle,
		inLanguage: locale === 'fr' ? 'fr-FR' : 'en-GB',
		provider: {
			'@type': 'FoodEstablishment',
			'@id': `${site.url}/#entreprise`,
			name: site.name,
			url: locale === 'fr' ? `${site.url}/` : `${site.url}/en/`,
		},
	};
	if (imagePath) {
		data.image = new URL(imagePath, site.url).href;
	}
	return data;
}