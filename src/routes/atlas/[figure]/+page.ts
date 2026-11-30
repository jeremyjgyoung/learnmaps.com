import { error } from '@sveltejs/kit';
import { LAYER, LAYERS } from '#lib/data/layers.ts';
import type { PageLoad } from './$types';

// One page for each figure the map can show: all of them are prerendered.
export const entries = () => LAYERS.map((l) => ({ figure: l.id }));

export const load: PageLoad = ({ params }) => {
	if (!Object.hasOwn(LAYER, params.figure)) error(404, 'No such figure');
	return { figure: params.figure };
};
