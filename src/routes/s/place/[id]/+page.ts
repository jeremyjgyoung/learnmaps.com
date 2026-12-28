// A link to one place: /s/place/japan. The Atlas shows a place at /?at=japan, but that
// is one page for every place, so its tags cannot name the place. This page can: there
// is one for each place, built ahead of time, and it sends the visitor on to the Atlas.
import { error } from '@sveltejs/kit';
import { COUNTRIES } from '#lib/data/countries.ts';
import { placeCard } from '#lib/share.ts';
import type { PageLoad } from './$types';

export const entries = () => COUNTRIES.map((c) => ({ id: c.id }));

export const load: PageLoad = ({ params }) => {
	const card = placeCard(params.id);
	if (!card) error(404, 'No such place');
	return { id: params.id, card };
};
