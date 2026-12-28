// A challenge link: /s/<code>. The code holds a friend's score and the seed of the round
// they played (#lib/sharecode.ts), so this page needs no database. It is made on request
// so that its tags, which a link preview reads, can name the score.
import { error } from '@sveltejs/kit';
import { ALL_GAMES } from '#lib/games/registry.ts';
import { scoreWords } from '#lib/share.ts';
import { decodeShare } from '#lib/sharecode.ts';
import type { PageServerLoad } from './$types';

export const prerender = false;

export const load: PageServerLoad = ({ params, setHeaders }) => {
	const shared = decodeShare(params.code);
	const game = shared ? ALL_GAMES.find((g) => g.id === shared.game) : undefined;
	if (!shared || !game) error(404, 'That challenge link is not complete. Ask for it again.');
	// The same code always makes the same page.
	setHeaders({ 'cache-control': 'public, max-age=0, s-maxage=86400' });
	return {
		code: params.code,
		shared,
		game: { name: game.name, path: game.path, blurb: game.blurb },
		words: scoreWords(shared)
	};
};
