import { error } from '@sveltejs/kit';
import { isLand } from '#lib/data/lands/index.ts';
import { loadLand } from '#lib/lands.ts';
import type { LayoutLoad } from './$types';

// A land's table and its place on its sheet are fetched before any of its pages is
// drawn, so the pages and the map can read them as plain values.
export const load: LayoutLoad = async ({ params }) => {
	if (!isLand(params.land)) error(404, 'No such page');
	await loadLand(params.land);
};
