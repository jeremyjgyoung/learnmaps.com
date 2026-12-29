// Where each capital is. Its own small chunk, fetched the first time a page asks, as
// the figures are. scripts/build-capitals.ts (`pnpm capitals`) writes the file.

import { capitalNames } from '#lib/games/naming.ts';
import { capitalOf } from '#lib/geo.ts';
import { lang, m } from '#lib/i18n/index.ts';
import { landFile } from '#lib/lands.ts';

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

/**
 * The file has the names in English. In another language the name is the one its tables
 * give the capital, without the note in brackets. It is read each time it is drawn.
 */
export function inPageLanguage(all: Record<string, Capital>): Record<string, Capital> {
	return Object.fromEntries(
		Object.entries(all).map(([id, capital]) => [
			id,
			{
				...capital,
				get name() {
					if (lang().code === 'en') return capital.name;
					return capitalNames(capitalOf(id))[0] || capital.name;
				}
			}
		])
	);
}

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
			.then((all) => (this.all = inPageLanguage(all)))
			.catch(() => (this.failed = true));
	}

	/** What to say in place of the capitals while there are none to show. */
	get waiting(): string {
		return this.failed ? m.atlas.loading.capitalsFailed : m.atlas.loading.capitals;
	}
}

export const capitals = new CapitalsStore(() =>
	import('#lib/data/generated/capitals.json').then((m) => m.default)
);

const ofLands: Record<string, CapitalsStore> = {};

/** The capitals of a land's units, on the land's own sheet (`pnpm usa`, `pnpm land`). */
export function landCapitals(id: string): CapitalsStore {
	return (ofLands[id] ??= new CapitalsStore(() => landFile(id, 'capitals')));
}
