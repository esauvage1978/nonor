import { getCollection } from 'astro:content';
import type { Locale } from '../i18n/config';
import { getLocationImage } from './media';
import type { IconName } from '../components/Icon.astro';

export type LocationArticle = {
	id: string;
	ordre?: number;
	categorie: { fr: string; en: string };
	nom: { fr: string; en: string };
	description: { fr: string; en: string };
	unite: { fr: string; en: string };
	prix: number | null;
	prixProvisoire: boolean;
	caution?: number | null;
	quantiteMax: number | null;
	image: string;
	imageAlt?: { fr: string; en: string };
	tarifNote?: { fr: string; en: string };
	icone: IconName;
};

export type LocationCategory = {
	id: string;
	label: string;
	articles: LocationArticle[];
};

export async function getLocationArticles(): Promise<LocationArticle[]> {
	const entries = await getCollection('location');
	return entries.map((entry) => entry.data as LocationArticle).sort((a, b) => (a.ordre ?? 0) - (b.ordre ?? 0));
}

export function groupLocationArticles(articles: LocationArticle[], locale: Locale): LocationCategory[] {
	const groups: LocationCategory[] = [];
	const index = new Map<string, LocationCategory>();
	for (const article of articles) {
		const label = article.categorie[locale];
		let group = index.get(label);
		if (!group) {
			group = { id: article.categorie.fr.toLowerCase().replace(/\s+/g, '-'), label, articles: [] };
			index.set(label, group);
			groups.push(group);
		}
		group.articles.push(article);
	}
	return groups;
}

export function resolveLocationImage(name: string) {
	return name ? getLocationImage(name) : null;
}

export function hasProvisionalPrices(articles: LocationArticle[]): boolean {
	return articles.some((article) => article.prixProvisoire && article.prix !== null);
}
