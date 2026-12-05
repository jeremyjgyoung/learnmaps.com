import { describe, expect, it } from 'vitest';
import { CONTINENTS, quizPool } from '../data/countries';
import meta from '../data/generated/meta.json';
import type { Box, Point } from '../geo';
import { isHome, piecesFor, tolerance } from './jigsaw';

const points = meta.points as unknown as Record<string, Point>;
const views = meta.views as unknown as Record<string, Box>;
const pieces = (scope: string) =>
	piecesFor(
		quizPool(scope, false).map((c) => c.id),
		views[scope],
		(id) => points[id]
	);

describe('the pieces of a jigsaw', () => {
	it('gives every continent and the world enough pieces for a round', () => {
		for (const scope of ['world', ...CONTINENTS.map((c) => c.id)]) {
			expect(pieces(scope).length, scope).toBeGreaterThanOrEqual(scope === 'oceania' ? 4 : 10);
		}
	});

	it('leaves out specks, and places that do not sit on the board', () => {
		expect(pieces('europe')).toContain('france');
		expect(pieces('europe')).not.toContain('russia');
		expect(pieces('europe')).not.toContain('monaco');
		expect(pieces('world')).toContain('brazil');
		expect(pieces('world')).not.toContain('belgium');
	});
});

describe('dropping a piece', () => {
	it('allows a big piece more room than a small one', () => {
		const brazil = tolerance(points.brazil.a, views['south-america'][2], 'easy');
		const uruguay = tolerance(points.uruguay.a, views['south-america'][2], 'easy');
		expect(brazil).toBeGreaterThan(uruguay * 2);
		expect(isHome(brazil - 0.1, 0, brazil)).toBe(true);
		expect(isHome(brazil * 0.8, brazil * 0.8, brazil)).toBe(false);
	});

	it('asks for more care on the hard level', () => {
		const width = views.africa[2];
		expect(tolerance(points.chad.a, width, 'hard')).toBeLessThan(
			tolerance(points.chad.a, width, 'easy')
		);
	});

	it('never lets a piece count when it is dropped on a neighbour', () => {
		// Half the distance between two neighbours' middles is the most a drop can be out.
		for (const [a, b] of [
			['spain', 'portugal'],
			['chad', 'niger'],
			['peru', 'ecuador']
		]) {
			const apart = Math.hypot(points[a].x - points[b].x, points[a].y - points[b].y);
			const scope = a === 'spain' ? 'europe' : a === 'chad' ? 'africa' : 'south-america';
			expect(tolerance(points[b].a, views[scope][2], 'easy'), b).toBeLessThan(apart);
		}
	});
});
