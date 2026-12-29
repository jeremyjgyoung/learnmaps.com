// The quiz on the states first lived here. Every land's quiz is now at /<land>/quiz, so
// the old address goes there, in the language it was asked for in.
import { redirect } from '@sveltejs/kit';
import { resolve } from '$app/paths';
import { inLocale, split } from '#lib/i18n/locales.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ url }) =>
	redirect(308, inLocale(resolve('/[land]/quiz', { land: 'usa' }), split(url.pathname).code));
