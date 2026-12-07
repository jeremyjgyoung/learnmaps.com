// The daily challenge: one game a day, the same short round for everyone that day.
// Pure functions only; the day is passed in, as "2026-12-06" in the learner's own time.

/** The first daily challenge: day 1. */
export const FIRST_DAY = '2026-12-01';

const MS_PER_DAY = 86_400_000;

function utc(day: string): number {
	const [y, m, d] = day.split('-').map(Number);
	return Date.UTC(y, m - 1, d);
}

/** Which challenge a day is: 1 for the first. */
export function dayNumber(day: string): number {
	return Math.round((utc(day) - utc(FIRST_DAY)) / MS_PER_DAY) + 1;
}

/** The seed for a day's round, so that the same day always deals the same questions. */
export function seedOf(day: string): number {
	// Spread neighbouring days far apart (Knuth's multiplicative hash).
	return Math.imul(dayNumber(day) + 1000, 2654435761) >>> 0;
}

/** The game of the day: the games that can be one take turns, in the order given. */
export function gameOf<G extends { daily: boolean }>(day: string, games: readonly G[]): G {
	const turns = games.filter((g) => g.daily);
	const n = dayNumber(day) - 1;
	return turns[((n % turns.length) + turns.length) % turns.length];
}

/**
 * How many days in a row the challenge has been played, up to `today`. A streak is not
 * broken until a whole day goes by without it, so yesterday's still counts this morning.
 */
export function streakOf(days: Iterable<string>, today: string): number {
	const played = new Set(days);
	let at = dayNumber(today);
	if (!played.has(dayFrom(at))) at -= 1;
	let streak = 0;
	while (played.has(dayFrom(at))) {
		streak += 1;
		at -= 1;
	}
	return streak;
}

/** The day with the given number. */
export function dayFrom(n: number): string {
	return new Date(utc(FIRST_DAY) + (n - 1) * MS_PER_DAY).toISOString().slice(0, 10);
}

/** What the Share button sends: the game, a square for each answer and the streak. */
export function shareText(o: {
	day: string;
	game: string;
	marks: readonly boolean[];
	streak: number;
}): string {
	const right = o.marks.filter(Boolean).length;
	const squares = o.marks.map((m) => (m ? '🟩' : '⬜')).join('');
	const days = o.streak === 1 ? '1 day' : `${o.streak} days`;
	return [
		`Learn Maps · day ${dayNumber(o.day)} · ${o.game}`,
		`${squares} ${right}/${o.marks.length} first try`,
		`Streak: ${days}`
	].join('\n');
}
