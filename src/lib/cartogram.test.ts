import { describe, expect, it } from 'vitest';
import { amountsOf, cartogram, SIZEABLE, TOTAL, totalFor, TOTALS } from './cartogram';
import { quizPool } from './data/countries';
import packed from './data/generated/figures.json';
import meta from './data/generated/meta.json';
import { LAYER } from './data/layers';
import { unpack } from './figures';

const figures = unpack(packed);
const values = (layer: string) => figures[layer]?.values;
const points = meta.points as unknown as Record<string, { a: number }>;
const areaOf = (id: string) => points[id].a;
const world = quizPool('world', true).map((c) => c.id);

describe('the totals a map can be resized by', () => {
	it('are each made from a layer the Atlas has', () => {
		for (const total of TOTALS) {
			expect(LAYER[total.layer], total.id).toBeDefined();
			if (total.of) expect(LAYER[total.of], total.id).toBeDefined();
			expect(totalFor(total.layer)).toBe(total);
		}
		expect(totalFor('median-age')).toBeUndefined();
	});

	it('turn a share into an amount', () => {
		const forest = amountsOf(TOTAL['forest-area'], values)!;
		const { area, forest: share } = { area: values('area'), forest: values('forest') };
		expect(forest.brazil).toBeCloseTo((share.brazil / 100) * area.brazil);
		expect(amountsOf(TOTAL.people, values)!.india).toBe(values('population').india);
	});

	it('leave out a place that is missing a figure, and say so when a layer is missing', () => {
		const some: Record<string, Record<string, number>> = {
			area: { peru: 1000 },
			forest: { peru: 50, chile: 20 }
		};
		const amounts = amountsOf(TOTAL['forest-area'], (layer) => some[layer]);
		expect(amounts).toEqual({ peru: 500 });
		expect(amountsOf(TOTAL['forest-area'], () => undefined)).toBeNull();
	});
});

describe('resizing the map', () => {
	const people = cartogram(amountsOf(TOTAL.people, values)!, world, areaOf);

	it('keeps the most crowded sizeable place as it is and only ever shrinks the rest', () => {
		expect(people.anchor).toBe('bangladesh');
		expect(people.scale('bangladesh')).toBe(1);
		for (const id of world) {
			expect(people.scale(id), id).toBeGreaterThanOrEqual(0);
			expect(people.scale(id), id).toBeLessThanOrEqual(1);
		}
	});

	it('draws each place with an area in step with its amount', () => {
		const population = values('population');
		const drawn = (id: string) => areaOf(id) * people.scale(id) ** 2;
		expect(drawn('india') / drawn('russia')).toBeCloseTo(population.india / population.russia, 5);
		expect(people.scale('russia')).toBeLessThan(0.1);
		expect(people.scale('india')).toBeGreaterThan(0.5);
	});

	it('does not let a crowded speck set the scale', () => {
		expect(areaOf('singapore')).toBeLessThan(SIZEABLE);
		expect(people.scale('singapore')).toBe(1);
	});

	it('makes a place with no amount, or not asked about, vanish; one with no area stays', () => {
		const made = cartogram({ a: 10, b: 40 }, ['a', 'b', 'c', 'd'], (id) => (id === 'd' ? 0 : 100));
		expect(made.anchor).toBe('b');
		expect(made.scale('a')).toBe(0.5);
		expect(made.scale('c')).toBe(0);
		expect(made.scale('d')).toBe(1);
		expect(made.scale('elsewhere')).toBe(0);
	});

	it('sets the scale by the places asked about, so a continent has its own anchor', () => {
		const africa = quizPool('africa', false).map((c) => c.id);
		const made = cartogram(amountsOf(TOTAL.people, values)!, africa, areaOf);
		expect(africa).toContain(made.anchor);
		expect(made.scale(made.anchor!)).toBe(1);
	});
});
