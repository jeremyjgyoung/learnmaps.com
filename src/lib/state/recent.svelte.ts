// What the learner last opened, kept in this browser: the lesson to carry on with, the
// game to play again, and how each game's round was last set up. How far each figure's
// lesson has got is kept here too; only that goes to an account (sync.svelte.ts).
import { onMount } from 'svelte';
import { page } from '$app/state';
import { isContinent, type ContinentId } from '#lib/data/countries.ts';
import { ALL_GAMES, type GameId } from '#lib/games/registry.ts';
import { lessonKey, PLACES } from '#lib/learn.ts';
import type { Studied } from '#lib/sync.ts';

/** The choices a game's setup offers, by name: where, how hard, how many. */
export type Setup = Record<string, string | boolean>;

type Played = { id: GameId; summary: string };
type Saved = {
	v: 1;
	lesson: ContinentId | null;
	game: Played | null;
	setups: Partial<Record<GameId, Setup>>;
	// Added with the lessons on figures; what was kept before them has neither.
	last?: string | null;
	lessons?: Record<string, Studied>;
};

// Bump the version if a game's choices are ever renamed: what was kept would no longer fit.
const KEY = 'learn-maps:recent';

class Recent {
	/** The continent whose lesson on places was last opened. */
	lesson = $state<ContinentId | null>(null);
	/** The lesson last opened, of any topic, as `lessonKey` names it: "population:africa". */
	last = $state<string | null>(null);
	/** How far each figure's lesson has got, by its key. */
	lessons = $state<Record<string, Studied>>({});
	/** The game last started from its setup, with its choices in words. */
	game = $state<Played | null>(null);
	setups = $state<Partial<Record<GameId, Setup>>>({});

	/** Where it is saved, for the layout to tell which of them another tab wrote. */
	readonly key = KEY;
	#loaded = false;

	/** Read what was kept. Safe to call more than once; every write calls it first. */
	load() {
		if (this.#loaded) return;
		this.#loaded = true;
		try {
			const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Saved | null;
			if (saved?.v !== 1) return;
			this.lesson = saved.lesson && isContinent(saved.lesson) ? saved.lesson : null;
			this.game = ALL_GAMES.some((g) => g.id === saved.game?.id) ? saved.game : null;
			this.setups = saved.setups ?? {};
			this.last = typeof saved.last === 'string' ? saved.last : null;
			this.lessons = saved.lessons ?? {};
		} catch {
			// Private mode or corrupt data: nothing is remembered, and nothing breaks.
		}
	}

	/** Another tab has saved something: take it in, so that this tab does not undo it. */
	reread() {
		this.#loaded = false;
		this.load();
	}

	#save() {
		try {
			const saved: Saved = {
				v: 1,
				lesson: this.lesson,
				game: this.game,
				setups: this.setups,
				last: this.last,
				lessons: this.lessons
			};
			localStorage.setItem(KEY, JSON.stringify(saved));
		} catch {
			// Storage full or unavailable: it is remembered for this visit only.
		}
	}

	/** A continent's lesson on places was opened. */
	learned(continent: ContinentId) {
		this.load();
		const key = lessonKey(PLACES.id, continent);
		if (this.lesson === continent && this.last === key) return;
		this.lesson = continent;
		this.last = key;
		this.#save();
	}

	/**
	 * A figure's lesson has shown this many of its countries. The most it has ever shown
	 * is what is kept, so going back over the first few loses nothing.
	 */
	studied(key: string, seen: number, of: number) {
		this.load();
		const kept = this.lessons[key];
		const most = Math.min(of, Math.max(seen, kept?.seen ?? 0));
		if (this.last === key && kept?.seen === most && kept.of === of) return;
		this.last = key;
		this.lessons[key] = { seen: most, of };
		this.#save();
	}

	/** Take the lessons merged with an account's as this browser's own (sync.svelte.ts). */
	adopt(lessons: Record<string, Studied>) {
		this.load();
		this.lessons = lessons;
		this.#save();
	}

	/** A round was started from a game's setup: keep the choices, and what they say. */
	played(id: GameId, setup: Setup, summary: string) {
		this.load();
		this.game = { id, summary };
		this.setups[id] = { ...setup };
		this.#save();
	}

	/**
	 * Keep something a round found out for the game's next setup (what was missed, say),
	 * beside its choices. It does not count as starting the game.
	 */
	keep(id: GameId, more: Setup) {
		this.load();
		this.setups[id] = { ...this.setups[id], ...more };
		this.#save();
	}
}

export const recent = new Recent();

/**
 * A game page's link to its last setup. Call it while the page is set up, with the
 * choices as they stand and a way to set them: once the page is in the browser, `apply`
 * is given the choices kept from last time. A choice that was never kept, or was kept as
 * something else, stays as it is. Today's game sets its own choices, so nothing is
 * recalled for it.
 */
export function recall<T extends Setup>(game: GameId, now: () => T, apply: (kept: T) => void) {
	onMount(() => {
		if (page.url.searchParams.has('daily')) return;
		recent.load();
		const saved = recent.setups[game];
		if (!saved) return;
		const next: Setup = { ...now() };
		for (const key of Object.keys(next)) {
			if (typeof saved[key] === typeof next[key]) next[key] = saved[key];
		}
		apply(next as T);
	});
}
