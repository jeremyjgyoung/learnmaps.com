// The figures behind the data layers. They are their own chunk, fetched the first time
// Explore or the Atlas asks, so the other pages never pay for them.
import { unpack, type Figures, type Packed } from '#lib/figures.ts';
import { buildWorld, type Profile, type World } from '#lib/profile.ts';

class FiguresStore {
	all = $state.raw<Record<string, Figures> | null>(null);
	/** The day the figures were downloaded, once they are here: "2026-11-29". */
	fetched = $state.raw<string | null>(null);
	failed = $state(false);

	#asked = false;

	/** Safe to call more than once. */
	load() {
		if (this.#asked) return;
		this.#asked = true;
		void import('#lib/data/generated/figures.json')
			.then((m) => {
				const packed = m.default as unknown as Packed;
				this.fetched = packed.fetched;
				this.all = unpack(packed);
			})
			.catch(() => (this.failed = true));
	}

	/** What to say in place of the figures while there are none to show. */
	get waiting(): string {
		return this.failed
			? 'Could not load the figures. Reload to try again.'
			: 'Fetching the figures…';
	}

	of(layer: string): Figures | null {
		return this.all?.[layer] ?? null;
	}

	/** The model of every place, built from the figures once they are here. */
	readonly world = $derived<World | null>(this.all ? buildWorld(this.all) : null);

	/** Everything known about one place; null until the figures are here. */
	profile(id: string): Profile | null {
		return this.world?.profile(id) ?? null;
	}
}

export const figures = new FiguresStore();
