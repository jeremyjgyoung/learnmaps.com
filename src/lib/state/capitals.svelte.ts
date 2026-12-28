// Where each capital is. Its own small chunk, fetched the first time a page asks, as
// the figures are. scripts/build-capitals.ts (`pnpm capitals`) writes the file.

export type Capital = {
	/** The capital's name without any note: "Sucre", not "Sucre and La Paz". */
	name: string;
	/** Its place on the map. */
	x: number;
	y: number;
	lat: number;
	lon: number;
	/** Kilometres to one map unit there: turns a distance on the map into one on the ground. */
	k: number;
};

class CapitalsStore {
	all = $state.raw<Record<string, Capital> | null>(null);
	failed = $state(false);

	#asked = false;
	#read: () => Promise<Record<string, Capital>>;

	constructor(read: () => Promise<Record<string, Capital>>) {
		this.#read = read;
	}

	/** Safe to call more than once. */
	load() {
		if (this.#asked) return;
		this.#asked = true;
		void this.#read()
			.then((all) => (this.all = all))
			.catch(() => (this.failed = true));
	}

	/** What to say in place of the capitals while there are none to show. */
	get waiting(): string {
		return this.failed
			? 'Could not load the capitals. Reload to try again.'
			: 'Finding the capitals…';
	}
}

export const capitals = new CapitalsStore(() =>
	import('#lib/data/generated/capitals.json').then((m) => m.default)
);

/** The capitals of the 50 states, on the sheet of the United States (`pnpm usa`). */
export const stateCapitals = new CapitalsStore(() =>
	import('#lib/data/generated/usa-capitals.json').then((m) => m.default)
);
