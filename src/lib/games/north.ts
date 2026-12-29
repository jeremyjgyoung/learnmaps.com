// Further north? Two capitals, and the learner picks the one that lies further north,
// south, east or west. Pure rules; the page is routes/play/further-north.
import type { Spot } from '../geo.ts';
import { m } from '../i18n/index.ts';
import { shuffle, type Question, type Rng } from '../quiz.ts';

export type Way = 'north' | 'south' | 'east' | 'west';
export const WAYS: readonly Way[] = ['north', 'south', 'east', 'west'];

export type Level = 'easy' | 'medium' | 'hard';

/** What a question compares. Its `target` is whichever of the two lies further `way`. */
export type Facing = { a: string; b: string; way: Way };

/** How many degrees apart the two capitals are, in the direction asked: [at least, under]. */
export const APART: Record<Level, readonly [number, number]> = {
	easy: [15, 180],
	medium: [5, 15],
	hard: [1, 5]
};

export type FacingOptions = {
	/** Place ids whose capitals can be asked about. */
	pool: readonly string[];
	/** Where a place's capital is, or undefined when it has none. */
	at: (id: string) => Spot | undefined;
	/** The continent a place is in: east and west are only asked within one. */
	group: (id: string) => string;
	level: Level;
	length: number;
	rng: Rng;
};

const upDown = (way: Way) => way === 'north' || way === 'south';

/** How far `b` lies from `a` in a direction, in degrees: positive when it is further that way. */
export function further(a: Spot, b: Spot, way: Way): number {
	const by = upDown(way) ? b.lat - a.lat : b.lon - a.lon;
	return way === 'north' || way === 'east' ? by : -by;
}

export function buildFacings(opts: FacingOptions): Question<Facing>[] {
	const [least, most] = APART[opts.level];
	const places = opts.pool.filter((id) => opts.at(id));
	const ways = shuffle(WAYS, opts.rng);
	const asked = new Set<string>();
	const questions: Question<Facing>[] = [];
	// A small pool can run out of fresh pairs, so give up after a fair number of tries.
	for (let tries = 0; questions.length < opts.length && tries < opts.length * 40; tries++) {
		const way = ways[questions.length % ways.length];
		const a = places[Math.floor(opts.rng() * places.length)];
		const fits = places.filter((b) => {
			if (b === a || asked.has([a, b].sort().join())) return false;
			// East and west only mean something between places on the same stretch of map.
			if (!upDown(way) && opts.group(a) !== opts.group(b)) return false;
			const gap = Math.abs(further(opts.at(a)!, opts.at(b)!, way));
			return gap >= least && gap < most;
		});
		if (!fits.length) continue;
		const b = fits[Math.floor(opts.rng() * fits.length)];
		asked.add([a, b].sort().join());
		const target = further(opts.at(a)!, opts.at(b)!, way) > 0 ? b : a;
		questions.push({ kind: 'further', target, options: [a, b], data: { a, b, way } });
	}
	return questions;
}

/** A latitude or longitude as written on a map: "41.9°N", "77.0°W". */
export function sayDegrees(spot: Spot, way: Way): string {
	const value = upDown(way) ? spot.lat : spot.lon;
	const letter = upDown(way) ? (value >= 0 ? 'N' : 'S') : value >= 0 ? 'E' : 'W';
	return m.games.north.degrees(Math.abs(value), letter);
}
