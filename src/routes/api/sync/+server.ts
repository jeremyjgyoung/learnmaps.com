// POST /api/sync: a signed-in browser sends its progress and gets the merged progress
// back. The only endpoint that reads or writes it.

import { json } from '@sveltejs/kit';
import { NO_STORE, needDb, needUser, tooMany } from '#lib/server/api.ts';
import { TooMany } from '#lib/server/limits.ts';
import { syncUser } from '#lib/server/sync.ts';
import type { RequestHandler } from './$types';

export const prerender = false;

export const POST: RequestHandler = async (event) => {
	const db = needDb();
	const user = await needUser(event);
	const body: unknown = await event.request.json().catch(() => null);
	try {
		return json(await syncUser(db, user.id, body), { headers: NO_STORE });
	} catch (err) {
		if (err instanceof TooMany) return tooMany(err);
		throw err;
	}
};
