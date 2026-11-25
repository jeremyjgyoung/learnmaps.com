import { error } from '@sveltejs/kit';
import { CONTINENTS, isContinent } from '#lib/data/countries.ts';
import type { PageLoad } from './$types';

// The six continent pages are known up front, so all of them are prerendered.
export const entries = () => CONTINENTS.map((c) => ({ continent: c.id }));

export const load: PageLoad = ({ params }) => {
	if (!isContinent(params.continent)) error(404, 'No such continent');
	return { continent: params.continent };
};
