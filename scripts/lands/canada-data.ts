// Where the figures of Canada's provinces and territories come from. Every one is a
// table of Statistics Canada that anyone can download without a key:
//   17-10-0005  population estimates on 1 July, by age
//   36-10-0222  gross domestic product by province and territory
//   13-10-0988  life expectancy at birth, three-year averages
//   98-10-0001, 0218, 0264, 0347, 0386  the Census of Population 2021: land area,
//               mother tongue, Indigenous identity, immigrants and education
import { parse } from '../csv.ts';
import { archive } from '../fetching.ts';
import { unzip } from '../zip.ts';
import type { Fetch, Found } from './types.ts';

const TABLES = 'https://www150.statcan.gc.ca/n1/tbl/csv';
const THIS_YEAR = new Date().getFullYear();

type Table = { id: string; head: string[]; rows: string[][] };

async function table(id: string): Promise<Table> {
	const file = unzip(await archive(`${TABLES}/${id}-eng.zip`)).get(`${id}.csv`);
	if (!file) throw new Error(`Statistics Canada ${id}: no table in the archive`);
	const [head, ...rows] = parse(
		file()
			.toString('utf8')
			.replace(/^\uFEFF/, '')
	);
	return { id, head, rows: rows.filter((row) => row.length > 1) };
}

/** Where a column is: by its whole heading, or else by a part of it that only it has. */
function column(t: Table, name: string): number {
	const exact = t.head.indexOf(name);
	if (exact >= 0) return exact;
	const like = t.head.flatMap((heading, i) => (heading.includes(name) ? [i] : []));
	if (like.length !== 1)
		throw new Error(`Statistics Canada ${t.id}: ${like.length} columns "${name}"`);
	return like[0];
}

/**
 * One number for each place: the rows that are as `where` says, read at one column.
 * A place the table has no number for (marked "..") is left out.
 */
function read(t: Table, where: Record<string, string>, value = 'VALUE'): Map<string, number> {
	const place = column(t, 'GEO');
	const at = column(t, value);
	const tests = Object.entries(where).map(([name, wanted]) => [column(t, name), wanted] as const);
	const found = new Map<string, number>();
	for (const row of t.rows) {
		if (row[at] !== '' && tests.every(([i, wanted]) => row[i] === wanted)) {
			found.set(row[place], Number(row[at]));
		}
	}
	return found;
}

export const figures: Fetch = async (units) => {
	// Statistics Canada names the provinces and territories as the table does.
	const each = (what: string, of: (name: string) => number | undefined, gaps = false) => {
		const values: Found['values'] = {};
		for (const unit of units) {
			const value = of(unit.name);
			if (value !== undefined && Number.isFinite(value)) values[unit.id] = value;
			else if (!gaps) throw new Error(`${what}: no figure for ${unit.name}`);
		}
		return values;
	};
	/** The newest time a table has a number for the first of the units. */
	const newest = (t: Table, where: Record<string, string>) => {
		const time = column(t, 'REF_DATE');
		const times = [...new Set(t.rows.map((row) => row[time]))].sort().reverse();
		const found = times.find((when) => read(t, { ...where, REF_DATE: when }).has(units[0].name));
		if (!found) throw new Error(`Statistics Canada ${t.id}: no time has figures`);
		return found;
	};

	// ---------- People on 1 July, and their ages ----------
	const estimates = await table('17100005');
	const all = { Gender: 'Total - gender', 'Age group': 'All ages' };
	const now = Number(newest(estimates, all));
	if (!(now >= THIS_YEAR - 1)) throw new Error(`Population estimates: newest is ${now}`);
	const people = (year: number, ages = 'All ages') =>
		read(estimates, { REF_DATE: String(year), Gender: 'Total - gender', 'Age group': ages });
	const today = people(now);
	const before = people(now - 10);
	const old = people(now, '65 years and older');
	const age = people(now, 'Median age');

	// ---------- The economy ----------
	const accounts = await table('36100222');
	const output = { Prices: 'Current prices', Estimates: 'Gross domestic product at market prices' };
	const outputYear = Number(newest(accounts, output));
	if (!(outputYear >= THIS_YEAR - 2)) throw new Error(`Output: newest is ${outputYear}`);
	// The table counts in millions of dollars.
	const made = read(accounts, { ...output, REF_DATE: String(outputYear) });
	const then = people(outputYear);

	// ---------- Life expectancy: an average over three years, "2022/2024" ----------
	const lives = await table('13100988');
	const life = { 'Age group': 'At birth', Sex: 'Both sexes', Characteristics: 'Life expectancy' };
	const span = newest(lives, life);
	const lifeYear = Number(span.slice(-4));
	if (!(lifeYear >= THIS_YEAR - 4)) throw new Error(`Life expectancy: newest is ${span}`);
	const expectancy = read(lives, { ...life, REF_DATE: span });

	// ---------- The census of 2021 ----------
	const land = read(await table('98100001'), {}, 'Land area in square kilometres');

	const tongues = await table('98100218');
	const tongue = (which: string) =>
		read(tongues, { Age: 'Total - Age', 'Mother tongue': which }, '2021 Counts');
	const french = tongue('French');
	const spoken = tongue('Total - Mother tongue');

	const origins = await table('98100347');
	const counted = { Age: 'Total - Age', Gender: 'Total - Gender', Statistics: '2021 Counts' };
	const immigrants = read(origins, counted, ':Immigrants[');
	const asked = read(origins, counted, ':Total - Immigrant status');

	const identity = await table('98100264');
	const everyone = {
		'Registered or Treaty Indian status': 'Total - Registered or Treaty Indian status',
		Age: 'Total - Age',
		Gender: 'Total - Gender',
		Statistics: 'Count',
		'Residence by Indigenous geography': 'Total - Residence on or off reserve'
	};
	const indigenous = read(identity, everyone, ':Indigenous identity[');
	const identified = read(identity, everyone, ':Total - Indigenous identity[');

	const degree = read(
		await table('98100386'),
		{ Statistics: '(%) distribution', Age: '25 to 64 years', Gender: 'Total - Gender' },
		'degree or higher'
	);

	const share = (part: Map<string, number>, whole: Map<string, number>) => (name: string) =>
		(part.get(name)! / whole.get(name)!) * 100;
	return {
		population: { year: now, values: each('people', (n) => today.get(n)) },
		density: { year: now, values: each('density', (n) => today.get(n)! / land.get(n)!) },
		growth: {
			year: now,
			values: each('growth', (n) => (today.get(n)! / before.get(n)! - 1) * 100)
		},
		'median-age': { year: now, values: each('median age', (n) => age.get(n)) },
		'over-65': { year: now, values: each('aged 65 and over', share(old, today)) },
		immigrants: { year: 2021, values: each('immigrants', share(immigrants, asked)) },
		french: { year: 2021, values: each('French', share(french, spoken)) },
		indigenous: { year: 2021, values: each('Indigenous', share(indigenous, identified)) },
		area: { year: 2021, values: each('land area', (n) => land.get(n)) },
		gdp: { year: outputYear, values: each('output', (n) => made.get(n)! * 1e6) },
		'gdp-per-person': {
			year: outputYear,
			values: each('output per person', (n) => (made.get(n)! * 1e6) / then.get(n)!)
		},
		'life-expectancy': {
			year: lifeYear,
			// The table files Ontario's own figure under the way it splits the province up.
			values: each(
				'life expectancy',
				(n) => expectancy.get(n === 'Ontario' ? 'Ontario by Public Health Unit' : n),
				true
			)
		},
		degree: { year: 2021, values: each('degree', (n) => degree.get(n)) }
	};
};
