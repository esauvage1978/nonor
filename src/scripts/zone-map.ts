import L from 'leaflet';

interface ZoneCity {
	name: string;
	nameEn?: string;
	lat: number;
	lng: number;
	isCenter?: boolean;
}

export function initZoneMap(container: HTMLElement): void {
	const centerLat = Number(container.dataset.centerLat);
	const centerLng = Number(container.dataset.centerLng);
	const radiusDeliveryKm = Number(container.dataset.radiusDelivery);
	const radiusWeddingKm = Number(container.dataset.radiusWedding);
	const mapCenterLabel = container.dataset.centerLabel ?? '';
	const deliveryLegend = container.dataset.legendDelivery ?? '';
	const weddingLegend = container.dataset.legendWedding ?? '';

	if (
		Number.isNaN(centerLat) ||
		Number.isNaN(centerLng) ||
		Number.isNaN(radiusDeliveryKm) ||
		Number.isNaN(radiusWeddingKm)
	) {
		return;
	}

	const map = L.map(container, {
		scrollWheelZoom: false,
	}).setView([centerLat, centerLng], 10);

	L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
		attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
		maxZoom: 18,
	}).addTo(map);

	const weddingCircle = L.circle([centerLat, centerLng], {
		radius: radiusWeddingKm * 1000,
		color: '#5c3a1e',
		fillColor: '#c5a070',
		fillOpacity: 0.12,
		weight: 2,
		dashArray: '6 4',
	}).addTo(map);

	L.circle([centerLat, centerLng], {
		radius: radiusDeliveryKm * 1000,
		color: '#5c3a1e',
		fillColor: '#5c3a1e',
		fillOpacity: 0.18,
		weight: 2,
	}).addTo(map);

	L.circleMarker([centerLat, centerLng], {
		radius: 10,
		color: '#5c3a1e',
		fillColor: '#5c3a1e',
		fillOpacity: 0.95,
		weight: 2,
	})
		.addTo(map)
		.bindPopup(`<strong>${mapCenterLabel}</strong>`)
		.openPopup();

	map.fitBounds(weddingCircle.getBounds(), { padding: [40, 40] });

	const legend = L.control({ position: 'bottomright' });
	legend.onAdd = () => {
		const el = L.DomUtil.create('div', 'zone-map-legend');
		el.innerHTML = `
			<div class="zone-map-legend__item">
				<span class="zone-map-legend__swatch zone-map-legend__swatch--delivery"></span>
				<span>${deliveryLegend}</span>
			</div>
			<div class="zone-map-legend__item">
				<span class="zone-map-legend__swatch zone-map-legend__swatch--wedding"></span>
				<span>${weddingLegend}</span>
			</div>
		`;
		return el;
	};
	legend.addTo(map);

	map.on('click', () => {
		map.scrollWheelZoom.enable();
	});

	requestAnimationFrame(() => {
		map.invalidateSize();
	});
}
