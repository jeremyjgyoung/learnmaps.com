import { describe, expect, it } from 'vitest';
import { quizPool } from '../data/countries';
import meta from '../data/generated/meta.json';
import { mulberry32 } from '../quiz';
import {
	BETWEEN,
	buildRoutes,
	joinedTo,
	progressOf,
	shortest,
	type Length,
	type RouteOptions
} from './route';

const points = meta.points as unknown as Record<string, { nb: string[] }>;
const borders = (id: string) => points[id]?.nb ?? [];
const countries = quizPool('world', false).map((c) => c.id);
const base = (over: Partial<RouteOptions> = {}): RouteOptions => ({
	pool: countries,
	places: countries,
	borders,
	length: 'medium',
	count: 10,
	rng: mulberry32(3),
	...over
});

describe('finding a way over land', () => {
	it('gives the shortest way, ends included', () => {
		expect(shortest('portugal', 'france', borders)).toEqual(['portugal', 'spain', 'france']);
		expect(shortest('france', 'spain', borders)).toEqual(['france', 'spain']);
		expect(shortest('portugal', 'china', borders)).toHaveLength(7);
	});

	it('finds none to an island or across an ocean', () => {
		expect(shortest('france', 'japan', borders)).toBeNull();
		expect(shortest('france', 'brazil', borders)).toBeNull();
	});

	it('can be told to pass only through chosen places', () => {
		const chosen = new Set(['spain']);
		expect(shortest('portugal', 'france', borders, chosen)).toEqual([
			'portugal',
			'spain',
			'france'
		]);
		expect(shortest('portugal', 'germany', borders, chosen)).toBeNull();
	});

	it('knows which chosen places hang together with a start', () => {
		const chosen = new Set(['spain', 'france', 'poland']);
		expect([...joinedTo('portugal', chosen, borders)].sort()).toEqual(['france', 'spain']);
	});
});

describe('a route being joined up', () => {
	const route = { from: 'portugal', to: 'germany', least: 2 };

	it('is not done until the chosen places reach from one end to the other', () => {
		const part = progressOf(route, ['spain', 'poland'], borders);
		expect(part.path).toBeNull();
		// Spain touches Portugal, and Poland touches Germany.
		expect([...part.joined].sort()).toEqual(['poland', 'spain']);
		expect(progressOf(route, ['italy'], borders).joined.size).toBe(0);
	});

	it('is done once they do, and names the places that were not needed', () => {
		const done = progressOf(route, ['spain', 'poland', 'france'], borders);
		expect(done.path).toEqual(['portugal', 'spain', 'france', 'germany']);
		expect(done.spare).toEqual(['poland']);
	});
});

describe('a round of routes', () => {
	it('asks for routes of the length chosen, between places that are not neighbours', () => {
		for (const length of ['short', 'medium', 'long'] as Length[]) {
			const round = buildRoutes(base({ length }));
			expect(round, length).toHaveLength(10);
			for (const q of round) {
				const { from, to, least } = q.data!;
				expect(shortest(from, to, borders)).toHaveLength(least + 2);
				expect(least).toBeGreaterThanOrEqual(BETWEEN[length][0]);
				expect(least).toBeLessThanOrEqual(BETWEEN[length][1]);
			}
		}
	});

	it('uses each place as an end once at most', () => {
		const ends = buildRoutes(base()).flatMap((q) => [q.data!.from, q.data!.to]);
		expect(new Set(ends).size).toBe(ends.length);
	});

	it('starts and ends in the pool but may pass outside it', () => {
		const africa = quizPool('africa', false).map((c) => c.id);
		for (const q of buildRoutes(base({ pool: africa, length: 'short' }))) {
			expect(africa).toContain(q.data!.from);
			expect(africa).toContain(q.data!.to);
		}
	});

	it('is the same round every time for a seed', () => {
		expect(buildRoutes(base())).toEqual(buildRoutes(base()));
	});
});
