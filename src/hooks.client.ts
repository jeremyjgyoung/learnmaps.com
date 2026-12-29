// Runs once in the browser, before the first page is drawn and before any page asks for
// what it needs. The language is in the address, and a page keeps its language until it
// is loaded again, so its words are put in use here and are in use for all that follows.

import type { ClientInit } from '@sveltejs/kit/hooks';
import { loadLanguage, use } from '#lib/i18n/index.ts';
import { split } from '#lib/i18n/locales.ts';

export const init: ClientInit = async () => {
	const { code } = split(location.pathname);
	use(code, await loadLanguage(code));
};
