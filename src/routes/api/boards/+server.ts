// GET /api/boards: a leaderboard. ?board=today&day=2026-12-28, ?board=streaks, or
// ?board=game&game=flags&span=week (or span=all).
//
// The board itself is the same for everyone, so Vercel's network keeps it for a minute
// and most askers never reach this code. With `me=1` a signed-in browser also gets its
// own line, and that answer is kept by nobody.

import { error, json } from '@sveltejs/kit';
import type { BoardAnswer } from '#lib/account.ts';
import { NO_STORE, needDb } from '#lib/server/api.ts';
import { currentUser } from '#lib/server/auth.ts';
import { boardOf, lineOf, readBoardQuery } from '#lib/server/scores.ts';
import type { RequestHandler } from './$types';

export const prerender = false;

const SHARED = { 'cache-control': 'public, max-age=0, s-maxage=60, stale-while-revalidate=300' };

export const GET: RequestHandler = async ({ request, url }) => {
	const db = needDb();
	const query = readBoardQuery(url.searchParams);
	if (!query) error(400, 'No such board.');
	const board = await boardOf(db, query);
	if (!url.searchParams.has('me')) {
		return json({ ...board, me: null } satisfies BoardAnswer, { headers: SHARED });
	}
	const user = await currentUser(request.headers);
	const me = user ? await lineOf(db, user.id, query) : null;
	return json({ ...board, me } satisfies BoardAnswer, { headers: NO_STORE });
};
