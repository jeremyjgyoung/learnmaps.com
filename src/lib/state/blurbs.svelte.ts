// The short description of each place, shown on its card. A continent's descriptions are
// fetched the first time one of its places is opened, and the states' the first time a
// state is, so no page pays for text it does not show.
import { blurbsIn, blurbsOfStates, type Blurbs } from '#lib/data/blurbs.ts';
import type { ContinentId } from '#lib/data/countries.ts';

class BlurbsStore {
	/** Every description fetched so far, by place id. */
	all = $state.raw<Blurbs>({});
	failed = $state(false);

	#asked = new Set<ContinentId | 'states'>();

	/** The descriptions of one continent's places. Safe to call more than once. */
	load(continent: ContinentId) {
		this.#fetch(continent, () => blurbsIn(continent));
	}

	/** The descriptions of the 50 states. Safe to call more than once. */
	loadStates() {
		this.#fetch('states', blurbsOfStates);
	}

	#fetch(what: ContinentId | 'states', read: () => Promise<Blurbs>) {
		if (this.#asked.has(what)) return;
		this.#asked.add(what);
		void read()
			.then((blurbs) => (this.all = { ...this.all, ...blurbs }))
			.catch(() => (this.failed = true));
	}

	/** What to say in place of a description while there is none to show. */
	get waiting(): string {
		return this.failed
			? 'Could not load the description. Reload to try again.'
			: 'Fetching the description…';
	}
}

export const blurbs = new BlurbsStore();
