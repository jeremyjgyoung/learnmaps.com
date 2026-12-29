import { describe, expect, it } from 'vitest';
import { axisFor, FEWEST, sayHidden, sayLines, sayTogether, together } from './scatter';

/** Ten places, the fewest that say anything: `y` gives the second figure from the first. */
const places = (y: (x: number) => number) =>
	Array.from({ length: FEWEST }, (_, i) => [i + 1, y(i + 1)] as const);

describe('axisFor', () => {
	it('runs evenly from the lowest figure to the highest', () => {
		const axis = axisFor([50, 60, 85]);
		expect(axis.log).toBe(false);
		expect(axis.at(50)).toBe(0);
		expect(axis.at(85)).toBe(1);
		expect(axis.at(67.5)).toBe(0.5);
		expect(axis.ticks).toEqual([50, 60, 70, 80]);
	});

	it('writes round figures along the side', () => {
		expect(axisFor([0.23, 0.6]).ticks).toEqual([0.3, 0.4, 0.5, 0.6]);
		expect(axisFor([-16.6, 29.1]).ticks).toEqual([-10, 0, 10, 20]);
	});

	it('goes up in tens when the figures run far apart', () => {
		const axis = axisFor([1000, 10_000, 100_000]);
		expect(axis.log).toBe(true);
		expect(axis.at(1000)).toBe(0);
		expect(axis.at(10_000)).toBe(0.5);
		expect(axis.at(100_000)).toBe(1);
		expect(axis.ticks).toEqual([1000, 10_000, 100_000]);
		expect(axis.times).toBe(10);
	});

	it('has no place for nothing on a side that goes up in tens', () => {
		const axis = axisFor([0, 10, 100_000]);
		expect(axis.log).toBe(true);
		expect(axis.low).toBe(10);
		expect(axis.at(0)).toBeNull();
	});

	it('thins out the figures along a very long side', () => {
		const axis = axisFor([500, 1.4e9]);
		expect(axis.ticks).toEqual([1e3, 1e5, 1e7, 1e9]);
		expect(axis.times).toBe(100);
	});

	it('says what the lines of a side that goes up in tens mean', () => {
		const plain = axisFor([50, 60, 85]);
		const tens = axisFor([1000, 10_000, 100_000]);
		const hundreds = axisFor([500, 1.4e9]);
		expect(plain.times).toBeNull();
		expect(sayLines(plain, plain)).toBe('');
		expect(sayLines(tens, plain)).toBe(
			'From left to right, each line is ten times the one before.'
		);
		expect(sayLines(plain, hundreds)).toBe(
			'From bottom to top, each line is a hundred times the one before.'
		);
		expect(sayLines(tens, tens)).toBe('In both directions, each line is ten times the one before.');
		expect(sayLines(hundreds, tens)).toBe(
			'From left to right, each line is a hundred times the one before. From bottom to top, each line is ten times the one before.'
		);
		// One line has no line before it.
		expect(sayLines(axisFor([15, 900]), plain)).toBe('');
	});

	it('says how many countries a side like that leaves out', () => {
		expect(sayHidden(0)).toBe('');
		expect(sayHidden(1)).toBe('1 country is not shown, because one of its figures is zero.');
		expect(sayHidden(3)).toBe('3 countries are not shown, because one of their figures is zero.');
	});

	it('never goes up in tens for shares or for figures below zero', () => {
		expect(axisFor([0.5, 86], true).log).toBe(false);
		expect(axisFor([-16, 1, 900]).log).toBe(false);
	});

	it('copes with one figure and with none', () => {
		expect(axisFor([4]).at(4)).toBe(0);
		expect(axisFor([]).at(4)).toBeNull();
	});
});

describe('together', () => {
	it('is 1 when more of one always means more of the other', () => {
		expect(together(places((x) => x ** 3))).toBeCloseTo(1);
	});

	it('is −1 when more of one always means less of the other', () => {
		expect(together(places((x) => 100 - x * x))).toBeCloseTo(-1);
	});

	it('is near 0 when one says nothing of the other', () => {
		expect(Math.abs(together(places((x) => (x % 2 ? 2 : 1)))!)).toBeLessThan(0.3);
	});

	it('shares a place between level figures', () => {
		expect(together(places((x) => x).map(([x]) => [x >> 1, x >> 1] as const))).toBeCloseTo(1);
	});

	it('has nothing to say of too few places or a figure that never changes', () => {
		expect(together(places((x) => x).slice(1))).toBeNull();
		expect(together(places(() => 5))).toBeNull();
	});
});

describe('sayTogether', () => {
	it('says how often, and which way', () => {
		expect(sayTogether(0.92, 150)).toBe(
			'The places with more of one nearly always have more of the other.'
		);
		// At 0.71 only three pairs of places in four agree: that is not "nearly always".
		expect(sayTogether(-0.71, 150)).toBe(
			'The places with more of one usually have less of the other.'
		);
		expect(sayTogether(0.41, 150)).toBe(
			'The places with more of one more often than not have more of the other.'
		);
		expect(sayTogether(0.25, 150)).toBe('Having more of one says little about the other.');
		expect(sayTogether(0.95, FEWEST - 1)).toBe(
			'Too few places have both figures to show a pattern.'
		);
		expect(sayTogether(null, 150)).toBe(
			'One of the figures is the same in all these places, so there is no pattern.'
		);
	});
});
