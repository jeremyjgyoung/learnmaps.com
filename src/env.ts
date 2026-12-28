// Every environment variable the app reads is declared here (SvelteKit 3). Import them
// from `$app/env/private`. All are optional on purpose: with none set the site builds and
// runs as it always has, with no accounts, and nothing asks for one.

import { defineEnvVars } from '@sveltejs/kit/env';
import * as z from 'zod';

export const variables = defineEnvVars({
	/** Postgres connection string. On Vercel this is Neon's pooled URL. */
	DATABASE_URL: { schema: z.string().optional() },
	/** Signs Better Auth sessions. Required whenever DATABASE_URL is set. */
	BETTER_AUTH_SECRET: { schema: z.string().min(32).optional() },
	/** The site's public origin, for auth callbacks: https://learnmaps.com. */
	BETTER_AUTH_URL: { schema: z.url().optional() },
	/**
	 * Sign in with Google: an OAuth client from the Google Cloud console, whose redirect
	 * address is <BETTER_AUTH_URL>/api/auth/callback/google. Both or neither.
	 */
	GOOGLE_CLIENT_ID: { schema: z.string().optional() },
	GOOGLE_CLIENT_SECRET: { schema: z.string().optional() }
});
