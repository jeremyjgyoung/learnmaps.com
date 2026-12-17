// The Atlas used to open on a list of figures. That list is now the Showing menu on the
// map, so the old address goes to the map itself.
import { redirect } from '@sveltejs/kit';
import { resolve } from '$app/paths';
import type { PageLoad } from './$types';

export const load: PageLoad = () => redirect(308, resolve('/'));
