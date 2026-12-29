import { geoEqualEarthRaw, geoMercatorRaw } from 'd3-geo';
import { describe, expect, it } from 'vitest';
import { m } from './i18n/index';
import { blend, clamp, ease, PROJECTIONS, type Raw } from './projections';

const mercator: Raw = (l, p) => geoMercatorRaw(l, p);
const equalEarth: Raw = (l, p) => geoEqualEarthRaw(l, p);

describe('melting one projection into another', () => {
	it('is the first projection at the start and the second at the end', () => {
		expect(blend(mercator, equalEarth, 0)).toBe(mercator);
		expect(blend(mercator, equalEarth, 1)).toBe(equalEarth);
	});

	it('puts a point half way between where each projection puts it', () => {
		const [ax, ay] = mercator(1, 0.5);
		const [bx, by] = equalEarth(1, 0.5);
		const [x, y] = blend(mercator, equalEarth, 0.5)(1, 0.5);
		expect(x).toBeCloseTo((ax + bx) / 2);
		expect(y).toBeCloseTo((ay + by) / 2);
	});
});

describe('keeping Mercator off the poles', () => {
	it('draws a pole on the edge instead of without end', () => {
		const [, y] = clamp(mercator, 80)(0, Math.PI / 2);
		expect(Number.isFinite(y)).toBe(true);
		expect(y).toBeCloseTo(mercator(0, (80 * Math.PI) / 180)[1]);
	});

	it('can stop sooner in the south than in the north', () => {
		const [, y] = clamp(mercator, 80, -66)(0, -Math.PI / 2);
		expect(y).toBeCloseTo(mercator(0, (-66 * Math.PI) / 180)[1]);
	});

	it('leaves the rest of the world alone', () => {
		expect(clamp(mercator, 80)(1, 0.3)).toEqual(mercator(1, 0.3));
	});
});

describe('the pace of the change', () => {
	it('starts at rest, ends at rest and always moves on', () => {
		expect(ease(0)).toBe(0);
		expect(ease(1)).toBe(1);
		expect(ease(0.5)).toBeCloseTo(0.5);
		for (let t = 0; t < 1; t += 0.1) expect(ease(t + 0.1)).toBeGreaterThan(ease(t));
	});
});

describe('the projections on offer', () => {
	it('each say what they keep and what they stretch, in full sentences', () => {
		for (const id of PROJECTIONS) {
			const words = m.atlas.projections.kinds[id];
			expect(words.keeps).toMatch(/\.$/);
			expect(words.stretches).toMatch(/\.$/);
		}
	});
});
