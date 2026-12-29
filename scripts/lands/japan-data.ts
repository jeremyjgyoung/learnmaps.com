// Where the figures of Japan's prefectures come from: the tables of the Japan
// Statistical Yearbook, which the Statistics Bureau of Japan publishes each year as Excel
// workbooks anyone can read. Each table lists the 47 prefectures down the page, some in
// two halves side by side, with the prefecture's name in English beside its figures.
import { bytes } from '../fetching.ts';
import { firstSheet, type Row } from '../xlsx.ts';
import type { Fetch, Found } from './types.ts';

// The 76th yearbook, of 2027, out in November 2026. A newer one moves its tables about:
// it is taken on purpose, with the columns below checked again.
const EDITION = 76;
const table = (number: string) =>
	`https://www.stat.go.jp/data/nenkan/${EDITION}nenkan/zuhyou/y${EDITION}${number}000.xlsx`;

/** The name a row gives a prefecture ("Aomori-ken", "Tokyo-to"), as the table of units has it. */
function named(cell: string | undefined): string | null {
	const name = cell?.trim() ?? '';
	if (name === 'Hokkaido') return name;
	const found = /^([A-Z][a-z]+)-(?:ken|fu|to)$/.exec(name);
	if (!found) return null;
	return found[1] === 'Gumma' ? 'Gunma' : found[1];
}

/** A whole number or decimal as a cell holds it. A dash is the yearbook's nought. */
function number(cell: string | undefined, what: string): number {
	if (cell?.trim() === '-') return 0;
	const value = Number(cell);
	if (cell === undefined || cell.trim() === '' || !Number.isFinite(value))
		throw new Error(`${what}: not a number (${cell})`);
	return value;
}

type Sheet = { rows: Row[]; title: string };

async function sheet(number: string): Promise<Sheet> {
	const rows = firstSheet(await bytes(table(number)));
	// The title in English is among the first cells: the first with a run of Latin letters.
	const title =
		rows
			.slice(0, 4)
			.flatMap((row) => Object.values(row))
			.find((cell) => /[A-Za-z]{4}/.test(cell)) ?? '';
	return { rows, title };
}

/**
 * One column of a table for every prefecture, by the prefecture's name. `places` says
 * where the names and the figures are: one pair of columns, or two for a table in two
 * halves. `head` is a word the heading over the figures must hold, so that a table whose
 * columns have moved stops the build.
 */
function column(
	{ rows, title }: Sheet,
	places: readonly { name: string; value: string }[],
	head: RegExp
): Map<string, number> {
	const found = new Map<string, number>();
	let first = rows.length;
	for (const [at, row] of rows.entries()) {
		for (const { name, value } of places) {
			const prefecture = named(row[name]);
			if (!prefecture || row[value] === undefined) continue;
			found.set(prefecture, number(row[value], `${title}, ${prefecture}`));
			first = Math.min(first, at);
		}
	}
	if (found.size !== 47) throw new Error(`${title}: ${found.size} prefectures, not 47`);
	const heads = rows.slice(0, first).map((row) => row[places[0].value] ?? '');
	if (!heads.some((cell) => head.test(cell)))
		throw new Error(`${title}: column ${places[0].value} is not headed ${head}`);
	return found;
}

/** The year a table's title ends on: "(2020 and 2024)", "(F.Y. 2022)". */
function yearOf({ title }: Sheet): number {
	const years = title.match(/\b(?:19|20)\d\d\b/g);
	if (!years) throw new Error(`${title}: no year`);
	return Number(years.at(-1));
}

export const figures: Fetch = async (units) => {
	const by = (values: Map<string, number>, times = 1): Found['values'] =>
		Object.fromEntries(
			units.map((u) => {
				const value = values.get(u.name);
				if (value === undefined) throw new Error(`No figure for ${u.name}`);
				return [u.id, value * times];
			})
		);
	const share = (part: Map<string, number>, whole: Map<string, number>): Found['values'] =>
		Object.fromEntries(units.map((u) => [u.id, (part.get(u.name)! / whole.get(u.name)!) * 100]));

	// ---------- Land ----------
	const areas = await sheet('0101');
	const halves = (name: string, value: string, name2: string, value2: string) => [
		{ name, value },
		{ name: name2, value: value2 }
	];
	const area = column(areas, halves('C', 'E', 'I', 'K'), /Area/);
	const islandsOf = await sheet('0102');
	const islands = column(islandsOf, halves('C', 'D', 'H', 'I'), /Islands/);
	if (!islandsOf.rows.some((row) => Object.values(row).some((c) => c.includes('January 2022'))))
		throw new Error('The islands are no longer those counted in January 2022');

	// ---------- People ----------
	// The second half of the table holds the censuses since 1980, the newest last.
	const people = await sheet('0203');
	const census = yearOf(people);
	const now = column(people, [{ name: 'T', value: 'AE' }], /^Population$/);
	const before = column(people, [{ name: 'T', value: 'AC' }], new RegExp(`${census - 10}`));
	const density = column(people, [{ name: 'T', value: 'AI' }], /density/);

	const ages = await sheet('0207');
	const all = column(ages, [{ name: 'B', value: 'H' }], /Total/);
	const young = column(ages, [{ name: 'B', value: 'I' }], /years old/);
	const old = column(ages, [{ name: 'B', value: 'K' }], /and over/);
	const older = column(ages, [{ name: 'B', value: 'L' }], /and over/);

	const homes = await sheet('0215');
	const household = column(homes, [{ name: 'B', value: 'E' }], /Members per household/);
	const vital = await sheet('0217');
	const births = column(vital, [{ name: 'C', value: 'J' }], /Live birth rate|Per 1,000/);

	// ---------- Economy: in millions of yen, and for each person in thousands ----------
	const accounts = await sheet('0310');
	const output = column(
		accounts,
		[{ name: 'C', value: 'D' }],
		/Gross prefectural domestic product/
	);
	const income = column(accounts, [{ name: 'C', value: 'F' }], /income per/);

	return {
		// The census is given in thousands.
		population: { year: census, values: by(now, 1000) },
		density: { year: census, values: by(density) },
		growth: {
			year: census,
			values: Object.fromEntries(
				units.map((u) => [u.id, (now.get(u.name)! / before.get(u.name)! - 1) * 100])
			)
		},
		'under-15': { year: yearOf(ages), values: share(young, all) },
		'over-65': { year: yearOf(ages), values: share(old, all) },
		'over-75': { year: yearOf(ages), values: share(older, all) },
		births: { year: yearOf(vital), values: by(births) },
		household: { year: yearOf(homes), values: by(household) },
		area: { year: yearOf(areas), values: by(area) },
		islands: { year: 2022, values: by(islands) },
		gdp: { year: yearOf(accounts), values: by(output, 1e6) },
		income: { year: yearOf(accounts), values: by(income, 1000) }
	};
};
