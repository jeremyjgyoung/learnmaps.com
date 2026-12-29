// One figure set against another: where each place goes on the chart, what the axes say
// and how closely the two figures go together. Pure functions; the page is
// routes/atlas/compare.
import { m } from '#lib/i18n/index.ts';

/** One side of the chart. */
export type Axis = {
	/** Each step along is ten times more, not ten more: for figures that run from thousands to billions. */
	log: boolean;
	low: number;
	high: number;
	/** Where a figure goes: 0 at the low end, 1 at the high end. Null for one that has no place. */
	at: (n: number) => number | null;
	/** The figures written along the side. */
	ticks: number[];
	/**
	 * On a logged side, how many times the figure of a line is of the line before: 10, or
	 * 100 when every second line is left out. Null on a side that is not logged.
	 */
	times: number | null;
};

/** A side stretches this many times from its lowest figure to its highest before it is logged. */
export const STRETCH = 50;

/** The next round number at or over `n`: 1, 2 or 5 times a power of ten. */
function round(n: number): number {
	const power = 10 ** Math.floor(Math.log10(n));
	const lead = n / power;
	return (lead <= 1 ? 1 : lead <= 2 ? 2 : lead <= 5 ? 5 : 10) * power;
}

/**
 * The side for a set of figures. `share` says they are parts of a whole (per cent), which
 * are never logged: the gap from 10% to 20% means the same as from 80% to 90%. A logged
 * side has no place for zero or less.
 */
export function axisFor(numbers: readonly number[], share = false): Axis {
	const above = numbers.filter((n) => n > 0);
	const log =
		!share &&
		above.length > 1 &&
		numbers.every((n) => n >= 0) &&
		Math.max(...above) / Math.min(...above) >= STRETCH;
	const used = log ? above : numbers;
	if (!used.length) return { log, low: 0, high: 1, at: () => null, ticks: [], times: null };
	const low = Math.min(...used);
	const high = Math.max(...used);

	if (log) {
		const [from, to] = [Math.log10(low), Math.log10(high)];
		const ticks: number[] = [];
		for (let power = Math.ceil(from); power <= Math.floor(to); power++) ticks.push(10 ** power);
		// Every power of ten is too many for a figure that runs from tens to billions.
		const thin = ticks.length > 5;
		return {
			log,
			low,
			high,
			at: (n) => (n > 0 ? (Math.log10(n) - from) / (to - from || 1) : null),
			ticks: thin ? ticks.filter((_, i) => i % 2 === 0) : ticks,
			times: thin ? 100 : 10
		};
	}

	const step = high > low ? round((high - low) / 5) : 1;
	const ticks: number[] = [];
	for (let tick = Math.ceil(low / step) * step; tick <= high; tick += step) {
		// Steps of 0.1 add up to 0.30000000000000004.
		ticks.push(Number(tick.toPrecision(12)) + 0);
	}
	return { log, low, high, at: (n) => (n - low) / (high - low || 1), ticks, times: null };
}

/**
 * What the lines of a logged side mean, in a sentence for each such side: on it, equal
 * steps multiply. Empty when no side is logged or a side has fewer than two lines.
 */
export function sayLines(across: Axis, up: Axis): string {
	const told = (side: Axis): 10 | 100 | null =>
		side.times && side.ticks.length > 1 ? (side.times === 100 ? 100 : 10) : null;
	const [x, y] = [told(across), told(up)];
	const words = m.atlas.compare;
	if (x && x === y) return words.linesBoth(x);
	return words.sentences([...(x ? [words.linesAcross(x)] : []), ...(y ? [words.linesUp(y)] : [])]);
}

/** The countries that a logged side has no position for, in a sentence. Empty for none. */
export function sayHidden(count: number): string {
	return count ? m.atlas.compare.hidden(count) : '';
}

/** The places of each figure in order, level figures sharing the middle of their places. */
function ranks(numbers: readonly number[]): number[] {
	const order = numbers.map((n, i) => ({ n, i })).sort((a, b) => a.n - b.n);
	const out = new Array<number>(numbers.length);
	for (let start = 0; start < order.length;) {
		let end = start;
		while (end + 1 < order.length && order[end + 1].n === order[start].n) end++;
		for (let k = start; k <= end; k++) out[order[k].i] = (start + end) / 2;
		start = end + 1;
	}
	return out;
}

/** Fewer places than this and a pattern can be an accident: nothing is said. */
export const FEWEST = 10;

/**
 * How closely two figures go together, by the order they put the places in (Spearman):
 * 1 when the place with more of one always has more of the other, −1 when it always has
 * less, 0 when one says nothing of the other. Null for fewer than FEWEST places or a
 * figure that is the same everywhere.
 */
export function together(pairs: readonly (readonly [number, number])[]): number | null {
	if (pairs.length < FEWEST) return null;
	const xs = ranks(pairs.map((p) => p[0]));
	const ys = ranks(pairs.map((p) => p[1]));
	const mean = (pairs.length - 1) / 2;
	let both = 0;
	let x2 = 0;
	let y2 = 0;
	for (let i = 0; i < pairs.length; i++) {
		both += (xs[i] - mean) * (ys[i] - mean);
		x2 += (xs[i] - mean) ** 2;
		y2 += (ys[i] - mean) ** 2;
	}
	return x2 && y2 ? both / Math.sqrt(x2 * y2) : null;
}

/**
 * What `together` found, in a sentence that fits any two figures. `places` is how many
 * places it had. The words are for how often two places agree, the one with more of one
 * figure having more of the other: at 0.9 about 86 pairs in 100, at 0.6 about 71, at 0.3
 * about 60.
 */
export function sayTogether(r: number | null, places: number): string {
	const words = m.atlas.compare;
	if (places < FEWEST) return words.tooFew;
	if (r === null) return words.same;
	const size = Math.abs(r);
	if (size < 0.3) return words.little;
	// 3 is "nearly always", 2 is "usually" and 1 is "more often than not".
	const often = size >= 0.9 ? 3 : size >= 0.6 ? 2 : 1;
	return r > 0 ? words.more(often) : words.less(often);
}
