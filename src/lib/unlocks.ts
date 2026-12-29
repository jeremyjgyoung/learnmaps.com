// How the characters are unlocked: which ones a player has earned from what they have
// done, and the words that say how. Pure functions; what the player has done is handed
// in. Each character's own rule is in data/characters.ts.
//
// Two kinds of rule. Some hold or not at any moment (the place is learned, the streak is
// long enough): `earnedByStanding`. The others happen when a round ends (a game was
// finished, it was night): `earnedByRound`.
import { CHARACTERS, type Character, type Moment, type PlayGroup } from './data/characters.ts';
import { ALL_GAMES, type Game } from './games/registry.ts';

/** The daily challenge this many days in a row unlocks a character. */
export const STREAK_DAYS = 7;
/** A perfect round counts when it has this many questions or more. */
export const PERFECT_LENGTH = 5;
/** This many places known unlocks a character. */
export const KNOWN_PLACES = 50;
/** Night starts at this hour and ends at the other, on the player's own clock. */
export const NIGHT_FROM = 20;
export const NIGHT_TO = 5;

/** What a player has done so far. */
export type Standing = {
	/** Whether a place has been answered right at least as often as wrong. */
	knows: (place: string) => boolean;
	/** How many places are known in that way. */
	known: number;
	/** How many daily challenges have been played. */
	dailies: number;
	/** How many days in a row the daily challenge has been played. */
	streak: number;
};

/** A round that has just ended. */
export type RoundEnd = {
	/** The kind of game it was. Null for a round that is not a game: a review. */
	group: PlayGroup | null;
	/** It was a review round. */
	review: boolean;
	/** How many answers were right first time, and how many questions there were. */
	right: number;
	total: number;
	/** When it ended, on the player's own clock. */
	at: Date;
};

const MOMENTS_NOW: Partial<Record<Moment, (s: Standing) => boolean>> = {
	daily: (s) => s.dailies >= 1,
	streak: (s) => s.streak >= STREAK_DAYS,
	fifty: (s) => s.known >= KNOWN_PLACES
};

const MOMENTS_AT_END: Partial<Record<Moment, (r: RoundEnd) => boolean>> = {
	perfect: (r) => r.total >= PERFECT_LENGTH && r.right === r.total,
	review: (r) => r.review,
	night: (r) => r.at.getHours() >= NIGHT_FROM || r.at.getHours() < NIGHT_TO,
	december: (r) => r.at.getMonth() === 11
};

/** The ids of the characters that what a player has done so far unlocks. */
export function earnedByStanding(s: Standing): string[] {
	return CHARACTERS.filter((c) => {
		if (c.unlock.by === 'learn') return s.knows(c.home);
		return c.unlock.by === 'moment' && (MOMENTS_NOW[c.unlock.moment]?.(s) ?? false);
	}).map((c) => c.id);
}

/** The ids of the characters that the end of a round unlocks. */
export function earnedByRound(r: RoundEnd): string[] {
	// A round with no question answered is not a round played.
	if (r.total < 1) return [];
	return CHARACTERS.filter((c) => {
		if (c.unlock.by === 'play') return c.unlock.group === r.group;
		return c.unlock.by === 'moment' && (MOMENTS_AT_END[c.unlock.moment]?.(r) ?? false);
	}).map((c) => c.id);
}

/** The game a page is, from its address: "/play/flags", "/quiz/europe", "/usa/capitals". */
export function gameAt(pathname: string): Game | undefined {
	return ALL_GAMES.find((g) => pathname === g.path || pathname.startsWith(`${g.path}/`));
}

const PLAY: Record<PlayGroup, string> = {
	places: 'a game about where places are',
	looks: 'a game about shapes or flags',
	capitals: 'a game about capitals',
	figures: 'a game about facts and figures',
	lands: 'a game about the parts of one country'
};

/** What to do, and what was done. Each `how` goes before "to unlock the Lion". */
const MOMENT: Record<Moment, { how: string; why: string; where: string }> = {
	daily: {
		how: 'Play the daily challenge',
		why: 'You played the daily challenge.',
		where: '/play'
	},
	streak: {
		how: `Play the daily challenge ${STREAK_DAYS} days in a row`,
		why: `You played the daily challenge ${STREAK_DAYS} days in a row.`,
		where: '/play'
	},
	perfect: {
		how: `Get every answer right in a round of ${PERFECT_LENGTH} or more`,
		why: 'You got every answer right in a round.',
		where: '/play'
	},
	review: {
		how: 'Finish a review round',
		why: 'You finished a review round.',
		where: '/review'
	},
	night: {
		how: 'Finish a round at night',
		why: 'You finished a round at night.',
		where: '/play'
	},
	december: {
		how: 'Finish a round in December',
		why: 'You finished a round in December.',
		where: '/play'
	},
	fifty: {
		how: `Know ${KNOWN_PLACES} places`,
		why: `You know ${KNOWN_PLACES} places.`,
		where: '/learn'
	}
};

/** How to unlock a character, as an instruction with no full stop: "Learn Mexico". */
export function howOf(c: Character): string {
	const rule = c.unlock;
	if (rule.by === 'start') return 'Open from the start';
	if (rule.by === 'learn') return `Learn ${c.homeName}`;
	if (rule.by === 'play') return `Finish ${PLAY[rule.group]}`;
	return MOMENT[rule.moment].how;
}

/** What the player did to unlock a character, as a sentence: "You learned Mexico." */
export function whyOf(c: Character): string {
	const rule = c.unlock;
	if (rule.by === 'start') return 'It is open from the start.';
	if (rule.by === 'learn') return `You learned ${c.homeName}.`;
	if (rule.by === 'play') return `You finished ${PLAY[rule.group]}.`;
	return MOMENT[rule.moment].why;
}

/** The page to go to, to unlock a character: a path on this site, with its query. */
export function whereOf(c: Character): string {
	const rule = c.unlock;
	if (rule.by === 'learn') return `/?at=${c.home}`;
	if (rule.by === 'moment') return MOMENT[rule.moment].where;
	return '/play';
}
