// The figures behind the data layers. They are their own chunk, fetched the first time
// Explore or the Atlas asks, so the other pages never pay for them. The states of the
// lands have figures of their own, each land's in a chunk of its own.
import { unpack, type Figures, type Packed } from '#lib/figures.ts';
import { m } from '#lib/i18n/index.ts';
import { land, landFile, regionName } from '#lib/lands.ts';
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
		return this.failed ? m.atlas.loading.figuresFailed : m.atlas.loading.figures;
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

const ofLands: Record<string, FiguresStore> = {};

/**
 * The figures of a land's units: each unit is placed among the others of its land. The
 * land must be opened first, as it is on its own pages.
 */
export function landFigures(id: string): FiguresStore {
	return (ofLands[id] ??= new FiguresStore(
		() => landFile(id, 'figures'),
		(all) => {
			const l = land(id);
			// A unit as the model knows a place: one of equals, with its region for a continent.
			const places: Place[] = l.units.map((u) => ({
				id: u.id,
				name: u.name,
				kind: 'country',
				status: '',
				ownName: null,
				capital: u.capital ?? '',
				continent: u.region,
				region: regionName(l, u.region),
				landlocked: false
			}));
			return buildWorld(all, l.layers, places, (region) => regionName(l, region));
		}
	));
}
