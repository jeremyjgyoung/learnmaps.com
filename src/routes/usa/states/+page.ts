// The quiz on the states first lived here. Every land's quiz is now at /<land>/quiz, so
// the old address goes there.
import { redirect } from '@sveltejs/kit';
import { resolve } from '$app/paths';
import type { PageLoad } from './$types';

export const load: PageLoad = () => redirect(308, resolve('/[land]/quiz', { land: 'usa' }));
