// Reading the figures: how a number is written, which shade it gets on the map, where a
// place ranks. Pure functions over plain data; state/figures.svelte.ts loads the data.
import { COUNTRY } from './data/countries.ts';
import { LAYERS, type Measure } from './data/layers.ts';
import { measured, list, num } from '#lib/i18n/format.ts';
import { m } from '#lib/i18n/index.ts';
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

/** The crops. The source lists some places with a harvest of 0: they do not grow the crop. */
const CROPS: ReadonlySet<string> = new Set(LAYERS.filter((l) => l.sparse).map((l) => l.id));

/**
 * The figures by layer and place. A place with a harvest of 0 of a crop (`sparse`) gets no
 * figure for it, as a place the source does not list: it is not a grower.
 */
export function unpack(
	{ ids, layers }: Packed,
	sparse: ReadonlySet<string> = CROPS
): Record<string, Figures> {
	return Object.fromEntries(
		Object.entries(layers).map(([layer, { year, values, years }]) => {
			const kept = Object.fromEntries(
				ids.flatMap((id, i) => {
					const n = values[i];
					return n === null || (n === 0 && sparse.has(layer)) ? [] : [[id, n]];
				})
			);
			return [
				layer,
				{
					year,
					years: Object.fromEntries(Object.entries(years).filter(([id]) => id in kept)),
					values: kept
				}
			];
		})
	);
}

/** A million and more is said in the words of the language: "55.3 million". */
const IN_WORDS = {
	notation: 'compact',
	compactDisplay: 'long',
	maximumSignificantDigits: 3
} as const;
const IN_DIGITS = { maximumSignificantDigits: 3 } as const;

/**
 * A number as people say it: "4.3 trillion", "55.3 million", "581,000", "63.6". A number
 * of 1,000 or more has three significant figures: the sources are not more exact. It is
 * written as the language of the page writes numbers.
 */
export function say(n: number, digits = 0): string {
	const size = Math.abs(n);
	if (size < 1000) return sayAll(n, digits);
	// Rounded first, so that 999,999 is "1 million" and not "1,000,000".
	const round = Number(n.toPrecision(3));
	return num(round, Math.abs(round) >= 1e6 ? IN_WORDS : IN_DIGITS).replace('-', '−');
}

/**
 * A number with every digit: "4,421", "2.2". For a number that is exact, such as the
 * height of a mountain or the limit of a shade on the map.
 */
export function sayAll(n: number, digits = 0): string {
	// Below ten a whole number says too little: 2.2 people per km² is not "2".
	const text = num(n, { maximumFractionDigits: Math.abs(n) < 10 ? Math.max(digits, 1) : digits });
	return text.replace('-', '−');
}

/** The source gives this figure only as "under" its lowest value (`floor`). */
function atFloor(layer: Measure, n: number): boolean {
	return layer.floor !== undefined && n <= layer.floor;
}

/** A figure with its unit: "63.6 years", "46%", "$17,100", "under 2.5%". */
export function write(layer: Measure, n: number): string {
	const number = layer.exact ? sayAll(n, layer.digits) : say(n, layer.digits);
	const text = measured(number, layer.prefix, layer.suffix);
	return atFloor(layer, n) ? m.atlas.numbers.under(text) : text;
}

/** A figure without its unit, for a list that gives the unit once: "63.6", "under 2.5". */
export function writeBare(layer: Measure, n: number): string {
	const number = layer.exact ? sayAll(n, layer.digits) : say(n, layer.digits);
	return atFloor(layer, n) ? m.atlas.numbers.under(number) : number;
}

/** A figure with its year, when the year needs to be said: "0% in 2011". */
export function writeIn(layer: Measure, n: number, year: number | null): string {
	return year === null ? write(layer, n) : m.atlas.numbers.inYear(write(layer, n), year);
}

/** A total with the thing it counts: "8.09 billion people", "135 million km²". */
export function writeTotal(layer: Measure, n: number): string {
	return layer.prefix || layer.suffix
		? write(layer, n)
		: m.atlas.numbers.withUnit(write(layer, n), layer.unit);
}

/** Names in a row: "India", "India and China", "India, China and Brazil". */
export const listOf = (names: readonly string[]): string => list(names);

/** A share of a whole, as a percentage: "30%", "0.4%", "under 0.1%". */
export function sayShare(share: number): string {
	const percent = share * 100;
	const { percent: written, under } = m.atlas.numbers;
	if (percent > 0 && percent < 0.1) return under(written(num(0.1)));
	return written(num(percent, { maximumFractionDigits: percent < 10 ? 1 : 0 }));
}

/** The total of all the places given, for a figure that adds up. */
export function totalOf(values: Readonly<Record<string, number>>): number {
	return Object.values(values).reduce((sum, n) => sum + n, 0);
}

/**
 * The fewest places that together have half of the total or more, biggest first: two
 * for coffee. Empty when the total is zero.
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
	// A limit is exact: every digit is written.
	const at = layer.breaks.map((b) =>
		Math.abs(b) < 1e6 ? sayAll(b, layer.digits) : say(b, layer.digits)
	);
	const { keyUnder, keyRange, keyOver } = m.atlas.numbers;
	return [
		keyUnder(at[0]),
		...at.slice(1).map((b, i) => keyRange(at[i], b)),
		keyOver(at[at.length - 1])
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
): { place: number; of: number; joint: boolean } | null {
	const n = values[id];
	if (n === undefined) return null;
	const all = COUNTRY[id]?.kind !== 'country';
	const pool = Object.keys(values).filter((other) => all || COUNTRY[other]?.kind === 'country');
	return {
		place: 1 + pool.filter((other) => values[other] > n).length,
		of: pool.length,
		joint: pool.some((other) => other !== id && values[other] === n)
	};
}

/** What a rank is among, when that is said: "3rd of 236 places". */
export type Among = '' | 'countries' | 'places';

/**
 * A rank in words: "26th of 197", "joint 1st of 194", "3rd of 236 places". `joint` says
 * that other places have the same figure. `among` names the places, when that is necessary.
 */
export function sayRank(
	at: { place: number; of: number },
	joint: boolean,
	among: Among = ''
): string {
	return m.atlas.numbers.rank(at.place, at.of, joint, among);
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

/** The middle figure when the figures are in order (the median). Null for none. */
export function middleOf(numbers: readonly number[]): number | null {
	if (!numbers.length) return null;
	const sorted = [...numbers].sort((a, b) => a - b);
	const half = sorted.length >> 1;
	return sorted.length % 2 ? sorted[half] : (sorted[half - 1] + sorted[half]) / 2;
}

/** "Half" of the places are on one side of the middle figure: this share of them or more. */
const HALF = 0.45;

/**
 * The middle figure in a sentence. When many places have the middle figure, it is not
 * true that half are above it: 101 of 194 places have electricity for 100% of people.
 */
export function sayMiddle(layer: Measure, numbers: readonly number[]): string | null {
	const middle = middleOf(numbers);
	if (middle === null) return null;
	const above = numbers.filter((n) => n > middle).length;
	const below = numbers.filter((n) => n < middle).length;
	const halves = numbers.length > 1 && Math.min(above, below) >= numbers.length * HALF;
	const figure = write(layer, middle);
	return halves ? m.atlas.numbers.middleHalves(figure) : m.atlas.numbers.middle(figure);
}

/**
 * For a figure that adds up: the fewest places that have half of the total, and the
 * total. `values` are the figures of the places listed and of no others.
 */
export function sayHolders(
	layer: Measure,
	values: Readonly<Record<string, number>>,
	nameOf: (id: string) => string
): string | null {
	const half = halfOf(values);
	if (!half.length) return null;
	const total = totalOf(values);
	const whole = writeTotal(layer, total);
	const words = m.atlas.numbers;
	if (Object.keys(values).length === 1) return words.onlyHolder(nameOf(half[0]), whole);
	const held = half.reduce((sum, id) => sum + values[id], 0);
	const more = held * 2 > total;
	if (half.length === 1) return words.holderOne(nameOf(half[0]), more, whole);
	return half.length <= 5
		? words.holdersFew(half.map(nameOf), more, whole)
		: words.holdersMany(half.length, more, whole);
}

/** The places with no figure, in a sentence. Null when every place has one. */
export function sayMissing(names: readonly string[]): string | null {
	if (!names.length) return null;
	return m.atlas.numbers.missing(names);
}

/**
 * The places that do not grow a crop, in two sentences. `among` says what they are:
 * countries only, or places of any kind. Null when every place grows it.
 */
export function sayNoCrop(count: number, among: 'countries' | 'places'): string | null {
	return count ? m.atlas.numbers.noCrop(count, among) : null;
}

/** The first and the last year of a set of figures. */
export type Span = { from: number; to: number };

/** "Most" of the figures: three in five or more. */
const MOST = 0.6;

/**
 * The years the figures of one layer are for: the earliest, the latest, and the latest
 * year that most of them are for or are later than. Null when they are not for a year.
 */
export function yearsOf({ year, values, years }: Figures): (Span & { most: number }) | null {
	if (year === null) return null;
	const newestFirst = Object.keys(values)
		.map((id) => years[id] ?? year)
		.sort((a, b) => b - a);
	if (!newestFirst.length) return null;
	return {
		from: newestFirst[newestFirst.length - 1],
		to: newestFirst[0],
		most: newestFirst[Math.ceil(newestFirst.length * MOST) - 1]
	};
}

/** A span as a label: "2023", "2010–2025". */
export function labelYears({ from, to }: Span): string {
	return from === to ? m.atlas.numbers.yearLabel(to) : m.atlas.numbers.yearsLabel(from, to);
}

/** The years of one layer's figures, in a sentence or two. */
export function sayYears({ from, to, most }: Span & { most: number }): string {
	const words = m.atlas.numbers;
	if (from === to) return words.yearsOne(to);
	if (most === to) return words.yearsMostLast(from, to);
	return most > from ? words.yearsMostFrom(from, to, most) : words.yearsSpan(from, to);
}

/**
 * The years that most figures on a card are for: from the earliest to the latest of the
 * years that the layers give as their own. Null when no layer is for a year.
 */
export function spanOf(all: Readonly<Record<string, Figures>>): Span | null {
	const years = Object.values(all).flatMap(({ year }) => (year === null ? [] : [year]));
	return years.length ? { from: Math.min(...years), to: Math.max(...years) } : null;
}

/** A figure's year, when a card must show it: the year is not in the span the card gives. */
export function oddYear(year: number | null, span: Span | null): number | null {
	if (year === null) return null;
	return span && year >= span.from && year <= span.to ? null : year;
}

/** The years of a card's figures, in two sentences. */
export function sayCardYears({ from, to }: Span): string {
	return from === to ? m.atlas.numbers.cardYear(to) : m.atlas.numbers.cardYears(from, to);
}

/** How many of the figures fall in each of the five shades, lightest first. */
export function spreadOf(layer: Measure, numbers: readonly number[]): number[] {
	const counts = [0, 0, 0, 0, 0];
	for (const n of numbers) counts[shadeOf(layer, n)]++;
	return counts;
}

/** A position in an order, as the language of the page writes it: in English 1 -> "1st", 22 -> "22nd", 113 -> "113th". */
export function ordinal(n: number): string {
	return m.atlas.numbers.ordinal(n);
}

/**
 * A sentence in the parts before and after a value that is in it, so that a page can draw
 * the value in its own way: as a link, or as the figure beside its year. The sentence
 * stays one message, and each language puts the value where it belongs.
 */
export function around(sentence: string, value: string): [before: string, after: string] {
	const at = value ? sentence.indexOf(value) : -1;
	return at < 0 ? [sentence, ''] : [sentence.slice(0, at), sentence.slice(at + value.length)];
}
