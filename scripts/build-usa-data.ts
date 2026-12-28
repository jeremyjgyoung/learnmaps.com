// Fetches the figures of the 50 states from the agencies that publish them, once, and
// writes them as one small file. Run with `pnpm usa:data`. The browser never calls them.
//
// Every source is a file anyone can download without a key:
//   Census Bureau   population estimates, the Gazetteer (land and water), the American
//                   Community Survey's summary files, the 2020 Census urban counts
//   BEA             gross domestic product by state
//   NOAA NCEI       Climate at a Glance: temperature and precipitation, state by state
//   NCHS            life expectancy at birth by state
// The highest points are the U.S. Geological Survey's, typed into states.ts.
import { writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { STATE_LAYERS, type StateLayer } from '../src/lib/data/state-layers.ts';
import { STATES } from '../src/lib/data/states.ts';
import { parse } from './csv.ts';
import { unzip } from './zip.ts';

const CENSUS = 'https://www2.census.gov';
const NOAA =
	'https://www.ncei.noaa.gov/access/monitoring/climate-at-a-glance/statewide/time-series';
// The newest year that can be a count of what happened and not a forecast.
const THIS_YEAR = new Date().getFullYear();
// An edition older than this is not "the latest": better to stop than to show it as such.
const OLDEST = THIS_YEAR - 6;
// A climate is an average over this many years.
const CLIMATE_YEARS = 30;

const headers = { 'User-Agent': 'learn-maps-build' };

async function get(url: string): Promise<Response | null> {
	const response = await fetch(url, { headers });
	if (response.status === 404) return null;
	if (!response.ok) throw new Error(`${url}: ${response.status} ${response.statusText}`);
	return response;
}

async function text(url: string): Promise<string> {
	const response = await get(url);
	if (!response) throw new Error(`${url}: not found`);
	return response.text();
}

async function bytes(url: string): Promise<Buffer> {
	const response = await get(url);
	if (!response) throw new Error(`${url}: not found`);
	return Buffer.from(await response.arrayBuffer());
}

/** The newest edition of a yearly file: the first year, counting back, that exists. */
async function newest<T>(
	what: string,
	from: number,
	read: (year: number) => Promise<T | null>
): Promise<{ year: number; found: T }> {
	for (let year = from; year >= OLDEST; year--) {
		const found = await read(year);
		if (found !== null) return { year, found };
	}
	throw new Error(`${what}: no edition from ${OLDEST} to ${from}`);
}

/** One figure for each state, by the state's id. */
type Column = Record<string, number>;
type Found = { year: number | null; values: Column };

const byName = new Map(STATES.map((s) => [s.name, s.id]));
const byCode = new Map(STATES.map((s) => [s.code, s.id]));

/** Every state must have a figure: a gap means a source has changed its layout. */
function whole(what: string, values: Column): Column {
	const missing = STATES.filter((s) => !Number.isFinite(values[s.id])).map((s) => s.name);
	if (missing.length) throw new Error(`${what}: no figure for ${missing.join(', ')}`);
	return values;
}

// ---------- Census Bureau: land and water, and the number each state goes by ----------

// The Gazetteer lists each state's land and water in square metres, with the two-digit
// number (FIPS) the other Census files know the state by.
const gazetteer = await newest('Gazetteer', THIS_YEAR, async (year) => {
	const response = await get(
		`${CENSUS}/geo/docs/maps-data/data/gazetteer/${year}_Gazetteer/${year}_Gaz_state_national.zip`
	);
	if (!response) return null;
	const [file] = [...unzip(Buffer.from(await response.arrayBuffer())).values()];
	return file().toString('utf8');
});

const fips = new Map<string, string>();
const land: Column = {};
const water: Column = {};
{
	const [head, ...rows] = gazetteer.found
		.trim()
		.split(/\r?\n/)
		.map((line) => line.split(/[|\t]/).map((field) => field.trim()));
	const at = (name: string) => {
		const i = head.indexOf(name);
		if (i < 0) throw new Error(`Gazetteer: no column ${name} in ${head.join(', ')}`);
		return i;
	};
	for (const row of rows) {
		const id = byCode.get(row[at('USPS')]);
		if (!id) continue;
		fips.set(row[at('GEOID')], id);
		land[id] = Number(row[at('ALAND')]) / 1e6;
		water[id] = Number(row[at('AWATER')]) / 1e6;
	}
	whole('Gazetteer', land);
}

// ---------- Census Bureau: how many people ----------

const estimates = await newest('Population estimates', THIS_YEAR, async (year) => {
	const response = await get(
		`${CENSUS}/programs-surveys/popest/datasets/2020-${year}/state/totals/NST-EST${year}-ALLDATA.csv`
	);
	return response ? parse(await response.text()) : null;
});

const population: Column = {};
const growth: Column = {};
// The people of an earlier year, for a figure that is per person in that year.
const peopleIn = new Map<number, Column>();
{
	const [head, ...rows] = estimates.found;
	const at = (name: string) => {
		const i = head.indexOf(name);
		if (i < 0) throw new Error(`Population estimates: no column ${name}`);
		return i;
	};
	for (const row of rows) {
		const id = row[at('SUMLEV')] === '040' ? fips.get(row[at('STATE')]) : undefined;
		if (!id) continue;
		population[id] = Number(row[at(`POPESTIMATE${estimates.year}`)]);
		growth[id] = (population[id] / Number(row[at('ESTIMATESBASE2020')]) - 1) * 100;
		for (let year = 2020; year <= estimates.year; year++) {
			if (!peopleIn.has(year)) peopleIn.set(year, {});
			peopleIn.get(year)![id] = Number(row[at(`POPESTIMATE${year}`)]);
		}
	}
	whole('Population estimates', population);
}

// ---------- Census Bureau: the American Community Survey ----------

// One table of the survey: each state's row, by column name ("B19013_E001").
type Table = Map<string, Record<string, number>>;

async function acsTable(year: number, table: string): Promise<Table | null> {
	const response = await get(
		`${CENSUS}/programs-surveys/acs/summary_file/${year}/table-based-SF/data/1YRData/acsdt1y${year}-${table}.dat`
	);
	if (!response) return null;
	const [head, ...rows] = (await response.text())
		.trim()
		.split(/\r?\n/)
		.map((line) => line.split('|'));
	const found: Table = new Map();
	for (const row of rows) {
		// A state's row is "0400000US" and its number.
		const id = row[0].startsWith('0400000US') ? fips.get(row[0].slice(9)) : undefined;
		if (id) found.set(id, Object.fromEntries(head.map((name, i) => [name, Number(row[i])])));
	}
	return found;
}

const survey = await newest('American Community Survey', THIS_YEAR - 1, (year) =>
	acsTable(year, 'b19013')
);

// The survey renumbers a table's columns when it changes the table, so a column is found
// by what the survey's own list of tables calls it, not by its number.
const shells = (
	await text(
		`${CENSUS}/programs-surveys/acs/summary_file/${survey.year}/table-based-SF/documentation/ACS${survey.year}1YR_Table_Shells.txt`
	)
)
	.split(/\r?\n/)
	.map((line) => line.split('|'));

function acsColumn(table: string, label: RegExp): string {
	// A list row: the table, its line, the indent, the column's id, then what it counts.
	const found = shells.filter((row) => row[0] === table.toUpperCase() && label.test(row[4] ?? ''));
	if (found.length !== 1 || !found[0][3]) {
		throw new Error(`American Community Survey ${table}: ${found.length} columns match ${label}`);
	}
	return found[0][3].replace('_', '_E');
}

/** A figure worked out from one table of the survey, state by state. */
async function acs(
	table: string,
	figure: (row: (label: RegExp) => number) => number
): Promise<Found> {
	const rows = table === 'b19013' ? survey.found : await acsTable(survey.year, table);
	if (!rows) throw new Error(`American Community Survey ${survey.year}: no table ${table}`);
	const values: Column = {};
	for (const [id, row] of rows) {
		values[id] = figure((label) => {
			const name = acsColumn(table, label);
			if (!(name in row)) throw new Error(`American Community Survey: no column ${name}`);
			return row[name];
		});
	}
	return { year: survey.year, values: whole(`American Community Survey ${table}`, values) };
}

const TOTAL = /^Total:$/;

// ---------- Census Bureau: town and country at the 2020 Census ----------

// A spreadsheet: a zip of XML, with the words kept in one file and the cells in another.
async function urban(): Promise<Found> {
	const book = unzip(
		await bytes(`${CENSUS}/geo/docs/reference/ua/State_Urban_Rural_Pop_2020_2010.xlsx`)
	);
	const read = (name: string) => {
		const file = book.get(name);
		if (!file) throw new Error(`Urban and rural spreadsheet: no ${name}`);
		return file().toString('utf8');
	};
	const words = [...read('xl/sharedStrings.xml').matchAll(/<si>(.*?)<\/si>/gs)].map((m) =>
		m[1].replace(/<[^>]+>/g, '')
	);
	const rows = [...read('xl/worksheets/sheet1.xml').matchAll(/<row [^>]*>(.*?)<\/row>/gs)].map(
		(row) => {
			const cells: Record<string, string> = {};
			for (const [, column, attributes, value] of row[1].matchAll(
				/<c r="([A-Z]+)\d+"([^>]*)>(?:<f>.*?<\/f>)?<v>(.*?)<\/v>/gs
			)) {
				cells[column] = attributes.includes('t="s"') ? words[Number(value)] : value;
			}
			return cells;
		}
	);
	// The headings name the columns, so a column that moves is still found.
	const head = rows.find((row) => Object.values(row).includes('STATE NAME'));
	const column = (title: string) => {
		const found = Object.entries(head ?? {}).find(
			([, words]) => words.replace(/\s+/g, ' ').trim() === title
		);
		if (!found) throw new Error(`Urban and rural spreadsheet: no column "${title}"`);
		return found[0];
	};
	const [name, total, towns] = ['STATE NAME', '2020 TOTAL POP', '2020 URBAN POP'].map(column);
	const values: Column = {};
	for (const row of rows) {
		const id = byName.get(row[name]);
		if (id) values[id] = (Number(row[towns]) / Number(row[total])) * 100;
	}
	return { year: 2020, values: whole('Urban and rural', values) };
}

// ---------- Bureau of Economic Analysis: the size of each economy ----------

async function economy(): Promise<Found> {
	const files = unzip(await bytes('https://apps.bea.gov/regional/zip/SAGDP.zip'));
	const name = [...files.keys()].find((file) => /^SAGDP1__ALL_AREAS_.*\.csv$/.test(file));
	if (!name) throw new Error('BEA: no SAGDP1 table for all areas in the archive');
	const [head, ...rows] = parse(files.get(name)!().toString('latin1'));
	// Line 3 is gross domestic product in the dollars of each year, in millions.
	const gdp = rows.filter((row) => row[head.indexOf('LineCode')]?.trim() === '3');
	const years = head.flatMap((title, i) =>
		/^\d{4}$/.test(title) ? [{ year: Number(title), i }] : []
	);
	const values: Column = {};
	// The newest year every state has a figure for.
	for (const { year, i } of years.reverse()) {
		for (const row of gdp) {
			const id = fips.get(row[0].trim().slice(0, 2));
			if (id && row[0].trim().endsWith('000') && Number.isFinite(Number(row[i]))) {
				values[id] = Number(row[i]) * 1e6;
			}
		}
		if (STATES.every((s) => s.id in values)) return { year, values };
	}
	throw new Error('BEA: no year with a figure for every state');
}

// ---------- NOAA: the climate of each state ----------

// Climate at a Glance numbers the states: the 48 that touch each other from 1 in the
// order of the alphabet, then Alaska and Hawaii.
const NOAA_IDS = new Map(
	STATES.filter((s) => s.code !== 'AK' && s.code !== 'HI')
		.map((s) => s.name)
		.sort()
		.map((name, i) => [name, i + 1])
)
	.set('Alaska', 50)
	.set('Hawaii', 51);

/** The average of a state's yearly figures over the last 30 years. */
async function climate(what: 'tavg' | 'pcp', convert: (n: number) => number): Promise<Found> {
	const until = THIS_YEAR - 1;
	const values: Column = {};
	const todo = [...STATES];
	const work = async () => {
		for (let state = todo.pop(); state; state = todo.pop()) {
			const url = `${NOAA}/${NOAA_IDS.get(state.name)}/${what}/12/12/${until - CLIMATE_YEARS + 1}-${until}/data.csv`;
			const csv = await text(url);
			// The first line names the state: the numbering is NOAA's and could change.
			if (!csv.split('\n')[0].includes(`${state.name} `)) {
				throw new Error(`${url}: not ${state.name}: ${csv.split('\n')[0]}`);
			}
			const years = parse(csv)
				.filter((row) => /^\d{6}$/.test(row[0]) && Number(row[1]) > -99)
				.map((row) => Number(row[1]));
			if (years.length !== CLIMATE_YEARS) {
				throw new Error(`${url}: ${years.length} years, not ${CLIMATE_YEARS}`);
			}
			values[state.id] = convert(years.reduce((sum, n) => sum + n, 0) / years.length);
		}
	};
	// A few at a time, to be a polite guest.
	await Promise.all([work(), work(), work(), work()]);
	return { year: until, values };
}

// ---------- NCHS: how long people live ----------

async function lifeExpectancy(): Promise<Found> {
	// Each year's table is a dataset of its own, so the catalogue is asked for the newest.
	const catalogue = (await (
		await fetch(
			'https://api.us.socrata.com/api/catalog/v1?domains=data.cdc.gov&limit=50&q=' +
				encodeURIComponent('U.S. State Life Expectancy by Sex'),
			{ headers }
		)
	).json()) as { results: { resource: { id: string; name: string } }[] };
	const tables = catalogue.results
		.map(({ resource }) => ({
			id: resource.id,
			year: Number(/^U\.S\. State Life Expectancy by Sex, (\d{4})$/.exec(resource.name)?.[1])
		}))
		.filter((t) => Number.isFinite(t.year))
		.sort((a, b) => b.year - a.year);
	if (!tables.length) throw new Error('NCHS: no state life expectancy table in the catalogue');
	const [{ id, year }] = tables;
	const rows = JSON.parse(
		await text(`https://data.cdc.gov/resource/${id}.json?sex=Total&$limit=200`)
	) as { area: string; leb: string }[];
	const values: Column = {};
	for (const row of rows) {
		const state = byName.get(row.area);
		if (state) values[state] = Number(row.leb);
	}
	return { year, values };
}

// ---------- every figure, by its layer ----------

const each = (figure: (id: string) => number): Column =>
	Object.fromEntries(STATES.map((s) => [s.id, figure(s.id)]));

const gdp = await economy();
const peopleThen = peopleIn.get(gdp.year!);
if (!peopleThen) throw new Error(`No population estimate for ${gdp.year}, the year of the GDP`);

const FIGURES: Record<string, Found> = {
	population: { year: estimates.year, values: population },
	density: { year: estimates.year, values: each((id) => population[id] / land[id]) },
	growth: { year: estimates.year, values: growth },
	cities: await urban(),
	'median-age': await acs('b01002', (row) => row(TOTAL)),
	'born-abroad': await acs('b05002', (row) => (row(/^Foreign.born:$/i) / row(TOTAL)) * 100),
	area: { year: null, values: land },
	water: { year: null, values: each((id) => (water[id] / (land[id] + water[id])) * 100) },
	'highest-point': { year: null, values: each((id) => STATES.find((s) => s.id === id)!.height) },
	temperature: await climate('tavg', (fahrenheit) => ((fahrenheit - 32) * 5) / 9),
	rain: await climate('pcp', (inches) => inches * 25.4),
	economy: gdp,
	output: { year: gdp.year, values: each((id) => gdp.values[id] / peopleThen[id]) },
	'household-income': await acs('b19013', (row) =>
		row(/^Median household income in the past 12 months/)
	),
	poverty: await acs(
		'b17001',
		(row) => (row(/^Income in the past 12 months below poverty level:$/) / row(TOTAL)) * 100
	),
	'home-value': await acs('b25077', (row) => row(/^Median value \(dollars\)$/)),
	'life-expectancy': await lifeExpectancy(),
	degree: await acs(
		'b15003',
		(row) =>
			((row(/^Bachelor's degree$/) +
				row(/^Master's degree$/) +
				row(/^Professional school degree$/) +
				row(/^Doctorate degree$/)) /
				row(TOTAL)) *
			100
	),
	'home-owners': await acs('b25003', (row) => (row(/^Owner occupied$/) / row(TOTAL)) * 100)
};

const tidy = (layer: StateLayer, value: number) =>
	layer.digits === 0 && value >= 1000 ? Math.round(value) : Number(value.toPrecision(4));

const layers: Record<
	string,
	{ year: number | null; values: number[]; years: Record<string, number> }
> = {};

for (const layer of STATE_LAYERS) {
	const found = FIGURES[layer.id];
	if (!found) throw new Error(`${layer.id}: nothing fetches it`);
	whole(layer.id, found.values);
	const values = STATES.map((s) => tidy(layer, found.values[s.id]));

	const [low, high] = layer.range;
	const odd = values.flatMap((v, i) => (v < low || v > high ? [`${STATES[i].name} ${v}`] : []));
	if (odd.length) throw new Error(`${layer.id}: outside ${low} to ${high}: ${odd.join(', ')}`);

	layers[layer.id] = { year: found.year, values, years: {} };

	// The ends, and how the states fall into the five shades: a way to see at a glance
	// that the figures are the right ones and the breaks still split them well.
	const sorted = STATES.map((s, i) => ({ name: s.name, value: values[i] })).sort(
		(a, b) => b.value - a.value
	);
	const shades = [0, 0, 0, 0, 0];
	for (const v of values) shades[layer.breaks.filter((b) => v >= b).length]++;
	console.log(
		`${layer.id.padEnd(17)} ${String(found.year ?? '').padEnd(4)}  ` +
			`${sorted[0].name} ${sorted[0].value} … ${sorted.at(-1)!.name} ${sorted.at(-1)!.value}` +
			`  [${shades.join(' ')}]`
	);
}

const extra = Object.keys(FIGURES).filter((id) => !STATE_LAYERS.some((l) => l.id === id));
if (extra.length) throw new Error(`Fetched but not a layer: ${extra.join(', ')}`);

const out = resolve(
	dirname(fileURLToPath(import.meta.url)),
	'../src/lib/data/generated/lands/usa/figures.json'
);
writeFileSync(
	out,
	JSON.stringify({
		fetched: new Date().toISOString().slice(0, 10),
		ids: STATES.map((s) => s.id),
		layers
	})
);
console.log(`${STATE_LAYERS.length} figures of ${STATES.length} states`);
