// The Atlas used to open on a list of figures. That list is now the Showing menu on the
// map, so the old address goes to the map itself, in the language it was asked for in.
import { redirect } from '@sveltejs/kit';
import { resolve } from '$app/paths';
import { inLocale, split } from '#lib/i18n/locales.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ url }) =>
	redirect(308, inLocale(resolve('/'), split(url.pathname).code));
