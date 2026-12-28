// Reading the figures: how a number is written, which shade it gets on the map, where a
// place ranks. Pure functions over plain data; state/figures.svelte.ts loads the data.
import { COUNTRY } from './data/countries.ts';
import type { Measure } from './data/layers.ts';
import type { Shade } from './state/map.svelte.ts';

/** One layer's figures by country id. A place with no figure is simply absent. */
export type Figures = {
	/** The year most of the figures are for; null when they are not for a year (area). */
	year: number | null;
	values: Readonly<Record<string, number>>;
	/** The places whose figure is for another year. */
	years: Readonly<Record<string, number>>;
};

/** figures.json as scripts/build-data.ts writes it: one list of ids, values in that order. */
export type Packed = {
	/** The day they were downloaded: "2026-11-29". */
	fetched: string;
	ids: string[];
	layers: Record<
		string,
		{ year: number | null; values: (number | null)[]; years: Record<string, number> }
	>;
};

export function unpack({ ids, layers }: Packed): Record<string, Figures> {
	return Object.fromEntries(
		Object.entries(layers).map(([layer, { year, values, years }]) => [
			layer,
			{
				year,
				years,
				values: Object.fromEntries(
					ids.flatMap((id, i) => (values[i] === null ? [] : [[id, values[i]]]))
				)
			}
		])
	);
}

const rounded = new Intl.NumberFormat('en-GB', { maximumSignificantDigits: 3 });

/** A number as people say it: "4.1 trillion", "55.3 million", "580,876", "63.6". */
export function say(n: number, digits = 0): string {
	const size = Math.abs(n);
	if (size >= 1e12) return `${rounded.format(n / 1e12)} trillion`;
	if (size >= 1e9) return `${rounded.format(n / 1e9)} billion`;
	if (size >= 1e6) return `${rounded.format(n / 1e6)} million`;
	// Below ten a whole number says too little: 2.2 people per km² is not "2".
	const text = n.toLocaleString('en-GB', {
		maximumFractionDigits: size < 10 ? Math.max(digits, 1) : digits
	});
	return text.replace('-', '−');
}

/** A figure with its unit: "63.6 years", "46%", "$17,100". */
export function write(layer: Measure, n: number): string {
	return (layer.prefix ?? '') + say(n, layer.digits) + layer.suffix;
}

/** A share of a whole, as a percentage: "30%", "0.4%", "under 0.1%". */
export function sayShare(share: number): string {
	const percent = share * 100;
	if (percent > 0 && percent < 0.1) return 'under 0.1%';
	return `${percent.toLocaleString('en-GB', { maximumFractionDigits: percent < 10 ? 1 : 0 })}%`;
}

/** What every place on the map has between them, for a figure that adds up. */
export function totalOf(values: Readonly<Record<string, number>>): number {
	return Object.values(values).reduce((sum, n) => sum + n, 0);
}

/**
 * How few places hold half of the total between them, biggest first: two for coffee.
 * Empty when there is nothing to share out.
 */
export function halfOf(values: Readonly<Record<string, number>>): string[] {
	const total = totalOf(values);
	if (total <= 0) return [];
	const ids = Object.keys(values).sort((a, b) => values[b] - values[a]);
	let sum = 0;
	const holders: string[] = [];
	for (const id of ids) {
		holders.push(id);
		sum += values[id];
		if (sum >= total / 2) break;
	}
	return holders;
}

/** Which of the five shades a figure gets: 0 is the lightest, 4 the darkest. */
export function shadeOf(layer: Measure, n: number): number {
	return layer.breaks.filter((b) => n >= b).length;
}

/** What each shade stands for, lightest first: "Under 62", "62 to 68", ... "80 and over". */
export function keyOf(layer: Measure): string[] {
	const at = layer.breaks.map((b) => say(b, layer.digits));
	return [
		`Under ${at[0]}`,
		...at.slice(1).map((b, i) => `${at[i]} to ${b}`),
		`${at[at.length - 1]} and over`
	];
}

/** A layer as the map draws it: each place's shade and its figure in words. */
export function shadeBy(layer: Measure, { values }: Figures): Shade {
	return {
		title: layer.unit,
		key: keyOf(layer),
		shadeOf: (id) => (id in values ? shadeOf(layer, values[id]) : null),
		textOf: (id) => (id in values ? write(layer, values[id]) : null),
		// A crop lists only its growers: the rest are plain land, not gaps in the data.
		bare: layer.sparse
	};
}

/**
 * Where a place comes, highest first. A country is ranked among the countries; a
 * territory among every place, since the question for it is where it would fit in.
 * Places with the same figure share a rank.
 */
export function rankOf(
	values: Readonly<Record<string, number>>,
	id: string
): { place: number; of: number } | null {
	const n = values[id];
	if (n === undefined) return null;
	const all = COUNTRY[id]?.kind !== 'country';
	const pool = Object.keys(values).filter((other) => all || COUNTRY[other]?.kind === 'country');
	return { place: 1 + pool.filter((other) => values[other] > n).length, of: pool.length };
}

/** The countries with the highest and the lowest figures, the extreme one first. */
export function endsOf(
	values: Readonly<Record<string, number>>,
	count = 3
): { most: string[]; least: string[] } {
	const ids = Object.keys(values)
		.filter((id) => COUNTRY[id]?.kind === 'country')
		.sort((a, b) => values[b] - values[a]);
	return { most: ids.slice(0, count), least: ids.slice(-count).reverse() };
}

/**
 * The places that have a figure, highest first, each with where it comes in the list.
 * Places with the same figure share a place, as in `rankOf`.
 */
export function ranked(
	values: Readonly<Record<string, number>>,
	ids: readonly string[]
): { id: string; value: number; place: number }[] {
	const rows = ids
		.filter((id) => id in values)
		.map((id) => ({ id, value: values[id], place: 0 }))
		.sort((a, b) => b.value - a.value);
	rows.forEach((row, i) => {
		row.place = i > 0 && rows[i - 1].value === row.value ? rows[i - 1].place : i + 1;
	});
	return rows;
}

/** The middle figure: half the places are above it and half below. Null for none. */
export function middleOf(numbers: readonly number[]): number | null {
	if (!numbers.length) return null;
	const sorted = [...numbers].sort((a, b) => a - b);
	const half = sorted.length >> 1;
	return sorted.length % 2 ? sorted[half] : (sorted[half - 1] + sorted[half]) / 2;
}

/** How many of the figures fall in each of the five shades, lightest first. */
export function spreadOf(layer: Measure, numbers: readonly number[]): number[] {
	const counts = [0, 0, 0, 0, 0];
	for (const n of numbers) counts[shadeOf(layer, n)]++;
	return counts;
}

/** 1 -> "1st", 22 -> "22nd", 113 -> "113th". */
export function ordinal(n: number): string {
	const teen = n % 100 >= 11 && n % 100 <= 13;
	return `${n}${teen ? 'th' : (['th', 'st', 'nd', 'rd'][n % 10] ?? 'th')}`;
}
