// Better Auth, signed in with Google and nothing else. One account per email address.
//
// This file knows nothing about SvelteKit, so it can be built two ways: by auth.ts for
// the running app, and by auth.cli.ts for the schema generator.

import { drizzleAdapter } from '@better-auth/drizzle-adapter';
import { betterAuth, type BetterAuthPlugin } from 'better-auth';
import { symmetricEncrypt } from 'better-auth/crypto';
import * as schema from './db/schema.ts';

export interface AuthSetup {
	/** Any Drizzle Postgres database. Omitted only by the schema generator. */
	db?: Parameters<typeof drizzleAdapter>[0];
	secret?: string;
	baseURL?: string;
	/** From the Google Cloud console. Omitted: nobody can sign in. */
	google?: { clientId: string; clientSecret: string };
	/** The app adds the SvelteKit cookie plugin here; it must be last. */
	plugins?: BetterAuthPlugin[];
}

/**
 * How long someone stays signed in without visiting. Every visit a day or more after
 * the last moves the end this far on again. (Better Auth's own default is 7 days.)
 */
export const SESSION_DAYS = 90;

/** What Better Auth's own test is for a token it has already encrypted. */
const isEncrypted = (token: string) =>
	token.startsWith('$ba$') || (token.length % 2 === 0 && /^[0-9a-f]+$/i.test(token));

/**
 * Google's ID token, encrypted before it is written. `encryptOAuthTokens` covers the
 * access and refresh tokens and leaves this one as it came: a signed note of the
 * person's name, email address and picture that anyone holding a copy of the table
 * could read. Nothing reads the token back, so nothing decrypts it.
 */
async function hideIdToken(
	account: { idToken?: string | null },
	context: { context: { secretConfig: Parameters<typeof symmetricEncrypt>[0]['key'] } } | null,
	secret: string | undefined
) {
	const token = account.idToken;
	if (!token || isEncrypted(token)) return;
	const key = context?.context.secretConfig ?? secret;
	return { data: { idToken: key ? await symmetricEncrypt({ key, data: token }) : null } };
}

export function createAuth({ db, secret, baseURL, google, plugins = [] }: AuthSetup = {}) {
	return betterAuth({
		secret,
		baseURL,
		database: db ? drizzleAdapter(db, { provider: 'pg', schema }) : undefined,
		// The default in-memory limiter does not survive serverless instances.
		rateLimit: { storage: 'database' },
		session: { expiresIn: SESSION_DAYS * 24 * 60 * 60 },
		socialProviders: google ? { google: { ...google, prompt: 'select_account' } } : {},
		// Google's tokens are never used after sign-in, but Better Auth stores them, so
		// they are stored encrypted: the access token by this setting, the ID token by
		// the hooks below.
		account: { encryptOAuthTokens: true },
		databaseHooks: {
			account: {
				create: { before: (account, context) => hideIdToken(account, context, secret) },
				update: { before: (account, context) => hideIdToken(account, context, secret) }
			}
		},
		// After signing in, a person is only ever sent back to this site.
		advanced: { disableOriginCheck: false },
		// A trip to Google that fails comes back to the account page, which says so.
		onAPIError: { errorURL: '/account' },
		plugins
	});
}

export type Auth = ReturnType<typeof createAuth>;
