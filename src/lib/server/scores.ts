// Scores and the leaderboards made from them.
//
// A score is worked out in the browser, so the server cannot know it is true. It checks
// what it can: that the game has a ranked round, that the round was the right length,
// that the time is not impossibly short, and that a daily round is for the game of a day
// the clock agrees with. `profiles.hidden` takes anyone off every board by hand.

import { sql, type SQL } from 'drizzle-orm';
import type { BoardAnswer, BoardRow, BoardSpan, ScoreAnswer } from '#lib/account.ts';
import { gameOf, streakOf } from '#lib/daily.ts';
import { beats, rankedLength, weekOf } from '#lib/games/ranked.ts';
import { GAMES } from '#lib/games/registry.ts';
import { addDays } from '#lib/review.ts';
import { isDay } from '#lib/sync.ts';
import { and, eq } from 'drizzle-orm';
import type { AnyDb } from './db/anyDb.ts';
import { dailyScores, gameScores, learnerItems, profiles } from './db/schema.ts';
import { countUse, type Limit } from './limits.ts';
import { ensureProfile, publicId } from './profile.ts';
import { lockUser } from './sync.ts';

/** How often one account may send a score. */
export const SCORE_LIMIT: Limit = { max: 120, windowMs: 60 * 60_000 };

/** The fewest seconds a question can take, and the longest a round is taken to last. */
const MIN_SECONDS_EACH = 1;
const MAX_SECONDS = 60 * 60;

/** How many lines a board shows. */
export const BOARD_SIZE = 50;

/** Thrown when a score is not one a round could have. The message is for the log. */
export class BadScore extends Error {}

const utcDay = (now: Date) => now.toISOString().slice(0, 10);

const isCount = (v: unknown): v is number => typeof v === 'number' && Number.isInteger(v) && v >= 0;

/**
 * Take a score. `sent` is whatever the browser posted. A daily score is kept only if it
 * is the first of its day; a ranked one only if it beats the week's best so far.
 */
export async function submitScore(
	db: AnyDb,
	who: { id: string; name: string },
	sent: unknown,
	now = new Date()
): Promise<ScoreAnswer> {
	const s = (typeof sent === 'object' && sent !== null ? sent : {}) as Record<string, unknown>;
	const game = typeof s.game === 'string' ? s.game : '';
	const length = rankedLength(game);
	if (!length) throw new BadScore('no ranked round');
	const { right, total, seconds, day } = s;
	if (total !== length) throw new BadScore('wrong length');
	if (!isCount(right) || right > length) throw new BadScore('bad count');
	if (!isCount(seconds) || seconds < length * MIN_SECONDS_EACH || seconds > MAX_SECONDS) {
		throw new BadScore('bad time');
	}

	if (s.kind === 'daily') {
		const today = utcDay(now);
		// The player's day can be a day either side of the server's.
		if (!isDay(day) || day < addDays(today, -1) || day > addDays(today, 1)) {
			throw new BadScore('not today');
		}
		if (gameOf(day, GAMES).id !== game) throw new BadScore('not the game of the day');
		return db.transaction(async (tx) => {
			await lockUser(tx, who.id);
			await countUse(tx, who.id, 'score', SCORE_LIMIT, now);
			await ensureProfile(tx, who);
			const made = await tx
				.insert(dailyScores)
				.values({ userId: who.id, day, game, right, total, seconds })
				.onConflictDoNothing()
				.returning({ day: dailyScores.day });
			// The streak counts every day played, on any device, signed in or not: the days
			// with a score here and the days the browser has synced.
			const scored = await tx
				.select({ day: dailyScores.day })
				.from(dailyScores)
				.where(eq(dailyScores.userId, who.id));
			const synced = await tx
				.select({ day: learnerItems.itemKey })
				.from(learnerItems)
				.where(and(eq(learnerItems.userId, who.id), eq(learnerItems.collection, 'daily')));
			const days = [...scored, ...synced].map((r) => r.day).filter((d) => d <= day);
			const streak = streakOf([...days, day], day);
			await tx
				.update(profiles)
				.set({ streak, streakDay: day, updatedAt: now })
				.where(
					and(
						eq(profiles.userId, who.id),
						sql`(${profiles.streakDay} is null or ${profiles.streakDay} <= ${day})`
					)
				);
			return { kept: made.length > 0, streak };
		});
	}

	if (s.kind !== 'ranked') throw new BadScore('bad kind');
	const week = weekOf(now);
	return db.transaction(async (tx) => {
		await lockUser(tx, who.id);
		await countUse(tx, who.id, 'score', SCORE_LIMIT, now);
		await ensureProfile(tx, who);
		const mine = and(
			eq(gameScores.userId, who.id),
			eq(gameScores.game, game),
			eq(gameScores.week, week)
		);
		const [best] = await tx.select().from(gameScores).where(mine);
		if (best && !beats({ right, seconds }, best)) return { kept: false };
		await tx
			.insert(gameScores)
			.values({ userId: who.id, game, week, right, total, seconds, updatedAt: now })
			.onConflictDoUpdate({
				target: [gameScores.userId, gameScores.game, gameScores.week],
				set: { right, total, seconds, updatedAt: now }
			});
		return { kept: true };
	});
}

/** Which board is being asked for. */
export type BoardQuery =
	| { kind: 'today'; day: string }
	| { kind: 'streaks' }
	| { kind: 'game'; game: string; span: BoardSpan };

/** A board from an address's query, or null when it names none. */
export function readBoardQuery(params: URLSearchParams): BoardQuery | null {
	const kind = params.get('board');
	if (kind === 'streaks') return { kind };
	if (kind === 'today') {
		const day = params.get('day');
		return isDay(day) ? { kind, day } : null;
	}
	if (kind === 'game') {
		const game = params.get('game') ?? '';
		const span = params.get('span');
		if (!rankedLength(game) || (span !== 'week' && span !== 'all')) return null;
		return { kind, game, span };
	}
	return null;
}

/**
 * Everyone with an entry on a board, one line each: who, the figure to rank by
 * ("right": answers, or days in a row), the time to break ties with, and when.
 */
function entries(q: BoardQuery, now: Date): SQL {
	if (q.kind === 'today') {
		return sql`select user_id, "right", total, seconds, created_at as at from daily_scores where day = ${q.day}`;
	}
	if (q.kind === 'streaks') {
		// A streak is alive if the challenge was played today or yesterday. A day more is
		// allowed for the player's day running behind the server's.
		const since = addDays(utcDay(now), -2);
		return sql`select user_id, streak as "right", 0 as total, 0 as seconds, updated_at as at from profiles where streak > 0 and streak_day >= ${since}`;
	}
	if (q.span === 'week') {
		return sql`select user_id, "right", total, seconds, updated_at as at from game_scores where game = ${q.game} and week = ${weekOf(now)}`;
	}
	return sql`select distinct on (user_id) user_id, "right", total, seconds, updated_at as at from game_scores where game = ${q.game} order by user_id, "right" desc, seconds asc`;
}

type Line = {
	user_id: string;
	right: number;
	total: number;
	seconds: number;
	display_name: string;
	picture: string;
	character: string;
	image: string | null;
};

/** Only people who said yes, and whom nobody has taken off. */
const VISIBLE = sql`p.on_board and not p.hidden`;

async function rowsOf<T>(db: AnyDb, query: SQL): Promise<T[]> {
	const result = (await db.execute(query)) as unknown as { rows: T[] };
	return result.rows;
}

function shown(q: BoardQuery, line: Line, rank: number): BoardRow {
	const photo = line.picture === 'photo';
	const row: BoardRow = {
		rank,
		id: publicId(line.user_id),
		name: line.display_name,
		picture: photo ? 'photo' : 'character',
		character: line.character,
		// A photo is given out only for someone who chose to show it.
		image: photo ? line.image : null
	};
	if (q.kind === 'streaks') row.streak = line.right;
	else Object.assign(row, { right: line.right, total: line.total, seconds: line.seconds });
	return row;
}

/** The top of a board, and how many are on it. */
export async function boardOf(
	db: AnyDb,
	q: BoardQuery,
	now = new Date()
): Promise<Omit<BoardAnswer, 'me'>> {
	const from = sql`from (${entries(q, now)}) e join profiles p on p.user_id = e.user_id join "user" u on u.id = e.user_id where ${VISIBLE}`;
	const lines = await rowsOf<Line>(
		db,
		sql`select e.user_id, e."right", e.total, e.seconds, p.display_name, p.picture, p.character, u.image ${from} order by e."right" desc, e.seconds asc, e.at asc, e.user_id asc limit ${BOARD_SIZE}`
	);
	const [{ n }] = await rowsOf<{ n: number }>(db, sql`select count(*)::int as n ${from}`);
	// Equal scores share a place.
	let rank = 0;
	const rows = lines.map((line, i) => {
		const before = lines[i - 1];
		if (!before || before.right !== line.right || before.seconds !== line.seconds) rank = i + 1;
		return shown(q, line, rank);
	});
	return { rows, players: n };
}

/** One person's own line on a board, or null when they are not on it. */
export async function lineOf(
	db: AnyDb,
	userId: string,
	q: BoardQuery,
	now = new Date()
): Promise<BoardRow | null> {
	const from = sql`from (${entries(q, now)}) e join profiles p on p.user_id = e.user_id join "user" u on u.id = e.user_id where ${VISIBLE}`;
	const [mine] = await rowsOf<Line>(
		db,
		sql`select e.user_id, e."right", e.total, e.seconds, p.display_name, p.picture, p.character, u.image ${from} and e.user_id = ${userId}`
	);
	if (!mine) return null;
	const [{ n }] = await rowsOf<{ n: number }>(
		db,
		sql`select count(*)::int as n ${from} and (e."right" > ${mine.right} or (e."right" = ${mine.right} and e.seconds < ${mine.seconds}))`
	);
	return shown(q, mine, n + 1);
}
