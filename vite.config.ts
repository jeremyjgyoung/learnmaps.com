import { loadEnv } from 'vite';
import { defineConfig } from 'vitest/config';
import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';

// Whether this build has accounts: a database, a secret to sign sessions with and a
// Google client. Known when the site is built, so that a site without them ships no
// account button and never asks its server who is signed in.
const env = { ...loadEnv('', process.cwd(), ''), ...process.env };
const accounts = Boolean(env.DATABASE_URL && env.BETTER_AUTH_SECRET && env.GOOGLE_CLIENT_ID);

export default defineConfig({
	define: { __ACCOUNTS__: JSON.stringify(accounts) },
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			// Every page is still a static file. Only /api/* and the challenge pages under
			// /s/* run as functions, in Portland (pdx1), beside the database in Neon's
			// us-west-2: from Vercel's default region every query would cross the country.
			adapter: adapter({ regions: ['pdx1'] })
		})
	],
	test: {
		expect: { requireAssertions: true },
		projects: [
			{
				extends: './vite.config.ts',
				test: {
					name: 'server',
					environment: 'node',
					include: ['src/**/*.{test,spec}.{js,ts}'],
					exclude: ['src/**/*.svelte.{test,spec}.{js,ts}']
				}
			}
		]
	}
});
