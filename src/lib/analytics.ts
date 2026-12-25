// Counts visits with Vercel Web Analytics: which pages are opened, from where and on what.
// The package's own SvelteKit helper reads `$app/stores`, which SvelteKit 3 took away, so
// the page reports each view itself through the package's plain functions.
import { inject, pageview } from '@vercel/analytics';
import { dev } from '$app/env';

let started = false;

/**
 * Count one view of a page. The route is the page's pattern, so every figure of the atlas
 * is grouped as `/atlas/[figure]`; the path is the address without its query.
 */
export function countView(route: string, path: string): void {
	// Only the built site counts: Vercel serves the script it needs at `/_vercel/insights`.
	if (dev) return;
	if (!started) {
		// The script would otherwise count each change of address itself, without the route.
		inject({ framework: 'sveltekit', disableAutoTrack: true });
		started = true;
	}
	pageview({ route, path });
}
