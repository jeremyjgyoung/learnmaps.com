// What the learner has seen and answered, kept in this browser only.
import { COUNTRIES, countriesIn, type ContinentId } from '#lib/data/countries.ts';

type Entry = { seen: boolean; right: number; wrong: number };
type Saved = { v: 1; countries: Record<string, Entry> };

// Bump the version (and migrate in `load`) if the saved shape ever changes.
const KEY = 'learn-maps:progress';
const blank: Entry = { seen: false, right: 0, wrong: 0 };

class Progress {
	countries = $state<Record<string, Entry>>({});

	#loaded = false;

	/**
	 * Read saved progress. Safe to call more than once. The layout calls it after the
	 * page has hydrated; every write also calls it first, because a page can record
	 * something before the layout has mounted and must not overwrite what was saved.
	 */
	load() {
		if (this.#loaded) return;
		this.#loaded = true;
		try {
			const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Saved | null;
			if (saved?.v === 1) this.countries = saved.countries;
		} catch {
			// Private mode or corrupt data: start fresh rather than fail.
		}
	}

	#save() {
		try {
			const saved: Saved = { v: 1, countries: this.countries };
			localStorage.setItem(KEY, JSON.stringify(saved));
		} catch {
			// Storage full or unavailable: progress simply lasts for this visit.
		}
	}

	get(id: string): Entry {
		return this.countries[id] ?? blank;
	}

	markSeen(id: string) {
		this.load();
		if (this.get(id).seen) return;
		this.countries[id] = { ...this.get(id), seen: true };
		this.#save();
	}

	/** Record a quiz answer; `firstTry` is false when there was at least one wrong pick. */
	record(id: string, firstTry: boolean) {
		this.load();
		const e = this.get(id);
		this.countries[id] = {
			seen: true,
			right: e.right + (firstTry ? 1 : 0),
			wrong: e.wrong + (firstTry ? 0 : 1)
		};
		this.#save();
	}

	/** 0 = not started, 0.5 = seen or still missing it, 1 = answered right more often than wrong. */
	mastery(id: string): number {
		const e = this.get(id);
		if (e.right > 0 && e.right >= e.wrong) return 1;
		return e.seen ? 0.5 : 0;
	}

	seenIn(continent: ContinentId): number {
		return countriesIn(continent).filter((c) => this.get(c.id).seen).length;
	}

	knownIn(continent: ContinentId): number {
		return countriesIn(continent).filter((c) => this.mastery(c.id) === 1).length;
	}

	get seenTotal(): number {
		return COUNTRIES.filter((c) => this.get(c.id).seen).length;
	}

	reset() {
		this.#loaded = true;
		this.countries = {};
		this.#save();
	}
}

export const progress = new Progress();
