import { describe, expect, it } from 'vitest';
import { quizPool } from '../data/countries';
import packed from '../data/generated/figures.json';
import { unpack } from '../figures';
import { mulberry32 } from '../quiz';
import { APART, buildSorts, GROUP, misplaced, type SortOptions } from './sort';

const figures = unpack(packed);
const base = (over: Partial<SortOptions> = {}): SortOptions => ({
	pool: quizPool('world', false).map((c) => c.id),
	layer: 'area',
	values: figures.area.values,
	length: 10,
	rng: mulberry32(9),
	...over
});

describe('size sort', () => {
	it('asks for five places, with the right order from smallest to largest', () => {
		const round = buildSorts(base());
		expect(round).toHaveLength(10);
		for (const q of round) {
			const { ids, order } = q.data!;
			expect(ids).toHaveLength(GROUP);
			expect(order.slice().sort()).toEqual(ids.slice().sort());
			const sizes = order.map((id) => figures.area.values[id]);
			expect(sizes).toEqual(sizes.slice().sort((a, b) => a - b));
		}
	});

	it('keeps the five far enough apart to tell', () => {
		for (const q of buildSorts(base())) {
			const sizes = q.data!.order.map((id) => figures.area.values[id]);
			for (let i = 1; i < sizes.length; i++) {
				expect(sizes[i] / sizes[i - 1]).toBeGreaterThanOrEqual(APART);
			}
		}
	});

	it('uses a place once at most in a round, and leaves out places with no figure', () => {
		const used = buildSorts(base()).flatMap((q) => q.data!.ids);
		expect(new Set(used).size).toBe(used.length);
		expect(used.every((id) => id in figures.area.values)).toBe(true);
	});

	it('stops when the pool cannot fill another group', () => {
		const few = base({ pool: quizPool('south-america', false).map((c) => c.id) });
		expect(buildSorts(few).length).toBeLessThanOrEqual(2);
		expect(buildSorts(base({ pool: ['peru', 'chile'] }))).toEqual([]);
	});

	it('is the same round every time for a seed', () => {
		expect(buildSorts(base())).toEqual(buildSorts(base()));
	});

	it('names the places put in the wrong position', () => {
		const order = ['a', 'b', 'c', 'd', 'e'];
		expect(misplaced(order, order)).toEqual([]);
		expect(misplaced(order, ['a', 'c', 'b', 'd', 'e'])).toEqual(['c', 'b']);
	});
});
