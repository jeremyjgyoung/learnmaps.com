import { describe, expect, it } from 'vitest';
import { GAMES } from './registry';

describe('the list of games', () => {
	it('gives every game its own id, name and address', () => {
		for (const key of ['id', 'name', 'path'] as const) {
			const values = GAMES.map((g) => g[key]);
			expect(new Set(values).size, key).toBe(values.length);
		}
	});

	it('describes each game in one short line', () => {
		for (const game of GAMES) {
			expect(game.blurb.length, game.id).toBeLessThanOrEqual(60);
			expect(game.blurb.endsWith('.'), game.id).toBe(true);
		}
	});
});
