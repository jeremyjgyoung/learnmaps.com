// What every account endpoint does first: find the database and who is asking, and turn
// away a request that changes something from anywhere but this site's own pages.

import { error, json } from '@sveltejs/kit';
import { currentUser, isOwnOrigin, type SessionUser } from './auth.ts';
import { getDb, type Db } from './db/client.ts';
import { TooMany } from './limits.ts';

export const NO_STORE = { 'cache-control': 'no-store' };

/** The database, or a 503: this site has no accounts. */
export function needDb(): Db {
	const db = getDb();
	if (!db) error(503, 'Accounts are not set up on this site.');
	return db;
}

/** Who is signed in, or a 401. For a request that changes something, also a 403 from elsewhere. */
export async function needUser(event: { request: Request; url: URL }): Promise<SessionUser> {
	const { request, url } = event;
	if (request.method !== 'GET' && !isOwnOrigin(request.headers.get('origin'), url.origin)) {
		error(403, 'Not from this site.');
	}
	const user = await currentUser(request.headers);
	if (!user) error(401, 'Sign in first.');
	return user;
}

/** The answer to someone over a limit: the browser keeps what it has and tries later. */
export function tooMany(err: TooMany): Response {
	return json(
		{ message: err.message },
		{ status: 429, headers: { ...NO_STORE, 'retry-after': String(err.retryAfter) } }
	);
}
