import { describe, expect, it } from 'vitest';
import drawings from './generated/physical.json';
import meta from './generated/meta.json';
import { called, FEATURE, KINDS, PHYSICAL } from './physical.ts';

const drawn = drawings as Record<string, { d: string; x: number; y: number }>;

describe('land and water', () => {
	it('has a drawing for every feature listed, and none besides', () => {
		expect(Object.keys(drawn).sort()).toEqual(PHYSICAL.map((p) => p.id).sort());
	});

	it('draws every feature but the oceans, which are names only', () => {
		for (const p of PHYSICAL) expect(drawn[p.id].d === '').toBe(p.kind === 'ocean');
	});

	it('writes every name on the map', () => {
		for (const p of PHYSICAL) {
			const { x, y } = drawn[p.id];
			expect(x).toBeGreaterThan(0);
			expect(x).toBeLessThan(meta.width);
			expect(y).toBeGreaterThan(0);
			expect(y).toBeLessThan(meta.height);
		}
	});

	it('has a few of each kind, and ids of its own', () => {
		for (const k of KINDS)
			expect(PHYSICAL.filter((p) => p.kind === k.id).length).toBeGreaterThan(3);
		expect(new Set(PHYSICAL.map((p) => p.id)).size).toBe(PHYSICAL.length);
	});

	it('says "the" before a name only where English does', () => {
		expect(called(FEATURE['nile'])).toBe('the Nile');
		expect(called(FEATURE['lake-victoria'])).toBe('Lake Victoria');
		expect(called(FEATURE['great-bear-lake'])).toBe('Great Bear Lake');
		expect(called(FEATURE['hudson-bay'])).toBe('Hudson Bay');
		expect(called(FEATURE['gulf-of-mexico'])).toBe('the Gulf of Mexico');
	});
});
