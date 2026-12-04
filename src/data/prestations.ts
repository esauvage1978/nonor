import type { ImageMetadata } from 'astro';
import type { Locale } from '../i18n/config';
import { getRoutePath } from '../i18n/routes';
import petitDejeunerImage from '../assets/photos/petit-dejeuner.png';
import planchesImage from '../assets/photos/planche-aperitive.png';
import mariageImage from '../assets/photos/mariage-pieces-montees.png';

export type PrestationId = 'petit-dejeuner' | 'planches' | 'menus' | 'mariage';

export type PrestationIcon =
	| 'coffee'
	| 'hand-platter'
	| 'utensils-crossed'
	| 'heart';

export interface Prestation {
	id: PrestationId;
	slug: string;
	icon: PrestationIcon;
	cardTitle: string;
	image?: ImageMetadata;
	imageAlt?: string;
	title: string;
	tagline: string;
	shortDescription: string;
	description: string;
	items: string[];
	metaDescription: string;
	href: string;
}

const slugs: Record<PrestationId, Record<Locale, string>> = {
	'petit-dejeuner': { fr: 'petit-dejeuner', en: 'breakfast' },
	planches: { fr: 'planches', en: 'cheese-boards' },
	menus: { fr: 'menus', en: 'party-menus' },
	mariage: { fr: 'mariage', en: 'weddings' },
};

const routeIds: Record<PrestationId, `prestation-${PrestationId}`> = {
	'petit-dejeuner': 'prestation-petit-dejeuner',
	planches: 'prestation-planches',
	menus: 'prestation-menus',
	mariage: 'prestation-mariage',
};

const content: Record<
	Locale,
	Record<
		PrestationId,
		Omit<Prestation, 'id' | 'slug' | 'href' | 'icon' | 'image'> & {
			icon: PrestationIcon;
			image?: ImageMetadata;
		}
	>
> = {
	fr: {
		'petit-dejeuner': {
			icon: 'coffee',
			image: petitDejeunerImage,
			imageAlt: 'Plateau petit déjeuner gourmand avec viennoiseries, fruits et jus',
			cardTitle: 'Petit déjeuner',
			title: 'Petit déjeuner en livraison',
			tagline: 'Commencez la journée en douceur',
			shortDescription:
				'Commencez la journée en beauté avec un petit déjeuner gourmand livré directement chez vous ou sur votre lieu de réception.',
			description:
				"Offrez-vous un réveil gourmand sans effort. Nos paniers petit déjeuner sont composés de viennoiseries fraîches, pains artisanaux, confitures maison, jus pressés et boissons chaudes. Idéal pour un brunch entre amis, un séminaire d'entreprise ou un événement matinal.",
			items: [
				'Viennoiseries & pains variés',
				'Confitures & miel artisanal',
				'Jus de fruits frais',
				'Café, thé & chocolat chaud',
				'Options salées disponibles',
			],
			metaDescription:
				"Petit déjeuner traiteur en livraison — Les P'tits Plats de Nonor. Viennoiseries, boissons chaudes et formules sur mesure.",
		},
		planches: {
			icon: 'hand-platter',
			image: planchesImage,
			imageAlt: 'Planche apéritive avec charcuteries, fromages et baguette',
			cardTitle: 'Planches apéritives',
			title: 'Planches apéritives',
			tagline: "L'art de partager",
			shortDescription:
				'Des planches raffinées et généreuses, composées avec soin pour vos apéritifs entre amis ou en entreprise.',
			description:
				"Nos planches apéritives sont de véritables œuvres gourmandes : fromages affinés, charcuteries fines, crudités croquantes, dips maison et touches sucrées-salées. Parfaites pour un apéritif entre amis, un cocktail d'entreprise ou en entrée de vos réceptions.",
			items: [
				'Fromages & charcuteries sélectionnés',
				'Crudités & dips maison',
				'Touches sucrées-salées',
				'Formats individuels ou à partager',
				'Adaptées au nombre de convives',
			],
			metaDescription:
				"Planches apéritives traiteur — fromages, charcuteries et crudités livrés à domicile par Les P'tits Plats de Nonor.",
		},
		menus: {
			icon: 'utensils-crossed',
			cardTitle: 'Menus de fête',
			title: 'Menus complets pour vos soirées',
			tagline: 'Fêtes & célébrations',
			shortDescription:
				"Menus complets pour vos soirées spéciales : fêtes de fin d'année, anniversaires et célébrations en famille.",
			description:
				"Pour les fêtes de fin d'année, les anniversaires ou toute célébration familiale, nous proposons des menus complets clé en main : entrée, plat, fromage et dessert. Vous n'avez qu'à réchauffer et servir — nous nous occupons du reste.",
			items: [
				'Menus entrée / plat / dessert',
				"Formules fêtes de fin d'année",
				'Plats à réchauffer ou prêts à servir',
				'Options végétariennes',
				'Livraison à domicile incluse',
			],
			metaDescription:
				"Menus traiteur complets pour fêtes et soirées près d'Armentières et de Lille — formules clé en main par Les P'tits Plats de Nonor.",
		},
		mariage: {
			icon: 'heart',
			image: mariageImage,
			imageAlt: 'Pièces montées de mariage décorées avec gâteau époux et épouse',
			cardTitle: 'Mariages',
			title: 'Traiteur pour mariages',
			tagline: 'Le jour le plus beau de votre vie',
			shortDescription:
				"Un service traiteur sur mesure pour le plus beau jour de votre vie, de l'apéritif au dessert.",
			description:
				"Votre mariage mérite une cuisine d'exception. Nous créons avec vous un menu sur mesure, de l'apéritif au dessert, en passant par le vin d'honneur et le repas. Service complet sur votre lieu de réception, avec une présentation soignée et un accompagnement personnalisé.",
			items: [
				'Menu personnalisé selon vos goûts',
				"Apéritif & vin d'honneur",
				'Repas assis ou buffet',
				'Pièce montée & desserts',
				'Service sur place',
			],
			metaDescription:
				"Traiteur mariage sur mesure — menu, vin d'honneur et service complet par Les P'tits Plats de Nonor.",
		},
	},
	en: {
		'petit-dejeuner': {
			icon: 'coffee',
			image: petitDejeunerImage,
			imageAlt: 'Gourmet breakfast tray with pastries, fruit and juice',
			cardTitle: 'Breakfast',
			title: 'Breakfast delivery',
			tagline: 'Start the day gently',
			shortDescription:
				'Start your day beautifully with a gourmet breakfast delivered to your home or event venue.',
			description:
				'Treat yourself to an effortless gourmet wake-up. Our breakfast baskets include fresh pastries, artisan bread, homemade jams, freshly pressed juices and hot drinks. Perfect for a brunch with friends, a business seminar or a morning event.',
			items: [
				'Pastries & assorted breads',
				'Jams & artisan honey',
				'Fresh fruit juices',
				'Coffee, tea & hot chocolate',
				'Savoury options available',
			],
			metaDescription:
				"Breakfast catering delivery — Les P'tits Plats de Nonor. Pastries, hot drinks and bespoke packages.",
		},
		planches: {
			icon: 'hand-platter',
			image: planchesImage,
			imageAlt: 'Cheese board with charcuterie, cheeses and baguette',
			cardTitle: 'Cheese boards',
			title: 'Cheese & charcuterie boards',
			tagline: 'The art of sharing',
			shortDescription:
				'Elegant, generous boards carefully composed for your aperitifs with friends or corporate events.',
			description:
				'Our cheese boards are true gourmet creations: aged cheeses, fine charcuterie, crisp crudités, homemade dips and sweet-savoury touches. Perfect for an aperitif with friends, a corporate cocktail or as a starter at your receptions.',
			items: [
				'Selected cheeses & charcuterie',
				'Crudités & homemade dips',
				'Sweet-savoury touches',
				'Individual or sharing formats',
				'Adapted to guest numbers',
			],
			metaDescription:
				"Catering cheese boards — cheeses, charcuterie and crudités delivered by Les P'tits Plats de Nonor.",
		},
		menus: {
			icon: 'utensils-crossed',
			cardTitle: 'Party menus',
			title: 'Full menus for your celebrations',
			tagline: 'Festive occasions',
			shortDescription:
				'Complete menus for special evenings: festive season, birthdays and family celebrations.',
			description:
				'For the festive season, birthdays or any family celebration, we offer ready-to-go full menus: starter, main course, cheese and dessert. All you need to do is reheat and serve — we take care of the rest.',
			items: [
				'Starter / main / dessert menus',
				'Festive season packages',
				'Dishes to reheat or ready to serve',
				'Vegetarian options',
				'Home delivery included',
			],
			metaDescription:
				"Full catering menus for parties and celebrations near Armentières and Lille — turnkey packages by Les P'tits Plats de Nonor.",
		},
		mariage: {
			icon: 'heart',
			image: mariageImage,
			imageAlt: 'Wedding tiered cakes decorated with bride and groom figures',
			cardTitle: 'Weddings',
			title: 'Wedding catering',
			tagline: 'The most beautiful day of your life',
			shortDescription:
				'Bespoke catering for the most beautiful day of your life, from aperitif to dessert.',
			description:
				'Your wedding deserves exceptional cuisine. We create a bespoke menu with you, from aperitif to dessert, including the welcome drinks and main meal. Full service at your venue, with elegant presentation and personalised support.',
			items: [
				'Menu tailored to your tastes',
				'Aperitif & welcome drinks',
				'Sit-down meal or buffet',
				'Wedding cake & desserts',
				'On-site service',
			],
			metaDescription:
				"Bespoke wedding catering — menu, welcome drinks and full service by Les P'tits Plats de Nonor.",
		},
	},
};

const ids: PrestationId[] = ['petit-dejeuner', 'planches', 'menus', 'mariage'];

export function getPrestations(locale: Locale): Prestation[] {
	return ids.map((id) => {
		const data = content[locale][id];
		return {
			id,
			slug: slugs[id][locale],
			href: getRoutePath(routeIds[id], locale),
			...data,
		};
	});
}

export function getPrestation(locale: Locale, slug: string): Prestation | undefined {
	return getPrestations(locale).find((p) => p.slug === slug);
}

/** @deprecated Use getPrestations('fr') */
export const prestations = getPrestations('fr');

/** @deprecated Use getPrestation('fr', slug) */
export function getPrestationLegacy(slug: string): Prestation | undefined {
	return getPrestation('fr', slug);
}
