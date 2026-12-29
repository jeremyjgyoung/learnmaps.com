// The languages the site is written in, and where each one lives.
//
// English has the plain addresses (/play). Every other language has its code first
// (/es/play). The code is also the name of the language's folder beside this file.
// Keep this file free of imports: the service worker and the build read it too.

export type Locale = {
	/** Starts the address of its pages, and names its folder: "es". */
	code: string;
	/** What the language calls itself, for the picker: "Español". */
	name: string;
	/** What `Intl` formats numbers, plurals and lists by: "es", "pt-BR". */
	tag: string;
	/** Which way its lines run. */
	dir: 'ltr' | 'rtl';
	/** Its translation is not complete. It is in no picker and has no pages until it is. */
	soon?: true;
};

/** Every language the site is to have, in the order of how many people speak each. */
export const PLANNED = [
	{ code: 'en', name: 'English', tag: 'en-GB', dir: 'ltr' },
	{ code: 'zh', name: '中文', tag: 'zh-Hans', dir: 'ltr', soon: true },
	{ code: 'hi', name: 'हिन्दी', tag: 'hi', dir: 'ltr' },
	{ code: 'es', name: 'Español', tag: 'es', dir: 'ltr', soon: true },
	{ code: 'ar', name: 'العربية', tag: 'ar-u-nu-latn', dir: 'rtl', soon: true },
	{ code: 'fr', name: 'Français', tag: 'fr', dir: 'ltr', soon: true },
	{ code: 'bn', name: 'বাংলা', tag: 'bn', dir: 'ltr', soon: true },
	{ code: 'pt', name: 'Português', tag: 'pt-BR', dir: 'ltr', soon: true },
	{ code: 'ru', name: 'Русский', tag: 'ru', dir: 'ltr', soon: true },
	{ code: 'id', name: 'Bahasa Indonesia', tag: 'id', dir: 'ltr' },
	{ code: 'ur', name: 'اردو', tag: 'ur', dir: 'rtl', soon: true },
	{ code: 'de', name: 'Deutsch', tag: 'de', dir: 'ltr', soon: true },
	{ code: 'ja', name: '日本語', tag: 'ja', dir: 'ltr' }
] as const satisfies readonly Locale[];

export type LocaleCode = (typeof PLANNED)[number]['code'];

/** The languages the site has now, in the order the picker lists them. */
export const LOCALES: readonly (Locale & { code: LocaleCode })[] = PLANNED.filter(
	(l: Locale) => !l.soon
);

/** The language of the plain addresses, and the one every other is translated from. */
export const SOURCE: LocaleCode = 'en';

const BY_CODE: Record<string, Locale> = Object.fromEntries(PLANNED.map((l) => [l.code, l]));

/**
 * What search engines are told a page's language is. It is the language alone, so that
 * the English page is for every reader of English and not only for those in Britain;
 * Chinese also says which of its two scripts the page is in.
 */
export function hreflang(locale: Locale): string {
	return locale.code === 'zh' ? locale.tag : locale.code;
}

export function localeOf(code: string): Locale {
	return BY_CODE[code] ?? BY_CODE[SOURCE];
}

/**
 * Splits an address into its language and the page it is in every language:
 * "/es/play/flags" is Spanish and "/play/flags"; "/play/flags" is English and itself.
 */
export function split(pathname: string): { code: LocaleCode; path: string } {
	const [, first, ...rest] = pathname.split('/');
	if (first !== SOURCE && LOCALES.some((l) => l.code === first)) {
		return { code: first as LocaleCode, path: `/${rest.join('/')}` };
	}
	return { code: SOURCE, path: pathname };
}

/**
 * The address of a page in a language: "/play" in Spanish is "/es/play", and the home
 * page is "/es". A query or a hash stays where it is.
 */
export function inLocale(path: string, code: string): string {
	if (code === SOURCE) return path;
	return path === '/' || /^\/[?#]/.test(path) ? `/${code}${path.slice(1)}` : `/${code}${path}`;
}
