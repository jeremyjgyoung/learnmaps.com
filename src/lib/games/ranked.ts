// The games with a round that counts on the leaderboards, and how many questions that
// round asks. It is the round the daily challenge plays (each game page sets it up when
// its address has `?daily`, `?ranked` or `?c=`), so everyone answers the same number.
// Add to the end and leave the order alone: a challenge link names a game by its place
// in this list (sharecode.ts).

export const RANKED_GAMES = [
	{ id: 'higher-or-lower', length: 5 },
	{ id: 'which-figure', length: 5 },
	{ id: 'hot-and-cold', length: 3 },
	{ id: 'border-route', length: 3 },
	{ id: 'size-sort', length: 5 },
	{ id: 'resized', length: 5 },
	{ id: 'further-north', length: 5 },
	{ id: 'capitals', length: 5 },
	{ id: 'flags', length: 5 },
	{ id: 'land-and-water', length: 5 },
	{ id: 'mystery-place', length: 3 }
] as const;

export type RankedId = (typeof RANKED_GAMES)[number]['id'];

/** How many questions a game's ranked round asks, or undefined when it has none. */
export function rankedLength(game: string): number | undefined {
	return RANKED_GAMES.find((g) => g.id === game)?.length;
}

const MS_PER_DAY = 86_400_000;

/** The ISO week a moment falls in, by the clock in Greenwich: "2026-W53". */
export function weekOf(date: Date): string {
	// The week belongs to the year its Thursday is in.
	const day = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
	day.setUTCDate(day.getUTCDate() + 4 - (day.getUTCDay() || 7));
	const first = Date.UTC(day.getUTCFullYear(), 0, 1);
	const week = Math.ceil(((day.getTime() - first) / MS_PER_DAY + 1) / 7);
	return `${day.getUTCFullYear()}-W${String(week).padStart(2, '0')}`;
}

/** Whether one score beats another: more right, or as many in less time. */
export function beats(
	a: { right: number; seconds: number },
	b: { right: number; seconds: number }
): boolean {
	return a.right > b.right || (a.right === b.right && a.seconds < b.seconds);
}

/** "0:52". */
export function clock(seconds: number): string {
	return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}
