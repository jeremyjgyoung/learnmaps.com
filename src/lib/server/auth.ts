// The running app's auth. Null when no database is configured, so the site works
// without accounts. A database with no BETTER_AUTH_SECRET counts as not configured:
// sessions cannot be signed without one.

import {
	BETTER_AUTH_SECRET,
	BETTER_AUTH_URL,
	GOOGLE_CLIENT_ID,
	GOOGLE_CLIENT_SECRET
} from '$app/env/private';
import { getRequestEvent } from '$app/server';
import { sveltekitCookies } from 'better-auth/svelte-kit';
import type { AccountsMode } from '#lib/account.ts';
import { createAuth, type Auth } from './auth-core.ts';
import { getDb } from './db/client.ts';

const google = () =>
	GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET
		? { clientId: GOOGLE_CLIENT_ID, clientSecret: GOOGLE_CLIENT_SECRET }
		: undefined;

/** Where sign-in runs: BETTER_AUTH_URL with anything after the origin dropped. */
function home(): string | undefined {
	try {
		return BETTER_AUTH_URL ? new URL(BETTER_AUTH_URL).origin : undefined;
	} catch {
		return undefined;
	}
}

export function accountsMode(): AccountsMode {
	if (!getAuth()) return 'off';
	return google() ? 'on' : 'no-sign-in';
}

let auth: Auth | null | undefined;

export function getAuth(): Auth | null {
	if (auth === undefined) {
		const db = getDb();
		if (db && !BETTER_AUTH_SECRET) {
			console.error('[auth] DATABASE_URL is set but BETTER_AUTH_SECRET is not. Accounts are off.');
		}
		auth =
			db && BETTER_AUTH_SECRET
				? createAuth({
						db,
						secret: BETTER_AUTH_SECRET,
						baseURL: home(),
						google: google(),
						// Must stay last: it sets cookies on the SvelteKit response.
						plugins: [sveltekitCookies(getRequestEvent)]
					})
				: null;
	}
	return auth;
}

/**
 * Whether a request that changes something came from one of this site's own pages. A
 * browser names the page's origin on every such request, and does not send the session
 * cookie from another site.
 */
export function isOwnOrigin(origin: string | null, served: string): boolean {
	if (!origin) return false;
	return origin === served || origin === home();
}

export type SessionUser = { id: string; email: string; name: string; image: string | null };

/** Who is signed in on a request, or null. */
export async function currentUser(headers: Headers): Promise<SessionUser | null> {
	const session = await getAuth()?.api.getSession({ headers });
	if (!session) return null;
	const { id, email, name, image } = session.user;
	return { id, email, name: name ?? '', image: image ?? null };
}
