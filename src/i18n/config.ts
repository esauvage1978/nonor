export const defaultLocale = 'fr' as const;
export const locales = ['fr', 'en'] as const;
export type Locale = (typeof locales)[number];

export const localeLabels: Record<Locale, string> = {
	fr: 'FR',
	en: 'EN',
};

export const htmlLang: Record<Locale, string> = {
	fr: 'fr',
	en: 'en',
};
