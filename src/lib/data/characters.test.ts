import { describe, expect, it } from 'vitest';
import {
	CHARACTERS,
	gridOf,
	isOpen,
	runsOf,
	SHARED,
	SIZE,
	starterFor,
	STARTERS,
	type Character
} from './characters.ts';
import { GAME_GROUPS } from '../games/registry.ts';
import { CONTINENTS, COUNTRY } from './countries.ts';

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

	const continents = (ids: readonly Character[]) =>
		ids.map((c) => COUNTRY[c.home].continent).sort();
	const ALL_SIX = CONTINENTS.map((c) => c.id).sort();

	it('opens six to everyone, one from each continent', () => {
		expect(STARTERS.map((c) => c.id)).toEqual([
			'beaver',
			'llama',
			'lion',
			'camel',
			'hedgehog',
			'kiwi'
		]);
		expect(continents(STARTERS)).toEqual(ALL_SIX);
	});

	it('unlocks six by learning their home, one from each continent', () => {
		expect(continents(CHARACTERS.filter((c) => c.unlock.by === 'learn'))).toEqual(ALL_SIX);
	});

	it('unlocks one for each kind of game', () => {
		const groups = CHARACTERS.flatMap((c) => (c.unlock.by === 'play' ? [c.unlock.group] : []));
		expect(groups.sort()).toEqual(GAME_GROUPS.map((g) => g.id).sort());
	});

	it('unlocks each of the others at a moment of its own', () => {
		const moments = CHARACTERS.flatMap((c) => (c.unlock.by === 'moment' ? [c.unlock.moment] : []));
		expect(moments).toHaveLength(CHARACTERS.length - 6 - 6 - GAME_GROUPS.length);
		expect(new Set(moments).size).toBe(moments.length);
	});

	it('lets a starter be worn by anyone and another only once it is unlocked', () => {
		const axolotl = CHARACTERS.find((c) => c.id === 'axolotl')!;
		expect(isOpen(axolotl, () => false)).toBe(false);
		expect(isOpen(axolotl, (id) => id === 'axolotl')).toBe(true);
		expect(isOpen(STARTERS[0], () => false)).toBe(true);
	});

	it('gives the same person the same starter', () => {
		expect(starterFor('abc')).toBe(starterFor('abc'));
		expect(starterFor('abc').unlock.by).toBe('start');
	});
});
