import { describe, expect, it } from 'vitest';
import { CONTINENTS, COUNTRY, quizPool } from './data/countries.ts';
import { GROUPS, LAYER } from './data/layers.ts';
import figuresFile from './data/generated/figures.json';
import { unpack } from './figures.ts';
import { ALL_GAMES } from './games/registry.ts';
import {
	barOf,
	continentOf,
	FIGURE_TOPICS,
	figureTopic,
	isWhere,
	lessonKey,
	lessonRows,
	PLACES,
	relatedGames,
	sayStanding,
	shareIn,
	standingIn,
	TOP,
	TOPICS,
	topicAbout,
	topicName,
	topicOf,
	WHERES,
	whereName,
	WORLD
} from './learn.ts';

const figures = unpack(figuresFile);
const people = { nigeria: 200, egypt: 100, chad: 20, france: 60, greenland: 1 };

describe('the topics of Learn', () => {
	it('gives every topic its own id and name, with places first', () => {
		for (const values of [TOPICS.map((t) => t.id), TOPICS.map(topicName)]) {
			expect(new Set(values).size).toBe(values.length);
		}
		expect(PLACES.id).toBe('places');
		expect(topicName(topicOf('population')!)).toBe('Population');
		expect(topicName(topicOf('income')!)).toBe('Output per person');
		for (const topic of TOPICS) expect(topicAbout(topic), topic.id).toMatch(/\.$/);
		expect(topicOf('nowhere')).toBeUndefined();
		expect(figureTopic('places')).toBeUndefined();
	});

	it('teaches each from figures there are', () => {
		for (const topic of FIGURE_TOPICS) {
			for (const id of [topic.layer, ...topic.also]) {
				expect(LAYER[id], `${topic.id}: ${id}`).toBeDefined();
				expect(figures[id], `${topic.id}: ${id}`).toBeDefined();
			}
		}
	});

	// Few of Oceania's small islands have a temperature, so its lessons are the shortest.
	it('has a lesson worth going through for every topic, everywhere', () => {
		for (const topic of FIGURE_TOPICS) {
			for (const where of WHERES) {
				const rows = lessonRows(where, figures[topic.layer].values);
				expect(rows.length, `${topic.id} in ${where}`).toBeGreaterThanOrEqual(6);
			}
		}
	});

	it('says where a lesson is', () => {
		expect(WHERES).toEqual([WORLD, ...CONTINENTS.map((c) => c.id)]);
		expect(isWhere('world')).toBe(true);
		expect(isWhere('asia')).toBe(true);
		expect(isWhere('atlantis')).toBe(false);
		expect(whereName('asia')).toBe('Asia');
		expect(whereName(WORLD)).toBe('The world');
		expect(continentOf('asia')).toBe('Asia');
		expect(continentOf(WORLD)).toBeNull();
		expect(lessonKey('size', 'asia')).toBe('size:asia');
	});
});

describe('a lesson on a figure', () => {
	it('goes through a continent’s countries, the highest first', () => {
		expect(lessonRows('africa', people)).toEqual([
			{ id: 'nigeria', value: 200, place: 1 },
			{ id: 'egypt', value: 100, place: 2 },
			{ id: 'chad', value: 20, place: 3 }
		]);
	});

	it('stops at the world’s top twenty, and leaves territories out', () => {
		const values = figures.population.values;
		const rows = lessonRows(WORLD, values);
		expect(rows).toHaveLength(TOP);
		expect(rows.map((r) => r.id).slice(0, 2)).toEqual(['india', 'china']);
		expect(rows.every((r) => COUNTRY[r.id].kind === 'country')).toBe(true);
		expect(lessonRows(WORLD, people).map((r) => r.id)).not.toContain('greenland');
	});

	it('places a country in its continent, or in the world', () => {
		expect(standingIn('africa', people, 'egypt')).toEqual({ place: 2, of: 3, joint: false });
		expect(standingIn(WORLD, people, 'egypt')).toEqual({ place: 2, of: 4, joint: false });
		expect(standingIn('africa', people, 'mali')).toBeNull();
	});

	it('puts a standing in words', () => {
		expect(sayStanding({ place: 1, of: 54 }, 'africa')).toBe('Highest of 54 in Africa');
		expect(sayStanding({ place: 12, of: 54 }, 'africa')).toBe('12th highest of 54 in Africa');
		expect(sayStanding({ place: 54, of: 54 }, 'africa')).toBe('Lowest of 54 in Africa');
		expect(sayStanding({ place: 1, of: 54, joint: true }, 'africa')).toBe(
			'Joint highest of 54 in Africa'
		);
		expect(sayStanding({ place: 12, of: 54, joint: true }, 'africa')).toBe(
			'Joint 12th highest of 54 in Africa'
		);
		expect(sayStanding({ place: 2, of: 195 }, WORLD)).toBe('2nd highest of 195 in the world');
		expect(sayStanding({ place: 113, of: 195 }, WORLD)).toBe('113th highest of 195 in the world');
	});

	it('works out a share of the continent’s total, or the world’s', () => {
		expect(shareIn('africa', people, 'egypt')).toBeCloseTo(100 / 320);
		expect(shareIn(WORLD, people, 'egypt')).toBeCloseTo(100 / 381);
		expect(shareIn('africa', people, 'mali')).toBeNull();
	});

	it('draws an amount against the biggest, and degrees between the ends', () => {
		const rows = lessonRows('africa', people);
		expect(barOf(rows, 200)).toBe(1);
		expect(barOf(rows, 20)).toBeCloseTo(0.1);
		const degrees = [
			{ id: 'a', value: 10, place: 1 },
			{ id: 'b', value: 0, place: 2 },
			{ id: 'c', value: -10, place: 3 }
		];
		expect(barOf(degrees, 10)).toBe(1);
		expect(barOf(degrees, 0)).toBe(0.5);
		expect(barOf(degrees, -10)).toBe(0);
	});
});

describe('the games a lesson ends with', () => {
	const groups: string[] = GROUPS.map((g) => g.id);

	it('are a few games there are, each named once', () => {
		for (const topic of TOPICS) {
			const games = relatedGames(topic, 'africa');
			expect(games.length, topic.id).toBe(topic.games.length);
			expect(games.length, topic.id).toBeGreaterThanOrEqual(2);
			expect(new Set(games.map((g) => g.id)).size, topic.id).toBe(games.length);
			for (const game of games) {
				expect(
					ALL_GAMES.some((g) => g.id === game.id),
					game.id
				).toBe(true);
			}
		}
	});

	it('open on the lesson’s continent', () => {
		const [quiz, capitals] = relatedGames(PLACES, 'europe');
		expect(quiz.path).toBe('/quiz/europe');
		expect(quiz.setup).toBeNull();
		expect(capitals.path).toBe('/play/capitals');
		expect(capitals.setup).toEqual({ scope: 'europe' });
	});

	it('open on the lesson’s kind of figure', () => {
		const [higher, sort, resized] = relatedGames(figureTopic('population')!, WORLD);
		expect(higher.setup).toEqual({ scope: 'world', which: 'people' });
		expect(sort.setup).toEqual({ scope: 'world', by: 'population' });
		expect(resized.setup).toBeNull();
		for (const topic of FIGURE_TOPICS) {
			for (const game of relatedGames(topic, WORLD)) {
				if (game.setup?.which)
					expect(groups, `${topic.id}: ${game.id}`).toContain(game.setup.which);
			}
		}
	});

	it('are set only to places a round can be about', () => {
		for (const where of WHERES) expect(quizPool(where, false).length).toBeGreaterThan(0);
	});
});
