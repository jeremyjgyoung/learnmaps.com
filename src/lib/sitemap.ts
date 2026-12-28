// Every page the site has, for the sitemap. Kept apart from `site.ts` because it reads
// each page's `+page.ts`, which the browser has no need to load twice.

// Every page is a `+page.svelte` under `src/routes`, so the list keeps itself up to date.
const pages = import.meta.glob('/src/routes/**/+page.svelte');

// A page with a `[parameter]` in its address says which values it takes in `entries`.
const loads = import.meta.glob<{ entries?: () => Record<string, string>[] }>(
	'/src/routes/**/+page.ts',
	{ eager: true }
);

/** Addresses that only send the visitor somewhere else. */
const REDIRECTS: readonly string[] = ['/atlas', '/usa/states'];

/**
 * Pages that are nobody's to find by searching: the account, and everything under /s/,
 * which holds links made to be shared (a challenge, a place) and sends each on.
 */
const PRIVATE = (route: string) => route === '/account' || route.startsWith('/s/');

/** The address of every page of the site, in order, each starting with `/`. */
export function sitePaths(): string[] {
	const paths: string[] = [];
	for (const file of Object.keys(pages)) {
		const route = file.slice('/src/routes'.length, -'/+page.svelte'.length) || '/';
		if (PRIVATE(route)) continue;
		if (!route.includes('[')) {
			paths.push(route);
			continue;
		}
		const list = loads[file.replace('+page.svelte', '+page.ts')]?.entries;
		if (!list) throw new Error(`${route} has no entries, so its pages cannot be listed`);
		for (const params of list()) {
			paths.push(route.replace(/\[(\w+)\]/g, (_, name: string) => params[name]));
		}
	}
	return paths.filter((p) => !REDIRECTS.includes(p)).sort();
}
