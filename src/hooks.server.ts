// At runtime this hook sees only the requests that are not a file: /api/* and the
// challenge pages under /s/*. Every other page is a static file and never reaches it.
// Better Auth answers its own addresses (/api/auth/*) from here.
//
// When the site is built it sees every page, and writes on each the language it is in:
// the address says which (/es/play), and src/app.html has the two blanks to fill.

import { building } from '$app/env';
import type { Handle } from '@sveltejs/kit/hooks';
import { svelteKitHandler } from 'better-auth/svelte-kit';
import { loadLanguage, use } from '#lib/i18n/index.ts';
import { localeOf, split } from '#lib/i18n/locales.ts';
import { getAuth } from '#lib/server/auth.ts';

export const handle: Handle = async ({ event, resolve }) => {
	const { code } = split(event.url.pathname);
	const { tag, dir } = localeOf(code);
	// In use before the page asks for what it needs. The layout puts it in use again as it
	// starts to draw, because two requests can be in hand at once and drawing is not
	// interrupted.
	use(code, await loadLanguage(code));
	const inLanguage: typeof resolve = (it, options) =>
		resolve(it, {
			...options,
			transformPageChunk: ({ html }) => html.replace('%lang%', tag).replace('%dir%', dir)
		});

	const auth = building ? null : getAuth();
	if (!auth) return inLanguage(event);
	return svelteKitHandler({ event, resolve: inLanguage, auth, building });
};
