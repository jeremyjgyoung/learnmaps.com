// Links in the language of the page. `resolve` here takes what SvelteKit's own takes and
// gives the same address with the language's code first: in Spanish, resolve('/play') is
// "/es/play". Every link on the site goes through it, so a visitor stays in one language.

import { resolve as plain } from '$app/paths';
import { lang } from './index.ts';
import { inLocale } from './locales.ts';

export const resolve: typeof plain = (...args) => inLocale(plain(...args), lang().code) as never;
