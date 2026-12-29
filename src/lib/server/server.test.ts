// The server's queries, run on an in-process Postgres built from the committed
// migrations: sync, profiles, scores, the leaderboards and deleting an account.
import { readFileSync, readdirSync } from 'node:fs';
import { eq } from 'drizzle-orm';
import { beforeEach, describe, expect, it } from 'vitest';
import { gameOf } from '#lib/daily.ts';
import { rankedLength, weekOf } from '#lib/games/ranked.ts';
import { GAMES } from '#lib/games/registry.ts';
import { emptyState, type SyncState } from '#lib/sync.ts';
import { dailyScores, gameScores, learnerItems, profiles, rateCounts, user } from './db/schema.ts';
import { testDb, testUser } from './db/testing.ts';
import { TooMany } from './limits.ts';
import { BadProfile, changeProfile, deleteAccount, profileOf, publicId } from './profile.ts';
import { BadScore, boardOf, lineOf, readBoardQuery, submitScore } from './scores.ts';
import { SYNC_LIMIT, storedState, syncUser } from './sync.ts';

type Db = Awaited<ReturnType<typeof testDb>>;

const NOW = new Date('2026-12-28T15:00:00Z');
const TODAY = '2026-12-28';
const GAME = gameOf(TODAY, GAMES).id;
const LENGTH = rankedLength(GAME)!;
const state = (s: Partial<SyncState>): SyncState => ({ ...emptyState(), ...s });
const who = (id: string, name = id) => ({ id, name });

let db: Db;
beforeEach(async () => {
	db = await testDb();
});

describe('the migrations', () => {
	it('hang every table of a person’s off their account, to be deleted with it', () => {
		const sql = readdirSync('drizzle')
			.filter((f) => f.endsWith('.sql'))
			.map((f) => readFileSync(`drizzle/${f}`, 'utf8'))
			.join('\n');
		for (const table of [
			'session',
			'account',
			'learner_items',
			'rate_counts',
			'profiles',
			'daily_scores',
			'game_scores'
		]) {
			expect(sql, table).toMatch(
				new RegExp(
					`ALTER TABLE "${table}" ADD CONSTRAINT[^;]+REFERENCES "public"."user"\\("id"\\) ON DELETE cascade`
				)
			);
		}
	});
});

describe('a first sign-in', () => {
	it('brings what was played signed out: the progress, then the score and its streak', async () => {
		await testUser(db, 'ana');
		const played = { game: GAME, marks: Array<boolean>(LENGTH).fill(true), seconds: 40 };
		const synced = await syncUser(
			db,
			'ana',
			{
				state: state({
					daily: { '2026-12-26': played, '2026-12-27': played, [TODAY]: played },
					lessons: { 'population:africa': { seen: 12, of: 54 } }
				})
			},
			NOW
		);
		expect(synced.state.lessons).toEqual({ 'population:africa': { seen: 12, of: 54 } });
		const score = { kind: 'daily', game: GAME, day: TODAY, right: LENGTH, total: LENGTH };
		const answer = await submitScore(db, who('ana'), { ...score, seconds: 40 }, NOW);
		expect(answer).toEqual({ kept: true, streak: 3 });
	});
});

describe('syncUser', () => {
	it('stores a first device’s progress and gives a second device both', async () => {
		await testUser(db, 'ana');
		const first = await syncUser(
			db,
			'ana',
			{
				state: state({
					places: { chad: { seen: true, right: 2, wrong: 0 } },
					cards: { 'flag:mali': { box: 1, due: '2026-12-29' } },
					daily: { [TODAY]: { game: GAME, marks: [true, false], seconds: 40 } }
				})
			},
			NOW
		);
		expect(first.state.places.chad.right).toBe(2);

		const second = await syncUser(
			db,
			'ana',
			{
				state: state({
					places: {
						chad: { seen: true, right: 1, wrong: 3 },
						fiji: { seen: true, right: 0, wrong: 0 }
					}
				})
			},
			NOW
		);
		expect(second.state.places).toEqual({
			chad: { seen: true, right: 2, wrong: 3 },
			fiji: { seen: true, right: 0, wrong: 0 }
		});
		expect(second.state.cards['flag:mali']).toEqual({ box: 1, due: '2026-12-29' });
		expect(Object.keys(second.state.daily)).toEqual([TODAY]);
		expect(await storedState(db, 'ana')).toEqual(second.state);
	});

	it('keeps each account’s progress apart', async () => {
		await testUser(db, 'ana');
		await testUser(db, 'ben');
		await syncUser(
			db,
			'ana',
			{ state: state({ places: { chad: { seen: true, right: 1, wrong: 0 } } }) },
			NOW
		);
		const ben = await syncUser(db, 'ben', { state: emptyState() }, NOW);
		expect(ben.state).toEqual(emptyState());
	});

	it('takes nonsense as nothing sent, and never stores it', async () => {
		await testUser(db, 'ana');
		for (const body of [
			null,
			'x',
			{ state: 7 },
			{ state: { places: { 'BAD KEY': {} }, cards: [1, 2] } }
		]) {
			expect((await syncUser(db, 'ana', body, NOW)).state).toEqual(emptyState());
		}
		expect(await db.select().from(learnerItems)).toHaveLength(0);
	});

	it('writes only what changed', async () => {
		await testUser(db, 'ana');
		const sent = {
			state: state({
				places: {
					chad: { seen: true, right: 1, wrong: 0 },
					mali: { seen: true, right: 0, wrong: 0 }
				}
			})
		};
		await syncUser(db, 'ana', sent, NOW);
		const later = new Date(NOW.getTime() + 60_000);
		sent.state.places.mali = { seen: true, right: 4, wrong: 0 };
		await syncUser(db, 'ana', sent, later);
		const rows = await db.select().from(learnerItems);
		const at = Object.fromEntries(rows.map((r) => [r.itemKey, r.updatedAt.getTime()]));
		expect(at.chad).toBe(NOW.getTime());
		expect(at.mali).toBe(later.getTime());
	});

	it('refuses an account that syncs too often, then lets it back in', async () => {
		await testUser(db, 'ana');
		for (let i = 0; i < SYNC_LIMIT.max; i++) await syncUser(db, 'ana', {}, NOW);
		await expect(syncUser(db, 'ana', {}, NOW)).rejects.toBeInstanceOf(TooMany);
		const after = new Date(NOW.getTime() + SYNC_LIMIT.windowMs);
		expect((await syncUser(db, 'ana', {}, after)).state).toEqual(emptyState());
	});
});

describe('profiles', () => {
	it('starts someone off the boards, under their first name, wearing a starter', async () => {
		await testUser(db, 'ana', 'Ana Souza');
		const p = await profileOf(db, who('ana', 'Ana Souza'));
		expect(p).toMatchObject({ name: 'Ana', picture: 'character', onBoard: false, asked: false });
		// Asked twice, the same row.
		expect(await profileOf(db, who('ana', 'Ana Souza'))).toEqual(p);
	});

	it('saves a change and counts it as an answer to the question', async () => {
		await testUser(db, 'ana');
		const p = await changeProfile(
			db,
			who('ana'),
			{ name: '  Ana   S ', picture: 'photo', character: 'lion', onBoard: true },
			NOW
		);
		expect(p).toEqual({
			name: 'Ana S',
			picture: 'photo',
			character: 'lion',
			onBoard: true,
			asked: true
		});
	});

	it('refuses a rude name, a character that does not exist and half a form', async () => {
		await testUser(db, 'ana');
		const good = { name: 'Ana', picture: 'character', character: 'lion', onBoard: false };
		for (const bad of [
			{ ...good, name: 'sh1thead' },
			{ ...good, name: 'A' },
			{ ...good, character: 'dragon' },
			{ ...good, picture: 'drawing' },
			{ ...good, onBoard: 'yes' },
			null
		]) {
			await expect(changeProfile(db, who('ana'), bad, NOW)).rejects.toBeInstanceOf(BadProfile);
		}
	});

	it('lets a locked character be worn only by someone who has unlocked it', async () => {
		await testUser(db, 'ana');
		const axolotl = { name: 'Ana', picture: 'character', character: 'axolotl', onBoard: false };
		await expect(changeProfile(db, who('ana'), axolotl, NOW)).rejects.toThrow(
			'Learn Mexico to unlock the Axolotl.'
		);
		// Knowing the place is not enough: the browser says when the character is unlocked.
		await syncUser(
			db,
			'ana',
			{ state: state({ places: { mexico: { seen: true, right: 2, wrong: 1 } } }) },
			NOW
		);
		await expect(changeProfile(db, who('ana'), axolotl, NOW)).rejects.toBeInstanceOf(BadProfile);
		await syncUser(
			db,
			'ana',
			{ state: state({ characters: { axolotl: { on: '2026-12-28' } } }) },
			NOW
		);
		expect((await changeProfile(db, who('ana'), axolotl, NOW)).character).toBe('axolotl');
		// One that is worn stays theirs.
		const fennec = { ...axolotl, character: 'fennec' };
		await expect(changeProfile(db, who('ana'), fennec, NOW)).rejects.toThrow(
			'Finish a round at night to unlock the Fennec fox.'
		);
		expect((await changeProfile(db, who('ana'), axolotl, NOW)).character).toBe('axolotl');
	});
});

describe('scores and boards', () => {
	const daily = (right: number, seconds: number, day = TODAY) => ({
		kind: 'daily',
		game: GAME,
		day,
		right,
		total: LENGTH,
		seconds
	});
	const ranked = (right: number, seconds: number, game = 'flags') => ({
		kind: 'ranked',
		game,
		right,
		total: rankedLength(game),
		seconds
	});
	const join = (id: string, onBoard = true) =>
		changeProfile(db, who(id), { name: id, picture: 'character', character: 'lion', onBoard }, NOW);

	it('keeps the first go at a day and no later one', async () => {
		await testUser(db, 'ana');
		expect(await submitScore(db, who('ana'), daily(LENGTH - 1, 40), NOW)).toEqual({
			kept: true,
			streak: 1
		});
		expect((await submitScore(db, who('ana'), daily(LENGTH, 20), NOW)).kept).toBe(false);
		const [row] = await db.select().from(dailyScores);
		expect(row).toMatchObject({ right: LENGTH - 1, seconds: 40 });
	});

	it('counts a streak from the days synced as well as the days scored', async () => {
		await testUser(db, 'ana');
		await syncUser(
			db,
			'ana',
			{
				state: state({
					daily: {
						'2026-12-26': { game: 'x', marks: [true] },
						'2026-12-27': { game: 'x', marks: [true] }
					}
				})
			},
			NOW
		);
		expect((await submitScore(db, who('ana'), daily(LENGTH, 30), NOW)).streak).toBe(3);
		const [p] = await db.select().from(profiles);
		expect(p).toMatchObject({ streak: 3, streakDay: TODAY });
	});

	it('keeps a week’s best ranked round', async () => {
		await testUser(db, 'ana');
		expect((await submitScore(db, who('ana'), ranked(3, 50), NOW)).kept).toBe(true);
		expect((await submitScore(db, who('ana'), ranked(3, 60), NOW)).kept).toBe(false);
		expect((await submitScore(db, who('ana'), ranked(4, 90), NOW)).kept).toBe(true);
		expect((await submitScore(db, who('ana'), ranked(4, 70), NOW)).kept).toBe(true);
		const rows = await db.select().from(gameScores);
		expect(rows).toHaveLength(1);
		expect(rows[0]).toMatchObject({ right: 4, seconds: 70, week: weekOf(NOW) });
	});

	it('refuses a score no round could have', async () => {
		await testUser(db, 'ana');
		const other = GAMES.find((g) => g.daily && g.id !== GAME)!.id;
		for (const bad of [
			ranked(6, 30),
			ranked(-1, 30),
			ranked(5, 2),
			ranked(5, 99_999),
			{ ...ranked(5, 30), total: 10 },
			{ ...ranked(5, 30), game: 'quiz' },
			{ ...ranked(5, 30), kind: 'practice' },
			daily(LENGTH, 30, '2026-12-20'),
			daily(LENGTH, 30, 'today'),
			{ ...daily(rankedLength(other)!, 30), game: other, total: rankedLength(other) },
			null
		]) {
			await expect(
				submitScore(db, who('ana'), bad, NOW),
				JSON.stringify(bad)
			).rejects.toBeInstanceOf(BadScore);
		}
		expect(await db.select().from(dailyScores)).toHaveLength(0);
		expect(await db.select().from(gameScores)).toHaveLength(0);
	});

	it('ranks today by answers then time, and shows only those who joined', async () => {
		for (const id of ['ana', 'ben', 'cy', 'dee', 'eve']) await testUser(db, id);
		await join('ana');
		await join('ben');
		await join('cy');
		await join('dee', false);
		// eve never answered the question, so she is off the boards.
		await submitScore(db, who('ana'), daily(LENGTH - 1, 20), NOW);
		await submitScore(db, who('ben'), daily(LENGTH, 50), NOW);
		await submitScore(db, who('cy'), daily(LENGTH, 30), NOW);
		await submitScore(db, who('dee'), daily(LENGTH, 5), NOW);
		await submitScore(db, who('eve'), daily(LENGTH, 6), NOW);

		const q = { kind: 'today', day: TODAY } as const;
		const board = await boardOf(db, q, NOW);
		expect(board.players).toBe(3);
		expect(board.rows.map((r) => [r.rank, r.name, r.right, r.seconds])).toEqual([
			[1, 'cy', LENGTH, 30],
			[2, 'ben', LENGTH, 50],
			[3, 'ana', LENGTH - 1, 20]
		]);
		expect(board.rows[0].id).toBe(publicId('cy'));
		expect(JSON.stringify(board)).not.toContain('example.test');

		expect((await lineOf(db, 'ana', q, NOW))?.rank).toBe(3);
		expect(await lineOf(db, 'dee', q, NOW)).toBeNull();
		expect((await boardOf(db, { kind: 'today', day: '2026-12-27' }, NOW)).rows).toEqual([]);
	});

	it('takes a hidden player off, and gives a photo only for someone who shows it', async () => {
		await testUser(db, 'ana');
		await testUser(db, 'ben');
		await db
			.update(user)
			.set({ image: 'https://photos.example/ana.jpg' })
			.where(eq(user.id, 'ana'));
		await db
			.update(user)
			.set({ image: 'https://photos.example/ben.jpg' })
			.where(eq(user.id, 'ben'));
		await changeProfile(
			db,
			who('ana'),
			{ name: 'ana', picture: 'photo', character: 'lion', onBoard: true },
			NOW
		);
		await join('ben');
		await submitScore(db, who('ana'), ranked(5, 30), NOW);
		await submitScore(db, who('ben'), ranked(5, 30), NOW);
		const q = { kind: 'game', game: 'flags', span: 'week' } as const;
		const rows = (await boardOf(db, q, NOW)).rows;
		expect(rows.map((r) => r.rank)).toEqual([1, 1]);
		expect(rows.find((r) => r.name === 'ana')?.image).toBe('https://photos.example/ana.jpg');
		expect(rows.find((r) => r.name === 'ben')?.image).toBeNull();

		await db.update(profiles).set({ hidden: true }).where(eq(profiles.userId, 'ana'));
		expect((await boardOf(db, q, NOW)).rows.map((r) => r.name)).toEqual(['ben']);
		expect(await lineOf(db, 'ana', q, NOW)).toBeNull();
	});

	it('shows this week’s best and the best of all weeks', async () => {
		await testUser(db, 'ana');
		await testUser(db, 'ben');
		await join('ana');
		await join('ben');
		const lastWeek = new Date('2026-12-20T12:00:00Z');
		await submitScore(db, who('ana'), ranked(5, 25), lastWeek);
		await submitScore(db, who('ana'), ranked(3, 40), NOW);
		await submitScore(db, who('ben'), ranked(4, 30), NOW);

		const week = await boardOf(db, { kind: 'game', game: 'flags', span: 'week' }, NOW);
		expect(week.rows.map((r) => [r.name, r.right])).toEqual([
			['ben', 4],
			['ana', 3]
		]);
		const all = await boardOf(db, { kind: 'game', game: 'flags', span: 'all' }, NOW);
		expect(all.rows.map((r) => [r.name, r.right, r.seconds])).toEqual([
			['ana', 5, 25],
			['ben', 4, 30]
		]);
		expect(all.players).toBe(2);
		expect((await lineOf(db, 'ben', { kind: 'game', game: 'flags', span: 'all' }, NOW))?.rank).toBe(
			2
		);
	});

	it('lists live streaks, longest first', async () => {
		for (const id of ['ana', 'ben', 'cy']) {
			await testUser(db, id);
			await join(id);
		}
		await syncUser(
			db,
			'ana',
			{ state: state({ daily: { '2026-12-27': { game: 'x', marks: [true] } } }) },
			NOW
		);
		await submitScore(db, who('ana'), daily(LENGTH, 30), NOW);
		await submitScore(db, who('ben'), daily(LENGTH, 30), NOW);
		// cy last played a week ago: that streak is over.
		await db
			.update(profiles)
			.set({ streak: 9, streakDay: '2026-12-21' })
			.where(eq(profiles.userId, 'cy'));
		const board = await boardOf(db, { kind: 'streaks' }, NOW);
		expect(board.rows.map((r) => [r.name, r.streak])).toEqual([
			['ana', 2],
			['ben', 1]
		]);
		expect(board.rows[0].right).toBeUndefined();
	});

	it('reads a board from an address, or none', () => {
		const read = (q: string) => readBoardQuery(new URLSearchParams(q));
		expect(read('board=streaks')).toEqual({ kind: 'streaks' });
		expect(read(`board=today&day=${TODAY}`)).toEqual({ kind: 'today', day: TODAY });
		expect(read('board=game&game=flags&span=all')).toEqual({
			kind: 'game',
			game: 'flags',
			span: 'all'
		});
		for (const bad of [
			'',
			'board=today',
			'board=today&day=x',
			'board=game&game=quiz&span=week',
			'board=game&game=flags',
			'board=all'
		]) {
			expect(read(bad), bad).toBeNull();
		}
	});
});

describe('deleteAccount', () => {
	it('takes everything of theirs with it, and nobody else’s', async () => {
		await testUser(db, 'ana');
		await testUser(db, 'ben');
		for (const id of ['ana', 'ben']) {
			await syncUser(
				db,
				id,
				{ state: state({ places: { chad: { seen: true, right: 1, wrong: 0 } } }) },
				NOW
			);
			await changeProfile(
				db,
				who(id),
				{ name: id, picture: 'character', character: 'lion', onBoard: true },
				NOW
			);
			await submitScore(
				db,
				who(id),
				{ kind: 'ranked', game: 'flags', right: 5, total: 5, seconds: 30 },
				NOW
			);
			await submitScore(
				db,
				who(id),
				{ kind: 'daily', game: GAME, day: TODAY, right: LENGTH, total: LENGTH, seconds: 30 },
				NOW
			);
		}
		await deleteAccount(db, 'ana');
		for (const table of [learnerItems, rateCounts, profiles, dailyScores, gameScores]) {
			const rows = await db.select({ userId: table.userId }).from(table);
			expect(rows.length).toBeGreaterThan(0);
			expect(rows.every((r) => r.userId === 'ben')).toBe(true);
		}
		expect((await db.select().from(user)).map((u) => u.id)).toEqual(['ben']);
	});
});
