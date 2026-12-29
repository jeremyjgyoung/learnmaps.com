// Caches the built app so repeat visits are instant and it keeps working offline.
// Everything here is a file produced by the build; nothing is fetched from elsewhere.
//
// The site is in many languages, and a reader uses one. On install only that language is
// fetched: its pages, and the files that hold its words. Another language is fetched the
// first time one of its pages is opened. What all languages share (the maps, the code,
// the fonts) is fetched once.
import { version } from '$app/env';
import { assets, immutable, prerendered } from '$app/manifest';
import { self } from '$app/service-worker';
import { split } from '../lib/i18n/locales.ts';

const CACHE = `learn-maps-${version}`;
// Flags are kept apart: each is cached the first time it is shown, not when the app is
// installed, so installing does not fetch 239 flags of countries and 50 of states. They
// outlast new versions of the app, since a flag file does not change between them.
const FLAGS = 'learn-maps-flags';
// A country's flag is under /flags/, a state's under /state-flags/.
const isFlag = (path: string) => /\/(state-)?flags\//.test(path);
// What only a pasted link reads: each page's picture (/og/) and the pages made to be
// shared (/s/). There are hundreds, megabytes of them, and nobody browses them offline,
// so none is fetched on install. The account server (/api/) is the network's alone too:
// nothing of it is kept here, least of all who is signed in. A page's language comes
// before all of these in its address (/es/s/…) and makes no difference to them.
const isRemote = (path: string) => /^\/(api|s|og)\//.test(split(rooted(path)).path);

/** A path as the manifest gives it ("es/play"), from the root of the site ("/es/play"). */
const rooted = (path: string) => `/${path.replace(/^\//, '')}`;

// Manifest paths are relative to where the app is served from.
const toUrl = (path: string) => new URL(path.replace(/^\//, ''), self.registration.scope).href;

// Which built files hold the words of one language, by the language's code. The build
// writes the list (vite.config.ts): the files have names that say nothing.
const LANGUAGE_FILES = toUrl(`_app/languages.json?v=${version}`);

type Kept = { url: string; language: string | null };

const pages: Kept[] = prerendered
	.filter((file) => !isRemote(file.path))
	.map((file) => ({ url: toUrl(file.path), language: split(rooted(file.path)).code }));
const shared = [...immutable, ...assets].filter((file) => !isFlag(file.path));
// Every file this worker may keep: asking for anything else goes to the network.
const KNOWN = new Set([...pages.map((p) => p.url), ...shared.map((file) => toUrl(file.path))]);

/** Marks that a language has been fetched whole. Not a real address. */
const marker = (language: string) => toUrl(`_app/fetched-${language}`);

/** The built files with the language each belongs to; null for what every language uses. */
async function files(): Promise<Kept[]> {
	const cache = await caches.open(CACHE);
	let list = await cache.match(LANGUAGE_FILES);
	if (!list) {
		list = await fetch(LANGUAGE_FILES);
		if (list.ok) await cache.put(LANGUAGE_FILES, list.clone());
	}
	const byLanguage = (list.ok ? await list.json() : {}) as Record<string, string[]>;
	const owner = new Map<string, string>();
	for (const [language, paths] of Object.entries(byLanguage)) {
		for (const path of paths) owner.set(toUrl(path), language);
	}
	return [
		...shared.map((file) => {
			const url = toUrl(file.path);
			return { url, language: owner.get(url) ?? null };
		}),
		...pages
	];
}

/** Fetches what one language needs and has not got: its pages and its words. */
async function fetchLanguage(language: string, withShared: boolean): Promise<void> {
	const cache = await caches.open(CACHE);
	if (await cache.match(marker(language))) return;
	const wanted = (await files()).filter(
		(file) => file.language === language || (withShared && file.language === null)
	);
	await cache.addAll(wanted.map((file) => file.url));
	await cache.put(marker(language), new Response(''));
}

/** The language of the page that is installing this worker; English if none can be told. */
async function languageOfVisitor(): Promise<string> {
	const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
	const open = windows.find((w) => new URL(w.url).origin === self.location.origin);
	return open ? split(new URL(open.url).pathname).code : split('/').code;
}

self.addEventListener('install', (event) => {
	event.waitUntil(
		languageOfVisitor()
			.then((language) => fetchLanguage(language, true))
			.then(() => self.skipWaiting())
	);
});

self.addEventListener('activate', (event) => {
	// A new build has a new version: drop every older cache.
	event.waitUntil(
		caches
			.keys()
			.then((keys) =>
				Promise.all(keys.filter((k) => k !== CACHE && k !== FLAGS).map((k) => caches.delete(k)))
			)
			.then(() => self.clients.claim())
	);
});

self.addEventListener('fetch', (event) => {
	const { request } = event;
	const url = new URL(request.url);
	if (request.method !== 'GET' || url.origin !== self.location.origin) return;
	if (isRemote(url.pathname)) return;

	// Quiz settings live in the query string, which the cached page does not depend on.
	const page = url.origin + url.pathname;

	if (isFlag(url.pathname)) {
		event.respondWith(
			(async () => {
				const cache = await caches.open(FLAGS);
				const hit = await cache.match(page);
				if (hit) return hit;
				const response = await fetch(request);
				if (response.ok) await cache.put(page, response.clone());
				return response;
			})()
		);
		return;
	}

	// A page in a language that has not been fetched yet: fetch the rest of that language
	// behind it, so that it too works offline from now on. A failure is tried again at the
	// next page.
	if (request.mode === 'navigate') {
		event.waitUntil(fetchLanguage(split(url.pathname).code, false).catch(() => {}));
	}

	if (!KNOWN.has(page)) return;

	// A file of this build never changes, so the copy kept here is always right.
	event.respondWith(
		(async () => {
			const cache = await caches.open(CACHE);
			const hit = await cache.match(page);
			if (hit) return hit;
			const response = await fetch(request);
			if (response.ok && !response.redirected) await cache.put(page, response.clone());
			return response;
		})()
	);
});
