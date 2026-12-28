// The figures behind the data layers. They are their own chunk, fetched the first time
// Explore or the Atlas asks, so the other pages never pay for them. The states of the
// United States have figures of their own, in a chunk of their own.
import { STATE_LAYERS } from '#lib/data/state-layers.ts';
import { STATES, usRegionName, type UsRegionId } from '#lib/data/states.ts';
import { unpack, type Figures, type Packed } from '#lib/figures.ts';
import { buildWorld, type Place, type Profile, type World } from '#lib/profile.ts';

class FiguresStore {
	all = $state.raw<Record<string, Figures> | null>(null);
	/** The day the figures were downloaded, once they are here: "2026-11-29". */
	fetched = $state.raw<string | null>(null);
	failed = $state(false);

	#asked = false;
	#read: () => Promise<Packed>;
	#build: (figures: Record<string, Figures>) => World;

	constructor(read: () => Promise<Packed>, build: (figures: Record<string, Figures>) => World) {
		this.#read = read;
		this.#build = build;
	}

	/** Safe to call more than once. */
	load() {
		if (this.#asked) return;
		this.#asked = true;
		void this.#read()
			.then((packed) => {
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

	// The builder is handed in when the store is made, after this class's fields are set
	// up, so the model below reaches it through a method.
	#model(all: Record<string, Figures>): World {
		return this.#build(all);
	}

	/** The model of every place, built from the figures once they are here. */
	readonly world = $derived<World | null>(this.all ? this.#model(this.all) : null);

	/** Everything known about one place; null until the figures are here. */
	profile(id: string): Profile | null {
		return this.world?.profile(id) ?? null;
	}
}

/** The figures of the world's countries and territories. */
export const figures = new FiguresStore(
	() => import('#lib/data/generated/figures.json').then((m) => m.default as unknown as Packed),
	(all) => buildWorld(all)
);

// A state as the model knows a place: one of 50 equals, with its region for a continent.
const STATES_AS_PLACES: Place[] = STATES.map((s) => ({
	id: s.id,
	name: s.name,
	kind: 'country',
	status: '',
	ownName: null,
	capital: s.capital,
	continent: s.region,
	region: usRegionName(s.region),
	landlocked: false
}));

/** The figures of the 50 states: each state is placed among the states. */
export const stateFigures = new FiguresStore(
	() => import('#lib/data/generated/usa-figures.json').then((m) => m.default as unknown as Packed),
	(all) => buildWorld(all, STATE_LAYERS, STATES_AS_PLACES, (id) => usRegionName(id as UsRegionId))
);
