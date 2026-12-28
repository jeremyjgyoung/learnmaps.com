// Caches the built app so repeat visits are instant and it keeps working offline.
// Everything here is a file produced by the build; nothing is fetched from elsewhere.
import { version } from '$app/env';
import { assets, immutable, prerendered } from '$app/manifest';
import { self } from '$app/service-worker';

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
// nothing of it is kept here, least of all who is signed in.
const isRemote = (path: string) => /^\/?(api|s|og)\//.test(path);

// Manifest paths are relative to where the app is served from.
const toUrl = (path: string) => new URL(path.replace(/^\//, ''), self.registration.scope).href;
const FILES = [...immutable, ...assets, ...prerendered]
	.filter((file) => !isFlag(file.path) && !isRemote(file.path))
	.map((file) => toUrl(file.path));
const PRECACHED = new Set(FILES);

self.addEventListener('install', (event) => {
	event.waitUntil(
		caches
			.open(CACHE)
			.then((cache) => cache.addAll(FILES))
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

	event.respondWith(
		(async () => {
			const cache = await caches.open(CACHE);
			if (PRECACHED.has(page)) {
				const hit = await cache.match(page);
				if (hit) return hit;
			}
			try {
				return await fetch(request);
			} catch (err) {
				const fallback = await cache.match(page);
				if (fallback) return fallback;
				throw err;
			}
		})()
	);
});
