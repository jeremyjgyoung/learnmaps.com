import { describe, expect, it } from 'vitest';
import { ALL_GAMES as GAMES, GAME_GROUPS } from './registry';

describe('the list of games', () => {
	it('gives every game its own id, name and address', () => {
		for (const key of ['id', 'name', 'path'] as const) {
			const values = GAMES.map((g) => g[key]);
			expect(new Set(values).size, key).toBe(values.length);
		}
	});

	it('describes each game in one line of the Play page', () => {
		for (const game of GAMES) {
			expect(game.blurb.length, game.id).toBeLessThanOrEqual(60);
			expect(game.blurb, game.id).toMatch(/[.?]$/);
		}
	});

	it('lists every game under a group, and leaves no group empty', () => {
		const groups = GAME_GROUPS.map((g) => g.id) as string[];
		for (const game of GAMES) expect(groups, game.id).toContain(game.group);
		for (const group of groups)
			expect(
				GAMES.some((g) => g.group === group),
				group
			).toBe(true);
	});
});
