type Locale = 'fr' | 'en';

type Bilingual = { fr: string; en: string };

export type SimulatorArticle = {
	id: string;
	nom: Bilingual;
	unite: Bilingual;
	prix: number | null;
	prixProvisoire: boolean;
	quantiteMax: number | null;
	tarifNote?: Bilingual;
	/** Absente = pas de caution ; null = montant à venir */
	caution?: number | null;
};

type Copy = {
	priceForthcoming: string;
	provisionalPrice: string;
	empty: string;
	totalPartial: string;
	indicativeNote: string;
	provisionalNote: string;
	messageIntro: string;
	messageTotal: string;
	messageFooter: string;
	depositTotalForthcoming: string;
	depositPending: string;
	messageDeposit: string;
	decrease: string;
	increase: string;
};

const HARD_MAX = 100;

function formatPrice(value: number, locale: Locale): string {
	return new Intl.NumberFormat(locale === 'fr' ? 'fr-FR' : 'en-GB', {
		style: 'currency',
		currency: 'EUR',
	}).format(value);
}

function clampQty(value: number, max: number | null): number {
	const cap = max && max > 0 ? Math.min(max, HARD_MAX) : HARD_MAX;
	if (!Number.isFinite(value) || value < 0) return 0;
	return Math.min(Math.floor(value), cap);
}

function articleName(article: SimulatorArticle, locale: Locale): string {
	return article.nom[locale];
}

function buildMessage(
	locale: Locale,
	copy: Copy,
	lines: { article: SimulatorArticle; qty: number; lineTotal: number | null }[],
	total: number | null,
	partial: boolean,
	provisional: boolean,
	depositLabel: string | null = null,
): string {
	const intro = copy.messageIntro;
	const body = lines
		.map(({ article, qty, lineTotal }) => {
			const unit = article.unite[locale];
			const priceLabel =
				article.prix === null
					? copy.priceForthcoming
					: `${formatPrice(article.prix, locale)} / ${unit}${article.prixProvisoire ? ` (${copy.provisionalPrice})` : ''}`;
			const sum = lineTotal === null ? copy.priceForthcoming : formatPrice(lineTotal, locale);
			const note = article.tarifNote?.[locale] ? ` (${article.tarifNote[locale]})` : '';
			return `• ${qty} × ${articleName(article, locale)} — ${priceLabel}${note} — ${sum}`;
		})
		.join('\n');
	const totalLine =
		total === null
			? copy.messageTotal.replace('{total}', '—')
			: copy.messageTotal.replace('{total}', formatPrice(total, locale));
	const notes = [
		partial ? copy.totalPartial : '',
		provisional ? copy.provisionalNote : '',
		copy.messageFooter,
	]
		.filter(Boolean)
		.join(' ');
	const depositLine = depositLabel ? `\n${copy.messageDeposit.replace('{deposit}', depositLabel)}` : '';
	return `${intro}\n\n${body}\n\n${totalLine}${depositLine}\n${notes}`;
}

function init(): void {
	const root = document.querySelector<HTMLElement>('[data-location-sim]');
	if (!root) return;

	const locale: Locale = root.dataset.locale === 'en' ? 'en' : 'fr';
	const contactPath = root.dataset.contactPath ?? (locale === 'en' ? '/en/contact/' : '/contact/');
	const catalogNode = root.querySelector<HTMLScriptElement>('[data-catalog]');
	const copyNode = root.querySelector<HTMLScriptElement>('[data-copy]');
	if (!catalogNode?.textContent || !copyNode?.textContent) return;

	const catalog = JSON.parse(catalogNode.textContent) as SimulatorArticle[];
	const copy = JSON.parse(copyNode.textContent) as Copy;
	const byId = new Map(catalog.map((article) => [article.id, article]));

	const recapList = root.querySelector<HTMLElement>('[data-recap-list]');
	const recapEmpty = root.querySelector<HTMLElement>('[data-recap-empty]');
	const totalValue = root.querySelector<HTMLElement>('[data-total-value]');
	const totalNotes = root.querySelector<HTMLElement>('[data-total-notes]');
	const quoteLinks = root.querySelectorAll<HTMLAnchorElement>('[data-quote-link]');
	const sticky = root.querySelector<HTMLElement>('[data-sticky-total]');
	const stickyValue = root.querySelector<HTMLElement>('[data-sticky-value]');
	const depositRow = root.querySelector<HTMLElement>('[data-deposit-row]');
	const depositValue = root.querySelector<HTMLElement>('[data-deposit-value]');

	function currentQty(id: string): number {
		const input = root.querySelector<HTMLInputElement>(`[data-qty="${id}"]`);
		const article = byId.get(id);
		return clampQty(Number(input?.value ?? 0), article?.quantiteMax ?? null);
	}

	function setQty(id: string, qty: number): void {
		const article = byId.get(id);
		if (!article) return;
		const next = clampQty(qty, article.quantiteMax);
		const input = root.querySelector<HTMLInputElement>(`[data-qty="${id}"]`);
		if (input) input.value = String(next);
		const card = root.querySelector<HTMLElement>(`[data-article="${id}"]`);
		card?.classList.toggle('is-selected', next > 0);
		const dec = root.querySelector<HTMLButtonElement>(`[data-dec="${id}"]`);
		if (dec) dec.disabled = next <= 0;
		const inc = root.querySelector<HTMLButtonElement>(`[data-inc="${id}"]`);
		if (inc) {
			const cap = article.quantiteMax && article.quantiteMax > 0 ? Math.min(article.quantiteMax, HARD_MAX) : HARD_MAX;
			inc.disabled = next >= cap;
		}
	}

	function render(): void {
		const lines: { article: SimulatorArticle; qty: number; lineTotal: number | null }[] = [];
		for (const article of catalog) {
			const qty = currentQty(article.id);
			if (qty <= 0) continue;
			lines.push({
				article,
				qty,
				lineTotal: article.prix === null ? null : article.prix * qty,
			});
		}

		const priced = lines.filter((line) => line.lineTotal !== null);
		const unpriced = lines.filter((line) => line.lineTotal === null);
		const total = priced.length ? priced.reduce((sum, line) => sum + (line.lineTotal ?? 0), 0) : null;
		const partial = lines.length > 0 && unpriced.length > 0 && priced.length > 0;
		const nonePriced = lines.length > 0 && priced.length === 0;
		const provisional = lines.some((line) => line.article.prixProvisoire && line.article.prix !== null);
		const displayTotal = nonePriced || lines.length === 0 ? null : total;

		// Cumul des cautions : quantité × caution chiffrée, « à venir » si une caution n'est pas encore fixée.
		const withDeposit = lines.filter((line) => line.article.caution !== undefined);
		const knownDeposit = withDeposit.filter((line) => typeof line.article.caution === 'number');
		const pendingDeposit = withDeposit.length > knownDeposit.length;
		const depositSum = knownDeposit.reduce((sum, line) => sum + (line.article.caution as number) * line.qty, 0);
		const depositLabel =
			withDeposit.length === 0
				? null
				: knownDeposit.length === 0
					? copy.depositTotalForthcoming
					: `${formatPrice(depositSum, locale)}${pendingDeposit ? ` ${copy.depositPending}` : ''}`;
		if (depositRow) depositRow.hidden = depositLabel === null;
		if (depositValue) depositValue.textContent = depositLabel ?? '—';

		if (recapList && recapEmpty) {
			recapEmpty.hidden = lines.length > 0;
			recapList.replaceChildren();
			for (const line of lines) {
				const item = document.createElement('li');
				item.className = 'loc-recap__item';
				const name = document.createElement('span');
				name.className = 'loc-recap__name';
				name.textContent = `${line.qty} × ${articleName(line.article, locale)}`;
				const price = document.createElement('span');
				price.className = 'loc-recap__price';
				price.textContent =
					line.lineTotal === null ? copy.priceForthcoming : formatPrice(line.lineTotal, locale);
				item.append(name, price);
				recapList.append(item);
			}
		}

		if (totalValue) {
			totalValue.textContent = displayTotal === null ? '—' : formatPrice(displayTotal, locale);
		}

		if (totalNotes) {
			const notes: string[] = [];
			if (partial) notes.push(copy.totalPartial);
			if (provisional) notes.push(copy.provisionalNote);
			if (lines.length > 0) notes.push(copy.indicativeNote);
			totalNotes.textContent = notes.join(' ');
		}

		const href =
			lines.length === 0
				? `${contactPath}?prestation=location-materiel#formulaire`
				: (() => {
						const params = new URLSearchParams();
						params.set('prestation', 'location-materiel');
						params.set(
							'message',
							buildMessage(locale, copy, lines, displayTotal, partial || nonePriced, provisional, depositLabel),
						);
						return `${contactPath}?${params.toString()}#formulaire`;
					})();
		quoteLinks.forEach((link) => {
			link.href = href;
		});

		if (sticky) {
			sticky.hidden = lines.length === 0;
			if (stickyValue) stickyValue.textContent = displayTotal === null ? '—' : formatPrice(displayTotal, locale);
		}
	}

	root.addEventListener('click', (event) => {
		const target = event.target as HTMLElement | null;
		const inc = target?.closest<HTMLElement>('[data-inc]');
		const dec = target?.closest<HTMLElement>('[data-dec]');
		const id = inc?.getAttribute('data-inc') ?? dec?.getAttribute('data-dec');
		if (!id) return;
		event.preventDefault();
		setQty(id, currentQty(id) + (inc ? 1 : -1));
		render();
	});

	root.addEventListener('input', (event) => {
		const input = (event.target as HTMLElement | null)?.closest<HTMLInputElement>('[data-qty]');
		if (!input) return;
		const id = input.getAttribute('data-qty');
		if (!id) return;
		setQty(id, Number(input.value));
		render();
	});

	for (const article of catalog) setQty(article.id, currentQty(article.id));
	render();
}

if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', init);
} else {
	init();
}
