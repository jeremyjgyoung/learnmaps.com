// How the characters are unlocked: which ones a player has earned from what they have
// done, and the words that say how. Pure functions; what the player has done is handed
// in. Each character's own rule is in data/characters.ts.
//
// Two kinds of rule. Some hold or not at any moment (the place is learned, the streak is
// long enough): `earnedByStanding`. The others happen when a round ends (a game was
// finished, it was night): `earnedByRound`.
import { CHARACTERS, type Character, type Moment, type PlayGroup } from './data/characters.ts';
import { ALL_GAMES, type Game } from './games/registry.ts';
import { m } from './i18n/index.ts';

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

// In English whatever the language of the page: see `howOf`.
const PLAY: Record<PlayGroup, string> = {
	places: 'a game about where places are',
	looks: 'a game about shapes or flags',
	capitals: 'a game about capitals',
	figures: 'a game about facts and figures',
	lands: 'a game about the parts of one country'
};

/**
 * What to do, and the page to do it on. Each `how` goes before "to unlock the Lion", and
 * is in English whatever the language of the page: see `howOf`.
 */
const MOMENT: Record<Moment, { how: string; where: string }> = {
	daily: { how: 'Play the daily challenge', where: '/play' },
	streak: { how: `Play the daily challenge ${STREAK_DAYS} days in a row`, where: '/play' },
	perfect: {
		how: `Get every answer right in a round of ${PERFECT_LENGTH} or more`,
		where: '/play'
	},
	review: { how: 'Finish a review round', where: '/review' },
	night: { how: 'Finish a round at night', where: '/play' },
	december: { how: 'Finish a round in December', where: '/play' },
	fifty: { how: `Know ${KNOWN_PLACES} places`, where: '/learn' }
};

/**
 * How to unlock a character, in English whatever the language of the page. Only the
 * server uses it, in an answer (server/profile.ts): the server reads no dictionary. No
 * page shows it. The pages say it with `howTo`.
 */
export function howOf(c: Character): string {
	const rule = c.unlock;
	if (rule.by === 'start') return 'Open from the start';
	if (rule.by === 'learn') return `Learn ${c.homeName}`;
	if (rule.by === 'play') return `Finish ${PLAY[rule.group]}`;
	return MOMENT[rule.moment].how;
}

/**
 * How to unlock a character, in the language of the page, as an instruction with no full
 * stop: "Learn Mexico".
 */
export function howTo(c: Character): string {
	const rule = c.unlock;
	const how = m.account.animals.how;
	if (rule.by === 'start') return how.start;
	if (rule.by === 'learn') return how.learn(c.homeName);
	if (rule.by === 'play') return how.play[rule.group];
	switch (rule.moment) {
		case 'daily':
			return how.daily;
		case 'streak':
			return how.streak(STREAK_DAYS);
		case 'perfect':
			return how.perfect(PERFECT_LENGTH);
		case 'review':
			return how.review;
		case 'night':
			return how.night;
		case 'december':
			return how.december;
		case 'fifty':
			return how.known(KNOWN_PLACES);
	}
}

/** What the player did to unlock a character, as a sentence: "You learnt Mexico." */
export function whyOf(c: Character): string {
	const rule = c.unlock;
	const why = m.account.animals.why;
	if (rule.by === 'start') return why.start;
	if (rule.by === 'learn') return why.learn(c.homeName);
	if (rule.by === 'play') return why.play[rule.group];
	switch (rule.moment) {
		case 'daily':
			return why.daily;
		case 'streak':
			return why.streak(STREAK_DAYS);
		case 'perfect':
			return why.perfect;
		case 'review':
			return why.review;
		case 'night':
			return why.night;
		case 'december':
			return why.december;
		case 'fifty':
			return why.known(KNOWN_PLACES);
	}
}

/** The page to go to, to unlock a character: a path on this site, with its query. */
export function whereOf(c: Character): string {
	const rule = c.unlock;
	if (rule.by === 'learn') return `/?at=${c.home}`;
	if (rule.by === 'moment') return MOMENT[rule.moment].where;
	return '/play';
}
