// What syncs between a browser and an account, and how two copies become one. Pure
// functions, used by the browser and the server alike, so both reach the same answer.
//
// Five things sync:
//   places  how each place has been answered. Seen on either side is seen; each count
//           takes the larger, so nothing answered is ever lost (and nothing is counted
//           twice when the same answers arrive from two devices).
//   cards   the review card for each skill and place. The card due later wins: it is
//           the one answered more recently. A card that was finished or dropped is kept
//           as a card in box 0, so that it does not come back from another device.
//   daily   how each day's challenge went. The first go of a day counts; when two
//           devices each have one, both sides pick the same one.
//   characters  the characters unlocked, each with the day it was. Unlocked on either
//           side is unlocked; the earlier day is kept.
//   lessons  how far each figure's lesson has got. The furthest counts.
//
// A game's setup and the motion choice stay on the device.

import { CHARACTER } from './data/characters.ts';
import { GAPS } from './review.ts';

export type Place = { seen: boolean; right: number; wrong: number };
/** A review card. Box 0 means there is none: it was finished, on the day given. */
export type SyncedCard = { box: number; due: string };
export type Day = { game: string; marks: boolean[]; seconds?: number };
/** A character that was unlocked, and the day it was. */
export type Earned = { on: string };
/** How far a figure's lesson has got: how many of its countries have been shown. */
export type Studied = { seen: number; of: number };

export type SyncState = {
	places: Record<string, Place>;
	cards: Record<string, SyncedCard>;
	daily: Record<string, Day>;
	characters: Record<string, Earned>;
	lessons: Record<string, Studied>;
};

export type SyncRequest = { state: SyncState };
export type SyncResponse = { state: SyncState; syncedAt: string };

export const COLLECTIONS = ['places', 'cards', 'daily', 'characters', 'lessons'] as const;
export type Collection = (typeof COLLECTIONS)[number];

/** The most items one account keeps of each kind. Far more than the site has to offer. */
export const LIMITS: Record<Collection, number> = {
	places: 3000,
	cards: 9000,
	daily: 5000,
	characters: 200,
	lessons: 500
};

/** The most answers a count holds, and the longest a round is taken to have lasted. */
const MAX_COUNT = 100_000;
const MAX_SECONDS = 24 * 60 * 60;
const MAX_MARKS = 60;

const ID = /^[a-z0-9][a-z0-9-]{0,79}$/;
const CARD_KEY = /^(place|capital|flag):[a-z0-9][a-z0-9-]{0,79}$/;
/** A topic and where, as `lessonKey` (learn.ts) writes them: "population:africa". */
const LESSON_KEY = /^[a-z0-9-]{1,40}:[a-z0-9-]{1,40}$/;
const DAY = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;

const isRecord = (v: unknown): v is Record<string, unknown> =>
	typeof v === 'object' && v !== null && !Array.isArray(v);

const isCount = (v: unknown): v is number =>
	typeof v === 'number' && Number.isInteger(v) && v >= 0 && v <= MAX_COUNT;

export const isDay = (v: unknown): v is string => typeof v === 'string' && DAY.test(v);

function cleanPlace(v: unknown): Place | null {
	if (!isRecord(v) || typeof v.seen !== 'boolean' || !isCount(v.right) || !isCount(v.wrong)) {
		return null;
	}
	return { seen: v.seen, right: v.right, wrong: v.wrong };
}

function cleanCard(v: unknown): SyncedCard | null {
	if (!isRecord(v) || !isDay(v.due)) return null;
	const { box } = v;
	if (typeof box !== 'number' || !Number.isInteger(box) || box < 0 || box > GAPS.length) {
		return null;
	}
	return { box, due: v.due };
}

function cleanDay(v: unknown): Day | null {
	if (!isRecord(v) || typeof v.game !== 'string' || !ID.test(v.game)) return null;
	const { marks, seconds } = v;
	if (!Array.isArray(marks) || marks.length > MAX_MARKS) return null;
	if (!marks.every((m) => typeof m === 'boolean')) return null;
	const day: Day = { game: v.game, marks: marks };
	if (typeof seconds === 'number' && Number.isInteger(seconds) && seconds >= 0) {
		day.seconds = Math.min(seconds, MAX_SECONDS);
	}
	return day;
}

function cleanEarned(v: unknown): Earned | null {
	return isRecord(v) && isDay(v.on) ? { on: v.on } : null;
}

function cleanStudied(v: unknown): Studied | null {
	if (!isRecord(v) || !isCount(v.seen) || !isCount(v.of) || v.seen > v.of) return null;
	return { seen: v.seen, of: v.of };
}

/** Only a character that there is, and not one open from the start, can be unlocked. */
const isUnlockable = (id: string) =>
	CHARACTER[id] !== undefined && CHARACTER[id].unlock.by !== 'start';

function cleanItems<T>(
	v: unknown,
	key: RegExp,
	clean: (item: unknown) => T | null,
	limit: number
): Record<string, T> {
	const out: Record<string, T> = {};
	if (!isRecord(v)) return out;
	let kept = 0;
	for (const [k, item] of Object.entries(v)) {
		if (kept >= limit) break;
		if (!key.test(k)) continue;
		const good = clean(item);
		if (!good) continue;
		out[k] = good;
		kept++;
	}
	return out;
}

/**
 * Whatever was sent or stored, as a state: anything that is not well formed is dropped,
 * and no kind holds more than its limit. Never throws.
 */
export function cleanState(v: unknown): SyncState {
	const s = isRecord(v) ? v : {};
	return {
		places: cleanItems(s.places, ID, cleanPlace, LIMITS.places),
		cards: cleanItems(s.cards, CARD_KEY, cleanCard, LIMITS.cards),
		daily: cleanItems(s.daily, DAY, cleanDay, LIMITS.daily),
		characters: Object.fromEntries(
			Object.entries(cleanItems(s.characters, ID, cleanEarned, LIMITS.characters)).filter(([id]) =>
				isUnlockable(id)
			)
		),
		lessons: cleanItems(s.lessons, LESSON_KEY, cleanStudied, LIMITS.lessons)
	};
}

/**
 * A state with nothing dated later than it could honestly be: no card due further off
 * than the longest gap from tomorrow, no day's challenge played after tomorrow, and no
 * character unlocked after tomorrow.
 * (Tomorrow, because the sender's day can be a day ahead of the server's.) A browser
 * with its clock set forward cannot then pin a card so that no answer ever replaces it.
 */
export function capState(
	state: SyncState,
	today: string,
	addDays: (day: string, n: number) => string
): SyncState {
	const tomorrow = addDays(today, 1);
	const latest = addDays(tomorrow, GAPS[GAPS.length - 1]);
	const cards: SyncState['cards'] = {};
	for (const [key, card] of Object.entries(state.cards)) {
		cards[key] = card.due > latest ? { ...card, due: latest } : card;
	}
	const daily: SyncState['daily'] = {};
	for (const [day, played] of Object.entries(state.daily)) {
		if (day <= tomorrow) daily[day] = played;
	}
	const characters: SyncState['characters'] = {};
	for (const [id, earned] of Object.entries(state.characters)) {
		characters[id] = earned.on > tomorrow ? { on: tomorrow } : earned;
	}
	return { places: state.places, cards, daily, characters, lessons: state.lessons };
}

export function mergePlace(a: Place, b: Place): Place {
	return {
		seen: a.seen || b.seen,
		right: Math.max(a.right, b.right),
		wrong: Math.max(a.wrong, b.wrong)
	};
}

/** The card due later. On the same day, a finished card wins, then the higher box. */
export function mergeCard(a: SyncedCard, b: SyncedCard): SyncedCard {
	if (a.due !== b.due) return a.due > b.due ? a : b;
	if (a.box === b.box) return a;
	if (a.box === 0 || b.box === 0) return a.box === 0 ? a : b;
	return a.box > b.box ? a : b;
}

/** One go at a day. Which one does not matter, only that both sides pick the same. */
export function mergeDay(a: Day, b: Day): Day {
	const x = JSON.stringify([a.game, a.marks, a.seconds ?? null]);
	const y = JSON.stringify([b.game, b.marks, b.seconds ?? null]);
	return x <= y ? a : b;
}

/** The earlier of the two days a character was unlocked. */
export function mergeEarned(a: Earned, b: Earned): Earned {
	return a.on <= b.on ? a : b;
}

/** The furthest either side got. */
export function mergeStudied(a: Studied, b: Studied): Studied {
	return { seen: Math.max(a.seen, b.seen), of: Math.max(a.of, b.of) };
}

function mergeItems<T>(
	a: Record<string, T>,
	b: Record<string, T>,
	merge: (x: T, y: T) => T
): Record<string, T> {
	const out: Record<string, T> = { ...a };
	for (const [key, item] of Object.entries(b)) {
		out[key] = key in out ? merge(out[key], item) : item;
	}
	return out;
}

/** Two states as one. The order they are given in makes no difference. */
export function mergeStates(a: SyncState, b: SyncState): SyncState {
	return {
		places: mergeItems(a.places, b.places, mergePlace),
		cards: mergeItems(a.cards, b.cards, mergeCard),
		daily: mergeItems(a.daily, b.daily, mergeDay),
		characters: mergeItems(a.characters, b.characters, mergeEarned),
		lessons: mergeItems(a.lessons, b.lessons, mergeStudied)
	};
}

/**
 * `incoming` without the new items that would take `stored` past a limit. Items already
 * stored are always let through, so a full account still updates what it has.
 */
export function withinLimit(stored: SyncState, incoming: SyncState): SyncState {
	const out = emptyState();
	for (const name of COLLECTIONS) {
		const have = stored[name] as Record<string, unknown>;
		const kept = out[name] as Record<string, unknown>;
		let room = LIMITS[name] - Object.keys(have).length;
		for (const [key, item] of Object.entries(incoming[name])) {
			if (key in have) kept[key] = item;
			else if (room > 0) {
				kept[key] = item;
				room--;
			}
		}
	}
	return out;
}

/** The keys in `after` whose item is new or differs from the one in `before`. */
export function changedKeys(
	before: Record<string, unknown>,
	after: Record<string, unknown>
): string[] {
	return Object.keys(after).filter(
		(key) => !(key in before) || JSON.stringify(before[key]) !== JSON.stringify(after[key])
	);
}

export const emptyState = (): SyncState => ({
	places: {},
	cards: {},
	daily: {},
	characters: {},
	lessons: {}
});
