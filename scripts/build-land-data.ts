// Fetches the figures of one land's units from the agencies that publish them, once, and
// writes them as one small file. Run with `pnpm land:data <id>` (`pnpm land:data mexico`).
// The browser never calls the agencies.
//
// Where each land's figures come from is in ./lands/<id>-data.ts. This script holds what
// every land shares: each unit must have every figure, a figure outside the range its
// layer allows stops the build, and the file is written the way the app reads it.
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { geoArea } from 'd3-geo';
import type { LandLayer, Unit } from '../src/lib/data/lands/types.ts';
import { EARTH_KM, landOf, onGlobe, outFolder } from './land-shapes.ts';
import type { Fetch } from './lands/types.ts';

const id = process.argv[2];
if (!id) throw new Error('Which land? pnpm land:data <id>');
const { table, build } = await landOf(id);
const units = table.units;
const globe = await onGlobe(table, build);
// A land with no figures has nothing that fetches them: its file lists its units alone.
const none: Fetch = () => Promise.resolve({});
const figures = table.layers.length
	? ((await import(`./lands/${id}-data.ts`)) as { figures: Fetch }).figures
	: none;

// A unit's area is measured on the borders its map is drawn from.
const found = await figures(units, (unit) => geoArea(globe.get(unit.code)!.shape) * EARTH_KM ** 2);

const tidy = (layer: LandLayer, value: number) =>
	layer.digits === 0 && value >= 1000 ? Math.round(value) : Number(value.toPrecision(4));

const layers: Record<
	string,
	{ year: number | null; values: (number | null)[]; years: Record<string, number> }
> = {};

for (const layer of table.layers) {
	const figure = found[layer.id];
	if (!figure) throw new Error(`${layer.id}: nothing fetches it`);
	// Every unit must have a figure, bar the ones the table says the source leaves out:
	// any other gap means a source has changed its layout.
	const has = (u: Unit) => Number.isFinite(figure.values[u.id]);
	const gap = (u: Unit) => layer.gaps?.includes(u.code) ?? false;
	const missing = units.filter((u) => !has(u) && !gap(u)).map((u) => u.name);
	if (missing.length) throw new Error(`${layer.id}: no figure for ${missing.join(', ')}`);
	const filled = units.filter((u) => has(u) && gap(u)).map((u) => u.name);
	if (filled.length) throw new Error(`${layer.id}: now has a figure for ${filled.join(', ')}`);
	const values = units.map((u) => (gap(u) ? null : tidy(layer, figure.values[u.id])));

	const [low, high] = layer.range;
	const odd = values.flatMap((v, i) =>
		v !== null && (v < low || v > high) ? [`${units[i].name} ${v}`] : []
	);
	if (odd.length) throw new Error(`${layer.id}: outside ${low} to ${high}: ${odd.join(', ')}`);

	layers[layer.id] = { year: figure.year, values, years: {} };

	// The ends, how the units fall into the five shades, and where breaks would split
	// them evenly: a way to see at a glance that the figures are the right ones and to
	// set a new layer's breaks.
	const sorted = units
		.flatMap((u, i) => (values[i] === null ? [] : [{ name: u.name, value: values[i] }]))
		.sort((a, b) => b.value - a.value);
	const shades = [0, 0, 0, 0, 0];
	for (const { value } of sorted) shades[layer.breaks.filter((b) => value >= b).length]++;
	const even = [0.8, 0.6, 0.4, 0.2].map(
		(share) => sorted[Math.min(sorted.length - 1, Math.round(share * sorted.length))].value
	);
	console.log(
		`${layer.id.padEnd(17)} ${String(figure.year ?? '').padEnd(4)}  ` +
			`${sorted[0].name} ${sorted[0].value} … ${sorted.at(-1)!.name} ${sorted.at(-1)!.value}` +
			`  [${shades.join(' ')}]  even at ${even.join(', ')}`
	);
}

const extra = Object.keys(found).filter((layer) => !table.layers.some((l) => l.id === layer));
if (extra.length) throw new Error(`Fetched but not a layer: ${extra.join(', ')}`);

writeFileSync(
	resolve(outFolder(id), 'figures.json'),
	JSON.stringify({
		fetched: new Date().toISOString().slice(0, 10),
		ids: units.map((u) => u.id),
		layers
	})
);
console.log(`${table.layers.length} figures of ${units.length} ${id} units`);
