// Vercel takes 2,048 routes for a deployment. The adapter writes two for every page:
// `/play` is served, and `/play/` goes to `/play`. Each language adds some 400 pages, so
// three languages are already too many. Here the pages of one shape become one pattern:
//
//   ^((?:/(?:hi|id|ja))?/(?:play|quiz|learn))$     the same pages, in four languages
//
// Every page keeps the answer it had: `shorten` checks each one, and fails if it does not.

import { readFileSync, writeFileSync } from 'node:fs';
import type { Adapter } from '@sveltejs/kit';

export type Route = {
	src?: string;
	dest?: string;
	status?: number;
	headers?: Record<string, string>;
	[more: string]: unknown;
};

/** The most routes Vercel takes: https://vercel.com/docs/limits */
export const MOST_ROUTES = 2048;

/** The longest pattern written here. Vercel gives no limit, so this one is modest. */
const LONGEST = 1500;

/** The page of a pair of routes, as the adapter writes them, or null. */
function pageOf(serve: Route | undefined, back: Route | undefined): string | null {
	if (!serve?.src || !back?.src) return null;
	const page = back.headers?.Location;
	const pair =
		page !== undefined &&
		serve.dest === `${page}/` &&
		Object.keys(serve).length === 2 &&
		back.src === `${serve.src}/` &&
		back.status === 308 &&
		Object.keys(back).length === 3;
	return pair ? serve.src : null;
}

/** The first route of a list that a path takes, and where it leads. */
function follow(routes: readonly Route[], path: string): string | null {
	for (const { src, dest, status, headers, continue: goesOn } of routes) {
		if (!src || goesOn) continue;
		const pattern = new RegExp(`^(?:${src})$`);
		if (!pattern.test(path)) continue;
		return `${status ?? 200} ${path.replace(pattern, dest ?? headers?.Location ?? '')}`;
	}
	return null;
}

/** The same routes with the pages' own put together, `codes` being the languages' paths. */
export function shorten(routes: readonly Route[], codes: readonly string[]): Route[] {
	const language = new RegExp(`^/(${codes.join('|')})(?=/|$)`);
	const rest: Route[] = [];
	const pages: string[] = [];
	let at = -1;
	for (let i = 0; i < routes.length; i++) {
		const page = pageOf(routes[i], routes[i + 1]);
		if (page === null) {
			rest.push(routes[i]);
			continue;
		}
		if (at < 0) at = rest.length;
		pages.push(page);
		i++;
	}
	if (at < 0) return rest;

	// Which languages have each page, by its path with no language. English has no code.
	const having = new Map<string, string[]>();
	for (const page of pages) {
		const code = codes.length ? (language.exec(page)?.[1] ?? '') : '';
		const path = code ? page.slice(code.length + 1) : page;
		having.set(path, [...(having.get(path) ?? []), code]);
	}
	const alike = new Map<string, string[]>();
	for (const [path, list] of having) {
		const key = list.sort().join('|');
		alike.set(key, [...(alike.get(key) ?? []), path]);
	}

	const short: Route[] = [];
	for (const [key, paths] of alike) {
		const others = key.split('|').filter(Boolean);
		const start = !others.length
			? ''
			: `(?:/(?:${others.join('|')}))${key.split('|').includes('') ? '?' : ''}`;
		const add = (some: string[]) => {
			// A language's front page is its code and nothing more.
			const pattern = some.join('') ? `(${start}(?:${some.join('|')}))` : `(${start})`;
			short.push(
				{ src: `^${pattern}$`, dest: '$1/' },
				{ src: `^${pattern}/$`, status: 308, headers: { Location: '$1' } }
			);
		};
		let some: string[] = [];
		for (const path of paths) {
			if (some.length && [...some, path].join('|').length > LONGEST) {
				add(some);
				some = [];
			}
			some.push(path);
		}
		add(some);
	}

	const whole = [...rest.slice(0, at), ...short, ...rest.slice(at)];
	for (const page of pages) {
		const plain = page.replace(/\\(.)/g, '$1');
		if (follow(short, plain) !== `200 ${plain}/` || follow(short, `${plain}/`) !== `308 ${plain}`) {
			throw new Error(`The short routes do not lead to ${plain} as the adapter's do`);
		}
	}
	return whole;
}

/** The Vercel adapter, with the routes it writes made short. */
export function withShortRoutes(adapter: Adapter, codes: readonly string[]): Adapter {
	return {
		...adapter,
		async adapt(builder) {
			await adapter.adapt(builder);
			const file = '.vercel/output/config.json';
			const config = JSON.parse(readFileSync(file, 'utf8')) as { routes: Route[] };
			const routes = shorten(config.routes, codes);
			if (routes.length > MOST_ROUTES) {
				throw new Error(`${routes.length} routes: Vercel takes ${MOST_ROUTES}`);
			}
			writeFileSync(file, JSON.stringify({ ...config, routes }, null, '\t'));
			builder.log.minor(`Made ${config.routes.length} routes into ${routes.length}`);
		}
	};
}
