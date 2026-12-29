import { describe, expect, it } from 'vitest';
import { COUNTRIES } from './data/countries';
import {
	boardHeard,
	highlightedPlace,
	matchesHeard,
	roundOver,
	rowHeard,
	sortPiece,
	timeHeard,
	unnamed,
	whereOf
} from './spoken';

describe('a time as it is said', () => {
	it('is in minutes and seconds, not a time of day', () => {
		expect(timeHeard(65)).toBe('1 min 5 s');
		expect(timeHeard(45)).toBe('45 s');
		expect(timeHeard(120)).toBe('2 min');
		expect(timeHeard(0)).toBe('0 s');
	});
});

describe('the end of a round', () => {
	it('is one announcement with the score', () => {
		expect(roundOver('Round complete', 8, 10)).toBe(
			'Round complete. 8 of 10 correct on the first try.'
		);
	});
});

describe('a place the map may not name', () => {
	it('is told by what it is and its region', () => {
		expect(whereOf('peru')).toEqual({
			one: 'country',
			region: 'South America',
			group: 'south-america/South America'
		});
		expect(unnamed('country', 'West Africa', 3, 16)).toBe(
			'West Africa: country 3 of 16, from west to east'
		);
		expect(unnamed('state', null, 3, 16)).toBe('State 3 of 16, from west to east');
	});

	it('keeps the territories of two continents apart', () => {
		const greenland = whereOf('greenland');
		const gibraltar = whereOf('gibraltar');
		expect(greenland?.one).toBe('territory');
		expect(greenland?.region).toBe('North America');
		expect(greenland?.group).not.toBe(gibraltar?.group);
	});

	it('knows nothing of a shape with no lesson', () => {
		expect(whereOf('nowhere')).toBeNull();
		expect(highlightedPlace('nowhere')).toBeNull();
	});
});

describe('the highlighted place', () => {
	it('is described by its region and its neighbours', () => {
		expect(highlightedPlace('peru')).toBe(
			'The highlighted country is in this region: South America. It has 5 neighbours.'
		);
		expect(highlightedPlace('portugal')).toMatch(/It has 1 neighbour\.$/);
		expect(highlightedPlace('iceland')).toMatch(/It has no neighbours\.$/);
	});

	it('never names the place', () => {
		for (const { id, name } of COUNTRIES) {
			expect(highlightedPlace(id), id).not.toContain(name);
		}
	});
});

describe('controls', () => {
	it('counts the names that match', () => {
		expect(matchesHeard(0)).toBe('No name matches.');
		expect(matchesHeard(1)).toBe('1 name matches.');
		expect(matchesHeard(5)).toBe('5 names match.');
	});

	it('says where an outline is in the order', () => {
		expect(sortPiece('France', -1)).toBe('France, not in a position');
		expect(sortPiece('France', 1)).toBe('France, position 2');
	});
});

describe('the leaderboard', () => {
	it('gives a board in a line', () => {
		expect(boardHeard({ kind: 'today' }, 50)).toBe('Today’s leaderboard: 50 players.');
		expect(boardHeard({ kind: 'streaks' }, 1)).toBe('Streaks leaderboard: 1 player.');
		expect(boardHeard({ kind: 'game', game: 'Capitals', span: 'week' }, 7)).toBe(
			'Capitals, this week: 7 players.'
		);
	});

	it('gives a line with its rank, score and time in words', () => {
		expect(rowHeard({ rank: 3, name: 'Ana', right: 8, total: 10, seconds: 65 })).toBe(
			'Rank 3: Ana. Score: 8 of 10. Time: 1 min 5 s.'
		);
		expect(rowHeard({ rank: 1, name: 'Ana', mine: true, streak: 5 })).toBe(
			'Rank 1: Ana (you). Streak: 5 days.'
		);
	});
});
