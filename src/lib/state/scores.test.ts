import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ScoreSent } from '#lib/account.ts';
import { forgetScores, keepScore, sendWaiting, stillGood, withScore } from './scores.ts';

// A Tuesday, in week 53 of 2026.
const NOW = new Date('2026-12-29T15:00:00Z');
const daily = (day: string, right = 3): ScoreSent => ({
	kind: 'daily',
	game: 'flags',
	day,
	right,
	total: 5,
	seconds: 40
});
const ranked = (game: string, right: number, seconds = 40): ScoreSent => ({
	kind: 'ranked',
	game,
	right,
	total: 5,
	seconds
});
const after = (scores: ScoreSent[], now = NOW) =>
	scores.reduce((kept, s) => withScore(kept, s, now), [] as ReturnType<typeof withScore>);

describe('withScore', () => {
	it('keeps the first go of a day and the best round of each game', () => {
		const kept = after([
			daily('2026-12-29', 2),
			daily('2026-12-29', 5),
			ranked('flags', 3),
			ranked('flags', 4, 50),
			ranked('flags', 4, 60),
			ranked('capitals', 1)
		]).map((w) => w.score);
		expect(kept).toEqual([daily('2026-12-29', 2), ranked('flags', 4, 50), ranked('capitals', 1)]);
	});

	it('drops what the server would no longer take', () => {
		const kept = after([daily('2026-12-28'), daily('2026-12-29'), ranked('flags', 4)]);
		expect(stillGood(kept, NOW)).toHaveLength(3);
		expect(stillGood(kept, new Date('2026-12-30T15:00:00Z')).map((w) => w.score)).toEqual([
			daily('2026-12-29'),
			ranked('flags', 4)
		]);
		// The next week.
		expect(stillGood(kept, new Date('2027-01-04T15:00:00Z'))).toEqual([]);
	});
});

describe('sendWaiting', () => {
	let stored: Map<string, string>;
	let answers: Response[];
	const sent: ScoreSent[] = [];
	const waiting = () =>
		(JSON.parse(stored.get('learn-maps:scores') ?? '{"waiting":[]}') as { waiting: unknown[] })
			.waiting.length;

	beforeEach(() => {
		vi.useFakeTimers({ now: NOW });
		stored = new Map();
		sent.length = 0;
		vi.stubGlobal('localStorage', {
			getItem: (k: string) => stored.get(k) ?? null,
			setItem: (k: string, v: string) => void stored.set(k, v),
			removeItem: (k: string) => void stored.delete(k)
		});
		vi.stubGlobal('fetch', (_: string, init: { body: string }) => {
			sent.push(JSON.parse(init.body) as ScoreSent);
			const answer = answers.shift();
			return answer ? Promise.resolve(answer) : Promise.reject(new Error('offline'));
		});
	});
	afterEach(() => {
		vi.unstubAllGlobals();
		vi.useRealTimers();
	});

	it('sends each score once, and one the server refuses is not sent again', async () => {
		keepScore(daily('2026-12-29'));
		keepScore(ranked('flags', 4));
		answers = [Response.json({ kept: true }), Response.json({}, { status: 400 })];
		await sendWaiting();
		expect(sent).toEqual([daily('2026-12-29'), ranked('flags', 4)]);
		expect(waiting()).toBe(0);
		await sendWaiting();
		expect(sent).toHaveLength(2);
	});

	it('keeps what could not be sent, and stops there', async () => {
		keepScore(daily('2026-12-29'));
		keepScore(ranked('flags', 4));
		answers = [Response.json({}, { status: 401 })];
		await sendWaiting();
		expect(sent).toHaveLength(1);
		expect(waiting()).toBe(2);
	});

	it('gives back the first go of a day to send, and forgets all when told to', () => {
		keepScore(daily('2026-12-29', 2));
		expect(keepScore(daily('2026-12-29', 5))).toEqual(daily('2026-12-29', 2));
		forgetScores();
		expect(stored.size).toBe(0);
	});
});
