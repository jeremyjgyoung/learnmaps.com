// What Learn teaches. A topic is one thing to learn about the countries: where they are,
// how many people live in them, how big they are. The first topic is the lesson on places
// (routes/learn/[continent]); each of the others goes through the countries in the order
// of one figure (routes/learn/[continent]/[topic]). Pure rules; the pages do the drawing.
import {
	CONTINENTS,
	continentName,
	countriesIn,
	isContinent,
	quizPool,
	type ContinentId
} from './data/countries.ts';
import { ranked, rankOf } from './figures.ts';
import { ALL_GAMES, type GameId } from './games/registry.ts';

/** A game to go on to when a lesson ends. */
type Play = {
	game: GameId;
	/** The game asks where to play: it opens set to the lesson's continent. */
	scoped?: true;
	/** Other choices of the game's setup the lesson makes for it, by name. */
	set?: Readonly<Record<string, string>>;
};

type Base = {
	id: string;
	name: string;
	/** One sentence on what the lesson teaches. */
	about: string;
	/** The games that test it, the closest first. */
	games: readonly Play[];
};

/** A topic taught from the figures: the countries in order of one of them. */
export type FigureTopic = Base & {
	/** The figure the lesson is in order of (data/layers.ts). */
	layer: string;
	/** Figures shown beside it for each country. */
	also: readonly string[];
};

export type Topic = Base | FigureTopic;

export const TOPICS: readonly Topic[] = [
	{
		id: 'places',
		name: 'Places',
		about: 'Where each country is, its capital and who it borders.',
		games: [{ game: 'quiz' }, { game: 'capitals', scoped: true }, { game: 'jigsaw', scoped: true }]
	},
	{
		id: 'population',
		name: 'Population',
		about: 'How many people live in each country, and how crowded it is.',
		layer: 'population',
		also: ['density', 'cities', 'median-age'],
		games: [
			{ game: 'higher-or-lower', scoped: true, set: { which: 'people' } },
			{ game: 'size-sort', scoped: true, set: { by: 'population' } },
			{ game: 'resized' }
		]
	},
	{
		id: 'size',
		name: 'Size',
		about: 'How big each country is, and how much of it is forest or farmland.',
		layer: 'area',
		also: ['forest', 'farmland'],
		games: [
			{ game: 'size-sort', scoped: true, set: { by: 'area' } },
			{ game: 'shapes', scoped: true },
			{ game: 'higher-or-lower', scoped: true, set: { which: 'land' } }
		]
	},
	{
		id: 'income',
		name: 'Income',
		about: 'How well off each country is, and how long its people live and go to school.',
		layer: 'income',
		also: ['life-expectancy', 'schooling'],
		games: [
			{ game: 'higher-or-lower', scoped: true, set: { which: 'economy' } },
			{ game: 'which-figure', set: { which: 'economy' } },
			{ game: 'mystery-place', scoped: true }
		]
	},
	{
		id: 'climate',
		name: 'Climate',
		about: 'How warm each country is, and how much rain and snow falls on it.',
		layer: 'temperature',
		also: ['rain'],
		games: [
			{ game: 'which-figure', set: { which: 'land' } },
			{ game: 'higher-or-lower', scoped: true, set: { which: 'land' } },
			{ game: 'further-north', scoped: true }
		]
	}
];

/** The lesson on places: the one Learn opens on. */
export const PLACES = TOPICS[0];

export function isFigureTopic(topic: Topic): topic is FigureTopic {
	return 'layer' in topic;
}

export const FIGURE_TOPICS: readonly FigureTopic[] = TOPICS.filter(isFigureTopic);

export function topicOf(id: string | null | undefined): Topic | undefined {
	return TOPICS.find((t) => t.id === id);
}

export function figureTopic(id: string | null | undefined): FigureTopic | undefined {
	return FIGURE_TOPICS.find((t) => t.id === id);
}

/** A figure's lesson can be on the whole world as well as on a continent. */
export const WORLD = 'world';

/** The world has too many countries for one lesson: its lesson stops after this many. */
export const TOP = 20;

/** Where a figure's lesson can be: the world, then each continent. */
export const WHERES: readonly (typeof WORLD | ContinentId)[] = [
	WORLD,
	...CONTINENTS.map((c) => c.id)
];

export function isWhere(value: string): value is (typeof WHERES)[number] {
	return value === WORLD || isContinent(value);
}

export function whereName(where: string): string {
	return isContinent(where) ? continentName(where) : 'The world';
}

/** What a lesson's progress is kept under: "population:africa". */
export function lessonKey(topic: string, where: string): string {
	return `${topic}:${where}`;
}

export type Row = { id: string; value: number; place: number };

/**
 * The countries a figure's lesson goes through, the highest first: every country of a
 * continent that has the figure, or the world's top twenty.
 */
export function lessonRows(where: string, values: Readonly<Record<string, number>>): Row[] {
	const rows = ranked(
		values,
		quizPool(where, false).map((c) => c.id)
	);
	return isContinent(where) ? rows : rows.slice(0, TOP);
}

/**
 * Where a country comes for a figure among the countries of the lesson's continent, or
 * of the world. Null when it has no figure.
 */
export function standingIn(
	where: string,
	values: Readonly<Record<string, number>>,
	id: string
): { place: number; of: number } | null {
	if (!isContinent(where)) return rankOf(values, id);
	const rows = ranked(
		values,
		quizPool(where, false).map((c) => c.id)
	);
	const row = rows.find((r) => r.id === id);
	return row ? { place: row.place, of: rows.length } : null;
}

/** A standing in words, for a figure whose order is not the lesson's: "12th highest of 54". */
export function sayStanding({ place, of }: { place: number; of: number }, ordinal: string): string {
	if (place === 1) return `Highest of ${of}`;
	return place === of ? `Lowest of ${of}` : `${ordinal} highest of ${of}`;
}

/**
 * A country's share of the total for every place in the lesson's continent, or in the
 * world: territories count towards the total, as they do in the Atlas.
 */
export function shareIn(
	where: string,
	values: Readonly<Record<string, number>>,
	id: string
): number | null {
	if (!(id in values)) return null;
	const ids = isContinent(where) ? countriesIn(where).map((c) => c.id) : Object.keys(values);
	const total = ids.reduce((sum, other) => sum + (values[other] ?? 0), 0);
	return total > 0 ? values[id] / total : null;
}

/**
 * How long a figure's bar is drawn, from 0 to 1, beside the others of its lesson. An
 * amount is set against the biggest; a figure that can go below nothing (degrees) is
 * placed between the lowest and the highest.
 */
export function barOf(rows: readonly Row[], value: number): number {
	const all = rows.map((r) => r.value);
	const high = Math.max(...all);
	const low = Math.min(...all);
	if (low >= 0) return high > 0 ? value / high : 0;
	return high === low ? 1 : (value - low) / (high - low);
}

/** A game a lesson sends the learner on to, as its ending lists it. */
export type Suggestion = {
	id: GameId;
	name: string;
	blurb: string;
	/** Where the game is. */
	path: string;
	/** Choices for the game's setup, so that it opens on what the lesson was about. */
	setup: Record<string, string> | null;
};

/** The games that test what a lesson has just taught, the closest first. */
export function relatedGames(topic: Topic, where: string): Suggestion[] {
	return topic.games.flatMap((play) => {
		const game = ALL_GAMES.find((g) => g.id === play.game);
		if (!game) return [];
		// The quiz on one continent is a page of its own: there is no setup to go through.
		const direct = play.game === 'quiz' && isContinent(where);
		const setup = { ...(play.scoped ? { scope: where } : {}), ...play.set };
		return [
			{
				id: play.game,
				name: game.name,
				blurb: game.blurb,
				path: direct ? `/quiz/${where}` : game.path,
				setup: Object.keys(setup).length ? setup : null
			}
		];
	});
}
