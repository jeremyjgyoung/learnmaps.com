import { describe, expect, it } from 'vitest';
import {
	CHARACTERS,
	gridOf,
	isOpen,
	runsOf,
	SHARED,
	SIZE,
	starterFor,
	STARTERS
} from './characters.ts';
import { COUNTRY } from './countries.ts';

describe('the characters', () => {
	it('each has an id of its own and lives in a country on the map', () => {
		expect(new Set(CHARACTERS.map((c) => c.id)).size).toBe(CHARACTERS.length);
		for (const c of CHARACTERS) expect(COUNTRY[c.home]?.name, c.id).toBe(c.homeName);
	});

	it('each says in a sentence or two where it lives', () => {
		for (const c of CHARACTERS) {
			expect(c.about.length, c.id).toBeGreaterThan(40);
			expect(c.about.length, c.id).toBeLessThan(120);
			expect(c.about, c.id).toMatch(/^[A-Z].*\.$/);
		}
		expect(new Set(CHARACTERS.map((c) => c.about)).size).toBe(CHARACTERS.length);
	});

	it('each is 16 squares each way and uses only colours it has', () => {
		for (const c of CHARACTERS) {
			const grid = gridOf(c);
			expect(grid, c.id).toHaveLength(SIZE);
			const pal = { ...SHARED, ...c.pal };
			for (const row of grid) {
				expect(row, c.id).toHaveLength(SIZE);
				for (const letter of row) if (letter !== '.') expect(pal[letter], c.id).toBeTruthy();
			}
			expect(runsOf(c).length, c.id).toBeGreaterThan(10);
		}
	});

	it('opens the familiar ones to everyone and the rare ones to whoever knows their home', () => {
		expect(STARTERS.map((c) => c.id)).toEqual([
			'beaver',
			'llama',
			'lion',
			'elephant',
			'camel',
			'reindeer',
			'hedgehog',
			'brown-bear'
		]);
		const axolotl = CHARACTERS.find((c) => c.id === 'axolotl')!;
		expect(isOpen(axolotl, () => false)).toBe(false);
		expect(isOpen(axolotl, (place) => place === 'mexico')).toBe(true);
		expect(isOpen(STARTERS[0], () => false)).toBe(true);
	});

	it('gives the same person the same starter', () => {
		expect(starterFor('abc')).toBe(starterFor('abc'));
		expect(starterFor('abc').starter).toBe(true);
	});
});
