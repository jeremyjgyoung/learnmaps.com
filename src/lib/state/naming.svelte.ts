// A round of naming them all being played: how far the learner has got, the clock, and
// what they are told. The rules themselves are in games/naming.ts.
import {
	begin,
	choose,
	complete,
	give,
	hint,
	match,
	openTo,
	reveal,
	stop,
	tally,
	type Item,
	type Mark,
	type Play,
	type Rules,
	type Verdict
} from '#lib/games/naming.ts';
import type { Note } from './round.svelte.ts';
import { unlocks } from './unlocks.svelte.ts';

const IDLE: Play = {
	marks: {},
	done: [],
	target: null,
	tried: [],
	misses: 0,
	hinted: false,
	flawed: [],
	strikes: 0,
	over: null
};

export type NamingOptions = {
	/** Seconds on the clock, when the round is against it. */
	clock?: number | null;
	/** Told as each place is finished with: for the learner's progress. */
	onmark?: (id: string, mark: Mark) => void;
	/** Told once, when the round ends. */
	onover?: (naming: Naming) => void;
};

export class Naming {
	/** Null when no round is being played. */
	rules = $state.raw<Rules | null>(null);
	play = $state.raw<Play>(IDLE);
	/** What the learner is told about their last answer. The page's panel writes it. */
	note = $state<Note | null>(null);
	/** Seconds left on the clock, or null when there is none. */
	left = $state<number | null>(null);
	/** How long the round took. Set when it ends. */
	seconds = $state(0);

	#startedAt = 0;
	#limit: number | null = null;
	#tick: ReturnType<typeof setInterval> | undefined;
	#options: NamingOptions = {};

	readonly playing = $derived(this.rules !== null && this.play.over === null);
	readonly over = $derived(this.rules !== null ? this.play.over : null);
	readonly target = $derived(this.play.target);
	/** The places that can be named now. */
	readonly open = $derived(this.rules ? openTo(this.rules, this.play) : []);
	readonly tally = $derived(
		this.rules
			? tally(this.rules, this.play)
			: { total: 0, named: 0, helped: 0, shown: 0, left: [], missed: [] }
	);
	readonly lives = $derived(
		this.rules === null || this.rules.lives === null
			? null
			: Math.max(0, this.rules.lives - this.play.strikes)
	);

	#items = $derived<Record<string, Item>>(
		Object.fromEntries((this.rules?.items ?? []).map((item) => [item.id, item]))
	);

	item(id: string): Item | undefined {
		return this.#items[id];
	}

	start(rules: Rules, options: NamingOptions = {}) {
		this.#stopClock();
		this.rules = rules;
		this.play = IDLE;
		this.note = null;
		this.#options = options;
		this.#startedAt = Date.now();
		this.#limit = options.clock ?? null;
		this.left = this.#limit;
		this.seconds = 0;
		this.#set(begin(rules));
		// A character unlocked from here on is shown when the round has ended.
		unlocks.busy = this.playing;
		if (this.#limit !== null && this.playing) {
			this.#tick = setInterval(() => this.#time(), 250);
		}
	}

	/** Drop the round: back to nothing being played. Also call when the page goes. */
	clear() {
		this.#stopClock();
		this.rules = null;
		this.play = IDLE;
		this.note = null;
		this.left = null;
		unlocks.busy = false;
	}

	/** Pick a place on the map to name. False when it is not open. */
	choose(id: string): boolean {
		if (!this.rules) return false;
		const next = choose(this.rules, this.play, id);
		if (next === this.play) return false;
		this.note = null;
		this.#set(next);
		return true;
	}

	/** Take an item as the answer. */
	give(id: string | null): { verdict: Verdict; id: string | null } {
		if (!this.rules) return { verdict: 'none', id: null };
		const out = give(this.rules, this.play, id);
		this.#set(out.play);
		return out;
	}

	/** The item a typed name means, among the ones it could be now. */
	read(typed: string): string | null {
		if (!this.rules) return null;
		if (this.play.target !== null) return match(typed, this.rules.items, this.play.target);
		return match(typed, this.#unnamed());
	}

	/**
	 * The item a name names as it stands, before Enter is pressed: the target's own name,
	 * or in any order a whole name that is not the start of another.
	 */
	finished(typed: string): string | null {
		if (!this.rules) return null;
		const target = this.play.target;
		if (target !== null) {
			const item = this.item(target);
			return item && complete(typed, [item]) ? target : null;
		}
		return this.rules.order === 'any' ? complete(typed, this.#unnamed()) : null;
	}

	/** Whether a typed name is that of a place already done. */
	already(typed: string): string | null {
		if (!this.rules) return null;
		const done = this.rules.items.filter((item) => item.id in this.play.marks);
		return match(typed, done);
	}

	hint() {
		this.#set(hint(this.play));
	}

	/** Show the target's name and move on. Its id, when there was one. */
	reveal(): string | null {
		const target = this.play.target;
		if (this.rules && target !== null) this.#set(reveal(this.rules, this.play));
		return target;
	}

	/** End the round before everything is named. */
	quit() {
		this.#set(stop(this.play, 'quit'));
	}

	#unnamed(): Item[] {
		const rules = this.rules!;
		return rules.items.filter(
			(item) => !(item.id in this.play.marks) && rules.pool.includes(item.id)
		);
	}

	#time() {
		if (this.#limit === null) return;
		const gone = (Date.now() - this.#startedAt) / 1000;
		this.left = Math.max(0, Math.ceil(this.#limit - gone));
		if (gone >= this.#limit) this.#set(stop(this.play, 'time'));
	}

	#stopClock() {
		clearInterval(this.#tick);
		this.#tick = undefined;
	}

	/** Move to a new state; a place that has just been finished with is passed on. */
	#set(play: Play) {
		const before = this.play;
		this.play = play;
		for (const id of play.done.slice(before.done.length)) {
			this.#options.onmark?.(id, play.marks[id]);
		}
		if (play.over && !before.over) {
			this.#stopClock();
			this.seconds = Math.round((Date.now() - this.#startedAt) / 1000);
			unlocks.busy = false;
			this.#options.onover?.(this);
		}
	}
}
