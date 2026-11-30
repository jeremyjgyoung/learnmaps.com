// Reading the figures: how a number is written, which shade it gets on the map, where a
// place ranks. Pure functions over plain data; state/figures.svelte.ts loads the data.
import { COUNTRY } from './data/countries';
import type { Layer } from './data/layers';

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

/** A number as people say it: "55.3 million", "580,876", "63.6". */
export function say(n: number, digits = 0): string {
	const size = Math.abs(n);
	if (size >= 1e9) return `${rounded.format(n / 1e9)} billion`;
	if (size >= 1e6) return `${rounded.format(n / 1e6)} million`;
	// Below ten a whole number says too little: 2.2 people per km² is not "2".
	const text = n.toLocaleString('en-GB', {
		maximumFractionDigits: size < 10 ? Math.max(digits, 1) : digits
	});
	return text.replace('-', '−');
}

/** A figure with its unit: "63.6 years", "46%". */
export function write(layer: Layer, n: number): string {
	return say(n, layer.digits) + layer.suffix;
}

/** Which of the five shades a figure gets: 0 is the lightest, 4 the darkest. */
export function shadeOf(layer: Layer, n: number): number {
	return layer.breaks.filter((b) => n >= b).length;
}

/** What each shade stands for, lightest first: "Under 62", "62 to 68", ... "80 and over". */
export function keyOf(layer: Layer): string[] {
	const at = layer.breaks.map((b) => say(b, layer.digits));
	return [
		`Under ${at[0]}`,
		...at.slice(1).map((b, i) => `${at[i]} to ${b}`),
		`${at[at.length - 1]} and over`
	];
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

/** 1 -> "1st", 22 -> "22nd", 113 -> "113th". */
export function ordinal(n: number): string {
	const teen = n % 100 >= 11 && n % 100 <= 13;
	return `${n}${teen ? 'th' : (['th', 'st', 'nd', 'rd'][n % 10] ?? 'th')}`;
}
