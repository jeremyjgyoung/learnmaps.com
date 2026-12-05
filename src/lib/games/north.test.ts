import { describe, expect, it } from 'vitest';
import { COUNTRIES, COUNTRY, quizPool } from '../data/countries';
import capitals from '../data/generated/capitals.json';
import meta from '../data/generated/meta.json';
import { mulberry32 } from '../quiz';
import { APART, buildFacings, further, sayDegrees, type FacingOptions, type Level } from './north';

const at = (id: string) => (capitals as Record<string, { lat: number; lon: number }>)[id];
const base = (over: Partial<FacingOptions> = {}): FacingOptions => ({
	pool: quizPool('world', false).map((c) => c.id),
	at,
	group: (id) => COUNTRY[id].continent,
	level: 'easy',
	length: 20,
	rng: mulberry32(4),
	...over
});

describe('where the capitals are', () => {
	it('places every capital there is, on the map', () => {
		for (const c of COUNTRIES) {
			const capital = (capitals as Record<string, { x: number; y: number; k: number }>)[c.id];
			if (/^none\b/i.test(c.capital)) {
				expect(capital, c.name).toBeUndefined();
				continue;
			}
			expect(capital, c.name).toBeDefined();
			expect(capital.x, c.name).toBeGreaterThan(0);
			expect(capital.x, c.name).toBeLessThan(meta.width);
			expect(capital.y, c.name).toBeGreaterThan(0);
			expect(capital.y, c.name).toBeLessThan(meta.height);
			expect(capital.k, c.name).toBeGreaterThan(25);
		}
	});

	it('puts a few well-known ones where they are', () => {
		expect(at('united-kingdom')).toMatchObject({ lat: 51.5, lon: -0.12 });
		expect(at('antigua-and-barbuda').lat).toBeCloseTo(17.1, 1);
		expect(at('australia').lat).toBeLessThan(-35);
	});
});

describe('further north', () => {
	it('knows which of two capitals lies further each way', () => {
		const rome = at('italy');
		const washington = at('united-states');
		// Rome is further north than Washington, though many would guess the other way.
		expect(further(washington, rome, 'north')).toBeGreaterThan(0);
		expect(further(washington, rome, 'south')).toBeLessThan(0);
		expect(further(washington, rome, 'east')).toBeGreaterThan(0);
		expect(further(rome, washington, 'west')).toBeGreaterThan(0);
	});

	it('marks the right one of the two, and asks all four directions', () => {
		const round = buildFacings(base());
		expect(round).toHaveLength(20);
		expect(new Set(round.map((q) => q.data!.way)).size).toBe(4);
		for (const q of round) {
			const { a, b, way } = q.data!;
			const other = q.target === a ? b : a;
			expect(q.options).toEqual([a, b]);
			expect(further(at(other), at(q.target), way)).toBeGreaterThan(0);
		}
	});

	it('keeps the two as far apart as the level says', () => {
		for (const level of ['easy', 'medium', 'hard'] as Level[]) {
			for (const q of buildFacings(base({ level }))) {
				const gap = Math.abs(further(at(q.data!.a), at(q.data!.b), q.data!.way));
				expect(gap, level).toBeGreaterThanOrEqual(APART[level][0]);
				expect(gap, level).toBeLessThan(APART[level][1]);
			}
		}
	});

	it('only asks east or west of two capitals in the same continent', () => {
		for (const q of buildFacings(base({ length: 40 }))) {
			const { a, b, way } = q.data!;
			if (way === 'east' || way === 'west') {
				expect(COUNTRY[a].continent).toBe(COUNTRY[b].continent);
			}
		}
	});

	it('never asks the same pair twice, and is the same round for a seed', () => {
		const round = buildFacings(base({ length: 40 }));
		const pairs = round.map((q) => [q.data!.a, q.data!.b].sort().join());
		expect(new Set(pairs).size).toBe(pairs.length);
		expect(buildFacings(base({ length: 40 }))).toEqual(round);
	});

	it('writes a latitude or a longitude as a map does', () => {
		expect(sayDegrees({ lat: 41.9, lon: 12.48 }, 'north')).toBe('41.9°N');
		expect(sayDegrees({ lat: -35.28, lon: 149.13 }, 'south')).toBe('35.3°S');
		expect(sayDegrees({ lat: 38.9, lon: -77.01 }, 'west')).toBe('77.0°W');
	});
});
