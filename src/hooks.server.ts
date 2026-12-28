// At runtime this hook sees only the requests that are not a file: /api/* and the
// challenge pages under /s/*. Every other page is a static file and never reaches it.
// Better Auth answers its own addresses (/api/auth/*) from here.

import { building } from '$app/env';
import type { Handle } from '@sveltejs/kit/hooks';
import { svelteKitHandler } from 'better-auth/svelte-kit';
import { getAuth } from '#lib/server/auth.ts';

export const handle: Handle = async ({ event, resolve }) => {
	const auth = building ? null : getAuth();
	if (!auth) return resolve(event);
	return svelteKitHandler({ event, resolve, auth, building });
};
