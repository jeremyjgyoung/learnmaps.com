// When to look at something again. Each thing the learner has missed gets a card in a
// box: a miss puts it in the first box, due the next day; each answer right first time on
// the day it is due moves it up a box and further off. Past the last box it is known, and
// the card is dropped. Pure functions only: days are passed in, never read from a clock.

/** What a card tests: where a place is, its capital, or its flag. */
export type Skill = 'place' | 'capital' | 'flag';

export type Card = {
	/** 1 to `GAPS.length`. */
	box: number;
	/** The day it is next due, as "2026-12-06" in the learner's own time. */
	due: string;
};

export type Cards = Record<string, Card>;

/** Days until a card in each box is due again: a card in box 1 is due a day later. */
export const GAPS = [1, 2, 4, 8, 16] as const;

export const SKILLS: readonly { id: Skill; one: string; many: string }[] = [
	{ id: 'place', one: 'place', many: 'places' },
	{ id: 'capital', one: 'capital', many: 'capitals' },
	{ id: 'flag', one: 'flag', many: 'flags' }
];

export function cardKey(skill: Skill, id: string): string {
	return `${skill}:${id}`;
}

export function splitKey(key: string): { skill: Skill; id: string } {
	const at = key.indexOf(':');
	return { skill: key.slice(0, at) as Skill, id: key.slice(at + 1) };
}

/** A date as a day in the learner's own time: "2026-12-06". */
export function dayOf(date: Date): string {
	const pad = (n: number) => String(n).padStart(2, '0');
	return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** The day `n` days after `day`. */
export function addDays(day: string, n: number): string {
	const [y, m, d] = day.split('-').map(Number);
	// Noon keeps a change of clocks from moving the date.
	return dayOf(new Date(y, m - 1, d + n, 12));
}

/**
 * The card after an answer, or null when there should be none. A miss always starts the
 * card again. A right answer moves it on only when it was due, so that a place answered
 * in an ordinary round before its day still comes up on that day; a right answer with no
 * card leaves none, as there is nothing to look at again.
 */
export function schedule(card: Card | undefined, firstTry: boolean, today: string): Card | null {
	if (!firstTry) return { box: 1, due: addDays(today, GAPS[0]) };
	if (!card) return null;
	if (card.due > today) return card;
	const box = card.box + 1;
	return box > GAPS.length ? null : { box, due: addDays(today, GAPS[box - 1]) };
}

/** The keys of the cards due on or before `today`, the longest overdue first. */
export function dueOn(cards: Cards, today: string, skill?: Skill): string[] {
	return Object.entries(cards)
		.filter(([key, card]) => card.due <= today && (!skill || splitKey(key).skill === skill))
		.sort(([a, x], [b, y]) => x.due.localeCompare(y.due) || a.localeCompare(b))
		.map(([key]) => key);
}

/** "3 places", "1 capital". */
export function countOf(skill: Skill, n: number): string {
	const s = SKILLS.find((k) => k.id === skill)!;
	return `${n} ${n === 1 ? s.one : s.many}`;
}

/**
 * Cards for progress saved before there were cards: each place missed more often than
 * it was answered right comes up for review straight away.
 */
export function cardsFromTallies(
	tallies: Record<string, { right: number; wrong: number }>,
	today: string
): Cards {
	const cards: Cards = {};
	for (const [id, t] of Object.entries(tallies)) {
		if (t.wrong > t.right) cards[cardKey('place', id)] = { box: 1, due: today };
	}
	return cards;
}
