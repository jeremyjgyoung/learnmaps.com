// Name them all: every place in a pool is to be named by typing, until the map is full.
// The same rules play a game of countries, of capitals, or of rivers and seas: a thing
// to name is an `Item`, whatever it is. Pure functions only.
import { fold, otherNames, plain } from '#lib/guess.ts';
import { english } from '#lib/i18n/overlay.ts';
import { lang, m } from '#lib/i18n/index.ts';
import { shuffle, type Rng } from '#lib/quiz.ts';

/** Something to name: its id, the name that is typed, and other names that count. */
export type Item = { id: string; name: string; also?: readonly string[] };

/**
 * How the places come up. 'pick': the learner clicks any of them. 'any': no clicking,
 * any name typed fills its place in. 'next': the game lights up one after another.
 * 'chain': as 'pick', but only places bordering the ones done are open. 'flag': as
 * 'next', but a flag is shown in place of the place itself.
 */
export type Order = 'pick' | 'any' | 'next' | 'chain' | 'flag';

/** How a place ended: named outright, named after a hint or a wrong name, or shown. */
export type Mark = 'named' | 'helped' | 'shown';

/** Why a round ended: everything done, the learner stopped, the clock, or the lives. */
export type Over = 'done' | 'quit' | 'time' | 'lives';

export type Rules = {
	order: Order;
	/** The ids to name, in the order they are asked when the game does the asking. */
	pool: readonly string[];
	/** Everything that may be typed: the pool's own items and any others of their kind. */
	items: readonly Item[];
	/** Wrong names allowed before the round ends, or null for as many as it takes. */
	lives: number | null;
	neighbours: (id: string) => readonly string[];
};

export type Play = {
	/** How each finished place ended. */
	marks: Readonly<Record<string, Mark>>;
	/** The finished places, in the order they were finished. */
	done: readonly string[];
	/** The place being named, when there is one. */
	target: string | null;
	/** The ids wrongly given for the target so far. */
	tried: readonly string[];
	/** Wrong names given for the target so far, whether or not they named anything. */
	misses: number;
	/** Whether a hint has been asked for on the target. */
	hinted: boolean;
	/** The places that have had a wrong name or a hint: they can no longer be named outright. */
	flawed: readonly string[];
	/** Wrong names in the whole round. */
	strikes: number;
	over: Over | null;
};

/** Seconds allowed for each place when a round is played against the clock. */
const SECONDS_EACH = 4.5;
export const LIVES = 3;

/** The game says which place is next. */
export function asks(order: Order): boolean {
	return order === 'next' || order === 'flag';
}

/** The learner says which place is next, on the map. */
export function picks(order: Order): boolean {
	return order === 'pick' || order === 'chain';
}

/**
 * What is compared when a whole name is typed: no case, accents, spaces or punctuation,
 * "St" for "Saint", "&" for "and" and no "the" in front, so that "st johns" is
 * "St. John's" and "The Gambia" is "Gambia".
 */
export function squash(text: string): string {
	return plain(fold(text.replaceAll('&', ' and '))).replaceAll(' ', '');
}

/** Every name an item answers to, squashed. */
function namesOf(item: Item): string[] {
	return [item.name, ...(item.also ?? [])].map(squash);
}

/** How many letters of a name may be wrong: none of a short one, where a letter is a lot. */
export function slack(length: number): number {
	return length >= 9 ? 2 : length >= 5 ? 1 : 0;
}

/**
 * How many letters apart two words are: one for each letter added, dropped or changed,
 * and one for two neighbours swapped ("Beligum").
 */
export function lettersApart(a: string, b: string): number {
	let before: number[] = [];
	let last = Array.from({ length: b.length + 1 }, (_, j) => j);
	for (let i = 1; i <= a.length; i++) {
		const row = [i];
		for (let j = 1; j <= b.length; j++) {
			const same = a[i - 1] === b[j - 1];
			row[j] = Math.min(last[j] + 1, row[j - 1] + 1, last[j - 1] + (same ? 0 : 1));
			if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
				row[j] = Math.min(row[j], before[j - 2] + 1);
			}
		}
		[before, last] = [last, row];
	}
	return last[b.length];
}

/**
 * The item a typed name means, or null when it means none. A name spelt right always
 * wins, so "Zambia" is never taken for "Gambia". Failing that it is the one item it is
 * nearest to, when near enough; level with another it means neither, unless one of them
 * is `prefer` (the place being asked about).
 */
export function match(typed: string, items: readonly Item[], prefer?: string): string | null {
	const text = squash(typed);
	if (!text) return null;
	let best: string[] = [];
	let least = Infinity;
	for (const item of items) {
		let apart = Infinity;
		for (const name of namesOf(item)) {
			if (name === text) return item.id;
			const d = lettersApart(text, name);
			if (d <= slack(name.length)) apart = Math.min(apart, d);
		}
		if (apart < least) [best, least] = [[item.id], apart];
		else if (apart === least && apart < Infinity) best.push(item.id);
	}
	if (best.length === 1) return best[0];
	return prefer !== undefined && best.includes(prefer) ? prefer : null;
}

/**
 * The item a name names as it stands, with no need to press Enter: it is one item's
 * name exactly, and not the start of another's ("Niger" while Nigeria is still to come).
 */
export function complete(typed: string, items: readonly Item[]): string | null {
	const text = squash(typed);
	if (!text) return null;
	let found: string | null = null;
	for (const item of items) {
		for (const name of namesOf(item)) {
			if (name === text) found ??= item.id;
			else if (name.startsWith(text)) return null;
		}
	}
	return found;
}

/** Whether naming `given` answers `target`: the same item, or one of the same name. */
export function answers(items: readonly Item[], target: string, given: string): boolean {
	if (target === given) return true;
	const a = items.find((i) => i.id === target);
	const b = items.find((i) => i.id === given);
	return !!a && !!b && squash(a.name) === squash(b.name);
}

/** The items as a list to choose from: one of each name, however many places share it. */
export function oneOfEach(items: readonly Item[]): Item[] {
	const seen = new Set<string>();
	return items.filter((item) => {
		const name = squash(item.name);
		if (seen.has(name)) return false;
		seen.add(name);
		return true;
	});
}

/**
 * The places that can be named now. In a chain they are the ones that border a place
 * already done; when none does (at the start, or with only islands and other shores
 * left) every place still to do is open, and the chain sets off again from there.
 */
export function openTo(rules: Rules, play: Play): string[] {
	const left = rules.pool.filter((id) => !(id in play.marks));
	if (rules.order !== 'chain' || !play.done.length) return left;
	const reached = new Set(play.done.flatMap((id) => rules.neighbours(id)));
	const next = left.filter((id) => reached.has(id));
	return next.length ? next : left;
}

/** A round's rules. `rng` sets the order the places are asked in when the game asks. */
export function makeRules(o: Rules & { rng: Rng }): Rules {
	const { rng, ...rules } = o;
	return { ...rules, pool: asks(o.order) ? shuffle(o.pool, rng) : [...o.pool] };
}

export function begin(rules: Rules): Play {
	const play: Play = {
		marks: {},
		done: [],
		target: null,
		tried: [],
		misses: 0,
		hinted: false,
		flawed: [],
		strikes: 0,
		over: rules.pool.length ? null : 'done'
	};
	return { ...play, target: nextTarget(rules, play) };
}

function nextTarget(rules: Rules, play: Play): string | null {
	if (!asks(rules.order) || play.over) return null;
	return rules.pool.find((id) => !(id in play.marks)) ?? null;
}

/** The place is finished with: mark it and move on, or end the round if it was the last. */
function finish(rules: Rules, play: Play, id: string, mark: Mark): Play {
	const marks = { ...play.marks, [id]: mark };
	const next: Play = {
		...play,
		marks,
		done: [...play.done, id],
		target: null,
		tried: [],
		misses: 0,
		hinted: false,
		over: rules.pool.every((p) => p in marks) ? 'done' : null
	};
	return { ...next, target: nextTarget(rules, next) };
}

/** Click a place to name it. Nothing changes unless it is open. */
export function choose(rules: Rules, play: Play, id: string): Play {
	if (play.over || !picks(rules.order) || id === play.target) return play;
	if (!openTo(rules, play).includes(id)) return play;
	return { ...play, target: id, tried: [], misses: 0, hinted: false };
}

export type Verdict = 'right' | 'wrong' | 'none';

/**
 * Take `given` (an item's id, or null for a name that meant nothing) as the answer.
 * With a target it is right or wrong; with none, in any order, it names its own place
 * and a name that is no open place changes nothing.
 */
export function give(
	rules: Rules,
	play: Play,
	given: string | null
): { play: Play; verdict: Verdict; id: string | null } {
	const none = { play, verdict: 'none' as const, id: null };
	if (play.over) return none;
	if (rules.order === 'any') {
		if (given === null || given in play.marks || !rules.pool.includes(given)) return none;
		return { play: finish(rules, play, given, 'named'), verdict: 'right', id: given };
	}
	const target = play.target;
	if (target === null) return none;
	if (given !== null && answers(rules.items, target, given)) {
		const flawed = play.flawed.includes(target);
		return {
			play: finish(rules, play, target, flawed ? 'helped' : 'named'),
			verdict: 'right',
			id: target
		};
	}
	if (given !== null && play.tried.includes(given)) return none;
	const strikes = play.strikes + 1;
	const out = rules.lives !== null && strikes >= rules.lives;
	return {
		play: {
			...play,
			tried: given === null ? play.tried : [...play.tried, given],
			misses: play.misses + 1,
			flawed: flaw(play, target),
			strikes,
			over: out ? 'lives' : null
		},
		verdict: 'wrong',
		id: given
	};
}

function flaw(play: Play, id: string): readonly string[] {
	return play.flawed.includes(id) ? play.flawed : [...play.flawed, id];
}

/** Ask for a hint on the target: the place can no longer be named outright. */
export function hint(play: Play): Play {
	if (play.over || play.target === null) return play;
	return { ...play, hinted: true, flawed: flaw(play, play.target) };
}

/** Show the target's name and move on. */
export function reveal(rules: Rules, play: Play): Play {
	if (play.over || play.target === null) return play;
	return finish(rules, play, play.target, 'shown');
}

/** End the round early: the learner stopped, or the clock ran out. */
export function stop(play: Play, why: 'quit' | 'time'): Play {
	return play.over ? play : { ...play, target: null, over: why };
}

// A letter as a reader counts it, in any script: an accent or a vowel sign is part of the
// letter it is written on.
const graphemes = new Intl.Segmenter(undefined, { granularity: 'grapheme' });

/** What a hint says of a name: its first letter, how many letters it has, and in how many words. */
function hintParts(name: string): [first: string, letters: number, words: number] {
	const letters = Array.from(graphemes.segment(name), (g) => g.segment).filter((g) =>
		/\p{L}/u.test(g)
	);
	const words = name.trim().split(/\s+/).length;
	return [letters[0]?.toLocaleUpperCase(lang().tag) ?? '?', letters.length, words];
}

/** The first letter of a name and how long it is: "The name starts with B. It has 7 letters." */
export function hintFor(name: string): string {
	return m.naming.hints.shown(...hintParts(name));
}

/** The same hint as a screen reader is told it when it comes up. */
export function hintHeard(name: string): string {
	return m.naming.hints.heard(...hintParts(name));
}

/** The score: how many were named outright, with help, shown, and which are left. */
export function tally(rules: Rules, play: Play) {
	const count = (mark: Mark) => play.done.filter((id) => play.marks[id] === mark).length;
	const left = rules.pool.filter((id) => !(id in play.marks));
	return {
		total: rules.pool.length,
		named: count('named'),
		helped: count('helped'),
		shown: count('shown'),
		left,
		/** Everything not named outright: worth another go. */
		missed: rules.pool.filter((id) => play.marks[id] !== 'named')
	};
}

/** The time a round against the clock gets, in seconds: 15 minutes for 197 countries. */
export function timeFor(places: number): number {
	return Math.max(60, Math.ceil((places * SECONDS_EACH) / 30) * 30);
}

/** "4:05" */
export function clock(seconds: number): string {
	return m.naming.clock(Math.floor(seconds / 60), seconds % 60);
}

// ---------- countries and capitals as things to name ----------

/** Other names a capital answers to, by country id. */
export const CAPITAL_ALSO: Record<string, string[]> = {
	// The seat of government. Sucre is the capital in law.
	bolivia: ['La Paz'],
	// The capital until January 2026, when it moved to Ciudad de la Paz.
	'equatorial-guinea': ['Malabo'],
	india: ['Delhi'],
	kazakhstan: ['Nur-Sultan'],
	'south-africa': ['Cape Town', 'Bloemfontein'],
	'sri-lanka': ['Kotte'],
	ukraine: ['Kiev'],
	'united-states': ['Washington']
};

/**
 * The names a capital answers to, from how it is written in the country data: a note in
 * brackets is dropped, "Sucre and La Paz" would be either, and "None" is no capital at
 * all. The country data names one capital for each place; CAPITAL_ALSO has the others.
 */
export function capitalNames(capital: string): string[] {
	// A language may write the brackets of the note in its own form: （…）.
	const bare = capital.replace(/\s*[(（].*[)）]\s*$/, '');
	return bare === 'None' ? [] : bare.split(' and ');
}

type Place = { id: string; name: string; capital: string };

/** Each place as its own name to type. */
export function countryItems(places: readonly Place[]): Item[] {
	// The English name is an answer in every language: many people know a place by it.
	return places.map((p) => ({
		id: p.id,
		name: p.name,
		also: [...otherNames(p.id), english(p, 'name')]
	}));
}

/** Each place as its capital to type. A place with no capital is left out. */
export function capitalItems(places: readonly Place[]): Item[] {
	return places.flatMap((p) => {
		// Whether there is a capital is told by the English: a language has its own word
		// for "None". The English names are answers in every language.
		const inEnglish = capitalNames(english(p, 'capital'));
		const [name, ...more] = capitalNames(p.capital);
		if (!inEnglish.length || !name) return [];
		return [{ id: p.id, name, also: [...more, ...inEnglish, ...(CAPITAL_ALSO[p.id] ?? [])] }];
	});
}
