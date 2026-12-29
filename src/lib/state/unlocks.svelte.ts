// The characters this player has unlocked, kept in this browser, and which of them are
// still to be shown: each new one is shown once, in a window of its own
// (components/Unlocked.svelte). The rules are in unlocks.ts.
//
// Nothing here reads the player's progress: the layout hands it in (`check`), and the
// end of a round is told by the results (`roundDone`). So the round classes can load
// this file without loading the rest of the app.
import { CHARACTER } from '#lib/data/characters.ts';
import { dayOf } from '#lib/review.ts';
import type { Earned } from '#lib/sync.ts';
import { earnedByRound, earnedByStanding, type RoundEnd, type Standing } from '#lib/unlocks.ts';

type Saved = { v: 1; earned: Record<string, Earned>; shown: string[] };

// Bump the version (and migrate in `load`) if the saved shape ever changes.
const KEY = 'learn-maps:characters';

class Unlocks {
	/** The characters unlocked, by id, each with the day it was. Starters are not here. */
	earned = $state<Record<string, Earned>>({});
	/** A round is being played: a new character waits until it ends. The rounds write it. */
	busy = $state(false);
	/** True once what was saved has been read. */
	ready = $state(false);

	#shown = $state<string[]>([]);
	/** Where it is saved, for the layout to tell which of them another tab wrote. */
	readonly key = KEY;
	#loaded = false;

	/** The characters unlocked and not shown yet, the first unlocked first. */
	readonly waiting = $derived(Object.keys(this.earned).filter((id) => !this.#shown.includes(id)));
	/** The character to show now. Null when there is none, or a round is being played. */
	readonly next = $derived(this.busy ? null : (this.waiting[0] ?? null));

	/** Read what was saved. Safe to call more than once; every write calls it first. */
	load() {
		if (this.#loaded) return;
		this.#loaded = true;
		try {
			const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Saved | null;
			if (saved?.v === 1) {
				this.earned = saved.earned;
				this.#shown = saved.shown;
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
			const saved: Saved = { v: 1, earned: this.earned, shown: this.#shown };
			localStorage.setItem(KEY, JSON.stringify(saved));
		} catch {
			// Storage full or unavailable: it is kept for this visit only.
		}
	}

	has(id: string): boolean {
		return id in this.earned;
	}

	/** Unlock some characters. One that is unlocked already, or open to all, is left alone. */
	earn(ids: readonly string[]) {
		this.load();
		const fresh = ids.filter(
			(id) => CHARACTER[id] && CHARACTER[id].unlock.by !== 'start' && !(id in this.earned)
		);
		if (!fresh.length) return;
		const on = dayOf(new Date());
		for (const id of fresh) this.earned[id] = { on };
		this.#save();
	}

	/** Unlock whatever the player's progress as it stands has earned. */
	check(standing: Standing) {
		this.earn(earnedByStanding(standing));
	}

	/** A round has ended: unlock whatever it has earned. */
	roundDone(end: RoundEnd) {
		this.busy = false;
		this.earn(earnedByRound(end));
	}

	/** A new character has been shown to the player. */
	seen(id: string) {
		this.load();
		if (this.#shown.includes(id)) return;
		this.#shown.push(id);
		this.#save();
	}

	/**
	 * Take the characters merged with an account's as this browser's own (sync.svelte.ts).
	 * One that comes from the account was unlocked on another device, and shown there.
	 */
	adopt(earned: Record<string, Earned>) {
		this.#loaded = true;
		const here = this.earned;
		this.#shown = Object.keys(earned).filter((id) => !(id in here) || this.#shown.includes(id));
		this.earned = earned;
		this.ready = true;
		this.#save();
	}
}

export const unlocks = new Unlocks();
