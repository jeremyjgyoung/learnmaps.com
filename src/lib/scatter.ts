// One figure set against another: where each place goes on the chart, what the axes say
// and how closely the two figures go together. Pure functions; the page is
// routes/atlas/compare.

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
	if (!used.length) return { log, low: 0, high: 1, at: () => null, ticks: [] };
	const low = Math.min(...used);
	const high = Math.max(...used);

	if (log) {
		const [from, to] = [Math.log10(low), Math.log10(high)];
		const ticks: number[] = [];
		for (let power = Math.ceil(from); power <= Math.floor(to); power++) ticks.push(10 ** power);
		return {
			log,
			low,
			high,
			at: (n) => (n > 0 ? (Math.log10(n) - from) / (to - from || 1) : null),
			// Every power of ten is too many for a figure that runs from tens to billions.
			ticks: ticks.length > 5 ? ticks.filter((_, i) => i % 2 === 0) : ticks
		};
	}

	const step = high > low ? round((high - low) / 5) : 1;
	const ticks: number[] = [];
	for (let tick = Math.ceil(low / step) * step; tick <= high; tick += step) {
		// Steps of 0.1 add up to 0.30000000000000004.
		ticks.push(Number(tick.toPrecision(12)) + 0);
	}
	return { log, low, high, at: (n) => (n - low) / (high - low || 1), ticks };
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

/**
 * How closely two figures go together, by the order they put the places in (Spearman):
 * 1 when the place with more of one always has more of the other, −1 when it always has
 * less, 0 when one says nothing of the other. Null for too few places or a figure that is
 * the same everywhere.
 */
export function together(pairs: readonly (readonly [number, number])[]): number | null {
	if (pairs.length < 3) return null;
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

/** What `together` found, in a sentence that fits any two figures. */
export function sayTogether(r: number | null): string {
	if (r === null) return 'There are too few places with both figures to say how they go together.';
	const size = Math.abs(r);
	if (size < 0.2) return 'Having more of one says little about the other.';
	const often = size >= 0.7 ? 'nearly always' : size >= 0.4 ? 'usually' : 'a little more often';
	return `The places with more of one ${often} have ${r > 0 ? 'more' : 'less'} of the other.`;
}
