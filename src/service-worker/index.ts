// Caches the built app so repeat visits are instant and it keeps working offline.
// Everything here is a file produced by the build; nothing is fetched from elsewhere.
import { version } from '$app/env';
import { assets, immutable, prerendered } from '$app/manifest';
import { self } from '$app/service-worker';

const CACHE = `learn-maps-${version}`;

// Manifest paths are relative to where the app is served from.
const toUrl = (path: string) => new URL(path.replace(/^\//, ''), self.registration.scope).href;
const FILES = [...immutable, ...assets, ...prerendered].map((file) => toUrl(file.path));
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
			.then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
			.then(() => self.clients.claim())
	);
});

self.addEventListener('fetch', (event) => {
	const { request } = event;
	const url = new URL(request.url);
	if (request.method !== 'GET' || url.origin !== self.location.origin) return;

	// Quiz settings live in the query string, which the cached page does not depend on.
	const page = url.origin + url.pathname;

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
