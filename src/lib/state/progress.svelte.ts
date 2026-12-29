// What the learner has seen and answered, kept in this browser. Once someone is signed in
// it goes to their account too (sync.svelte.ts).
import { COUNTRIES, countriesIn, type ContinentId } from '#lib/data/countries.ts';
import {
	cardKey,
	cardsFromTallies,
	dayOf,
	dueOn,
	schedule,
	type Cards,
	type Skill
} from '#lib/review.ts';

type Entry = { seen: boolean; right: number; wrong: number };
type SavedV1 = { v: 1; countries: Record<string, Entry> };
/** Version 2 added the review cards. */
type Saved = { v: 2; countries: Record<string, Entry>; cards: Cards };

// Bump the version (and migrate in `load`) if the saved shape ever changes.
const KEY = 'learn-maps:progress';
const blank: Entry = { seen: false, right: 0, wrong: 0 };

class Progress {
	countries = $state<Record<string, Entry>>({});
	/** What to look at again and when, keyed by skill and place: "place:chad". */
	cards = $state<Cards>({});
	/** True once what was saved has been read, so pages can tell "none" from "not yet". */
	ready = $state(false);

	/** Where it is saved, for the layout to tell which of them another tab wrote. */
	readonly key = KEY;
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
			const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Saved | SavedV1 | null;
			if (saved?.v === 2) {
				this.countries = saved.countries;
				this.cards = saved.cards;
			} else if (saved?.v === 1) {
				this.countries = saved.countries;
				this.cards = cardsFromTallies(saved.countries, dayOf(new Date()));
				this.#save();
			}
		} catch {
			// Private mode or corrupt data: start fresh rather than fail.
		}
		this.ready = true;
	}

	/** Another tab has saved something: take it in, so that this tab does not undo it. */
	reread() {
		this.#loaded = false;
		this.load();
	}

	#save() {
		try {
			const saved: Saved = { v: 2, countries: this.countries, cards: this.cards };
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
		this.#schedule('place', id, firstTry);
		this.#save();
	}

	/** Record an answer about a place's capital or flag: it counts only towards review. */
	review(skill: Exclude<Skill, 'place'>, id: string, firstTry: boolean) {
		this.load();
		this.#schedule(skill, id, firstTry);
		this.#save();
	}

	#schedule(skill: Skill, id: string, firstTry: boolean) {
		const key = cardKey(skill, id);
		const card = schedule(this.cards[key], firstTry, dayOf(new Date()));
		if (card) this.cards[key] = card;
		else delete this.cards[key];
	}

	/** The keys of the cards due today, the longest overdue first. */
	due(skill?: Skill): string[] {
		return dueOn(this.cards, dayOf(new Date()), skill);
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

	/** How many of a land's units have been seen, told by the start of their ids ("us"). */
	seenInLand(prefix: string): number {
		const start = `${prefix}-`;
		return Object.entries(this.countries).filter(([id, e]) => id.startsWith(start) && e.seen)
			.length;
	}

	/** How many of some places have been seen: the states, say. */
	seenOf(ids: readonly string[]): number {
		return ids.filter((id) => this.get(id).seen).length;
	}

	get seenTotal(): number {
		return COUNTRIES.filter((c) => this.get(c.id).seen).length;
	}

	/**
	 * Take progress merged with an account's as this browser's own (sync.svelte.ts). What
	 * is here is replaced: the merge already holds everything that was.
	 */
	adopt(countries: Record<string, Entry>, cards: Cards) {
		this.#loaded = true;
		this.countries = countries;
		this.cards = cards;
		this.ready = true;
		this.#save();
	}

	reset() {
		this.#loaded = true;
		this.countries = {};
		this.cards = {};
		this.#save();
	}
}

export const progress = new Progress();
