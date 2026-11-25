// Projects the world map once, at build time, and writes ready-made SVG paths.
// Run with `pnpm geo`. The browser never loads d3 or the raw map data.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { geoCentroid, geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature, neighbors } from 'topojson-client';
import type { GeometryCollection, MultiPolygon, Polygon, Topology } from 'topojson-specification';
import { CONTINENTS, COUNTRY, slug } from '../src/lib/data/countries.ts';

const WIDTH = 1000;
const PAD = 6;

// Names as the map file spells them -> names the app uses.
const ALIASES: Record<string, string> = {
	'United States of America': 'United States',
	'Dominican Rep.': 'Dominican Republic',
	'Bosnia and Herz.': 'Bosnia and Herzegovina',
	Macedonia: 'North Macedonia',
	'W. Sahara': 'Western Sahara',
	'Central African Rep.': 'Central African Republic',
	'Dem. Rep. Congo': 'DR Congo',
	Congo: 'Republic of the Congo',
	'Eq. Guinea': 'Equatorial Guinea',
	'S. Sudan': 'South Sudan',
	'Solomon Is.': 'Solomon Islands',
	eSwatini: 'Eswatini',
	'Falkland Is.': 'Falkland Islands',
	'Fr. S. Antarctic Lands': 'French Southern Lands',
	'N. Cyprus': 'Northern Cyprus'
};

// Longitude/latitude window each continent view zooms to: [west, south, east, north].
const WINDOWS: Record<string, [number, number, number, number]> = {
	africa: [-20, -36, 53, 38],
	asia: [25, -11, 150, 56],
	europe: [-25, 34, 60, 72],
	'north-america': [-170, 5, -15, 84],
	'south-america': [-82, -56, -34, 13],
	oceania: [110, -48, 180, 0]
};

const require = createRequire(import.meta.url);
type CountryGeometry = (Polygon | MultiPolygon) & { properties: { name: string } };
type Atlas = Topology<{ countries: GeometryCollection<{ name: string }> }>;

const topo = JSON.parse(
	readFileSync(require.resolve('world-atlas/countries-110m.json'), 'utf8')
) as Atlas;
const geometries = (topo.objects.countries.geometries as CountryGeometry[]).filter(
	(g) => g.properties.name !== 'Antarctica'
);
const collection = feature(topo, {
	type: 'GeometryCollection',
	geometries
}) as unknown as GeoJSON.FeatureCollection<
	GeoJSON.Polygon | GeoJSON.MultiPolygon,
	{ name: string }
>;
const adjacency = neighbors(geometries);

// Fit the width, then crop the height to the land that is actually drawn.
const projection = geoNaturalEarth1().fitWidth(WIDTH - PAD * 2, collection);
const [[, top], [, bottom]] = geoPath(projection).bounds(collection);
const [tx, ty] = projection.translate();
projection.translate([tx + PAD, ty - top + PAD]);
const height = Math.ceil(bottom - top + PAD * 2);
const path = geoPath(projection).digits(1);

const ids = collection.features.map((f) => slug(ALIASES[f.properties.name] ?? f.properties.name));
const round = (n: number) => Math.round(n * 10) / 10;

const shapes: Record<string, string> = {};
const points: Record<
	string,
	{ x: number; y: number; a: number; lat: number; lon: number; nb: string[] }
> = {};
const names: Record<string, string> = {};
const extras: string[] = [];

collection.features.forEach((f, i) => {
	const id = ids[i];
	// Label and coordinates come from the largest landmass, not the average of far-flung islands.
	const polygons: GeoJSON.Polygon[] =
		f.geometry.type === 'Polygon'
			? [f.geometry]
			: f.geometry.coordinates.map((coordinates) => ({ type: 'Polygon', coordinates }));
	const main = polygons.reduce((a, b) => (path.area(b) > path.area(a) ? b : a));
	const [x, y] = path.centroid(main);
	const [lon, lat] = geoCentroid(main);
	shapes[id] = path(f) ?? '';
	points[id] = {
		x: round(x),
		y: round(y),
		a: round(path.area(f)),
		lat: round(lat),
		lon: round(lon),
		nb: adjacency[i].map((j: number) => ids[j]).sort()
	};
	if (!COUNTRY[id]) {
		extras.push(id);
		names[id] = ALIASES[f.properties.name] ?? f.properties.name;
	}
});

const views: Record<string, [number, number, number, number]> = {
	world: [0, 0, WIDTH, height]
};
for (const { id } of CONTINENTS) {
	const [west, south, east, north] = WINDOWS[id];
	let x0 = Infinity,
		y0 = Infinity,
		x1 = -Infinity,
		y1 = -Infinity;
	for (let step = 0; step <= 20; step++) {
		const lon = west + ((east - west) * step) / 20;
		const lat = south + ((north - south) * step) / 20;
		for (const [px, py] of [
			[lon, south],
			[lon, north],
			[west, lat],
			[east, lat]
		].map((p) => projection(p as [number, number])!)) {
			x0 = Math.min(x0, px);
			y0 = Math.min(y0, py);
			x1 = Math.max(x1, px);
			y1 = Math.max(y1, py);
		}
	}
	x0 = Math.max(0, x0);
	y0 = Math.max(0, y0);
	x1 = Math.min(WIDTH, x1);
	y1 = Math.min(height, y1);
	views[id] = [round(x0), round(y0), round(x1 - x0), round(y1 - y0)];
}

const missing = Object.keys(COUNTRY).filter((id) => !shapes[id]);
if (missing.length) throw new Error(`No map shape for: ${missing.join(', ')}`);

const out = resolve(dirname(fileURLToPath(import.meta.url)), '../src/lib/data/generated');
mkdirSync(out, { recursive: true });
writeFileSync(resolve(out, 'shapes.json'), JSON.stringify(shapes));
writeFileSync(
	resolve(out, 'meta.json'),
	JSON.stringify({ width: WIDTH, height, views, points, extras, extraNames: names })
);
console.log(
	`${Object.keys(shapes).length} shapes, ${height}px tall, ${extras.length} without lessons (${extras.join(', ')})`
);
