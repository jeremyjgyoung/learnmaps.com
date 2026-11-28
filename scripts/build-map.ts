// Projects the world map once, at build time, and writes ready-made SVG paths.
// Run with `pnpm geo`. The browser never loads d3 or the raw map data.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { geoCentroid, geoDistance, geoNaturalEarth1, geoPath, geoTransform } from 'd3-geo';
import { feature, neighbors } from 'topojson-client';
import type { GeometryCollection, MultiPolygon, Polygon, Topology } from 'topojson-specification';
import { CONTINENTS, COUNTRY, slug } from '../src/lib/data/countries.ts';

// Width of the world from 180°W to 180°E. The finished map is a little wider: see `strip`.
const WORLD_WIDTH = 1000;
const PAD = 6;

// Names as the map files spell them -> names the app uses.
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
	'N. Cyprus': 'Northern Cyprus',
	Vatican: 'Vatican City',
	'Antigua and Barb.': 'Antigua and Barbuda',
	'St. Kitts and Nevis': 'Saint Kitts and Nevis',
	'St. Vin. and Gren.': 'Saint Vincent and the Grenadines',
	'São Tomé and Principe': 'São Tomé and Príncipe',
	'Marshall Is.': 'Marshall Islands',
	'St. Pierre and Miquelon': 'Saint Pierre and Miquelon',
	'Turks and Caicos Is.': 'Turks and Caicos Islands',
	'Cayman Is.': 'Cayman Islands',
	'U.S. Virgin Is.': 'U.S. Virgin Islands',
	'British Virgin Is.': 'British Virgin Islands',
	'St-Martin': 'Saint Martin',
	'St-Barthélemy': 'Saint Barthélemy',
	'Faeroe Is.': 'Faroe Islands',
	'N. Mariana Is.': 'Northern Mariana Islands',
	'Wallis and Futuna Is.': 'Wallis and Futuna',
	'Cook Is.': 'Cook Islands',
	'Fr. Polynesia': 'French Polynesia',
	'Pitcairn Is.': 'Pitcairn Islands'
};

// Places the map files draw as part of the country they belong to. The pieces of `from`
// whose centre is within `km` of the point are cut out and become a shape of their own.
const CARVE: { name: string; from: string; at: [lon: number, lat: number]; km: number }[] = [
	{ name: 'French Guiana', from: 'France', at: [-53.2, 3.9], km: 300 },
	{ name: 'Guadeloupe', from: 'France', at: [-61.5, 16.2], km: 80 },
	{ name: 'Martinique', from: 'France', at: [-61, 14.7], km: 60 },
	{ name: 'Mayotte', from: 'France', at: [45.1, -12.8], km: 60 },
	{ name: 'Réunion', from: 'France', at: [55.5, -21.1], km: 60 },
	{ name: 'Tokelau', from: 'New Zealand', at: [-171.8, -9], km: 150 }
];
const EARTH_KM = 6371;

// Longitude/latitude window each continent view zooms to: [west, south, east, north].
// Oceania runs past 180° to take in the islands drawn in the strip (see `strip`).
const WINDOWS: Record<string, [number, number, number, number]> = {
	africa: [-27, -36, 60, 38],
	asia: [25, -11, 150, 56],
	europe: [-25, 34, 60, 72],
	'north-america': [-170, 5, -15, 84],
	'south-america': [-82, -56, -34, 13],
	oceania: [110, -48, 233, 21]
};

// The 110m map is the base: it is small and its borders are simple. It leaves out the
// smallest states and territories, so those are taken from the finer maps, first one
// that has them.
const BASE = 'countries-110m.json';
const FINER = ['countries-50m.json', 'countries-10m.json'];

// The map is cut at 180°, which runs through the Pacific islands. The islands of Oceania
// east of the cut (Samoa, Tonga, the Cook Islands, French Polynesia...) are drawn in a
// strip past the right-hand edge instead of at the far left, so Oceania is in one piece.
// Hawaii is part of the United States, so it stays on the left with the Americas.

// Where the label goes when the largest island is not where the country is centred.
// Kiribati's largest island, Kiritimati, is 3,000 km east of the capital and the main group.
const LABEL_AT: Record<string, [lon: number, lat: number]> = { kiribati: [173.1, 1.4] };

const require = createRequire(import.meta.url);
type CountryGeometry = (Polygon | MultiPolygon) & { properties: { name: string } };
type Atlas = Topology<{ countries: GeometryCollection<{ name: string }> }>;
type Shape = GeoJSON.Polygon | GeoJSON.MultiPolygon;
type Land = { id: string; name: string; geometry: Shape; borders: string[]; fine: boolean };

const nameOf = (name: string) => ALIASES[name] ?? name;

function carve(topo: Atlas, geometries: CountryGeometry[]): CountryGeometry[] {
	return geometries.flatMap((g) => {
		const cuts = CARVE.filter((c) => c.from === g.properties.name);
		if (!cuts.length || g.type !== 'MultiPolygon') return [g];
		const cut: Record<string, MultiPolygon['arcs']> = {};
		const kept = g.arcs.filter((arcs) => {
			const centre = geoCentroid(feature(topo, { type: 'Polygon', arcs }));
			const match = cuts.find((c) => geoDistance(centre, c.at) * EARTH_KM < c.km);
			if (match) (cut[match.name] ??= []).push(arcs);
			return !match;
		});
		return [
			{ ...g, arcs: kept },
			...Object.entries(cut).map(([name, arcs]): CountryGeometry => ({
				type: 'MultiPolygon',
				arcs,
				properties: { name }
			}))
		];
	});
}

function load(file: string, fine: boolean): Land[] {
	const topo = JSON.parse(readFileSync(require.resolve(`world-atlas/${file}`), 'utf8')) as Atlas;
	const geometries = carve(
		topo,
		(topo.objects.countries.geometries as CountryGeometry[]).filter(
			(g) => g.properties.name !== 'Antarctica'
		)
	);
	const { features } = feature(topo, {
		type: 'GeometryCollection',
		geometries
	}) as unknown as GeoJSON.FeatureCollection<Shape, { name: string }>;
	const ids = geometries.map((g) => slug(nameOf(g.properties.name)));
	const adjacency = neighbors(geometries);
	return features.map((f, i) => ({
		id: ids[i],
		name: nameOf(f.properties.name),
		geometry: f.geometry,
		borders: adjacency[i].map((j: number) => ids[j]),
		fine
	}));
}

const lands = load(BASE, false);
const byId = new Map(lands.map((land) => [land.id, land]));
for (const file of FINER) {
	if (Object.keys(COUNTRY).every((id) => byId.has(id))) break;
	for (const land of load(file, true)) {
		if (!COUNTRY[land.id] || byId.has(land.id)) continue;
		lands.push(land);
		byId.set(land.id, land);
	}
}
const missing = Object.keys(COUNTRY).filter((id) => !byId.has(id));
if (missing.length) throw new Error(`No map shape for: ${missing.join(', ')}`);

// A state added from a finer map knows its neighbours; tell the neighbours about it too.
for (const land of lands.filter((l) => l.fine)) {
	land.borders = land.borders.filter((id) => byId.has(id));
	for (const id of land.borders) byId.get(id)!.borders.push(land.id);
}

// Fit the width, then crop the height to the land that is actually drawn.
const base: GeoJSON.GeometryCollection<Shape> = {
	type: 'GeometryCollection',
	geometries: lands.filter((l) => !l.fine).map((l) => l.geometry)
};
const projection = geoNaturalEarth1().fitWidth(WORLD_WIDTH - PAD * 2, base);
const [[, top], [, bottom]] = geoPath(projection).bounds(base);
const [tx, ty] = projection.translate();
projection.translate([tx + PAD, ty - top + PAD]);
const height = Math.ceil(bottom - top + PAD * 2);

/** Map position of a longitude/latitude. Longitudes past 180° land in the strip. */
function place(lon: number, lat: number): [number, number] {
	if (lon <= 180) return projection([lon, lat])!;
	const [x, y] = projection([lon - 360, lat])!;
	return [x + projection([180, lat])![0] - projection([-180, lat])![0], y];
}

const path = geoPath(projection).digits(1);
// Small states need finer coordinates to keep any shape at all.
const finePath = geoPath(projection).digits(2);
const strip = geoPath(
	geoTransform({
		point(lon, lat) {
			this.stream.point(...place(lon < 0 ? lon + 360 : lon, lat));
		}
	})
).digits(2);

const round = (n: number) => Math.round(n * 10) / 10;

const shapes: Record<string, string> = {};
const points: Record<
	string,
	{ x: number; y: number; a: number; lat: number; lon: number; nb: string[] }
> = {};
const names: Record<string, string> = {};
const extras: string[] = [];
let right = WORLD_WIDTH - PAD;

for (const { id, name, geometry, borders, fine } of lands) {
	const polygons: GeoJSON.Polygon[] =
		geometry.type === 'Polygon'
			? [geometry]
			: geometry.coordinates.map((coordinates) => ({ type: 'Polygon', coordinates }));
	const inStrip = (polygon: GeoJSON.Polygon) => {
		return COUNTRY[id]?.continent === 'oceania' && geoCentroid(polygon)[0] < 0;
	};
	const pen = (polygon: GeoJSON.Polygon) => (inStrip(polygon) ? strip : fine ? finePath : path);
	const group = (polygons: GeoJSON.Polygon[]): GeoJSON.MultiPolygon => ({
		type: 'MultiPolygon',
		coordinates: polygons.map((p) => p.coordinates)
	});
	const near = polygons.filter((p) => !inStrip(p));
	const far = polygons.filter(inStrip);

	// Label and coordinates come from the largest landmass, not the average of far-flung islands.
	const at = LABEL_AT[id];
	const main = polygons.reduce((a, b) =>
		at
			? geoDistance(geoCentroid(b), at) < geoDistance(geoCentroid(a), at)
				? b
				: a
			: pen(b).area(b) > pen(a).area(a)
				? b
				: a
	);
	const [x, y] = pen(main).centroid(main);
	const [lon, lat] = geoCentroid(main);
	shapes[id] =
		(near.length ? ((fine ? finePath : path)(group(near)) ?? '') : '') +
		(far.length ? (strip(group(far)) ?? '') : '');
	if (far.length) right = Math.max(right, strip.bounds(group(far))[1][0]);
	points[id] = {
		x: round(x),
		y: round(y),
		a: round(polygons.reduce((sum, p) => sum + pen(p).area(p), 0)),
		lat: round(lat),
		lon: round(lon),
		nb: [...new Set(borders)].sort()
	};
	if (!COUNTRY[id]) {
		extras.push(id);
		names[id] = name;
	}
}

const width = Math.ceil(right + PAD);

const views: Record<string, [number, number, number, number]> = {
	world: [0, 0, width, height]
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
		].map(([x, y]) => place(x, y))) {
			x0 = Math.min(x0, px);
			y0 = Math.min(y0, py);
			x1 = Math.max(x1, px);
			y1 = Math.max(y1, py);
		}
	}
	x0 = Math.max(0, x0);
	y0 = Math.max(0, y0);
	x1 = Math.min(width, x1);
	y1 = Math.min(height, y1);
	views[id] = [round(x0), round(y0), round(x1 - x0), round(y1 - y0)];
}

const out = resolve(dirname(fileURLToPath(import.meta.url)), '../src/lib/data/generated');
mkdirSync(out, { recursive: true });
writeFileSync(resolve(out, 'shapes.json'), JSON.stringify(shapes));
writeFileSync(
	resolve(out, 'meta.json'),
	JSON.stringify({ width, height, views, points, extras, extraNames: names })
);
console.log(
	`${Object.keys(shapes).length} shapes, ${width}x${height}, ${extras.length} without lessons (${extras.join(', ')})`
);
