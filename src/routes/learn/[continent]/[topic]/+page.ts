import { error } from '@sveltejs/kit';
import { FIGURE_TOPICS, figureTopic, isWhere, WHERES } from '#lib/learn.ts';
import type { PageLoad } from './$types';

// A lesson on each figure for the world and for every continent: all are known up
// front, so all of them are prerendered.
export const entries = () =>
	WHERES.flatMap((where) => FIGURE_TOPICS.map((t) => ({ continent: where, topic: t.id })));

export const load: PageLoad = ({ params }) => {
	if (!isWhere(params.continent) || !figureTopic(params.topic)) error(404, 'No such lesson');
	return { where: params.continent, topic: params.topic };
};
