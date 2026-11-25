import { error } from '@sveltejs/kit';
import { CONTINENTS, isContinent } from '#lib/data/countries.ts';
import type { PageLoad } from './$types';

// "world" plus the six continents: all seven quiz pages are prerendered.
export const entries = () => [{ scope: 'world' }, ...CONTINENTS.map((c) => ({ scope: c.id }))];

export const load: PageLoad = ({ params }) => {
	if (params.scope !== 'world' && !isContinent(params.scope)) error(404, 'No such quiz');
	return { scope: params.scope };
};
