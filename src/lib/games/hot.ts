// Hot and cold: guess a hidden place; each wrong guess is told how far off it is and
// which way to go. Pure rules; the page is routes/play/hot-and-cold.
import { compass, directionOnMap, distanceKm, type Heading, type Point } from '../geo.ts';

/** Wrong guesses allowed before the answer is shown. */
export const GUESSES = 6;

/** Distances, in km, that split guesses into five shades from cold to hot. */
export const BANDS = [6000, 3000, 1500, 500] as const;

/** What each shade stands for, coldest first. */
export const KEY = [
	'Over 6,000 km',
	'3,000 to 6,000 km',
	'1,500 to 3,000 km',
	'500 to 1,500 km',
	'Under 500 km'
] as const;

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

/** A clue in words: "Chad is 2,300 km away. Go north-east." */
export function sayClue(clue: Clue, name: string): string {
	const where = clue.borders ? 'borders it' : `is ${clue.km.toLocaleString('en-GB')} km away`;
	return `${name} ${where}. Go ${clue.towards.name}.`;
}
