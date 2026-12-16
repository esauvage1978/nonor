/**
 * Contenus administrables de la page d'accueil.
 * Chaque fichier JSON de src/content/ est validé ici au moment du build :
 * une faute de frappe (champ manquant, date invalide…) bloque le build
 * avec un message clair plutôt que de casser la page en ligne.
 * Guide d'édition pour Éléonore : ADMIN.md à la racine du projet.
 */
import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

/** Texte bilingue : { "fr": "…", "en": "…" } */
const t = z.object({ fr: z.string(), en: z.string() });
/** Texte bilingue facultatif (vide = non affiché) */
const tOpt = z.object({ fr: z.string().default(''), en: z.string().default('') }).optional();

const cta = z.object({
	label: t,
	/** Identifiant de route du site (ex. "contact", "prestation-menus") ou URL commençant par "/" ou "#" */
	route: z.string(),
	/** Pré-sélection du formulaire de contact (petit-dejeuner, planches, menus, mariage, autre) */
	prestation: z.string().optional(),
});

const sections = defineCollection({
	loader: file('src/content/accueil-sections.json'),
	schema: z.object({
		/** Identifiant technique de la section (ne pas modifier) */
		id: z.string(),
		visible: z.boolean().default(true),
		kicker: tOpt,
		title: tOpt,
		intro: tOpt,
	}),
});

const hero = defineCollection({
	loader: file('src/content/hero.json'),
	schema: z.object({
		id: z.string(),
		eyebrow: t,
		title: t,
		titleAccent: tOpt,
		subtitle: t,
		/** Nom du fichier dans src/assets/photos/ */
		photo: z.string(),
		photoAlt: t,
		primaryCta: cta,
		secondaryCta: cta,
		location: t,
	}),
});

const campagnes = defineCollection({
	loader: file('src/content/campagnes.json'),
	schema: z.object({
		id: z.string(),
		/** "publie" pour afficher, "brouillon" pour masquer */
		statut: z.enum(['publie', 'brouillon']),
		/** Plus le nombre est grand, plus la campagne est prioritaire */
		priorite: z.number().int().default(0),
		debut: z.coerce.date(),
		fin: z.coerce.date(),
		kicker: tOpt,
		title: t,
		titleAccent: tOpt,
		description: t,
		/** Points clés affichés en liste (dates limites, créneaux…) */
		points: z.array(t).default([]),
		/** Fichiers dans src/assets/campagnes/ (illustrations sans texte) */
		imageDesktop: z.string(),
		imageMobile: z.string(),
		cta: cta,
		ctaSecondaire: cta.optional(),
	}),
});

const univers = defineCollection({
	loader: file('src/content/univers.json'),
	schema: z.object({
		id: z.string(),
		visible: z.boolean().default(true),
		/** Prestation liée : petit-dejeuner, planches, menus, mariage */
		prestation: z.enum(['petit-dejeuner', 'planches', 'menus', 'mariage']),
		title: t,
		accroche: t,
		description: t,
		/** Photo réelle dans src/assets/photos/ (vide = illustration de remplacement) */
		photo: z.string().default(''),
		photoAlt: tOpt,
		/** Illustration de remplacement dans src/assets/illustrations/ (sans .svg) */
		illustration: z.string().default('cuillere'),
		/** Repère de prix réel (préciser sa source, ex. « carte de fin d'année 2026 ») ; vide = non affiché */
		tarifIndicatif: tOpt,
		/** Nombre de convives, à remplir seulement si confirmé (ex. "à partir de 10 personnes") */
		convives: tOpt,
		/** Tarif indicatif, à remplir seulement si confirmé (ex. "à partir de 12 € / pers.") */
		tarif: tOpt,
		cta: t,
	}),
});

const occasions = defineCollection({
	loader: file('src/content/occasions.json'),
	schema: z.object({
		id: z.string(),
		visible: z.boolean().default(true),
		label: t,
		hint: t,
		prestation: z.enum(['petit-dejeuner', 'planches', 'menus', 'mariage']),
	}),
});

const galerie = defineCollection({
	loader: file('src/content/galerie.json'),
	schema: z.object({
		id: z.string(),
		visible: z.boolean().default(true),
		photo: z.string(),
		alt: t,
		legende: tOpt,
		categorie: z.enum(['petit-dejeuner', 'aperitif', 'repas', 'evenement']),
		/** Grande vignette dans la mosaïque */
		grande: z.boolean().default(false),
	}),
});

const temoignages = defineCollection({
	loader: file('src/content/temoignages.json'),
	schema: z.object({
		id: z.string(),
		/** Uniquement de vrais avis clients, avec leur accord */
		visible: z.boolean().default(true),
		auteur: z.string(),
		/** Ex. "Mariage, juin 2026" */
		contexte: tOpt,
		texte: t,
		note: z.number().min(1).max(5).optional(),
		source: z.string().default(''),
	}),
});

const faq = defineCollection({
	loader: file('src/content/faq.json'),
	schema: z.object({
		id: z.string(),
		/** false tant que la réponse n'est pas confirmée par Éléonore */
		publie: z.boolean(),
		question: t,
		reponse: t,
	}),
});

const reglages = defineCollection({
	loader: file('src/content/reglages.json'),
	schema: z.object({
		id: z.string(),
		/** Lien vers la fiche Google (avis). Vide = pas de lien. */
		googleAvisUrl: z.string().default(''),
		/** Note moyenne Google réelle et nombre d'avis réels. Vides = non affichés. */
		googleNote: z.number().min(1).max(5).optional(),
		googleNombreAvis: z.number().int().optional(),
		/** Numéro WhatsApp Business au format international sans + (ex. 33612345678). Vide = pas de bouton. */
		whatsapp: z.string().default(''),
		instagram: z.string().default(''),
		facebook: z.string().default(''),
		/** Photo portrait d'Éléonore dans src/assets/photos/ (vide = médaillon logo) */
		/** La galerie s'affiche à partir de ce nombre de photos (évite de répéter les photos déjà visibles plus haut) */
		galerieMinPhotos: z.number().int().default(6),
		portrait: z.string().default(''),
		portraitAlt: tOpt,
	}),
});

/**
 * Cartes saisonnières (ex. carte de fin d'année) : contenu réel de la carte
 * papier de Nonor, affiché en HTML avec données structurées Menu.
 * Un prix laissé vide (null) n'est pas affiché.
 */
const tarif = z.object({ libelle: tOpt, prix: z.number().nullable() });
const cartes = defineCollection({
	loader: file('src/content/cartes.json'),
	schema: z.object({
		id: z.string(),
		publie: z.boolean().default(true),
		/** Dernier jour d'affichage ; après cette date la page reste en ligne avec un bandeau « carte terminée » */
		fin: z.coerce.date(),
		titre: t,
		intro: tOpt,
		dateLimites: z.array(z.object({ occasion: t, date: z.coerce.date() })),
		livraisons: z.array(z.object({ date: z.coerce.date(), horaires: z.string() })),
		reglement: t,
		modesPaiement: z.array(t),
		/** Image du flyer dans src/assets/cartes/ (vide = pas de téléchargement proposé) */
		flyer: z.string().default(''),
		flyerAlt: tOpt,
		sections: z.array(
			z.object({
				id: z.string(),
				titre: t,
				note: tOpt,
				/** Listes de choix (ex. accompagnements, sauces) */
				options: z.array(z.object({ titre: t, valeurs: z.array(t) })).default([]),
				items: z.array(
					z.object({
						nom: t,
						detail: tOpt,
						/** Ex. "le plateau", "par personne" */
						unite: tOpt,
						tarifs: z.array(tarif).default([]),
					}),
				),
			}),
		),
	}),
});

const locationIcons = z.enum(['table', 'armchair', 'tablecloth', 'napkin', 'wine', 'plate', 'utensils']);

/**
 * Catalogue de location de matériel (page /location-materiel/).
 * Un prix null s'affiche « prix à venir ». prixProvisoire: true ajoute la mention
 * « Prix provisoires, à titre indicatif » tant que les tarifs d'Éléonore ne sont pas confirmés.
 */
const location = defineCollection({
	loader: file('src/content/location.json'),
	schema: z.object({
		id: z.string(),
		ordre: z.number().int().default(0),
		categorie: t,
		nom: t,
		description: t,
		unite: t,
		/** Tarif à l'unité (TVA non applicable, art. 293 B du CGI) ; null = « prix à venir » */
		prix: z.number().nonnegative().nullable(),
		prixProvisoire: z.boolean().default(false),
		/**
		 * Caution de l'article (facultative) : absente = pas de caution ;
		 * null = caution demandée, montant à venir ; nombre = « Caution : XX € ».
		 */
		caution: z.number().nonnegative().nullable().optional(),
		/** Quantité maximale louable ; null = pas de plafond communiqué */
		quantiteMax: z.number().int().positive().nullable(),
		/** Nom de fichier dans src/assets/location/ ; vide = icône Lucide */
		image: z.string().default(''),
		/** Texte alternatif de la photo (bilingue) */
		imageAlt: tOpt,
		/** Tarif complémentaire affiché sous le prix (ex. tarif à la journée) */
		tarifNote: tOpt,
		icone: locationIcons,
	}),
});

export const collections = { sections, hero, campagnes, univers, occasions, galerie, temoignages, faq, reglages, cartes, location };
