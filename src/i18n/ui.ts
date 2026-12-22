import type { Locale } from './config';
import { getRoutePath } from './routes';

export interface UiStrings {
	skipLink: string;
	defaultTitle: string;
	defaultDescription: string;
	homeTitle: string;
	homeDescription: string;
	nav: {
		home: string;
		prestations: string;
		events: string;
		about: string;
		realisations: string;
		location: string;
		zone: string;
		contact: string;
		cta: string;
		closeMenu: string;
	};
	header: {
		logoAria: string;
		navAria: string;
		openMenu: string;
		switchLanguage: string;
	};
	footer: {
		tagline: string;
		navigation: string;
		prestations: string;
		contact: string;
		requestQuote: string;
		leaveGoogleReview: string;
		legalAria: string;
		manageCookies: string;
		rights: string;
		developedBy: string;
	};
	legal: {
		lastUpdated: string;
		links: {
			mentions: string;
			privacy: string;
			cgv: string;
			cgu: string;
		};
	};
	cookies: {
		title: string;
		desc: string;
		learnMore: string;
		acceptAll: string;
		rejectAll: string;
		customize: string;
		preferencesTitle: string;
		preferencesIntro: string;
		essentialTitle: string;
		essentialBadge: string;
		essentialDesc: string;
		analyticsTitle: string;
		analyticsToggle: string;
		analyticsDesc: string;
		save: string;
	};
	common: {
		requestQuote: string;
		learnMore: string;
		contactUs: string;
		deliveryZone: string;
		whatWeOffer: string;
		otherPrestations: string;
		discoverAlso: string;
	};
	home: {
		heroEyebrow: string;
		heroTitle: string;
		heroTitleLine1: string;
		heroTitleLine2: string;
		heroByline: string;
		heroSubtitle: string;
		heroSlogan: string;
		heroBadgeLine1: string;
		heroBadgeLine2: string;
		discoverPrestations: string;
		aboutSubtitle: string;
		aboutTitle: string;
		aboutP1: string;
		aboutP2: string;
		prestationsSubtitle: string;
		prestationsTitle: string;
		viewAllPrestations: string;
		valuesSubtitle: string;
		valuesTitle: string;
		valueFresh: string;
		valueFreshDesc: string;
		valueHomemade: string;
		valueHomemadeDesc: string;
		valueDelivery: string;
		valueDeliveryDesc: string;
		valueCustom: string;
		valueCustomDesc: string;
		ctaTitle: string;
		ctaText: string;
		heroImageAlt: string;
		trustBarAria: string;
		trustBar: {
			experienceTitle: string;
			experienceDesc: string;
			experienceAlt: string;
			homemadeTitle: string;
			homemadeDesc: string;
			homemadeAlt: string;
			freshTitle: string;
			freshDesc: string;
			freshAlt: string;
			zoneTitle: string;
			zoneDesc: string;
			zoneAlt: string;
		};
	};
	prestationsPage: {
		subtitle: string;
		title: string;
		intro: string;
		seoTitle: string;
		seoDescription: string;
		learnMore: string;
		ctaTitle: string;
		ctaText: string;
	};
	prestationDetail: {
		whatWeOffer: string;
	};
	zonePage: {
		subtitle: string;
		title: string;
		intro: string;
		seoTitle: string;
		seoDescription: string;
		mapNote: string;
		deliveryTitle: string;
		deliveryDesc: string;
		weddingTitle: string;
		weddingDesc: string;
		departmentsTitle: string;
		deliveryCitiesTitle: string;
		weddingCitiesTitle: string;
		weddingSpotlightLead: string;
		citiesCount: string;
		citiesNote: string;
		checkerTitle: string;
		baseSuffix: string;
		mapAria: string;
		mapCenterLabel: string;
		mapLegendDelivery: string;
		mapLegendWedding: string;
	};
	contactPage: {
		subtitle: string;
		title: string;
		intro: string;
		seoTitle: string;
		seoDescription: string;
		role: string;
		desc: string;
		phone: string;
		email: string;
		prestationsLabel: string;
		prestationsList: string;
		zoneLabel: string;
		zoneValue: string;
		leaveGoogleReview: string;
		formName: string;
		formEmail: string;
		formPhone: string;
		formPrestation: string;
		formPrestationPlaceholder: string;
		formDate: string;
		formGuests: string;
		formMessage: string;
		formSubmit: string;
		formNamePlaceholder: string;
		formEmailPlaceholder: string;
		formPhonePlaceholder: string;
		formGuestsPlaceholder: string;
		formMessagePlaceholder: string;
		formOptions: {
			breakfast: string;
			cheeseBoards: string;
			partyMenus: string;
			wedding: string;
			rental: string;
			other: string;
		};
	};
	locationPage: {
		subtitle: string;
		title: string;
		intro: string;
		seoDescription: string;
		banner: string;
		priceForthcoming: string;
		provisionalPrice: string;
		quantity: string;
		decrease: string;
		increase: string;
		recapTitle: string;
		recapEmpty: string;
		totalLabel: string;
		totalPartial: string;
		indicativeNote: string;
		provisionalNote: string;
		deposit: string;
		depositForthcoming: string;
		depositTotal: string;
		depositTotalForthcoming: string;
		depositPending: string;
		messageDeposit: string;
		termsTitle: string;
		termsLimit: string;
		termsReturn: string;
		termsText: string;
		termsLink: string;
		requestQuote: string;
		teaserKicker: string;
		teaserTitle: string;
		teaserText: string;
		teaserCta: string;
		messageIntro: string;
		messageTotal: string;
		messageFooter: string;
	};
	notFound: {
		title: string;
		text: string;
		backHome: string;
	};
	mobileBar: {
		call: string;
		contact: string;
		callAria: string;
		contactAria: string;
		navAria: string;
	};
}

const fr: UiStrings = {
	skipLink: 'Aller au contenu principal',
	defaultTitle: "Les P'tits Plats de Nonor — Traiteur Événementiel",
	defaultDescription:
		"Traiteur événementiel, plats livrés à domicile et organisation d'événements. Petit déjeuner, planches apéritives, menus de fête et mariages par Éléonore Lemaire.",
	homeTitle: "Traiteur fait maison près d'Armentières | Les P'tits Plats de Nonor",
	homeDescription:
		"Petits déjeuners livrés, planches apéritives, menus de fête et mariages faits maison par Éléonore Lemaire. Livraison autour d'Armentières et de la métropole lilloise, devis gratuit.",
	nav: {
		home: 'Accueil',
		prestations: 'Nos gourmandises',
		events: 'Vos événements',
		about: 'À propos',
		realisations: 'Nos réalisations',
		location: 'Location',
		zone: 'Zone de livraison',
		contact: 'Contact',
		cta: 'Demander un devis',
		closeMenu: 'Fermer le menu',
	},
	header: {
		logoAria: "Les P'tits Plats de Nonor — Accueil",
		navAria: 'Navigation principale',
		openMenu: 'Ouvrir le menu',
		switchLanguage: 'Changer de langue',
	},
	footer: {
		tagline: 'Traiteur événementiel & plats livrés à domicile',
		navigation: 'Navigation',
		prestations: 'Prestations',
		contact: 'Contact',
		requestQuote: 'Demander un devis',
		leaveGoogleReview: 'Laisser un avis Google',
		legalAria: 'Informations légales',
		manageCookies: 'Gérer les cookies',
		rights: 'Tous droits réservés',
		developedBy: 'Site réalisé par',
	},
	legal: {
		lastUpdated: 'Dernière mise à jour :',
		links: {
			mentions: 'Mentions légales',
			privacy: 'Politique de confidentialité',
			cgv: 'CGV',
			cgu: 'CGU',
		},
	},
	cookies: {
		title: 'Gestion des cookies',
		desc: "Ce site utilise des cookies essentiels au fonctionnement et, avec votre accord, des cookies de mesure d'audience. Vous pouvez accepter, refuser ou personnaliser vos choix.",
		learnMore: 'Lire la politique de confidentialité',
		acceptAll: 'Tout accepter',
		rejectAll: 'Tout refuser',
		customize: 'Personnaliser',
		preferencesTitle: 'Préférences cookies',
		preferencesIntro:
			'Choisissez les catégories de cookies que vous autorisez. Les cookies essentiels sont indispensables au bon fonctionnement du site.',
		essentialTitle: 'Cookies essentiels',
		essentialBadge: 'Toujours actifs',
		essentialDesc:
			'Nécessaires au fonctionnement du site (mémorisation de vos préférences cookies, sécurité). Ils ne peuvent pas être désactivés.',
		analyticsTitle: "Cookies de mesure d'audience",
		analyticsToggle: "Activer les cookies de mesure d'audience",
		analyticsDesc:
			"Permettent de mesurer la fréquentation du site et d'améliorer son contenu (ex. : Google Analytics). Déposés uniquement avec votre consentement.",
		save: 'Enregistrer mes choix',
	},
	common: {
		requestQuote: 'Demander un devis',
		learnMore: 'En savoir plus',
		contactUs: 'Nous contacter',
		deliveryZone: 'Zone de livraison',
		whatWeOffer: 'Ce que nous proposons',
		otherPrestations: 'Nos autres prestations',
		discoverAlso: 'Découvrir aussi',
	},
	home: {
		heroEyebrow: 'Traiteur événementiel',
		heroTitle: "Les P'tits Plats de Nonor",
		heroTitleLine1: "Les P'tits Plats",
		heroTitleLine2: 'de Nonor',
		heroByline: 'By Eléonore LEMAIRE',
		heroSubtitle:
			'Cuisine artisanale, produits de qualité et service attentionné pour sublimer vos moments les plus précieux.',
		heroSlogan: 'Votre événement, notre passion',
		heroBadgeLine1: 'Fait maison',
			heroBadgeLine2: '100% artisanal',
		discoverPrestations: 'Découvrir nos prestations',
		aboutSubtitle: 'À propos',
		aboutTitle: "L'art de recevoir",
		aboutP1:
			"Bienvenue chez <strong>Les P'tits Plats de Nonor</strong>, votre traiteur événementiel animé par la passion d'<strong>Éléonore Lemaire</strong>. Chaque plat est préparé avec amour, à partir de produits frais et de saison.",
		aboutP2:
			"Que ce soit pour un petit déjeuner en livraison, une planche apéritive entre amis, un menu complet pour les fêtes de fin d'année ou un mariage inoubliable, nous mettons notre savoir-faire au service de vos événements.",
		prestationsSubtitle: 'Ce que nous proposons',
		prestationsTitle: 'Nos prestations',
		viewAllPrestations: 'Voir toutes nos prestations',
		valuesSubtitle: 'Nos engagements',
		valuesTitle: 'Pourquoi nous choisir ?',
		valueFresh: 'Produits frais',
		valueFreshDesc:
			'Des ingrédients sélectionnés avec soin, privilégiant les producteurs locaux et de saison.',
		valueHomemade: 'Fait maison',
		valueHomemadeDesc:
			'Chaque recette est préparée artisanalement, avec le même soin que pour sa propre table.',
		valueDelivery: 'Livraison à domicile',
		valueDeliveryDesc:
			'Vos plats livrés directement chez vous, prêts à déguster pour un moment sans stress.',
		valueCustom: 'Sur mesure',
		valueCustomDesc:
			'Chaque événement est unique : nous adaptons nos menus à vos envies et à votre budget.',
		trustBarAria: 'Nos atouts',
		trustBar: {
			experienceTitle: 'Plus de 10 ans',
			experienceDesc: "d'expérience",
			experienceAlt: "Plus de 10 ans d'expérience",
			homemadeTitle: 'Fait maison',
			homemadeDesc: '100 % artisanal',
			homemadeAlt: 'Fait maison, 100 % artisanal',
			freshTitle: 'Produits frais',
			freshDesc: 'locaux & de saison',
			freshAlt: 'Produits frais, locaux et de saison',
			zoneTitle: 'Intervention',
			zoneDesc: 'Armentières & alentours',
			zoneAlt: 'Intervention : Armentières et alentours',
		},
		ctaTitle: 'Un événement à organiser ?',
		ctaText: 'Contactez-nous pour un devis personnalisé et gratuit.',
		heroImageAlt: "Buffet traiteur avec verrines, mini-burgers et canapés préparés par Les P'tits Plats de Nonor",
	},
	prestationsPage: {
		subtitle: 'Traiteur événementiel',
		title: 'Nos prestations',
		intro:
			'Des formules adaptées à chaque occasion, préparées avec soin et livrées directement chez vous ou sur votre lieu de réception.',
		seoTitle: "Traiteur près d'Armentières : petits déjeuners, planches, menus et mariages",
		seoDescription:
			"Petit déjeuner livré, planches apéritives, menus de fête et traiteur mariage autour d'Armentières et de Lille. Devis gratuit.",
		learnMore: 'En savoir plus',
		ctaTitle: 'Une idée en tête ?',
		ctaText: 'Parlons de votre projet — chaque demande est étudiée avec attention.',
	},
	prestationDetail: {
		whatWeOffer: 'Ce que nous proposons',
	},
	zonePage: {
		subtitle: 'Où intervenons-nous ?',
		title: 'Zone de livraison & intervention',
		intro:
			"Basés à La Chapelle-d'Armentières, nous livrons petits déjeuners, planches et repas dans un rayon de 15 km, et intervenons pour vos mariages et grands événements dans un rayon de 65 km.",
		seoTitle: "Zone de livraison traiteur autour d'Armentières",
		seoDescription:
			"Traiteur basé à La Chapelle-d'Armentières : livraison dans un rayon de 15 km (Armentières, Lille et environs) et mariages jusqu'à 65 km. Vérifiez votre commune.",
		mapNote: 'Cliquez sur la carte pour activer le zoom à la molette.',
		deliveryTitle: 'Livraison à domicile',
		deliveryDesc:
			'Petit déjeuner, planches apéritives et menus complets livrés chez vous ou sur votre lieu de réception, dans un rayon de {radius} km autour de notre base.',
		weddingTitle: 'Intervention mariages & événements',
		weddingDesc:
			'Service traiteur sur place pour vos mariages, fêtes et célébrations dans un rayon de {radius} km autour de La Chapelle-d\'Armentières.',
		departmentsTitle: 'Départements couverts (mariages & événements)',
		deliveryCitiesTitle: 'Communes livrées (15 km)',
		weddingCitiesTitle: 'Villes phares — mariages (65 km)',
		weddingSpotlightLead: 'Parmi les communes desservies :',
		citiesCount: '{count} communes dans un rayon de {radius} km',
		citiesNote:
			'Liste non exhaustive — utilisez le vérificateur ci-dessous pour confirmer votre commune. Communes limitrophes étudiées sur demande.',
		checkerTitle: 'Vérifier votre commune',
		baseSuffix: '(base)',
		mapAria: "Carte des zones de livraison et d'intervention",
		mapCenterLabel: "Base — Les P'tits Plats de Nonor",
		mapLegendDelivery: '15 km — petits déjeuners & repas',
		mapLegendWedding: '65 km — mariages & événements',
	},
	contactPage: {
		subtitle: 'Parlons de votre projet',
		title: 'Contact',
		intro:
			'Vous avez un événement à organiser ? Remplissez le formulaire ci-dessous et nous vous recontacterons dans les plus brefs délais.',
		seoTitle: "Contacter le traiteur à La Chapelle-d'Armentières",
		seoDescription:
			"Demandez un devis gratuit à Éléonore Lemaire, traiteur fait maison à La Chapelle-d'Armentières, pour vos réceptions, mariages et livraisons.",
		role: "Les P'tits Plats de Nonor",
		desc: "Traiteur événementiel, plats livrés à domicile et organisation d'événements. Chaque demande est étudiée avec soin pour vous proposer une offre sur mesure.",
		phone: 'Téléphone',
		email: 'Email',
		prestationsLabel: 'Prestations',
		prestationsList: 'Petit déjeuner · Planches apéritives · Menus de fête · Mariages · Location de matériel',
		zoneLabel: 'Zone',
		zoneValue: 'Livraison à domicile & événements sur place',
		leaveGoogleReview: 'Laisser un avis Google',
		formName: 'Nom complet *',
		formEmail: 'Email *',
		formPhone: 'Téléphone',
		formPrestation: 'Type de prestation *',
		formPrestationPlaceholder: 'Sélectionnez une prestation',
		formDate: "Date de l'événement",
		formGuests: 'Nombre de convives',
		formMessage: 'Votre message *',
		formSubmit: 'Envoyer ma demande',
		formNamePlaceholder: 'Votre nom',
		formEmailPlaceholder: 'votre@email.fr',
		formPhonePlaceholder: '06 00 00 00 00',
		formGuestsPlaceholder: 'Ex : 20',
		formMessagePlaceholder: 'Décrivez votre projet, vos envies, vos contraintes alimentaires...',
		formOptions: {
			breakfast: 'Petit déjeuner en livraison',
			cheeseBoards: 'Planches apéritives',
			partyMenus: 'Menus de fête / soirée',
			wedding: 'Mariage',
			rental: 'Location de matériel',
			other: 'Autre',
		},
	},
	locationPage: {
		subtitle: 'Pour vos réceptions',
		title: 'Location de matériel',
		intro:
			'Pour accompagner un buffet, un cocktail ou un repas, Éléonore peut aussi vous proposer la location de matériel de réception. Composez votre sélection : le total affiché est indicatif, et un devis définitif vous sera adressé sur demande.',
		seoDescription:
			"Location de matériel de réception près d'Armentières : mange-debout, housses de chaise, nappes, serviettes, verres, assiettes et couverts. Simulateur de devis indicatif, tarifs provisoires.",
		banner: 'Prix provisoires, à titre indicatif',
		priceForthcoming: 'prix à venir',
		provisionalPrice: 'prix provisoire',
		quantity: 'Quantité pour {name}',
		decrease: 'Diminuer la quantité de {name}',
		increase: 'Augmenter la quantité de {name}',
		recapTitle: 'Votre sélection',
		recapEmpty: 'Ajoutez des articles pour estimer un total indicatif.',
		totalLabel: 'Total indicatif',
		totalPartial: 'Total partiel, certains prix restent à confirmer.',
		indicativeNote: 'Total indicatif, devis définitif sur demande. TVA non applicable, art. 293 B du CGI.',
		provisionalNote: 'Prix provisoires, à titre indicatif.',
		deposit: 'Caution',
		depositForthcoming: 'montant à venir',
		depositTotal: 'Caution totale',
		depositTotalForthcoming: 'À venir',
		depositPending: '(+ à venir)',
		messageDeposit: 'Caution totale : {deposit}',
		termsTitle: 'Conditions de location',
		termsLimit: 'La location de matériel est prévue pour 100 personnes maximum.',
		termsReturn: 'Pas besoin de laver : la vaisselle et les verres se rendent sales. Merci simplement de vider les verres, de débarrasser la vaisselle de tout reste alimentaire et de secouer le linge avant de le rendre.',
		termsText: 'Casse, perte, caution et conditions de retour du matériel : voir l’',
		termsLink: 'article « Casse, perte et caution » des CGV',
		requestQuote: 'Demander un devis',
		teaserKicker: 'En complément',
		teaserTitle: 'Location de matériel',
		teaserText: 'Mange-debout, housses, nappes, vaisselle… Composez une sélection et obtenez un total indicatif.',
		teaserCta: 'Voir la location',
		messageIntro: 'Bonjour,\n\nJe souhaiterais un devis pour la location du matériel suivant :',
		messageTotal: 'Total indicatif : {total}',
		messageFooter: 'Devis définitif sur demande.',
	},
	notFound: {
		title: 'Page introuvable',
		text: "La page que vous recherchez n'existe pas ou a été déplacée.",
		backHome: "Retour à l'accueil",
	},
	mobileBar: {
		call: 'Appeler',
		contact: 'Contact',
		callAria: 'Appeler Les P\'tits Plats de Nonor',
		contactAria: 'Aller à la page contact',
		navAria: 'Actions rapides',
	},
};

const en: UiStrings = {
	skipLink: 'Skip to main content',
	defaultTitle: "Les P'tits Plats de Nonor — Event Catering",
	homeTitle: "Homemade caterer near Armentières | Les P'tits Plats de Nonor",
	homeDescription:
		'Breakfast delivery, aperitif boards, party menus and weddings, all homemade by Éléonore Lemaire. Delivery around Armentières and the Lille area, free quotes.',
	defaultDescription:
		'Event catering, home delivery and bespoke menus. Breakfast delivery, cheese boards, party menus and weddings by Éléonore Lemaire.',
	nav: {
		home: 'Home',
		prestations: 'What we cook',
		events: 'Your events',
		about: 'About',
		realisations: 'Our work',
		location: 'Rental',
		zone: 'Delivery area',
		contact: 'Contact',
		cta: 'Get a quote',
		closeMenu: 'Close menu',
	},
	header: {
		logoAria: "Les P'tits Plats de Nonor — Home",
		navAria: 'Main navigation',
		openMenu: 'Open menu',
		switchLanguage: 'Switch language',
	},
	footer: {
		tagline: 'Event catering & home-delivered meals',
		navigation: 'Navigation',
		prestations: 'Services',
		contact: 'Contact',
		requestQuote: 'Request a quote',
		leaveGoogleReview: 'Leave a Google review',
		legalAria: 'Legal information',
		manageCookies: 'Manage cookies',
		rights: 'All rights reserved',
		developedBy: 'Website by',
	},
	legal: {
		lastUpdated: 'Last updated:',
		links: {
			mentions: 'Legal notice',
			privacy: 'Privacy policy',
			cgv: 'Terms of sale',
			cgu: 'Terms of use',
		},
	},
	cookies: {
		title: 'Cookie settings',
		desc: 'This site uses essential cookies and, with your consent, analytics cookies. You can accept, reject or customise your choices.',
		learnMore: 'Read our privacy policy',
		acceptAll: 'Accept all',
		rejectAll: 'Reject all',
		customize: 'Customise',
		preferencesTitle: 'Cookie preferences',
		preferencesIntro:
			'Choose which cookie categories you allow. Essential cookies are required for the site to work properly.',
		essentialTitle: 'Essential cookies',
		essentialBadge: 'Always active',
		essentialDesc:
			'Required for the site to function (cookie preferences, security). They cannot be disabled.',
		analyticsTitle: 'Analytics cookies',
		analyticsToggle: 'Enable analytics cookies',
		analyticsDesc:
			'Help us measure site traffic and improve content (e.g. Google Analytics). Only set with your consent.',
		save: 'Save my choices',
	},
	common: {
		requestQuote: 'Request a quote',
		learnMore: 'Learn more',
		contactUs: 'Contact us',
		deliveryZone: 'Delivery area',
		whatWeOffer: 'What we offer',
		otherPrestations: 'Our other services',
		discoverAlso: 'Discover also',
	},
	home: {
		heroEyebrow: 'Event catering',
		heroTitle: "Les P'tits Plats de Nonor",
		heroTitleLine1: "Les P'tits Plats",
		heroTitleLine2: 'de Nonor',
		heroByline: 'By Eléonore LEMAIRE',
		heroSubtitle:
			'Artisan cuisine, quality ingredients and attentive service to make your most precious moments unforgettable.',
		heroSlogan: 'Your event, our passion',
		heroBadgeLine1: 'Homemade',
		heroBadgeLine2: '100% artisanal',
		discoverPrestations: 'Discover our services',
		aboutSubtitle: 'About us',
		aboutTitle: 'The art of hospitality',
		aboutP1:
			"Welcome to <strong>Les P'tits Plats de Nonor</strong>, your event caterer driven by <strong>Éléonore Lemaire</strong>'s passion. Every dish is prepared with care, using fresh, seasonal ingredients.",
		aboutP2:
			'Whether you need breakfast delivery, a cheese board for friends, a full party menu or an unforgettable wedding, we bring our expertise to your events.',
		prestationsSubtitle: 'What we offer',
		prestationsTitle: 'Our services',
		viewAllPrestations: 'View all our services',
		valuesSubtitle: 'Our commitments',
		valuesTitle: 'Why choose us?',
		valueFresh: 'Fresh ingredients',
		valueFreshDesc: 'Carefully selected produce, favouring local and seasonal suppliers.',
		valueHomemade: 'Homemade',
		valueHomemadeDesc: 'Every recipe is crafted by hand, with the same care as for our own table.',
		valueDelivery: 'Home delivery',
		valueDeliveryDesc: 'Your dishes delivered to your door, ready to enjoy — stress-free.',
		valueCustom: 'Tailor-made',
		valueCustomDesc: 'Every event is unique: we adapt our menus to your tastes and budget.',
		trustBarAria: 'Our strengths',
		trustBar: {
			experienceTitle: 'Over 10 years',
			experienceDesc: 'of experience',
			experienceAlt: 'Over 10 years of experience',
			homemadeTitle: 'Homemade',
			homemadeDesc: '100% artisanal',
			homemadeAlt: 'Homemade, 100% artisanal',
			freshTitle: 'Fresh produce',
			freshDesc: 'local & seasonal',
			freshAlt: 'Fresh produce, local and seasonal',
			zoneTitle: 'Service area',
			zoneDesc: 'Armentières & surrounds',
			zoneAlt: 'Service area: Armentières and surrounds',
		},
		ctaTitle: 'Planning an event?',
		ctaText: 'Contact us for a free, personalised quote.',
		heroImageAlt: "Catering buffet with verrines, mini burgers and canapés by Les P'tits Plats de Nonor",
	},
	prestationsPage: {
		subtitle: 'Event catering',
		title: 'Our services',
		intro:
			'Menus tailored to every occasion, carefully prepared and delivered to your home or event venue.',
		seoTitle: 'Caterer near Armentières: breakfasts, boards, party menus and weddings',
		seoDescription:
			'Breakfast delivery, cheese boards, party menus and wedding catering around Armentières and Lille. Free quote.',
		learnMore: 'Learn more',
		ctaTitle: 'Got an idea in mind?',
		ctaText: "Let's talk about your project — every request is handled with care.",
	},
	prestationDetail: {
		whatWeOffer: 'What we offer',
	},
	zonePage: {
		subtitle: 'Where do we operate?',
		title: 'Delivery & service area',
		intro:
			'Based in La Chapelle-d\'Armentières, we deliver breakfasts, cheese boards and meals within a 15 km radius, and cater weddings and large events within 65 km.',
		seoTitle: 'Catering delivery area around Armentières',
		seoDescription:
			'Homemade caterer based in La Chapelle-d\'Armentières: delivery within 15 km (Armentières, Lille and surrounds) and weddings up to 65 km. Check your town.',
		mapNote: 'Click on the map to enable scroll zoom.',
		deliveryTitle: 'Home delivery',
		deliveryDesc:
			'Breakfast, cheese boards and full menus delivered to your home or venue within a {radius} km radius of our base.',
		weddingTitle: 'Weddings & events on-site',
		weddingDesc:
			'Full catering service for weddings, celebrations and events within a {radius} km radius of La Chapelle-d\'Armentières.',
		departmentsTitle: 'Departments covered (weddings & events)',
		deliveryCitiesTitle: 'Delivery towns (15 km)',
		weddingCitiesTitle: 'Key towns — weddings (65 km)',
		weddingSpotlightLead: 'Among the towns we serve:',
		citiesCount: '{count} towns within a {radius} km radius',
		citiesNote:
			'List not exhaustive — use the checker below to confirm your town. Neighbouring towns considered on request.',
		checkerTitle: 'Check your town',
		baseSuffix: '(base)',
		mapAria: 'Delivery and service area map',
		mapCenterLabel: "Base — Les P'tits Plats de Nonor",
		mapLegendDelivery: '15 km — breakfasts & meals',
		mapLegendWedding: '65 km — weddings & events',
	},
	contactPage: {
		subtitle: "Let's talk about your project",
		title: 'Contact',
		intro:
			'Planning an event? Fill in the form below and we will get back to you as soon as possible.',
		seoTitle: 'Contact the caterer in La Chapelle-d\'Armentières',
		seoDescription:
			'Request a free quote from Éléonore Lemaire, homemade caterer in La Chapelle-d\'Armentières, for your receptions, weddings and deliveries.',
		role: "Les P'tits Plats de Nonor",
		desc: 'Event catering, home delivery and event planning. Every request is carefully reviewed to offer you a bespoke proposal.',
		phone: 'Phone',
		email: 'Email',
		prestationsLabel: 'Services',
		prestationsList: 'Breakfast · Cheese boards · Party menus · Weddings · Equipment rental',
		zoneLabel: 'Area',
		zoneValue: 'Home delivery & on-site events',
		leaveGoogleReview: 'Leave a Google review',
		formName: 'Full name *',
		formEmail: 'Email *',
		formPhone: 'Phone',
		formPrestation: 'Type of service *',
		formPrestationPlaceholder: 'Select a service',
		formDate: 'Event date',
		formGuests: 'Number of guests',
		formMessage: 'Your message *',
		formSubmit: 'Send my request',
		formNamePlaceholder: 'Your name',
		formEmailPlaceholder: 'your@email.com',
		formPhonePlaceholder: '+33 6 00 00 00 00',
		formGuestsPlaceholder: 'E.g. 20',
		formMessagePlaceholder: 'Describe your project, preferences, dietary requirements...',
		formOptions: {
			breakfast: 'Breakfast delivery',
			cheeseBoards: 'Cheese boards',
			partyMenus: 'Party / festive menus',
			wedding: 'Wedding',
			rental: 'Equipment rental',
			other: 'Other',
		},
	},
	locationPage: {
		subtitle: 'For your receptions',
		title: 'Equipment rental',
		intro:
			'To accompany a buffet, cocktail reception or meal, Éléonore can also provide event equipment for hire. Build your selection below: the total shown is indicative, and a firm quote will be sent on request.',
		seoDescription:
			'Event equipment hire near Armentières: cocktail tables, chair covers, tablecloths, napkins, glasses, plates and cutlery. Indicative quote calculator with provisional prices.',
		banner: 'Provisional prices, for guidance only',
		priceForthcoming: 'price to come',
		provisionalPrice: 'provisional price',
		quantity: 'Quantity for {name}',
		decrease: 'Decrease quantity of {name}',
		increase: 'Increase quantity of {name}',
		recapTitle: 'Your selection',
		recapEmpty: 'Add items to estimate an indicative total.',
		totalLabel: 'Indicative total',
		totalPartial: 'Partial total; some prices still need confirming.',
		indicativeNote: 'Indicative total, final quote on request. TVA non applicable, art. 293 B du CGI.',
		provisionalNote: 'Provisional prices, for guidance only.',
		deposit: 'Deposit',
		depositForthcoming: 'amount to be confirmed',
		depositTotal: 'Total deposit',
		depositTotalForthcoming: 'To be confirmed',
		depositPending: '(+ to be confirmed)',
		messageDeposit: 'Total deposit: {deposit}',
		termsTitle: 'Rental conditions',
		termsLimit: 'Equipment rental is intended for a maximum of 100 guests.',
		termsReturn: 'No need to wash: tableware and glasses are returned dirty. Please simply empty the glasses, clear the tableware of any food leftovers and shake out the linen before returning it.',
		termsText: 'Breakage, loss, deposit and return conditions for the equipment: see ',
		termsLink: 'the “Breakage, loss and deposit” section of the terms of sale',
		requestQuote: 'Request a quote',
		teaserKicker: 'In addition',
		teaserTitle: 'Equipment rental',
		teaserText: 'Cocktail tables, covers, tablecloths, tableware… Build a selection and get an indicative total.',
		teaserCta: 'View rental catalogue',
		messageIntro: 'Hello,\n\nI would like a quote for the following hired equipment:',
		messageTotal: 'Indicative total: {total}',
		messageFooter: 'Final quote on request.',
	},
	notFound: {
		title: 'Page not found',
		text: 'The page you are looking for does not exist or has been moved.',
		backHome: 'Back to home',
	},
	mobileBar: {
		call: 'Call',
		contact: 'Contact',
		callAria: 'Call Les P\'tits Plats de Nonor',
		contactAria: 'Go to contact page',
		navAria: 'Quick actions',
	},
};

const translations: Record<Locale, UiStrings> = { fr, en };

export function getUi(locale: Locale): UiStrings {
	return translations[locale];
}

/**
 * Navigation principale. Les entrées « Vos événements », « À propos » et
 * « Nos réalisations » pointent vers les sections de la page d'accueil.
 * `withRealisations` est faux tant que la galerie n'a pas assez de photos.
 */
export function getNavLinks(locale: Locale, options: { withRealisations?: boolean } = {}) {
	const ui = getUi(locale);
	const home = getRoutePath('home', locale);
	const links = [
		{ href: home, label: ui.nav.home },
		{ href: getRoutePath('prestations', locale), label: ui.nav.prestations },
		{ href: getRoutePath('carte-annuelle', locale), label: locale === 'fr' ? 'Carte annuelle' : 'Annual menu' },
		{ href: getRoutePath('location-materiel', locale), label: ui.nav.location },
		{ href: `${home}#evenements`, label: ui.nav.events },
		{ href: `${home}#nonor`, label: ui.nav.about },
	];
	if (options.withRealisations) {
		links.push({ href: `${home}#realisations`, label: ui.nav.realisations });
	}
	links.push({ href: getRoutePath('contact', locale), label: ui.nav.contact });
	return links;
}

/** Liens du pied de page (navigation complète, y compris la zone de livraison) */
export function getFooterNavLinks(locale: Locale) {
	const ui = getUi(locale);
	return [
		{ href: getRoutePath('home', locale), label: ui.nav.home },
		{ href: getRoutePath('prestations', locale), label: ui.nav.prestations },
		{ href: getRoutePath('location-materiel', locale), label: locale === 'fr' ? 'Location de matériel' : 'Equipment rental' },
		{ href: getRoutePath('carte-annuelle', locale), label: locale === 'fr' ? 'Carte annuelle' : 'Annual menu' },
		{ href: getRoutePath('carte-fin-annee', locale), label: locale === 'fr' ? "Carte de fin d'année" : 'Year-end menu' },
		{ href: getRoutePath('zone', locale), label: ui.nav.zone },
		{ href: getRoutePath('contact', locale), label: ui.nav.contact },
	];
}

export function getLegalLinks(locale: Locale) {
	const ui = getUi(locale);
	return [
		{ href: getRoutePath('mentions-legales', locale), label: ui.legal.links.mentions },
		{ href: getRoutePath('politique-de-confidentialite', locale), label: ui.legal.links.privacy },
		{ href: getRoutePath('cgv', locale), label: ui.legal.links.cgv },
		{ href: getRoutePath('cgu', locale), label: ui.legal.links.cgu },
	];
}

export function getFooterPrestationLinks(locale: Locale) {
	const ui = getUi(locale);
	const slugs = [
		{ route: 'prestation-petit-dejeuner' as const, label: locale === 'fr' ? 'Petit déjeuner' : 'Breakfast' },
		{ route: 'prestation-planches' as const, label: locale === 'fr' ? 'Planches apéritives' : 'Cheese boards' },
		{ route: 'prestation-menus' as const, label: locale === 'fr' ? 'Menus de fête' : 'Party menus' },
		{ route: 'prestation-mariage' as const, label: locale === 'fr' ? 'Mariages' : 'Weddings' },
	];
	return slugs.map(({ route, label }) => ({
		href: getRoutePath(route, locale),
		label,
	}));
}
