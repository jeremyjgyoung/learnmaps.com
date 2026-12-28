// GET /api/account: whether this site has accounts, who is signed in and how they appear
// on the leaderboards. Pages ask this instead of loading an auth library, and only a
// browser someone has signed in from asks at all (#lib/state/account.svelte.ts).
//
// DELETE /api/account: the signed-in person deletes their account and everything stored
// for it. There is no undoing it, so the account page asks twice before it sends this.

import { json } from '@sveltejs/kit';
import type { AccountAnswer } from '#lib/account.ts';
import { NO_STORE, needDb, needUser } from '#lib/server/api.ts';
import { accountsMode, currentUser, getAuth } from '#lib/server/auth.ts';
import { getDb } from '#lib/server/db/client.ts';
import { deleteAccount, profileOf, publicId } from '#lib/server/profile.ts';
import type { RequestHandler } from './$types';

export const prerender = false;

export const GET: RequestHandler = async ({ request }) => {
	const accounts = accountsMode();
	const answer: AccountAnswer = { accounts, user: null, profile: null };
	const db = getDb();
	const user = accounts === 'off' ? null : await currentUser(request.headers);
	if (db && user) {
		answer.user = { id: publicId(user.id), email: user.email, name: user.name, image: user.image };
		answer.profile = await profileOf(db, user);
	}
	return json(answer, { headers: NO_STORE });
};

export const DELETE: RequestHandler = async (event) => {
	const db = needDb();
	const user = await needUser(event);
	await deleteAccount(db, user.id);
	// The session went with the account. This only clears the cookie.
	await getAuth()
		?.api.signOut({ headers: event.request.headers })
		.catch(() => {});
	return json({ deleted: true }, { headers: NO_STORE });
};
