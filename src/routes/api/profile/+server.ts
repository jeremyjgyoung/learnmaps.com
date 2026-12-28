// PUT /api/profile: the signed-in person's name, picture, and whether they are on the
// leaderboards. The first save is also their answer to "Join the leaderboard?".

import { json } from '@sveltejs/kit';
import { NO_STORE, needDb, needUser, tooMany } from '#lib/server/api.ts';
import { TooMany } from '#lib/server/limits.ts';
import { BadProfile, changeProfile } from '#lib/server/profile.ts';
import type { RequestHandler } from './$types';

export const prerender = false;

export const PUT: RequestHandler = async (event) => {
	const db = needDb();
	const user = await needUser(event);
	const body: unknown = await event.request.json().catch(() => null);
	try {
		return json({ profile: await changeProfile(db, user, body) }, { headers: NO_STORE });
	} catch (err) {
		if (err instanceof TooMany) return tooMany(err);
		if (err instanceof BadProfile) {
			return json({ message: err.message }, { status: 400, headers: NO_STORE });
		}
		throw err;
	}
};
