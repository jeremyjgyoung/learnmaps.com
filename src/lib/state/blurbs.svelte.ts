// The short description of each place, shown on its card. A continent's descriptions are
// fetched the first time one of its places is opened, and a land's the first time one
// of its units is, so no page pays for text it does not show.
import { blurbsIn, blurbsOfLand, type Blurbs } from '#lib/data/blurbs.ts';
import type { ContinentId } from '#lib/data/countries.ts';
import { m } from '#lib/i18n/index.ts';

class BlurbsStore {
	/** Every description fetched so far, by place id. */
	all = $state.raw<Blurbs>({});
	failed = $state(false);

	#asked = new Set<string>();

	/** The descriptions of one continent's places. Safe to call more than once. */
	load(continent: ContinentId) {
		this.#fetch(continent, () => blurbsIn(continent));
	}

	/** The descriptions of a land's units. Safe to call more than once. */
	loadLand(id: string) {
		this.#fetch(`land:${id}`, () => blurbsOfLand(id));
	}

	#fetch(what: string, read: () => Promise<Blurbs>) {
		if (this.#asked.has(what)) return;
		this.#asked.add(what);
		void read()
			.then((blurbs) => (this.all = { ...this.all, ...blurbs }))
			.catch(() => (this.failed = true));
	}

	/** What to say in place of a description while there is none to show. */
	get waiting(): string {
		return this.failed ? m.atlas.loading.descriptionFailed : m.atlas.loading.description;
	}
}

export const blurbs = new BlurbsStore();
