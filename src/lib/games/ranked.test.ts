import { describe, expect, it } from 'vitest';
import { beats, clock, rankedLength, RANKED_GAMES, weekOf } from './ranked.ts';
import { GAMES } from './registry.ts';

describe('ranked rounds', () => {
	it('every game that can be the game of the day has one, and no other does', () => {
		const daily = GAMES.filter((g) => g.daily).map((g) => g.id);
		expect(RANKED_GAMES.map((g) => g.id).sort()).toEqual([...daily].sort());
	});

	it('says how long a round is', () => {
		expect(rankedLength('flags')).toBe(5);
		expect(rankedLength('hot-and-cold')).toBe(3);
		expect(rankedLength('quiz')).toBeUndefined();
	});

	it('names the ISO week', () => {
		expect(weekOf(new Date('2026-12-28T12:00:00Z'))).toBe('2026-W53');
		expect(weekOf(new Date('2027-01-03T23:59:00Z'))).toBe('2026-W53');
		expect(weekOf(new Date('2027-01-04T00:00:00Z'))).toBe('2027-W01');
		expect(weekOf(new Date('2026-01-01T00:00:00Z'))).toBe('2026-W01');
	});

	it('ranks by answers right, then by time', () => {
		expect(beats({ right: 5, seconds: 90 }, { right: 4, seconds: 10 })).toBe(true);
		expect(beats({ right: 4, seconds: 20 }, { right: 4, seconds: 30 })).toBe(true);
		expect(beats({ right: 4, seconds: 30 }, { right: 4, seconds: 30 })).toBe(false);
	});

	it('writes a time', () => {
		expect(clock(52)).toBe('0:52');
		expect(clock(125)).toBe('2:05');
	});
});
