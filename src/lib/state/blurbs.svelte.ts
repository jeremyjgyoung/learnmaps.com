// The short description of each place, shown on its card. A continent's descriptions are
// fetched the first time one of its places is opened, so no page pays for text it does not show.
import { blurbsIn, type Blurbs } from '#lib/data/blurbs.ts';
import type { ContinentId } from '#lib/data/countries.ts';

class BlurbsStore {
	/** Every description fetched so far, by place id. */
	all = $state.raw<Blurbs>({});
	failed = $state(false);

	#asked = new Set<ContinentId>();

	/** Safe to call more than once. */
	load(continent: ContinentId) {
		if (this.#asked.has(continent)) return;
		this.#asked.add(continent);
		void blurbsIn(continent)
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
