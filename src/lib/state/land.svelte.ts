// The land the page is about. The pages under /[land] are made anew for each land
// (routes/[land]/+layout.svelte) and their land is fetched before they are drawn
// (+layout.ts), so each reads it once, as a plain value.
import { page } from '$app/state';
import { land, type Land } from '#lib/lands.ts';

export function here(): Land {
	return land(page.params.land ?? '');
}
