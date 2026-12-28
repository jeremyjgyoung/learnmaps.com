import { error } from '@sveltejs/kit';
import { LAND, landsWith } from '#lib/data/lands/index.ts';
import type { PageLoad } from './$types';

// Only the lands this game suits have it.
export const entries = () => landsWith('capitals').map((l) => ({ land: l.id }));

export const load: PageLoad = ({ params }) => {
	if (!LAND[params.land]?.games.capitals) error(404, 'No such game');
};
