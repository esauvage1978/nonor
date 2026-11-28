import type { ImageMetadata } from 'astro';

/**
 * Résout un nom de fichier saisi dans src/content/*.json vers l'image optimisée par Astro.
 * Éléonore dépose simplement sa photo dans le bon dossier et écrit son nom de fichier.
 */
const photos = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.{png,jpg,jpeg,webp,avif}', { eager: true });
const campagnes = import.meta.glob<{ default: ImageMetadata }>('../assets/campagnes/*.{png,jpg,jpeg,webp,avif}', { eager: true });
const illustrations = import.meta.glob<{ default: ImageMetadata }>('../assets/illustrations/*.{svg,png}', { eager: true });
const locationImages = import.meta.glob<{ default: ImageMetadata }>('../assets/location/*.{png,jpg,jpeg,webp,avif}', { eager: true });

function find(map: Record<string, { default: ImageMetadata }>, folder: string, name: string): ImageMetadata {
	const entry = Object.entries(map).find(([path]) => path.endsWith(`/${name}`));
	if (!entry) {
		throw new Error(
			`Image introuvable : "${name}" dans src/assets/${folder}/. Vérifiez le nom du fichier (avec son extension).`,
		);
	}
	return entry[1].default;
}

export const getPhoto = (name: string) => find(photos, 'photos', name);
export const getCampaignImage = (name: string) => find(campagnes, 'campagnes', name);
export const getIllustration = (name: string) =>
	find(illustrations, 'illustrations', name.includes('.') ? name : `${name}.svg`);
export const getLocationImage = (name: string) => find(locationImages, 'location', name);
