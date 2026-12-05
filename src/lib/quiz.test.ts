import { describe, expect, it } from 'vitest';
import { CONTINENTS, COUNTRY, countriesIn, quizPool } from './data/countries';
import meta from './data/generated/meta.json';
import {
	advance,
	answer,
	buildRound,
	giveUp,
	isFinished,
	mulberry32,
	roundLength,
	REVEAL_AFTER,
	settle,
	shuffle,
	startRound,
	summarize,
	type RoundOptions
} from './quiz';

const points = meta.points as Record<string, { nb: string[] }>;
const base = (over: Partial<RoundOptions> = {}): RoundOptions => ({
	pool: quizPool('south-america', false).map((c) => c.id),
	type: 'find',
	length: 10,
	rng: mulberry32(7),
	all: quizPool('world', false).map((c) => c.id),
	neighbours: (id) => points[id].nb,
	group: (id) => COUNTRY[id].continent,
	...over
});

describe('shuffle', () => {
	it('keeps every item and is repeatable for a seed', () => {
		const items = [1, 2, 3, 4, 5, 6];
		const a = shuffle(items, mulberry32(1));
		expect(a.slice().sort()).toEqual(items);
		expect(shuffle(items, mulberry32(1))).toEqual(a);
		expect(items).toEqual([1, 2, 3, 4, 5, 6]);
	});
});

describe('buildRound', () => {
	it('asks about distinct countries from the pool, capped at its size', () => {
		const round = buildRound(base({ length: 50 }));
		const targets = round.map((q) => q.target);
		expect(targets).toHaveLength(12);
		expect(new Set(targets).size).toBe(12);
		expect(targets.every((id) => COUNTRY[id].continent === 'south-america')).toBe(true);
	});

	it('gives name questions four distinct options including the answer', () => {
		for (const { id } of CONTINENTS) {
			const pool = countriesIn(id).map((c) => c.id);
			for (const q of buildRound(base({ pool, type: 'name', length: 100 }))) {
				expect(q.kind).toBe('name');
				expect(new Set(q.options).size).toBe(4);
				expect(q.options).toContain(q.target);
			}
		}
	});

	it('prefers neighbours as wrong options', () => {
		const [q] = buildRound(base({ pool: ['brazil'], type: 'name' }));
		const wrong = q.options.filter((id) => id !== 'brazil');
		expect(wrong.every((id) => points.brazil.nb.includes(id))).toBe(true);
	});

	it('alternates both kinds in a mixed round', () => {
		const kinds = buildRound(base({ type: 'mix', length: 6 })).map((q) => q.kind);
		expect(kinds.filter((k) => k === 'find')).toHaveLength(3);
		expect(kinds.filter((k) => k === 'name')).toHaveLength(3);
		expect(kinds[0]).not.toBe(kinds[1]);
	});
});

describe('answering', () => {
	const round = buildRound(base({ pool: ['peru', 'chile'], length: 2 }));
	const other = (target: string) => (target === 'peru' ? 'chile' : 'peru');

	it('scores a first-try answer and moves on', () => {
		let state = startRound();
		const first = answer(round[0], state, round[0].target);
		expect(first.correct).toBe(true);
		state = advance(first.state);
		expect(state.index).toBe(1);
		expect(isFinished(round, state)).toBe(false);
		state = answer(round[1], state, round[1].target).state;
		expect(isFinished(round, state)).toBe(true);
		expect(summarize(round, state)).toMatchObject({ total: 2, firstTry: 2, accuracy: 1 });
	});

	it('records wrong picks, flags neighbours and reveals after repeated misses', () => {
		const q = { kind: 'find' as const, target: 'peru', options: [] };
		let step = answer(q, startRound(), 'chile', (id) => points[id].nb);
		expect(step).toMatchObject({ correct: false, neighbour: true, reveal: false });
		step = answer(q, step.state, 'japan', (id) => points[id].nb);
		expect(step.neighbour).toBe(false);
		expect(step.state.wrong).toHaveLength(REVEAL_AFTER);
		expect(step.reveal).toBe(true);
		const done = answer(q, step.state, 'peru');
		expect(done.correct).toBe(true);
		expect(summarize([q], done.state).missed).toEqual([
			{ target: 'peru', kind: 'find', wrong: ['chile', 'japan'] }
		]);
	});

	it('counts a shown answer as missed, even with no wrong picks', () => {
		const q = round[0];
		const shown = giveUp(q, startRound());
		expect(shown.answered).toBe(true);
		expect(giveUp(q, shown)).toBe(shown);
		expect(advance(shown).index).toBe(1);
		expect(summarize([q], shown)).toMatchObject({ firstTry: 0, accuracy: 0 });
		expect(summarize([q], shown).missed).toEqual([
			{ target: q.target, kind: q.kind, wrong: [], shown: true }
		]);
	});

	it('ignores a repeated wrong pick and anything after the answer', () => {
		const q = round[0];
		const miss = answer(q, startRound(), other(q.target));
		expect(answer(q, miss.state, other(q.target)).state).toBe(miss.state);
		const done = answer(q, miss.state, q.target);
		expect(answer(q, done.state, other(q.target)).state).toBe(done.state);
		expect(advance(miss.state)).toBe(miss.state);
	});
});

describe('roundLength', () => {
	it('gives the number chosen, or the whole pool for "all"', () => {
		expect(roundLength('20', 50)).toBe(20);
		expect(roundLength('all', 50)).toBe(50);
	});

	it('never asks for more than there are', () => {
		expect(roundLength('20', 3)).toBe(3);
	});

	it('falls back to ten when the address gives no number', () => {
		expect(roundLength(null, 50)).toBe(10);
		expect(roundLength('lots', 50)).toBe(10);
	});
});

describe('settle', () => {
	const [q] = buildRound(base({ length: 1 }));

	it('ends a question the game judged right, as a first try', () => {
		const done = settle(q, startRound(), true);
		expect(done.answered).toBe(true);
		expect(summarize([q], done)).toMatchObject({ firstTry: 1, missed: [] });
	});

	it('counts a question the game judged wrong as missed, with what was tried', () => {
		const done = settle(q, startRound(), false, ['peru']);
		expect(summarize([q], done).missed).toEqual([
			{ target: q.target, kind: q.kind, wrong: ['peru'], missed: true }
		]);
		expect(summarize([q], settle(q, startRound(), false)).firstTry).toBe(0);
	});

	it('changes nothing once the question has ended', () => {
		const done = settle(q, startRound(), true);
		expect(settle(q, done, false)).toBe(done);
	});
});

describe('a seeded round', () => {
	it('comes out the same every time', () => {
		const make = () => buildRound(base({ type: 'mix', rng: mulberry32(2026) }));
		expect(make()).toEqual(make());
	});
});
