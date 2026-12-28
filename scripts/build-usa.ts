// Draws the map of the United States once, at build time: the 50 states as ready-made
// SVG paths, where each capital is, and each state's outline for the State shapes game.
// Run with `pnpm usa`. The browser never loads d3 or the raw map for this sheet.
//
// The map is `us-atlas`: the Census Bureau's state boundaries, already projected the
// usual way for a map of the states (Albers, with Alaska and Hawaii moved in under the
// south-west). The same file unprojected gives each state's place on the globe.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
	geoAlbersUsa,
	geoArea,
	geoCentroid,
	geoContains,
	geoDistance,
	geoPath,
	geoStereographic
} from 'd3-geo';
import { feature, neighbors } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import { STATE, STATES, US_REGIONS, USA, stateId } from '../src/lib/data/states.ts';
import { ringArea, ringsToPath, type Ring } from './rings.ts';

const PAD = 6;
const EARTH_KM = 6371;
// The projection the projected file was made with (us-atlas says so in its README).
const SCALE = 1300;
const TRANSLATE: [number, number] = [487.5, 305];
// A capital further than this from its state is a mistake in the table below. Capitals
// on the coast can fall just off a simplified shoreline, so "inside" is not asked for.
const CAPITAL_WITHIN_KM = 15;

// Drawn on the map, but not a state and so not taught: the national capital's district.
const EXTRAS = ['District of Columbia'];

// Where each capital is: [longitude, latitude] of the city, to about a kilometre.
const CAPITALS: Record<string, [lon: number, lat: number]> = {
	AL: [-86.3, 32.38], // Montgomery
	AK: [-134.42, 58.3], // Juneau
	AZ: [-112.07, 33.45], // Phoenix
	AR: [-92.29, 34.75], // Little Rock
	CA: [-121.49, 38.58], // Sacramento
	CO: [-104.99, 39.74], // Denver
	CT: [-72.67, 41.77], // Hartford
	DE: [-75.52, 39.16], // Dover
	FL: [-84.28, 30.44], // Tallahassee
	GA: [-84.39, 33.75], // Atlanta
	HI: [-157.86, 21.31], // Honolulu
	ID: [-116.2, 43.62], // Boise
	IL: [-89.64, 39.8], // Springfield
	IN: [-86.16, 39.77], // Indianapolis
	IA: [-93.62, 41.59], // Des Moines
	KS: [-95.68, 39.05], // Topeka
	KY: [-84.87, 38.2], // Frankfort
	LA: [-91.19, 30.45], // Baton Rouge
	ME: [-69.78, 44.31], // Augusta
	MD: [-76.49, 38.98], // Annapolis
	MA: [-71.06, 42.36], // Boston
	MI: [-84.55, 42.73], // Lansing
	MN: [-93.09, 44.95], // Saint Paul
	MS: [-90.18, 32.3], // Jackson
	MO: [-92.17, 38.58], // Jefferson City
	MT: [-112.04, 46.59], // Helena
	NE: [-96.7, 40.81], // Lincoln
	NV: [-119.77, 39.16], // Carson City
	NH: [-71.54, 43.21], // Concord
	NJ: [-74.77, 40.22], // Trenton
	NM: [-105.94, 35.69], // Santa Fe
	NY: [-73.76, 42.65], // Albany
	NC: [-78.64, 35.78], // Raleigh
	ND: [-100.78, 46.81], // Bismarck
	OH: [-83, 39.96], // Columbus
	OK: [-97.52, 35.47], // Oklahoma City
	OR: [-123.03, 44.94], // Salem
	PA: [-76.88, 40.26], // Harrisburg
	RI: [-71.41, 41.82], // Providence
	SC: [-81.03, 34], // Columbia
	SD: [-100.35, 44.37], // Pierre
	TN: [-86.78, 36.16], // Nashville
	TX: [-97.74, 30.27], // Austin
	UT: [-111.89, 40.76], // Salt Lake City
	VT: [-72.58, 44.26], // Montpelier
	VA: [-77.44, 37.54], // Richmond
	WA: [-122.9, 47.04], // Olympia
	WV: [-81.63, 38.35], // Charleston
	WI: [-89.4, 43.07], // Madison
	WY: [-104.82, 41.14] // Cheyenne
};

type Shape = GeoJSON.Polygon | GeoJSON.MultiPolygon;
type Atlas = Topology<{ states: GeometryCollection<{ name: string }> }>;
type Named = Atlas['objects']['states']['geometries'][number] & { properties: { name: string } };

const require = createRequire(import.meta.url);
const read = (file: string) =>
	JSON.parse(readFileSync(require.resolve(`us-atlas/${file}`), 'utf8')) as Atlas;

const wanted = (name: string) => stateId(name) in STATE || EXTRAS.includes(name);
const polygonsOf = (shape: Shape): GeoJSON.Polygon[] =>
	shape.type === 'Polygon'
		? [shape]
		: shape.coordinates.map((coordinates) => ({ type: 'Polygon', coordinates }));

// ---------- The map ----------
const flat = read('states-albers-10m.json');
const geometries = (flat.objects.states.geometries as Named[]).filter((g) =>
	wanted(g.properties.name)
);
const ids = geometries.map((g) => stateId(g.properties.name));
const drawn = feature(flat, {
	type: 'GeometryCollection',
	geometries
}) as unknown as GeoJSON.FeatureCollection<Shape, { name: string }>;
const adjacency = neighbors(geometries);

const missing = STATES.filter((s) => !ids.includes(s.id));
if (missing.length) throw new Error(`No map shape for: ${missing.map((s) => s.name).join(', ')}`);

// The file is drawn for a 975×610 frame but Alaska's islands run off its left edge, so
// the whole drawing is moved to start at the padding.
const plain = geoPath(null);
const all: GeoJSON.GeometryCollection<Shape> = {
	type: 'GeometryCollection',
	geometries: drawn.features.map((f) => f.geometry)
};
const [[left, top], [right, bottom]] = plain.bounds(all);
const dx = PAD - left;
const dy = PAD - top;
const width = Math.ceil(right - left + PAD * 2);
const height = Math.ceil(bottom - top + PAD * 2);
const moved = (shape: Shape): Shape => ({
	type: 'MultiPolygon',
	coordinates: polygonsOf(shape).map((p) =>
		p.coordinates.map((ring) => ring.map(([x, y]) => [x + dx, y + dy]))
	)
});
const path = geoPath(null).digits(1);
const round = (n: number, digits = 1) => Number(n.toFixed(digits));

// The same states on the globe, for where each is and how far apart things are.
const globe = read('states-10m.json');
const onGlobe = new Map(
	(
		feature(globe, globe.objects.states) as unknown as GeoJSON.FeatureCollection<
			Shape,
			{ name: string }
		>
	).features.map((f) => [stateId(f.properties.name), f])
);

const shapes: Record<string, string> = {};
const points: Record<
	string,
	{ x: number; y: number; a: number; lat: number; lon: number; nb: string[] }
> = {};
const bounds: Record<string, [[number, number], [number, number]]> = {};
const extras: string[] = [];
const extraNames: Record<string, string> = {};

drawn.features.forEach((f, i) => {
	const id = ids[i];
	const shape = moved(f.geometry);
	const polygons = polygonsOf(shape);
	// The name goes on the largest piece: Michigan's lower half, Hawaii's big island.
	const main = polygons.reduce((a, b) => (plain.area(b) > plain.area(a) ? b : a));
	const [x, y] = plain.centroid(main);
	const real = polygonsOf(onGlobe.get(id)!.geometry);
	const [lon, lat] = geoCentroid(real.reduce((a, b) => (geoArea(b) > geoArea(a) ? b : a)));
	shapes[id] = path(shape) ?? '';
	bounds[id] = plain.bounds(shape);
	points[id] = {
		x: round(x),
		y: round(y),
		a: round(plain.area(shape)),
		lat: round(lat),
		lon: round(lon),
		nb: [...new Set(adjacency[i].map((j: number) => ids[j]))].sort()
	};
	if (!STATE[id]) {
		extras.push(id);
		extraNames[id] = f.properties.name;
	}
});

// The whole country, and the window each region's round zooms to: its states' own edges.
const views: Record<string, [number, number, number, number]> = { [USA]: [0, 0, width, height] };
for (const { id } of US_REGIONS) {
	const boxes = STATES.filter((s) => s.region === id).map((s) => bounds[s.id]);
	const x0 = Math.min(...boxes.map((b) => b[0][0]));
	const y0 = Math.min(...boxes.map((b) => b[0][1]));
	const x1 = Math.max(...boxes.map((b) => b[1][0]));
	const y1 = Math.max(...boxes.map((b) => b[1][1]));
	views[id] = [round(x0), round(y0), round(x1 - x0), round(y1 - y0)];
}

// ---------- Capitals ----------
const projection = geoAlbersUsa()
	.scale(SCALE)
	.translate([TRANSLATE[0] + dx, TRANSLATE[1] + dy]);
const km = (a: [number, number], b: [number, number]) => geoDistance(a, b) * EARTH_KM;

/** How far a spot is from a state: nothing when inside it, else to its nearest corner. */
function kmFrom(spot: [number, number], shape: Shape): number {
	if (geoContains(shape, spot)) return 0;
	let nearest = Infinity;
	for (const polygon of polygonsOf(shape)) {
		for (const corner of polygon.coordinates[0]) {
			nearest = Math.min(nearest, km(spot, corner as [number, number]));
		}
	}
	return nearest;
}

const capitals: Record<
	string,
	{ name: string; x: number; y: number; lat: number; lon: number; k: number }
> = {};
const astray: string[] = [];
for (const state of STATES) {
	const spot = CAPITALS[state.code];
	if (!spot) throw new Error(`No place given for ${state.capital}, ${state.name}`);
	const [lon, lat] = spot;
	const off = kmFrom(spot, onGlobe.get(state.id)!.geometry);
	if (off > CAPITAL_WITHIN_KM) astray.push(`${state.capital} is ${Math.round(off)} km outside`);
	const at = projection(spot);
	if (!at) throw new Error(`${state.capital} is off the map`);
	// Kilometres to one map unit here: Alaska is drawn smaller than the other states.
	const step = 0.2;
	const across = projection([lon + step, lat])!;
	const up = projection([lon, lat + step])!;
	const k =
		(km(spot, [lon + step, lat]) / Math.hypot(across[0] - at[0], across[1] - at[1]) +
			km(spot, [lon, lat + step]) / Math.hypot(up[0] - at[0], up[1] - at[1])) /
		2;
	capitals[state.id] = {
		name: state.capital,
		x: round(at[0]),
		y: round(at[1]),
		lat: round(lat, 2),
		lon: round(lon, 2),
		k: round(k)
	};
}
if (astray.length) throw new Error(`Capitals not in their states:\n${astray.join('\n')}`);

// ---------- Outlines for the State shapes game ----------
// Each state on its own, turned to face the viewer and scaled to fill a square, as the
// countries' outlines are (scripts/build-map.ts). Every state is drawn whole: Hawaii is
// all of its islands, Michigan both of its halves.
const OUTLINE = 1000;
const OUTLINE_MARGIN = 40;
const TOLERANCE = 2;
const MIN_RING = 6;

function outline(shape: Shape): string {
	const [lon, lat] = geoCentroid(shape);
	const facing = geoStereographic()
		.rotate([-lon, -lat])
		.fitExtent(
			[
				[OUTLINE_MARGIN, OUTLINE_MARGIN],
				[OUTLINE - OUTLINE_MARGIN, OUTLINE - OUTLINE_MARGIN]
			],
			shape
		);
	const rings: Ring[] = [];
	geoPath(facing, {
		moveTo: (x, y) => void rings.push([[x, y]]),
		lineTo: (x, y) => void rings[rings.length - 1].push([x, y]),
		beginPath() {},
		closePath() {},
		arc() {}
	})(shape);
	const sized = rings
		.map((ring) => ({ ring, area: Math.abs(ringArea(ring)) }))
		.sort((a, b) => b.area - a.area);
	return ringsToPath(
		sized.filter(({ area }, i) => i === 0 || area >= MIN_RING).map(({ ring }) => ring),
		TOLERANCE
	);
}

/** Alaska's islands past 180° are brought round to sit west of the rest, in one piece. */
function unwrapped(shape: Shape): Shape {
	return {
		type: 'MultiPolygon',
		coordinates: polygonsOf(shape).map((p) =>
			p.coordinates.map((ring) => ring.map(([lon, lat]) => [lon > 0 ? lon - 360 : lon, lat]))
		)
	};
}

const outlines: Record<string, string> = {};
for (const state of STATES)
	outlines[state.id] = outline(unwrapped(onGlobe.get(state.id)!.geometry));

const out = resolve(dirname(fileURLToPath(import.meta.url)), '../src/lib/data/generated');
mkdirSync(out, { recursive: true });
writeFileSync(
	resolve(out, 'usa.json'),
	JSON.stringify({ width, height, views, points, extras, extraNames })
);
writeFileSync(resolve(out, 'usa-shapes.json'), JSON.stringify(shapes));
writeFileSync(resolve(out, 'usa-capitals.json'), JSON.stringify(capitals));
writeFileSync(
	resolve(out, 'usa-outlines.json'),
	JSON.stringify({ size: OUTLINE, paths: outlines })
);
const kB = (value: unknown) => `${Math.round(JSON.stringify(value).length / 1024)} kB`;
console.log(
	`${Object.keys(shapes).length} shapes (${kB(shapes)}), ${width}x${height}, ${Object.keys(capitals).length} capitals, ${Object.keys(outlines).length} outlines (${kB(outlines)})`
);
