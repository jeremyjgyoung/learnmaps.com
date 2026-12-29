import { loadLanguage } from '#lib/i18n/index.ts';
// Makes the names in the tables read in the language of the page, before any page reads one.
import '#lib/i18n/tables.ts';
import { split } from '#lib/i18n/locales.ts';
import type { LayoutLoad } from './$types';

// Every page is built to a static file; there is no server.
export const prerender = true;

// The language is the first part of the address (/es/play), and English has none. Its
// words are fetched before the page is drawn, and the layout puts them in use.
export const load: LayoutLoad = async ({ url }) => {
	const { code, path } = split(url.pathname);
	return { code, path, language: await loadLanguage(code) };
};
