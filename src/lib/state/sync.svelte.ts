// This browser's half of sync: gather what is kept here, send it, and take in the merged
// answer. Loaded only once someone is signed in, so a visitor who never signs in never
// downloads it.
//
// The browser's own storage stays what the screen reads. Sync is one request
// (POST /api/sync) carrying this browser's progress; the server merges it with the
// account's, stores the result and answers with it. The merge rules are #lib/sync.ts, the
// same on both sides, so the answer is merged once more with whatever was done while the
// request was away.
//
// When it syncs:
//   - once, as soon as it knows who is signed in
//   - a few seconds after the learner answers something
//   - again after a sync that failed, waiting longer each time
//   - when the connection comes back
//   - on returning to a tab that has not synced for a while, which is how work done on
//     another device shows up without a reload
import { untrack } from 'svelte';
import { dayOf, type Cards } from '#lib/review.ts';
import {
	cleanState,
	mergeStates,
	type SyncRequest,
	type SyncResponse,
	type SyncState
} from '#lib/sync.ts';
import { account } from './account.svelte.ts';
import { daily } from './daily.svelte.ts';
import { progress } from './progress.svelte.ts';
import { recent } from './recent.svelte.ts';
import { forgetScores, sendWaiting } from './scores.ts';
import { unlocks } from './unlocks.svelte.ts';

/** Wait this long after the last change before sending, so a burst is one request. */
const PUSH_AFTER_MS = 4000;
/** After a failed sync, try again after this long; the last repeats. */
const RETRY_MS = [15_000, 60_000, 5 * 60_000];
/** Coming back to a tab that last synced longer ago than this syncs again. */
const STALE_MS = 5 * 60_000;

type Saved = {
	v: 1;
	/** The account whose progress is in this browser, by its public id. */
	owner: string | null;
	/** The review cards there were at the last look, to tell which have been finished. */
	known: string[];
	/** Cards finished since the last sync, and the day each was. */
	gone: Record<string, string>;
};

const KEY = 'learn-maps:sync';

function read(): Saved {
	try {
		const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Saved | null;
		if (saved?.v === 1) return saved;
	} catch {
		// Unreadable: start as a browser that has never synced.
	}
	return { v: 1, owner: null, known: [], gone: {} };
}

function write(saved: Saved) {
	try {
		localStorage.setItem(KEY, JSON.stringify(saved));
	} catch {
		// Without storage, a finished card may come back once from another device.
	}
}

/**
 * Everything in this browser that syncs. A card that was here and is not any more was
 * finished: it is sent as a card in box 0, so the account's copy does not bring it back.
 */
function localState(saved: Saved): SyncState {
	progress.load();
	daily.load();
	unlocks.load();
	recent.load();
	const cards: SyncState['cards'] = { ...$state.snapshot(progress.cards) };
	const today = dayOf(new Date());
	for (const key of saved.known) {
		if (!(key in cards) && !(key in saved.gone)) saved.gone[key] = today;
	}
	for (const [key, day] of Object.entries(saved.gone)) {
		if (key in cards) delete saved.gone[key];
		else cards[key] = { box: 0, due: day };
	}
	saved.known = Object.keys(progress.cards);
	write(saved);
	return {
		places: $state.snapshot(progress.countries),
		cards,
		daily: $state.snapshot(daily.days),
		characters: $state.snapshot(unlocks.earned),
		lessons: $state.snapshot(recent.lessons)
	};
}

/** Write a merged state into this browser. */
function applyState(state: SyncState) {
	const cards: Cards = {};
	for (const [key, card] of Object.entries(state.cards)) if (card.box > 0) cards[key] = card;
	progress.adopt(state.places, cards);
	daily.adopt(state.daily);
	unlocks.adopt(state.characters);
	recent.adopt(state.lessons);
}

/**
 * What the progress in this browser looks like, to tell a change from none. In order of
 * key: two tabs can hold the same things in a different order, and that is no change.
 */
const fingerprint = () =>
	JSON.stringify(
		[progress.countries, progress.cards, daily.days, unlocks.earned, recent.lessons].map((items) =>
			Object.entries($state.snapshot(items)).sort(([a], [b]) => (a < b ? -1 : 1))
		)
	);

export type SyncHealth = 'idle' | 'syncing' | 'ok' | 'error';

class Sync {
	health = $state<SyncHealth>('idle');
	/** When this browser last synced, on its own clock. */
	lastSyncedAt = $state<number | null>(null);

	#started = false;
	#running: Promise<'ok' | 'signed-out' | 'error'> | null = null;
	#syncedFor: string | null = null;
	#synced = '';
	#pushTimer: ReturnType<typeof setTimeout> | undefined;
	#retryTimer: ReturnType<typeof setTimeout> | undefined;
	#failures = 0;

	/** Start syncing for whoever is signed in, and keep on for the rest of the visit. */
	start() {
		if (this.#started) return;
		this.#started = true;
		addEventListener('online', () => {
			this.#failures = 0;
			void this.now();
		});
		document.addEventListener('visibilitychange', () => {
			if (document.visibilityState !== 'visible' || this.health === 'syncing') return;
			if (!this.lastSyncedAt || Date.now() - this.lastSyncedAt > STALE_MS) void this.now();
		});
		// The module lives as long as the page, so these effects are never torn down.
		$effect.root(() => {
			$effect(() => {
				const id = account.signedIn ? (account.user?.id ?? null) : null;
				untrack(() => this.#onAccount(id));
			});
			$effect(() => {
				const now = fingerprint();
				untrack(() => this.#onChange(now));
			});
		});
	}

	#onAccount(id: string | null) {
		if (!id) {
			this.#syncedFor = null;
			return;
		}
		if (this.#syncedFor === id) return;
		this.#syncedFor = id;
		const saved = read();
		// Progress left here by a different account is not this one's: it is cleared first,
		// and its owner's copy is in their account. Progress made signed out belongs to
		// nobody yet, and goes to whoever signs in first.
		if (saved.owner && saved.owner !== id) {
			progress.adopt({}, {});
			daily.adopt({});
			unlocks.adopt({});
			recent.adopt({});
			forgetScores();
			saved.known = [];
			saved.gone = {};
		}
		saved.owner = id;
		write(saved);
		void this.now();
	}

	#onChange(now: string) {
		// A change that is the merged answer being written is not the learner's.
		if (!this.#syncedFor || now === this.#synced) return;
		clearTimeout(this.#pushTimer);
		this.#pushTimer = setTimeout(() => void this.now(), PUSH_AFTER_MS);
	}

	/** Sync now. One at a time: a call while one is running joins it. */
	now(): Promise<'ok' | 'signed-out' | 'error'> {
		if (!this.#syncedFor) return Promise.resolve('signed-out');
		clearTimeout(this.#pushTimer);
		clearTimeout(this.#retryTimer);
		this.#running ??= this.#run().finally(() => {
			this.#running = null;
		});
		return this.#running;
	}

	async #run(): Promise<'ok' | 'signed-out' | 'error'> {
		this.health = 'syncing';
		try {
			const saved = read();
			const request: SyncRequest = { state: localState(saved) };
			const sent = fingerprint();
			const response = await fetch('/api/sync', {
				method: 'POST',
				headers: { 'content-type': 'application/json' },
				body: JSON.stringify(request)
			});
			if (response.status === 401) {
				// The session ran out, or the account was deleted elsewhere: ask who is
				// signed in, so the page stops saying it is this person.
				this.health = 'idle';
				void account.refresh();
				return 'signed-out';
			}
			if (!response.ok) throw new Error(`sync answered ${response.status}`);
			const answer = (await response.json()) as SyncResponse;
			// Merge the answer with what is here now: something may have been answered
			// while the request was away.
			const after = read();
			const meanwhile = fingerprint() !== sent;
			applyState(mergeStates(cleanState(answer.state), localState(after)));
			// The account now holds every finished card that was sent. One finished while
			// the request was away is kept for the next.
			const gone = Object.fromEntries(
				Object.entries(after.gone).filter(([key]) => request.state.cards[key]?.box !== 0)
			);
			write({ ...after, known: Object.keys(progress.cards), gone });
			this.#synced = fingerprint();
			if (meanwhile) {
				clearTimeout(this.#pushTimer);
				this.#pushTimer = setTimeout(() => void this.now(), PUSH_AFTER_MS);
			}
			this.#failures = 0;
			this.health = 'ok';
			this.lastSyncedAt = Date.now();
			// After the days played are in the account, since the streak counts them.
			void sendWaiting();
			return 'ok';
		} catch (err) {
			console.warn('[sync] failed', err);
			this.health = 'error';
			// With no connection there is nothing to retry against: coming back online
			// starts the next one.
			if (navigator.onLine !== false) {
				const wait = RETRY_MS[Math.min(this.#failures, RETRY_MS.length - 1)];
				this.#retryTimer = setTimeout(() => void this.now(), wait);
				this.#failures++;
			}
			return 'error';
		}
	}

	/** This browser's progress no longer belongs to an account (the account was deleted). */
	forget() {
		this.#syncedFor = null;
		write({ ...read(), owner: null });
	}
}

export const sync = new Sync();
