// Hot and cold: guess a hidden place; each wrong guess is told how far off it is and
// which way to go. Pure rules; the page is routes/play/hot-and-cold.
import { compass, directionOnMap, distanceKm, type Heading, type Point } from '../geo.ts';
import { m } from '../i18n/index.ts';
import { english } from '../i18n/overlay.ts';

/** Wrong guesses allowed before the answer is shown. */
export const GUESSES = 6;

/** Distances, in km, that split guesses into five shades from cold to hot. */
export const BANDS = [6000, 3000, 1500, 500] as const;

/** What each shade stands for, coldest first: "More than 6,000 km" to "Less than 500 km". */
export function key(): string[] {
	return [
		m.games.hot.over(BANDS[0]),
		...BANDS.slice(1).map((band, i) => m.games.hot.between(band, BANDS[i])),
		m.games.hot.under(BANDS[BANDS.length - 1])
	];
}

/** The eight ways a clue can point. */
export type Direction =
	'north' | 'north-east' | 'east' | 'south-east' | 'south' | 'south-west' | 'west' | 'north-west';

/** Which way a clue points, whatever the language of the page calls it. */
export function directionOf(clue: Clue): Direction {
	return english(clue.towards, 'name') as Direction;
}

/** How hot a guess is: 0 for the far side of the world, 4 for next door. */
export function warmth(km: number): number {
	return BANDS.filter((band) => km < band).length;
}

export type Clue = {
	id: string;
	/** From the middle of the guess to the middle of the answer, to the nearest 10 km. */
	km: number;
	towards: Heading;
	/** The guess shares a border with the answer, however far apart their middles are. */
	borders: boolean;
	warmth: number;
};

export function clueFor(
	guess: string,
	target: string,
	at: (id: string) => Point,
	neighbours: (id: string) => readonly string[]
): Clue {
	const km = Math.round(distanceKm(at(guess), at(target)) / 10) * 10;
	const borders = neighbours(target).includes(guess);
	return {
		id: guess,
		km,
		towards: compass(directionOnMap(at(guess), at(target))),
		borders,
		// A neighbour is as hot as it gets, even when both countries are huge.
		warmth: borders ? 4 : warmth(km)
	};
}

/** A clue in words: "Chad is 2,300 km from the answer. The answer is to the north-east." */
export function sayClue(clue: Clue, name: string): string {
	const direction = directionOf(clue);
	return clue.borders
		? m.games.hot.clueNeighbour(name, direction)
		: m.games.hot.clueAway(name, clue.km, direction);
}

/** The same clue without the name, for the list of guesses, where the name is beside it. */
export function sayClueShort(clue: Clue): string {
	const direction = directionOf(clue);
	return clue.borders
		? m.games.hot.tileNeighbour(direction)
		: m.games.hot.tileAway(clue.km, direction);
}

/** How far off a guess is, as the map writes it beside the guess: "2,300 km". */
export function sayAway(clue: Clue): string {
	return clue.borders ? m.games.hot.mapNeighbour : m.games.hot.mapAway(clue.km);
}
