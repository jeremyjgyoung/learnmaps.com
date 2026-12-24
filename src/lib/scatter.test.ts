import { describe, expect, it } from 'vitest';
import { axisFor, sayTogether, together } from './scatter';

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
	});

	it('has no place for nothing on a side that goes up in tens', () => {
		const axis = axisFor([0, 10, 100_000]);
		expect(axis.log).toBe(true);
		expect(axis.low).toBe(10);
		expect(axis.at(0)).toBeNull();
	});

	it('thins out the figures along a very long side', () => {
		expect(axisFor([500, 1.4e9]).ticks).toEqual([1e3, 1e5, 1e7, 1e9]);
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
		expect(
			together([
				[1, 10],
				[2, 400],
				[3, 401]
			])
		).toBeCloseTo(1);
	});

	it('is −1 when more of one always means less of the other', () => {
		expect(
			together([
				[1, 9],
				[2, 5],
				[3, 1]
			])
		).toBeCloseTo(-1);
	});

	it('is near 0 when one says nothing of the other', () => {
		expect(
			Math.abs(
				together([
					[1, 2],
					[2, 1],
					[3, 2],
					[4, 1],
					[5, 2],
					[6, 1]
				])!
			)
		).toBeLessThan(0.3);
	});

	it('shares a place between level figures', () => {
		expect(
			together([
				[1, 1],
				[1, 1],
				[2, 2],
				[2, 2]
			])
		).toBeCloseTo(1);
	});

	it('has nothing to say of too few places or a figure that never changes', () => {
		expect(
			together([
				[1, 1],
				[2, 2]
			])
		).toBeNull();
		expect(
			together([
				[1, 5],
				[2, 5],
				[3, 5]
			])
		).toBeNull();
	});
});

describe('sayTogether', () => {
	it('says how often, and which way', () => {
		expect(sayTogether(0.85)).toBe(
			'The places with more of one nearly always have more of the other.'
		);
		expect(sayTogether(-0.5)).toBe('The places with more of one usually have less of the other.');
		expect(sayTogether(0.25)).toBe(
			'The places with more of one a little more often have more of the other.'
		);
		expect(sayTogether(0.1)).toBe('Having more of one says little about the other.');
		expect(sayTogether(null)).toMatch(/too few/);
	});
});
