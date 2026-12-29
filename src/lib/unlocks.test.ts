import { describe, expect, it } from 'vitest';
import { CHARACTERS } from './data/characters.ts';
import { ALL_GAMES } from './games/registry.ts';
import {
	earnedByRound,
	earnedByStanding,
	gameAt,
	howOf,
	howTo,
	KNOWN_PLACES,
	STREAK_DAYS,
	whereOf,
	whyOf,
	type RoundEnd,
	type Standing
} from './unlocks.ts';

const standing = (s: Partial<Standing> = {}): Standing => ({
	knows: () => false,
	known: 0,
	dailies: 0,
	streak: 0,
	...s
});

/** A round of ten with three missed, on an afternoon in June. */
const round = (r: Partial<RoundEnd> = {}): RoundEnd => ({
	group: null,
	review: false,
	right: 7,
	total: 10,
	at: new Date(2027, 5, 15, 15, 0),
	...r
});

describe('what a player has done so far', () => {
	it('unlocks nothing for someone who has done nothing', () => {
		expect(earnedByStanding(standing())).toEqual([]);
	});

	it('unlocks an animal when its home is learned', () => {
		expect(earnedByStanding(standing({ knows: (place) => place === 'mexico' }))).toEqual([
			'axolotl'
		]);
		// Knowing a place is not enough for an animal with another rule: the tiger is India's.
		expect(earnedByStanding(standing({ knows: (place) => place === 'india' }))).toEqual([]);
	});

	it('unlocks the penguin for the first daily challenge and the polar bear for a week of them', () => {
		expect(earnedByStanding(standing({ dailies: 1, streak: 1 }))).toEqual(['penguin']);
		expect(earnedByStanding(standing({ dailies: 9, streak: STREAK_DAYS - 1 }))).toEqual([
			'penguin'
		]);
		expect(earnedByStanding(standing({ dailies: 9, streak: STREAK_DAYS }))).toEqual([
			'penguin',
			'polar-bear'
		]);
	});

	it('unlocks the tree kangaroo for knowing enough places', () => {
		expect(earnedByStanding(standing({ known: KNOWN_PLACES - 1 }))).toEqual([]);
		expect(earnedByStanding(standing({ known: KNOWN_PLACES }))).toEqual(['tree-kangaroo']);
	});
});

describe('the end of a round', () => {
	it('unlocks one animal for each kind of game', () => {
		expect(earnedByRound(round({ group: 'places' }))).toEqual(['elephant']);
		expect(earnedByRound(round({ group: 'looks' }))).toEqual(['tiger']);
		expect(earnedByRound(round({ group: 'capitals' }))).toEqual(['brown-bear']);
		expect(earnedByRound(round({ group: 'figures' }))).toEqual(['orangutan']);
		expect(earnedByRound(round({ group: 'lands' }))).toEqual(['snow-monkey']);
	});

	it('unlocks nothing for a round with no question answered', () => {
		expect(earnedByRound(round({ group: 'places', review: true, right: 0, total: 0 }))).toEqual([]);
	});

	it('unlocks the red panda for a perfect round that is long enough', () => {
		expect(earnedByRound(round({ right: 10 }))).toEqual(['red-panda']);
		expect(earnedByRound(round({ right: 3, total: 3 }))).toEqual([]);
	});

	it('unlocks the sloth for a review round', () => {
		expect(earnedByRound(round({ review: true }))).toEqual(['sloth']);
	});

	it('unlocks the fennec fox at night and the reindeer in December', () => {
		expect(earnedByRound(round({ at: new Date(2027, 5, 15, 19, 59) }))).toEqual([]);
		expect(earnedByRound(round({ at: new Date(2027, 5, 15, 20, 0) }))).toEqual(['fennec']);
		expect(earnedByRound(round({ at: new Date(2027, 5, 15, 4, 59) }))).toEqual(['fennec']);
		expect(earnedByRound(round({ at: new Date(2027, 5, 15, 5, 0) }))).toEqual([]);
		expect(earnedByRound(round({ at: new Date(2026, 11, 28, 15, 0) }))).toEqual(['reindeer']);
	});

	it('unlocks every animal by some rule, and no starter', () => {
		const everything = new Set([
			...earnedByStanding({ knows: () => true, known: 999, dailies: 99, streak: 99 }),
			...(['places', 'looks', 'capitals', 'figures', 'lands'] as const).flatMap((group) =>
				earnedByRound(round({ group, review: true, right: 10, at: new Date(2026, 11, 28, 22, 0) }))
			)
		]);
		const locked = CHARACTERS.filter((c) => c.unlock.by !== 'start').map((c) => c.id);
		expect([...everything].sort()).toEqual(locked.sort());
	});
});

describe('the words', () => {
	it('say how each animal is unlocked, what was done and where to go', () => {
		for (const c of CHARACTERS) {
			expect(howOf(c), c.id).toMatch(/^[A-Z].*[^.]$/);
			expect(howTo(c), c.id).toMatch(/^[A-Z].*[^.]$/);
			expect(whyOf(c), c.id).toMatch(/^[A-Z].*\.$/);
			expect(whereOf(c), c.id).toMatch(/^\//);
		}
		const axolotl = CHARACTERS.find((c) => c.id === 'axolotl')!;
		expect(howOf(axolotl)).toBe('Learn Mexico');
		expect(howTo(axolotl)).toBe('Learn Mexico');
		expect(whyOf(axolotl)).toBe('You learnt Mexico.');
		expect(whereOf(axolotl)).toBe('/?at=mexico');
	});
});

describe('the game a page is', () => {
	it('finds every game from its address, and from a page under it', () => {
		for (const game of ALL_GAMES) expect(gameAt(game.path)?.id, game.id).toBe(game.id);
		expect(gameAt('/quiz/europe')?.id).toBe('quiz');
		expect(gameAt('/usa/capitals')?.group).toBe('lands');
	});

	it('finds none for a page that is not a game', () => {
		expect(gameAt('/review')).toBeUndefined();
		expect(gameAt('/learn/europe')).toBeUndefined();
		expect(gameAt('/')).toBeUndefined();
	});
});
