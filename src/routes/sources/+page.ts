import { LANDS } from '#lib/data/lands/index.ts';
import { loadLand } from '#lib/lands.ts';
import type { PageLoad } from './$types';

// The page credits every land's figures, so every land is fetched before it is drawn.
export const load: PageLoad = async () => {
	await Promise.all(LANDS.map((l) => loadLand(l.id)));
};
