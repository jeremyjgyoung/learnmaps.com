import { loadEnv, type Plugin } from 'vite';
import { defineConfig } from 'vitest/config';
import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import { withShortRoutes } from './scripts/short-routes.ts';
import { LOCALES } from './src/lib/i18n/locales.ts';

// Whether this build has accounts: a database, a secret to sign sessions with and a
// Google client. Known when the site is built, so that a site without them ships no
// account button and never asks its server who is signed in.
const env = { ...loadEnv('', process.cwd(), ''), ...process.env };
const accounts = Boolean(env.DATABASE_URL && env.BETTER_AUTH_SECRET && env.GOOGLE_CLIENT_ID);

/**
 * Writes down which built files hold the words of each language (_app/languages.json).
 * The built files have names that say nothing, and the service worker must know which
 * to leave alone: a reader of Spanish has no use for the Japanese (src/service-worker).
 * A file is a language's if all of it comes from that language's folder under
 * src/lib/i18n. English is not listed: every language falls back on it.
 */
function languageFiles(): Plugin {
	return {
		name: 'learn-maps:language-files',
		generateBundle(_, bundle) {
			const files: Record<string, string[]> = {};
			for (const chunk of Object.values(bundle)) {
				if (chunk.type !== 'chunk') continue;
				const codes = new Set(
					chunk.moduleIds.map((id) => /\/src\/lib\/i18n\/([a-z]{2})\//.exec(id)?.[1] ?? '')
				);
				const [code] = codes;
				if (codes.size === 1 && code && code !== 'en') (files[code] ??= []).push(chunk.fileName);
			}
			// Only the build for the browser has such files under _app.
			const client = Object.values(files).some((list) => list.some((f) => f.startsWith('_app/')));
			if (!client) return;
			this.emitFile({
				type: 'asset',
				fileName: '_app/languages.json',
				source: JSON.stringify(files)
			});
		}
	};
}

export default defineConfig({
	define: { __ACCOUNTS__: JSON.stringify(accounts) },
	plugins: [
		languageFiles(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			// Every page is still a static file. Only /api/* and the challenge pages under
			// /s/* run as functions, in Portland (pdx1), beside the database in Neon's
			// us-west-2: from Vercel's default region every query would cross the country.
			adapter: withShortRoutes(
				adapter({ regions: ['pdx1'] }),
				LOCALES.map((l) => l.code).filter((code) => code !== 'en')
			),
			// Links are written from the root of the site (/es/play), not from the page they
			// are on (../play): a page in another language is one folder deeper than the page
			// that draws it, so a link counted from the page would lose its language.
			paths: { relative: false }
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
					// The tests read the site's words in English.
					setupFiles: ['src/lib/i18n/testing.ts'],
					include: ['src/**/*.{test,spec}.{js,ts}'],
					exclude: ['src/**/*.svelte.{test,spec}.{js,ts}']
				}
			}
		]
	}
});
