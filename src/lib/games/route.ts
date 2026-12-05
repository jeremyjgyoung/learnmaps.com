// Border route: join two countries by naming the countries between them, each one
// bordering the next. Pure rules; the page is routes/play/border-route.
import { shuffle, type Question, type Rng } from '../quiz.ts';

type Borders = (id: string) => readonly string[];

/** What a question asks: join `from` to `to`. `least` is the fewest countries between. */
export type Route = { from: string; to: string; least: number };

export type Length = 'short' | 'medium' | 'long';

/** How many countries lie between the two ends on the shortest way: [fewest, most]. */
export const BETWEEN: Record<Length, readonly [number, number]> = {
	short: [1, 2],
	medium: [3, 4],
	long: [5, 8]
};

/** Guesses allowed beyond the fewest needed, before a route is shown. */
export const SPARE = 5;

/**
 * The shortest way from `from` to `to` over land borders, both ends included, or null
 * when there is none. With `through`, only those places may be passed on the way.
 */
export function shortest(
	from: string,
	to: string,
	borders: Borders,
	through?: ReadonlySet<string>
): string[] | null {
	const cameFrom = new Map<string, string | null>([[from, null]]);
	const queue = [from];
	for (const here of queue) {
		if (here === to) {
			const path = [to];
			for (let at = cameFrom.get(to); at; at = cameFrom.get(at)) path.unshift(at);
			return path;
		}
		for (const next of borders(here)) {
			if (cameFrom.has(next)) continue;
			if (through && next !== to && !through.has(next)) continue;
			cameFrom.set(next, here);
			queue.push(next);
		}
	}
	return null;
}

/** The places among `chosen` that can be walked to from `start` without leaving them. */
export function joinedTo(
	start: string,
	chosen: ReadonlySet<string>,
	borders: Borders
): Set<string> {
	const seen = new Set([start]);
	const queue = [start];
	for (const here of queue) {
		for (const next of borders(here)) {
			if (seen.has(next) || !chosen.has(next)) continue;
			seen.add(next);
			queue.push(next);
		}
	}
	seen.delete(start);
	return seen;
}

export type Progress = {
	/** The way through the chosen places, ends included, once they join up. */
	path: string[] | null;
	/** Chosen places that touch one end or the other, directly or through others chosen. */
	joined: Set<string>;
	/** Chosen places the finished route does not pass through. */
	spare: string[];
};

/** How far the places chosen so far get towards joining the two ends. */
export function progressOf(route: Route, chosen: readonly string[], borders: Borders): Progress {
	const set = new Set(chosen);
	const path = shortest(route.from, route.to, borders, set);
	const joined = new Set([
		...joinedTo(route.from, set, borders),
		...joinedTo(route.to, set, borders)
	]);
	const spare = path ? chosen.filter((id) => !path.includes(id)) : [];
	return { path, joined, spare };
}

export type RouteOptions = {
	/** Places a route may start and end at. */
	pool: readonly string[];
	/** Every place a route may pass through. */
	places: readonly string[];
	borders: Borders;
	length: Length;
	count: number;
	rng: Rng;
};

export function buildRoutes(opts: RouteOptions): Question<Route>[] {
	const [fewest, most] = BETWEEN[opts.length];
	const allowed = new Set(opts.places);
	const borders: Borders = (id) => opts.borders(id).filter((next) => allowed.has(next));
	const ends = opts.pool.filter((id) => allowed.has(id) && borders(id).length);
	const asked = new Set<string>();
	const questions: Question<Route>[] = [];
	for (const from of shuffle(ends, opts.rng)) {
		if (questions.length === opts.count) break;
		const fits = shuffle(ends, opts.rng).flatMap((to) => {
			const path = to === from ? null : shortest(from, to, borders);
			const least = path ? path.length - 2 : -1;
			return least >= fewest && least <= most ? [{ to, least }] : [];
		});
		const pick = fits.find(({ to }) => !asked.has(to) && !asked.has(from));
		if (!pick) continue;
		asked.add(from).add(pick.to);
		questions.push({
			kind: 'route',
			target: `${from}>${pick.to}`,
			options: [],
			data: { from, to: pick.to, least: pick.least }
		});
	}
	return questions;
}
