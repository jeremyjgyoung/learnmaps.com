// The drawings of the rivers, lakes, ranges, deserts, seas and oceans. Their own chunk,
// fetched the first time a page asks. scripts/build-physical.ts (`pnpm physical`) writes
// the file; src/lib/data/physical.ts names what is in it.
import { FEATURE, type PhysicalKind } from '#lib/data/physical.ts';
import type { Feature } from './map.svelte.ts';

/** A feature's drawing in map units: its path (empty for an ocean) and where its name goes. */
export type Drawing = { d: string; x: number; y: number };

class PhysicalStore {
	all = $state.raw<Record<string, Drawing> | null>(null);
	failed = $state(false);

	#asked = false;

	/** Safe to call more than once. */
	load() {
		if (this.#asked) return;
		this.#asked = true;
		void import('#lib/data/generated/physical.json')
			.then((m) => (this.all = m.default as Record<string, Drawing>))
			.catch(() => (this.failed = true));
	}

	/** What to say in place of the features while there are none to show. */
	get waiting(): string {
		return this.failed
			? 'Could not load the rivers and seas. Reload to try again.'
			: 'Fetching the rivers and seas…';
	}
}

export const physical = new PhysicalStore();

const SHAPE: Record<PhysicalKind, Feature['kind']> = {
	river: 'line',
	lake: 'area',
	range: 'area',
	desert: 'area',
	sea: 'area',
	ocean: 'point'
};

/** A feature as the map draws it, with anything else the page wants (a name, a tone). */
export function featureOf(id: string, drawing: Drawing, extra: Partial<Feature> = {}): Feature {
	const kind = FEATURE[id].kind;
	return {
		id,
		kind: SHAPE[kind],
		x: drawing.x,
		y: drawing.y,
		d: drawing.d || undefined,
		look: kind,
		...extra
	};
}
