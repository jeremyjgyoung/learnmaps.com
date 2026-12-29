import { describe, expect, it } from 'vitest';
import { dayFrom, dayNumber, FIRST_DAY, gameOf, seedOf, shareText, streakOf } from './daily';
import { GAMES } from './games/registry';

describe('numbering the days', () => {
	it('starts at day 1 and counts across months and years', () => {
		expect(dayNumber(FIRST_DAY)).toBe(1);
		expect(dayNumber('2026-12-06')).toBe(6);
		expect(dayNumber('2027-01-01')).toBe(32);
	});

	it('turns a number back into its day', () => {
		expect(dayFrom(1)).toBe(FIRST_DAY);
		expect(dayFrom(32)).toBe('2027-01-01');
		expect(dayFrom(dayNumber('2028-02-29'))).toBe('2028-02-29');
	});

	it('gives each day its own seed, the same every time', () => {
		expect(seedOf('2026-12-06')).toBe(seedOf('2026-12-06'));
		expect(seedOf('2026-12-06')).not.toBe(seedOf('2026-12-07'));
	});
});

describe('the game of the day', () => {
	const daily = GAMES.filter((g) => g.daily);

	it('is always one that can be played as the daily', () => {
		for (let n = 1; n < 40; n++) expect(gameOf(dayFrom(n), GAMES).daily).toBe(true);
	});

	it('gives every such game a turn before any comes round again', () => {
		const run = Array.from({ length: daily.length }, (_, i) => gameOf(dayFrom(i + 1), GAMES).id);
		expect(new Set(run).size).toBe(daily.length);
		expect(gameOf(dayFrom(daily.length + 1), GAMES).id).toBe(run[0]);
	});
});

describe('streaks', () => {
	const today = '2026-12-06';

	it('counts the days in a row up to today', () => {
		expect(streakOf(['2026-12-04', '2026-12-05', '2026-12-06'], today)).toBe(3);
	});

	it('still counts yesterday before today is played', () => {
		expect(streakOf(['2026-12-04', '2026-12-05'], today)).toBe(2);
	});

	it('is broken by a missed day', () => {
		expect(streakOf(['2026-12-02', '2026-12-03', '2026-12-05', '2026-12-06'], today)).toBe(2);
		expect(streakOf(['2026-12-03', '2026-12-04'], today)).toBe(0);
		expect(streakOf([], today)).toBe(0);
	});
});

describe('sharing', () => {
	it('shows a square for each answer and the streak', () => {
		const text = shareText({
			day: '2026-12-06',
			game: 'Higher or lower',
			marks: [true, true, false, true, true],
			streak: 1
		});
		expect(text).toBe(
			'Learn Maps · day 6 · Higher or lower\n🟩🟩⬜🟩🟩 4 of 5 correct on the first try\nStreak: 1 day'
		);
	});
});
