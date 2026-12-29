import { describe, expect, it } from 'vitest';
import meta from '../data/generated/meta.json';
import type { Point } from '../geo';
import { clueFor, key, sayAway, sayClue, sayClueShort, warmth } from './hot';

const points = meta.points as unknown as Record<string, Point>;
const clue = (guess: string, target: string) =>
	clueFor(
		guess,
		target,
		(id) => points[id],
		(id) => points[id].nb
	);

describe('hot and cold', () => {
	it('gets hotter as a guess gets nearer', () => {
		expect([9000, 6000, 5999, 2000, 1000, 499, 0].map(warmth)).toEqual([0, 0, 1, 2, 3, 4, 4]);
		expect(key()).toEqual([
			'More than 6,000 km',
			'3,000 km to 6,000 km',
			'1,500 km to 3,000 km',
			'500 km to 1,500 km',
			'Less than 500 km'
		]);
	});

	it('tells a guess how far off it is and which way to go', () => {
		const fromPeru = clue('peru', 'egypt');
		expect(fromPeru.km).toBeGreaterThan(11000);
		expect(fromPeru.km % 10).toBe(0);
		expect(fromPeru.towards.name).toBe('east');
		expect(fromPeru.warmth).toBe(0);
		expect(clue('norway', 'south-africa').towards.name).toBe('south');
	});

	it('counts a neighbour as hot, however far apart the two middles are', () => {
		const next = clue('china', 'russia');
		expect(next.km).toBeGreaterThan(1500);
		expect(next).toMatchObject({ borders: true, warmth: 4 });
		expect(clue('japan', 'russia').borders).toBe(false);
	});

	it('says the clue in a sentence', () => {
		expect(sayClue(clue('peru', 'egypt'), 'Peru')).toMatch(
			/^Peru is 1\d,\d{3} km from the answer\. The answer is to the east\.$/
		);
		expect(sayClue(clue('china', 'russia'), 'China')).toBe(
			'China is a neighbour of the answer. The answer is to the north-west.'
		);
		expect(sayClueShort(clue('china', 'russia'))).toBe(
			'It is a neighbour of the answer. The answer is to the north-west.'
		);
		expect(sayAway(clue('peru', 'egypt'))).toMatch(/^1\d,\d{3} km$/);
	});
});
