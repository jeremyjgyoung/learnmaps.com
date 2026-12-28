// POST /api/scores: the signed-in person's score in a daily or a ranked round.

import { json } from '@sveltejs/kit';
import { NO_STORE, needDb, needUser, tooMany } from '#lib/server/api.ts';
import { TooMany } from '#lib/server/limits.ts';
import { BadScore, submitScore } from '#lib/server/scores.ts';
import type { RequestHandler } from './$types';

export const prerender = false;

export const POST: RequestHandler = async (event) => {
	const db = needDb();
	const user = await needUser(event);
	const body: unknown = await event.request.json().catch(() => null);
	try {
		return json(await submitScore(db, user, body), { headers: NO_STORE });
	} catch (err) {
		if (err instanceof TooMany) return tooMany(err);
		if (err instanceof BadScore) {
			return json({ message: 'That score cannot be kept.' }, { status: 400, headers: NO_STORE });
		}
		throw err;
	}
};
