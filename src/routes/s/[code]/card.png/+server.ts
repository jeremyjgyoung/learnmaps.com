// The picture a challenge link shows: the score to beat, over the map.
import { error, redirect } from '@sveltejs/kit';
import { ALL_GAMES } from '#lib/games/registry.ts';
import { drawCard, png } from '#lib/server/card.ts';
import { useEnglish } from '#lib/server/english.ts';
import { scoreCard, shareImageFor } from '#lib/share.ts';
import { decodeShare } from '#lib/sharecode.ts';
import type { RequestHandler } from './$types';

export const prerender = false;

const YEAR = 365 * 86_400;

export const GET: RequestHandler = async ({ params }) => {
	const shared = decodeShare(params.code);
	if (!shared) error(404, 'No such challenge');
	let image: Uint8Array;
	try {
		useEnglish();
		image = await drawCard(scoreCard(shared));
	} catch (err) {
		console.error('[card] score', err);
		// The game's own picture will do.
		const game = ALL_GAMES.find((g) => g.id === shared.game);
		redirect(302, shareImageFor(game?.path ?? '/'));
	}
	return png(image, YEAR);
};
