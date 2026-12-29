// The daily challenge as played in this browser: which days were played and how they
// went, and the helper each game page uses to play the day's round. The rules (the day's
// game, its seed, the streak) are in daily.ts.
import { onMount, untrack } from 'svelte';
import { page } from '$app/state';
import { gameOf, seedOf, streakOf } from '#lib/daily.ts';
import { GAMES } from '#lib/games/registry.ts';
import { mulberry32, type Rng } from '#lib/quiz.ts';
import { dayOf } from '#lib/review.ts';
import { decodeShare, type Shared } from '#lib/sharecode.ts';

export type Played = {
	game: string;
	/** For each question, whether it was answered right first time. */
	marks: boolean[];
	/** How long the round took. Days played before this was kept have none. */
	seconds?: number;
};

type Saved = { v: 1; days: Record<string, Played> };

// Bump the version (and migrate in `load`) if the saved shape ever changes.
const KEY = 'learn-maps:daily';

class DailyStore {
	days = $state<Record<string, Played>>({});
	/** True once what was saved has been read. */
	ready = $state(false);

	/** Where it is saved, for the layout to tell which of them another tab wrote. */
	readonly key = KEY;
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

	/** Another tab has saved something: take it in, so that this tab does not undo it. */
	reread() {
		this.#loaded = false;
		this.load();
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
		this.#save();
	}

	/** Take the days merged with an account's as this browser's own (sync.svelte.ts). */
	adopt(days: Record<string, Played>) {
		this.#loaded = true;
		this.days = days;
		this.ready = true;
		this.#save();
	}

	#save() {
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

/** The rounds a game deals the same way for everyone, each from a seed. */
export type FixedKind = 'daily' | 'ranked' | 'challenge';

/**
 * A game page's link to its fixed round: the one round of the game that is the same for
 * everyone, dealt from a seed. Create one while the page is set up. It is played three
 * ways, by what the address has:
 *
 *   ?daily     the day's round: the day's own seed, the same for everyone that day
 *   ?ranked    a round that counts on the leaderboard: a seed of its own each time
 *   ?c=<code>  a friend's challenge: the seed their round was dealt from
 *
 * With any of them, it waits until `ready()` says the game has what it needs, then calls
 * `start()`, which should set the fixed settings and begin a round. The round is built
 * with `rng()`: the seed's numbers for the fixed round, any after that.
 */
export class DailyRound {
	/** The day being played, or null when the round is not the daily one. */
	day = $state<string | null>(null);
	/** What kind of fixed round is being played, or null for an ordinary round. */
	kind = $state<FixedKind | null>(null);
	/** The seed the fixed round was dealt from. */
	seed = $state(0);
	/** The friend's score to beat, in a challenge. */
	challenge = $state<Shared | null>(null);
	/** Asked for, but not started: the game's data is still on its way. */
	waiting = $state(false);

	#asked: FixedKind | null = null;
	#seeded: Rng | null = null;

	constructor(ready: () => boolean, start: () => void) {
		onMount(() => {
			daily.load();
			const query = page.url.searchParams;
			const code = query.get('c');
			// A challenge is for one game: a code for another game is not played here.
			const shared = code ? decodeShare(code) : null;
			const mine = GAMES.find((g) => g.path === page.route.id)?.id;
			if (query.has('daily')) this.#asked = 'daily';
			else if (shared && shared.game === mine) {
				this.#asked = 'challenge';
				this.challenge = shared;
			} else if (query.has('ranked')) this.#asked = 'ranked';
			this.waiting = this.#asked !== null;
		});
		$effect(() => {
			if (!this.waiting || !ready()) return;
			this.waiting = false;
			const kind = this.#asked;
			this.#asked = null;
			if (!kind) return;
			this.kind = kind;
			this.day = kind === 'daily' ? daily.today : null;
			if (kind === 'daily') this.seed = seedOf(daily.today);
			else if (kind === 'challenge' && this.challenge) this.seed = this.challenge.seed;
			else this.seed = crypto.getRandomValues(new Uint32Array(1))[0];
			this.#seeded = mulberry32(this.seed);
			// The round is begun once; what it reads should not begin it again.
			untrack(start);
		});
	}

	/** Play a ranked round now, whatever was being played. */
	rank() {
		this.#asked = 'ranked';
		this.waiting = true;
	}

	/** Random numbers for the round about to be built. */
	rng(): Rng {
		const seeded = this.#seeded;
		this.#seeded = null;
		// A round built after the fixed one is an ordinary round.
		if (!seeded) {
			this.day = null;
			this.kind = null;
		}
		return seeded ?? Math.random;
	}
}
