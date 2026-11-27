import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

const CENTER = {
	name: "La Chapelle-d'Armentières",
	lat: 50.6736,
	lng: 2.9042,
};

const RADIUS_DELIVERY = 15;
const RADIUS_WEDDING = 65;

function haversineKm(lat1, lng1, lat2, lng2) {
	const R = 6371;
	const dLat = ((lat2 - lat1) * Math.PI) / 180;
	const dLng = ((lng2 - lng1) * Math.PI) / 180;
	const a =
		Math.sin(dLat / 2) ** 2 +
		Math.cos((lat1 * Math.PI) / 180) *
			Math.cos((lat2 * Math.PI) / 180) *
			Math.sin(dLng / 2) ** 2;
	return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

async function fetchDept(code) {
	const url = `https://geo.api.gouv.fr/communes?codeDepartement=${code}&fields=nom,centre,code&format=json&geometry=centre`;
	const res = await fetch(url);
	if (!res.ok) throw new Error(`Failed to fetch dept ${code}: ${res.status}`);
	return res.json();
}

function filterCommunes(communes, radiusKm) {
	return communes
		.map((c) => {
			const [lng, lat] = c.centre.coordinates;
			const dist = haversineKm(CENTER.lat, CENTER.lng, lat, lng);
			return {
				name: c.nom,
				lat: +lat.toFixed(4),
				lng: +lng.toFixed(4),
				dist,
				isCenter: c.nom === CENTER.name,
			};
		})
		.filter((c) => c.dist <= radiusKm)
		.sort((a, b) => a.name.localeCompare(b.name, 'fr'))
		.map(({ name, lat, lng, isCenter }) => ({
			name,
			lat,
			lng,
			...(isCenter ? { isCenter: true } : {}),
		}));
}

function formatCityArray(cities) {
	const lines = cities.map((city) => {
		const props = [`name: '${city.name.replace(/'/g, "\\'")}'`, `lat: ${city.lat}`, `lng: ${city.lng}`];
		if (city.isCenter) props.push('isCenter: true');
		return `\t{ ${props.join(', ')} },`;
	});
	return `[\n${lines.join('\n')}\n]`;
}

const depts = ['59', '62', '80', '02'];
const all = [];
for (const code of depts) {
	all.push(...(await fetchDept(code)));
}

const delivery = filterCommunes(all, RADIUS_DELIVERY);
const wedding = filterCommunes(all, RADIUS_WEDDING);

const content = `export const zoneCenter = {
\tname: "La Chapelle-d'Armentières",
\tnameEn: "La Chapelle-d'Armentières",
\tlat: ${CENTER.lat},
\tlng: ${CENTER.lng},
} as const;

export const zoneRadiusDeliveryKm = ${RADIUS_DELIVERY} as const;
export const zoneRadiusWeddingKm = ${RADIUS_WEDDING} as const;

/** Communes dans un rayon de ${RADIUS_DELIVERY} km — petits déjeuners, planches & repas */
export const zoneDeliveryCities = ${formatCityArray(delivery)} as const;

/** Communes dans un rayon de ${RADIUS_WEDDING} km — mariages & grands événements */
export const zoneWeddingCities = ${formatCityArray(wedding)} as const;

export const zoneDepartments = ['Nord (59)', 'Pas-de-Calais (62)', 'Somme (80)', 'Aisne (02)'] as const;
`;

writeFileSync(join(root, 'src/data/zone.ts'), content);
console.log(`zone.ts — livraison (${RADIUS_DELIVERY} km): ${delivery.length}, mariages (${RADIUS_WEDDING} km): ${wedding.length}`);
