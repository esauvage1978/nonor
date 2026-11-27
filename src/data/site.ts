export const site = {
	name: "Les P'tits Plats de Nonor",
	url: 'https://www.ptitsplatsdenonor.fr',
	owner: 'Éléonore Lemaire',
	legalForm: 'Entreprise individuelle',
	siret: '[SIRET à compléter]',
	rcs: '[Ville du RCS à compléter]',
	tva: '[N° TVA intracommunautaire à compléter]',
	address: '[Adresse postale à compléter]',
	email: 'lesptitsplatsdenonor59930@gmail.com',
	emailHref: 'mailto:lesptitsplatsdenonor59930@gmail.com',
	phone: '06 60 59 30 91',
	phoneHref: 'tel:+33660593091',
	activity: 'Traiteur événementiel, plats traiteur livrés à domicile, organisation événementielle',
	developer: {
		name: 'Emmanuel SAUVAGE',
		url: 'https://emmanuelsauvage.fr',
	},
	hosting: {
		name: '[Nom de l\'hébergeur à compléter]',
		address: '[Adresse de l\'hébergeur à compléter]',
		website: '[https://hebergeur.fr]',
	},
} as const;

export const legalLinks = [
	{ href: '/mentions-legales', label: 'Mentions légales' },
	{ href: '/politique-de-confidentialite', label: 'Politique de confidentialité' },
	{ href: '/cgv', label: 'CGV' },
	{ href: '/cgu', label: 'CGU' },
] as const;
