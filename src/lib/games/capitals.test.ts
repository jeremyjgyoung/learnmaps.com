import { describe, expect, it } from 'vitest';
import { COUNTRY, quizPool } from '#lib/data/countries.ts';
import { neighboursOf } from '#lib/geo.ts';
import { mulberry32 } from '#lib/quiz.ts';
import { buildCapitalRound, pinKm, sayKm, type Mode } from './capitals';

const europe = quizPool('europe', false).map((c) => c.id);
const world = quizPool('world', true).map((c) => c.id);

const round = (mode: Mode, has = (id: string) => id !== 'tokelau', seed = 1) =>
	buildCapitalRound({
		pool: europe,
		mode,
		length: 10,
		rng: mulberry32(seed),
		all: world,
		has,
		neighbours: neighboursOf,
		group: (id) => COUNTRY[id].continent
	});

describe('a round of capitals', () => {
	it('asks about different places, each with four choices including the answer', () => {
		const questions = round('capital');
		expect(questions).toHaveLength(10);
		expect(new Set(questions.map((q) => q.target)).size).toBe(10);
		for (const q of questions) {
			expect(q.kind).toBe('capital');
			expect(q.options).toHaveLength(4);
			expect(q.options).toContain(q.target);
			expect(new Set(q.options).size).toBe(4);
		}
	});

	it('draws wrong choices from nearby', () => {
		const questions = round('country');
		for (const q of questions) {
			const near = q.options.filter((id) => COUNTRY[id].continent === COUNTRY[q.target].continent);
			expect(near.length).toBeGreaterThanOrEqual(3);
		}
	});

	it('never asks about, or offers, a place without a capital', () => {
		const has = (id: string) => id !== 'germany' && id !== 'france';
		for (let seed = 1; seed < 20; seed++) {
			for (const q of round('capital', has, seed)) {
				expect(q.target).not.toBe('germany');
				expect(q.options).not.toContain('france');
			}
		}
	});

	it('gives a pin question no choices', () => {
		expect(round('pin').every((q) => q.kind === 'pin' && q.options.length === 0)).toBe(true);
	});

	it('deals the same round from the same seed', () => {
		expect(round('capital', undefined, 7)).toEqual(round('capital', undefined, 7));
	});
});

describe('pinning a capital', () => {
	it('measures how far the pin is, on the ground', () => {
		expect(pinKm({ x: 3, y: 4 }, { x: 0, y: 0, k: 40 })).toBe(200);
	});

	it('says a distance roughly, as a person would', () => {
		expect(sayKm(42)).toBe('40 km');
		expect(sayKm(1254)).toBe('1,250 km');
	});
});
