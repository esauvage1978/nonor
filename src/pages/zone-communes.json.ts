import type { APIRoute } from 'astro';
import { zoneDeliveryCities, zoneWeddingCities } from '../data/zone';

/**
 * Liste des communes desservies, chargée à la demande par le vérificateur
 * de la page d'accueil (pas de poids supplémentaire au premier affichage).
 * d = livraison (15 km), w = mariages et événements (65 km).
 */
export const GET: APIRoute = () => {
	const d = [...new Set(zoneDeliveryCities.map((c) => c.name))].sort((a, b) => a.localeCompare(b, 'fr'));
	const w = [...new Set(zoneWeddingCities.map((c) => c.name))].sort((a, b) => a.localeCompare(b, 'fr'));
	return new Response(JSON.stringify({ d, w }), { headers: { 'Content-Type': 'application/json' } });
};
