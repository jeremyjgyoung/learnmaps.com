import { describe, expect, it } from 'vitest';
import { quizPool } from '../data/countries';
import packed from '../data/generated/figures.json';
import { LAYER, LAYERS } from '../data/layers';
import { unpack, write } from '../figures';
import { mulberry32 } from '../quiz';
import { buildPairs, GAPS, sayResult, type Level, type PairOptions } from './higher';

const figures = unpack(packed);
const base = (over: Partial<PairOptions> = {}): PairOptions => ({
	pool: quizPool('world', false).map((c) => c.id),
	layers: LAYERS.map((l) => l.id),
	values: (layer) => figures[layer]?.values,
	level: 'easy',
	length: 24,
	rng: mulberry32(11),
	...over
});

describe('higher or lower', () => {
	it('asks about two different places and marks the one with more as right', () => {
		const round = buildPairs(base());
		expect(round).toHaveLength(24);
		for (const q of round) {
			const { layer, a, b } = q.data!;
			const values = figures[layer].values;
			expect(a).not.toBe(b);
			expect(q.options.slice().sort()).toEqual([a, b].sort());
			expect(values[a]).not.toBe(values[b]);
			expect(q.target).toBe(values[a] > values[b] ? a : b);
		}
	});

	it('goes through the figures in turn, so a mixed round uses them all', () => {
		const round = buildPairs(base({ length: LAYERS.length }));
		const used = new Set(round.map((q) => q.data!.layer));
		expect(used.size).toBe(LAYERS.length);
	});

	it('keeps the two places as far apart in the order as the level says', () => {
		for (const level of ['easy', 'medium', 'hard'] as Level[]) {
			for (const q of buildPairs(base({ level, layers: ['population'] }))) {
				const values = figures.population.values;
				const order = base()
					.pool.filter((id) => id in values)
					.sort((x, y) => values[x] - values[y]);
				const gap = Math.abs(order.indexOf(q.data!.a) - order.indexOf(q.data!.b)) / order.length;
				expect(gap, level).toBeGreaterThanOrEqual(GAPS[level][0] - 0.01);
				expect(gap, level).toBeLessThanOrEqual(GAPS[level][1] + 0.01);
			}
		}
	});

	it('never asks the same pair twice in a round', () => {
		const round = buildPairs(base({ layers: ['area'], length: 20 }));
		const pairs = round.map((q) => [q.data!.a, q.data!.b].sort().join());
		expect(new Set(pairs).size).toBe(pairs.length);
	});

	it('is the same round every time for a seed', () => {
		expect(buildPairs(base())).toEqual(buildPairs(base()));
	});

	it('never asks about two places whose figures are written alike', () => {
		const written = (layer: string, n: number) => write(LAYER[layer], n);
		// Electricity is 100% for half the world and hunger is "under 2.5%" for a third of it.
		for (const level of ['easy', 'medium', 'hard'] as Level[]) {
			for (const seed of [1, 2, 3]) {
				const round = buildPairs(
					base({
						layers: ['electricity', 'hunger', 'income', 'cities'],
						level,
						written,
						length: 40,
						rng: mulberry32(seed)
					})
				);
				expect(round.length, level).toBeGreaterThan(20);
				for (const q of round) {
					const { layer, a, b } = q.data!;
					const values = figures[layer].values;
					expect(written(layer, values[a]), `${layer} ${a} ${b}`).not.toBe(
						written(layer, values[b])
					);
				}
			}
		}
	});

	it('moves on from a figure that is the same nearly everywhere', () => {
		const pool = Array.from({ length: 12 }, (_, i) => `p${i}`);
		const flat = Object.fromEntries(pool.map((id) => [id, 100]));
		const rising = Object.fromEntries(pool.map((id, i) => [id, i]));
		const round = buildPairs(
			base({
				pool,
				layers: ['flat', 'rising'],
				values: (layer) => (layer === 'flat' ? flat : rising),
				length: 6
			})
		);
		expect(round).toHaveLength(6);
		expect(round.every((q) => q.data!.layer === 'rising')).toBe(true);
	});

	it('says the answer with both figures', () => {
		const more = { name: 'Morocco', figure: '100%' };
		const less = { name: 'Bangladesh', figure: '99%' };
		expect(sayResult(true, more, less)).toBe('Correct. Morocco: 100%. Bangladesh: 99%.');
		expect(sayResult(false, more, less)).toBe('Not correct. Morocco: 100%. Bangladesh: 99%.');
	});

	it('has a question for every figure', () => {
		for (const layer of LAYERS) expect(layer.question, layer.id).toMatch(/^[A-Z].*\?$/);
	});

	it('asks nothing when too few places have a figure', () => {
		expect(buildPairs(base({ pool: ['peru', 'chile', 'brazil'] }))).toEqual([]);
		expect(buildPairs(base({ values: () => undefined }))).toEqual([]);
	});
});
