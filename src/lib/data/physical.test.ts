import { describe, expect, it } from 'vitest';
import drawings from './generated/physical.json';
import meta from './generated/meta.json';
import { match, squash } from '#lib/games/naming.ts';
import { suggest } from '#lib/guess.ts';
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

	it('answers to the other names a feature goes by, and gives no name to two', () => {
		const typed: [string, string][] = [
			['East Sea', 'sea-of-japan'],
			['Arabian Gulf', 'persian-gulf'],
			['Lake Nyasa', 'lake-malawi'],
			['Chang Jiang', 'yangtze'],
			['rio bravo', 'rio-grande'],
			['Dnipro', 'dnieper'],
			['Yarlung Tsangpo', 'brahmaputra'],
			['saint lawrence', 'st-lawrence']
		];
		for (const [name, id] of typed) {
			expect(match(name, PHYSICAL), name).toBe(id);
			expect(suggest(name, PHYSICAL)[0], name).toBe(id);
		}
		const names = PHYSICAL.flatMap((p) => [p.name, ...(p.also ?? [])]).map(squash);
		expect(new Set(names).size).toBe(names.length);
	});

	it('says "the" before a name only where English does', () => {
		expect(called(FEATURE['nile'])).toBe('the Nile');
		expect(called(FEATURE['lake-victoria'])).toBe('Lake Victoria');
		expect(called(FEATURE['great-bear-lake'])).toBe('Great Bear Lake');
		expect(called(FEATURE['hudson-bay'])).toBe('Hudson Bay');
		expect(called(FEATURE['gulf-of-mexico'])).toBe('the Gulf of Mexico');
	});
});
