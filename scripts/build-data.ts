// Fetches the figures the map can show from Our World in Data, once, and writes them as
// one small file. Run with `pnpm data`. The browser never calls their API.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { COUNTRIES } from '../src/lib/data/countries.ts';
import { LAYERS, type Layer } from '../src/lib/data/layers.ts';

const API = 'https://ourworldindata.org/grapher';
// A figure older than this is not "the latest": the place counts as having none.
const OLDEST = 2010;
// The newest year that can be a count of what happened and not a forecast.
const NEWEST = new Date().getFullYear() - 1;

// Places Our World in Data spells differently: the app's name -> theirs.
const ALIASES: Record<string, string> = {
	'DR Congo': 'Democratic Republic of Congo',
	'Republic of the Congo': 'Congo',
	"Côte d'Ivoire": "Cote d'Ivoire",
	'Czech Republic': 'Czechia',
	'Timor-Leste': 'East Timor',
	Micronesia: 'Micronesia (country)',
	'Vatican City': 'Vatican',
	'São Tomé and Príncipe': 'Sao Tome and Principe',
	'Cabo Verde': 'Cape Verde',
	Réunion: 'Reunion',
	Curaçao: 'Curacao',
	'Saint Barthélemy': 'Saint Barthelemy',
	Åland: 'Aland Islands',
	'U.S. Virgin Islands': 'United States Virgin Islands',
	'Saint Martin': 'Saint Martin (French part)',
	'Sint Maarten': 'Sint Maarten (Dutch part)',
	'Pitcairn Islands': 'Pitcairn'
};

// Area. The map measures what it draws, which is right for a map app: Greenland with its
// ice, Canada with its lakes. But its coordinates are a few kilometres apart, so below
// MEASURABLE the measurement is replaced by the published land area, and where there is
// none a measurement below ROUGH is dropped as too wrong to show.
const MEASURABLE = 5000;
const ROUGH = 1000;

type Row = { place: string; year: number; value: number };

function parse(csv: string): string[][] {
	const rows: string[][] = [];
	let row: string[] = [];
	let field = '';
	let quoted = false;
	for (let i = 0; i < csv.length; i++) {
		const c = csv[i];
		if (quoted) {
			if (c !== '"') field += c;
			else if (csv[i + 1] === '"') field += csv[i++];
			else quoted = false;
		} else if (c === '"') quoted = true;
		else if (c === ',') {
			row.push(field);
			field = '';
		} else if (c === '\n') {
			row.push(field);
			rows.push(row);
			row = [];
			field = '';
		} else if (c !== '\r') field += c;
	}
	if (field || row.length) rows.push([...row, field]);
	return rows;
}

/** Every row of a chart: columns are entity, code, year, then the figure. */
async function chart(slug: string): Promise<Row[]> {
	const url = `${API}/${slug}.csv?v=1&csvType=full&useColumnShortNames=true`;
	const response = await fetch(url, { headers: { 'User-Agent': 'learn-maps-build' } });
	if (!response.ok) throw new Error(`${slug}: ${response.status} ${response.statusText}`);
	const [head, ...rows] = parse(await response.text());
	if (head[0] !== 'entity' || head[2] !== 'year' || head.length < 4) {
		throw new Error(`${slug}: unexpected columns ${head.join(', ')}`);
	}
	return rows
		.filter((r) => r[3] !== '' && r[3] !== undefined)
		.map((r) => ({ place: r[0], year: Number(r[2]), value: Number(r[3]) }));
}

/** The latest figure for each place, by the name Our World in Data gives it. */
function latest(rows: Row[], until: number): Map<string, Row> {
	const found = new Map<string, Row>();
	for (const row of rows) {
		if (row.year < OLDEST || row.year > until || !Number.isFinite(row.value)) continue;
		const best = found.get(row.place);
		if (!best || row.year > best.year) found.set(row.place, row);
	}
	return found;
}

const generated = resolve(dirname(fileURLToPath(import.meta.url)), '../src/lib/data/generated');
const measured = JSON.parse(readFileSync(resolve(generated, 'areas.json'), 'utf8')) as Record<
	string,
	number
>;

function area(id: string, published: Row | undefined): Row | undefined {
	const size = measured[id];
	if (size === undefined) throw new Error(`No measured area for ${id}: run pnpm geo first`);
	const value = size >= MEASURABLE ? size : (published?.value ?? (size >= ROUGH ? size : null));
	// An area is not a figure for a year, so it carries none.
	return value === null ? undefined : { place: id, year: 0, value };
}

const tidy = (layer: Layer, value: number) =>
	layer.digits === 0 && value >= 1000 ? Math.round(value) : Number(value.toPrecision(4));

const known = new Set<string>();
const layers: Record<
	string,
	{ year: number | null; values: (number | null)[]; years: Record<string, number> }
> = {};

for (const layer of LAYERS) {
	const rows = await chart(layer.chart);
	for (const row of rows) known.add(row.place);
	const found = latest(rows, Math.min(layer.until ?? NEWEST, NEWEST));
	const figures = COUNTRIES.map((c) => {
		const figure = found.get(ALIASES[c.name] ?? c.name);
		return layer.id === 'area' ? area(c.id, figure) : figure;
	});

	const [low, high] = layer.range;
	const odd = figures.flatMap((f, i) =>
		f && (f.value < low || f.value > high) ? [`${COUNTRIES[i].name} ${f.value}`] : []
	);
	if (odd.length) throw new Error(`${layer.id}: outside ${low} to ${high}: ${odd.join(', ')}`);

	// Most figures share one year, so only the exceptions are written down.
	const counts = new Map<number, number>();
	for (const f of figures) if (f?.year) counts.set(f.year, (counts.get(f.year) ?? 0) + 1);
	const year = [...counts].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
	const years: Record<string, number> = {};
	figures.forEach((f, i) => {
		if (f?.year && f.year !== year) years[COUNTRIES[i].id] = f.year;
	});
	layers[layer.id] = { year, values: figures.map((f) => (f ? tidy(layer, f.value) : null)), years };

	const count = (kind: string) => figures.filter((f, i) => f && COUNTRIES[i].kind === kind).length;
	const without = COUNTRIES.filter((c, i) => !figures[i] && c.kind === 'country');
	console.log(
		`${layer.id.padEnd(16)} ${year ?? 'map '}  ${count('country')} countries, ${count('territory')} territories` +
			// A crop lists its growers only, so the places without one are not worth naming.
			(without.length && !layer.sparse
				? `  (none for ${without.map((c) => c.name).join(', ')})`
				: '')
	);
}

// A place none of the charts has heard of is more likely a spelling to add to ALIASES
// than a place with no figures at all, so it is worth a look.
const unknown = COUNTRIES.filter((c) => !known.has(ALIASES[c.name] ?? c.name));
if (unknown.length) console.log(`In no chart: ${unknown.map((c) => c.name).join(', ')}`);

writeFileSync(
	resolve(generated, 'figures.json'),
	JSON.stringify({
		fetched: new Date().toISOString().slice(0, 10),
		ids: COUNTRIES.map((c) => c.id),
		layers
	})
);
