// The daily challenge as played in this browser: which days were played and how they
// went, and the helper each game page uses to play the day's round. The rules (the day's
// game, its seed, the streak) are in daily.ts.
import { onMount, untrack } from 'svelte';
import { page } from '$app/state';
import { gameOf, seedOf, streakOf } from '#lib/daily.ts';
import { GAMES } from '#lib/games/registry.ts';
import { mulberry32, type Rng } from '#lib/quiz.ts';
import { dayOf } from '#lib/review.ts';

export type Played = {
	game: string;
	/** For each question, whether it was answered right first time. */
	marks: boolean[];
};

type Saved = { v: 1; days: Record<string, Played> };

// Bump the version (and migrate in `load`) if the saved shape ever changes.
const KEY = 'learn-maps:daily';

class DailyStore {
	days = $state<Record<string, Played>>({});
	/** True once what was saved has been read. */
	ready = $state(false);

	#loaded = false;

	/** Safe to call more than once. */
	load() {
		if (this.#loaded) return;
		this.#loaded = true;
		try {
			const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Saved | null;
			if (saved?.v === 1) this.days = saved.days;
		} catch {
			// Private mode or corrupt data: start fresh rather than fail.
		}
		this.ready = true;
	}

	/** The day it is now, in the learner's own time. */
	get today(): string {
		return dayOf(new Date());
	}

	get game() {
		return gameOf(this.today, GAMES);
	}

	/** How today's challenge went, once it has been played. */
	get done(): Played | null {
		return this.days[this.today] ?? null;
	}

	get streak(): number {
		return streakOf(Object.keys(this.days), this.today);
	}

	/** Keep how a day's round went. Only the first go of a day counts. */
	record(day: string, played: Played) {
		this.load();
		if (this.days[day]) return;
		this.days[day] = played;
		try {
			const saved: Saved = { v: 1, days: this.days };
			localStorage.setItem(KEY, JSON.stringify(saved));
		} catch {
			// Storage full or unavailable: the day is kept for this visit only.
		}
	}
}

export const daily = new DailyStore();

/** How many questions a daily round asks, unless a game says otherwise. */
export const DAILY_LENGTH = 5;

/**
 * A game page's link to the daily challenge. Create one while the page is set up. When
 * the address has `?daily`, it waits until `ready()` says the game has what it needs,
 * then calls `start()`, which should set the day's settings and begin a round. The round
 * is built with `rng()`: the day's own numbers for the daily round, any after that.
 */
export class DailyRound {
	/** The day being played, or null for an ordinary round. */
	day = $state<string | null>(null);
	/** Asked for, but not started: the game's data is still on its way. */
	waiting = $state(false);

	#seeded: Rng | null = null;

	constructor(ready: () => boolean, start: () => void) {
		onMount(() => {
			daily.load();
			this.waiting = page.url.searchParams.has('daily');
		});
		$effect(() => {
			if (!this.waiting || !ready()) return;
			this.waiting = false;
			this.day = daily.today;
			this.#seeded = mulberry32(seedOf(this.day));
			// The round is begun once; what it reads should not begin it again.
			untrack(start);
		});
	}

	/** Random numbers for the round about to be built. */
	rng(): Rng {
		const seeded = this.#seeded;
		this.#seeded = null;
		// A round built after the daily one is an ordinary round.
		if (!seeded) this.day = null;
		return seeded ?? Math.random;
	}
}
