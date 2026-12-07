import { describe, expect, it } from 'vitest';
import {
	addDays,
	cardKey,
	cardsFromTallies,
	countOf,
	dayOf,
	dueOn,
	GAPS,
	schedule,
	splitKey
} from './review';

const today = '2026-12-06';

describe('days', () => {
	it('writes a date as a day in local time', () => {
		expect(dayOf(new Date(2026, 11, 6, 23, 59))).toBe('2026-12-06');
		expect(dayOf(new Date(2026, 0, 2, 0, 1))).toBe('2026-01-02');
	});

	it('counts on across the ends of months and years', () => {
		expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
		expect(addDays('2028-02-28', 1)).toBe('2028-02-29');
		expect(addDays(today, 16)).toBe('2026-12-22');
		expect(addDays(today, -6)).toBe('2026-11-30');
	});
});

describe('scheduling a card', () => {
	it('puts a miss in the first box, due tomorrow', () => {
		expect(schedule(undefined, false, today)).toEqual({ box: 1, due: '2026-12-07' });
		expect(schedule({ box: 4, due: '2026-12-01' }, false, today)).toEqual({
			box: 1,
			due: '2026-12-07'
		});
	});

	it('makes no card for something answered right with none', () => {
		expect(schedule(undefined, true, today)).toBeNull();
	});

	it('moves a due card up a box and further off each time', () => {
		let card = schedule(undefined, false, '2026-12-01')!;
		const dues: string[] = [];
		let day = card.due;
		for (let i = 1; i < GAPS.length; i++) {
			card = schedule(card, true, day)!;
			dues.push(card.due);
			day = card.due;
		}
		expect(dues).toEqual(['2026-12-04', '2026-12-08', '2026-12-16', '2027-01-01']);
		expect(card.box).toBe(GAPS.length);
	});

	it('drops the card once it is answered right from the last box', () => {
		expect(schedule({ box: GAPS.length, due: today }, true, today)).toBeNull();
	});

	it('leaves a card that is not yet due as it is', () => {
		const card = { box: 2, due: '2026-12-08' };
		expect(schedule(card, true, today)).toBe(card);
	});
});

describe('cards due', () => {
	const cards = {
		[cardKey('place', 'chad')]: { box: 1, due: '2026-12-06' },
		[cardKey('place', 'peru')]: { box: 2, due: '2026-12-01' },
		[cardKey('capital', 'chad')]: { box: 1, due: '2026-12-05' },
		[cardKey('place', 'fiji')]: { box: 1, due: '2026-12-07' }
	};

	it('lists those due today or before, the longest overdue first', () => {
		expect(dueOn(cards, today)).toEqual(['place:peru', 'capital:chad', 'place:chad']);
	});

	it('can list one skill only', () => {
		expect(dueOn(cards, today, 'place')).toEqual(['place:peru', 'place:chad']);
	});

	it('splits a key back into its skill and place', () => {
		expect(splitKey('place:guinea-bissau')).toEqual({ skill: 'place', id: 'guinea-bissau' });
	});

	it('counts in words', () => {
		expect(countOf('place', 1)).toBe('1 place');
		expect(countOf('capital', 3)).toBe('3 capitals');
	});
});

describe('progress saved before there were cards', () => {
	it('brings the places missed more than known up for review today', () => {
		const tallies = {
			chad: { right: 0, wrong: 2 },
			peru: { right: 3, wrong: 1 },
			fiji: { right: 1, wrong: 1 }
		};
		expect(cardsFromTallies(tallies, today)).toEqual({ 'place:chad': { box: 1, due: today } });
	});
});
