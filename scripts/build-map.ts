// Projects the world map once, at build time, and writes ready-made SVG paths.
// Run with `pnpm geo`. The browser never loads d3 or the raw map data.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
	geoArea,
	geoAzimuthalEquidistant,
	geoCentroid,
	geoDistance,
	geoNaturalEarth1,
	geoPath,
	geoStereographic,
	geoTransform
} from 'd3-geo';
import { feature, neighbors } from 'topojson-client';
import type { GeometryCollection, MultiPolygon, Polygon, Topology } from 'topojson-specification';
import { CONTINENTS, COUNTRY, slug } from '../src/lib/data/countries.ts';
import { placer } from './projection.ts';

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

const loaded = new Map<string, Land[]>();

function load(file: string, fine: boolean): Land[] {
	if (!loaded.has(file)) loaded.set(file, read(file, fine));
	return loaded.get(file)!;
}

function read(file: string, fine: boolean): Land[] {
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

// Map position of a longitude/latitude. Longitudes past 180° land in the strip.
const place = placer(projection);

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

// ---------- Outlines for the Shapes game ----------
// Each place drawn on its own from the finest map: turned to face the viewer, so nothing
// is stretched the way the edges of a world map are, and scaled to fill a square.
const OUTLINE = 1000; // side of the square; coordinates are whole numbers
const OUTLINE_MARGIN = 40;
const TOLERANCE = 2; // detail finer than this is smoothed away
const MIN_RING = 6; // islands smaller than this (square units) are left out...
const KEEP_RINGS = 30; // ...unless they are among the place's largest
const MIN_HOLE = 30;
// A far-off island makes the rest of the country too small to recognise. A piece stays
// if it is within NEAR x the main landmass's width (and at least NEAR_KM) of a piece
// that stays; a sizeable piece (Borneo for Malaysia, Bioko for Equatorial Guinea) may be
// three times as far.
const NEAR = 0.3;
const NEAR_KM = 150;
const SIZEABLE = 0.05;
const MAX_PIECES = 300;
// Pieces the rule above cannot judge: left out when within `km` of the point.
const LEAVE_OUT: Record<string, { at: [lon: number, lat: number]; km: number }[]> = {
	// Svalbard and Jan Mayen
	norway: [
		{ at: [18, 78], km: 600 },
		{ at: [-8.3, 71], km: 100 }
	]
};

type Ring = [number, number][];

/** Douglas–Peucker: drop points that lie within `tolerance` of the line through their neighbours. */
function simplify(ring: Ring, tolerance: number): Ring {
	if (ring.length < 4) return ring;
	// A ring has no ends, so cut it at the point farthest from the start and do each half.
	let far = 0;
	let farthest = 0;
	ring.forEach(([x, y], i) => {
		const d = Math.hypot(x - ring[0][0], y - ring[0][1]);
		if (d > farthest) [far, farthest] = [i, d];
	});
	const keep = new Uint8Array(ring.length + 1);
	const closed = [...ring, ring[0]];
	keep[0] = keep[far] = keep[ring.length] = 1;
	const todo: [number, number][] = [
		[0, far],
		[far, ring.length]
	];
	while (todo.length) {
		const [a, b] = todo.pop()!;
		const [ax, ay] = closed[a];
		const [bx, by] = closed[b];
		const length = Math.hypot(bx - ax, by - ay) || 1;
		let worst = -1;
		let distance = tolerance;
		for (let i = a + 1; i < b; i++) {
			const d =
				Math.abs((bx - ax) * (ay - closed[i][1]) - (ax - closed[i][0]) * (by - ay)) / length;
			if (d > distance) [worst, distance] = [i, d];
		}
		if (worst > 0) {
			keep[worst] = 1;
			todo.push([a, worst], [worst, b]);
		}
	}
	return ring.filter((_, i) => keep[i]);
}

function ringArea(ring: Ring): number {
	let sum = 0;
	for (let i = 0; i < ring.length; i++) {
		const [x0, y0] = ring[i];
		const [x1, y1] = ring[(i + 1) % ring.length];
		sum += x0 * y1 - x1 * y0;
	}
	return sum / 2;
}

/** The pieces of a place that make up its outline: the main landmass and what lies near it. */
function mainPieces(id: string, geometry: Shape): GeoJSON.Position[][][] {
	const all = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates;
	const left = LEAVE_OUT[id] ?? [];
	const pieces = all
		.map((coordinates) => {
			const polygon: GeoJSON.Polygon = { type: 'Polygon', coordinates };
			return { coordinates, area: geoArea(polygon), centre: geoCentroid(polygon) };
		})
		// The finest map has a few slivers with no area, which d3 reads as nothing or as
		// the whole globe.
		.filter((p) => p.area > 1e-12 && p.area < 2 * Math.PI)
		.filter((p) => !left.some((l) => geoDistance(p.centre, l.at) * EARTH_KM < l.km))
		.sort((a, b) => b.area - a.area)
		.slice(0, MAX_PIECES);
	if (!pieces.length) return [];
	const at = LABEL_AT[id];
	const main = at
		? pieces.reduce((a, b) => (geoDistance(b.centre, at) < geoDistance(a.centre, at) ? b : a))
		: pieces[0];
	// Flat kilometres around the main landmass: close enough for "how far away is it".
	const flat = geoAzimuthalEquidistant()
		.rotate([-main.centre[0], -main.centre[1]])
		.scale(EARTH_KM)
		.translate([0, 0]);
	const sample = (coordinates: GeoJSON.Position[][]): Ring => {
		const step = Math.ceil(coordinates[0].length / 40);
		return coordinates[0]
			.filter((_, i) => i % step === 0)
			.map((point) => flat(point as [number, number])!);
	};
	const mainPoints = sample(main.coordinates);
	const width = 2 * Math.max(...mainPoints.map(([x, y]) => Math.hypot(x, y)));
	const limit = Math.max(NEAR * width, NEAR_KM);
	const limitSizeable = Math.max(3 * NEAR * width, NEAR_KM);
	const kept = [main];
	const near = [...mainPoints];
	let waiting = pieces
		.filter((p) => p !== main)
		.map((p) => ({ ...p, points: sample(p.coordinates) }));
	for (let grew = true; grew;) {
		grew = false;
		waiting = waiting.filter((p) => {
			const reach = p.area >= SIZEABLE * main.area ? limitSizeable : limit;
			const close = p.points.some(([x, y]) =>
				near.some(([nx, ny]) => Math.hypot(x - nx, y - ny) < reach)
			);
			if (close) {
				kept.push(p);
				near.push(...p.points);
				grew = true;
			}
			return !close;
		});
	}
	return kept.map((p) => p.coordinates);
}

function outline(id: string, geometry: Shape): string | null {
	const shape: GeoJSON.MultiPolygon = {
		type: 'MultiPolygon',
		coordinates: mainPieces(id, geometry)
	};
	if (!shape.coordinates.length) return null;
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
		.map((ring) => ({ ring, area: ringArea(ring) }))
		.sort((a, b) => Math.abs(b.area) - Math.abs(a.area));
	const land = Math.sign(sized[0].area); // holes wind the other way
	return sized
		.filter(({ area }, i) =>
			Math.sign(area) === land
				? i < KEEP_RINGS || Math.abs(area) >= MIN_RING
				: -area * land >= MIN_HOLE
		)
		.map(({ ring }) => {
			const points = simplify(ring, TOLERANCE)
				.map(([x, y]) => [Math.round(x), Math.round(y)])
				.filter(([x, y], i, all) => i === 0 || x !== all[i - 1][0] || y !== all[i - 1][1]);
			if (points.length > 1 && String(points[0]) === String(points[points.length - 1]))
				points.pop();
			if (points.length < 3) {
				// Too small to have a shape at this size: a dot marks where the island is.
				const [x, y] = points[0];
				return `M${x},${y - 1}l1 1-1 1-1-1z`;
			}
			const steps = points.slice(1).flatMap(([x, y], i) => [x - points[i][0], y - points[i][1]]);
			return `M${points[0].join(',')}l${steps.join(' ').replaceAll(' -', '-')}z`;
		})
		.join('');
}

// Each place comes from the finest map that gives it a shape (the very finest squashes
// Vatican City to a line).
const maps = [...FINER].reverse().map((file) => new Map(load(file, true).map((l) => [l.id, l])));
const outlines: Record<string, string> = {};
for (const id of Object.keys(COUNTRY)) {
	const sources = [...maps.map((m) => m.get(id)), byId.get(id)].filter((l) => l !== undefined);
	const drawn = sources.map((l) => outline(id, l.geometry)).find((d) => d !== null);
	if (!drawn) throw new Error(`No outline for ${id}`);
	outlines[id] = drawn;
}

// ---------- Areas ----------
// Measured on the globe from the finest map that gives the place a size. It is the area
// of what the map draws: France without French Guiana, Cyprus without Northern Cyprus,
// lakes included. The map's coordinates are a few kilometres apart, so small places come
// out badly wrong (Monaco nine times too big); scripts/build-data.ts decides which
// measurements are good enough to show.
const areas: Record<string, number> = {};
for (const id of Object.keys(COUNTRY)) {
	const sources = [...maps.map((m) => m.get(id)), byId.get(id)].filter((l) => l !== undefined);
	const km2 = sources
		.map(({ geometry }) =>
			(geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates)
				.map((coordinates) => geoArea({ type: 'Polygon', coordinates }))
				.filter((area) => area > 1e-12 && area < 2 * Math.PI) // slivers: see mainPieces
				.reduce((sum, area) => sum + area * EARTH_KM * EARTH_KM, 0)
		)
		.find((area) => area > 0.1);
	if (!km2) throw new Error(`No area for ${id}`);
	areas[id] = Number(km2.toPrecision(3));
}

const out = resolve(dirname(fileURLToPath(import.meta.url)), '../src/lib/data/generated');
mkdirSync(out, { recursive: true });
writeFileSync(resolve(out, 'areas.json'), JSON.stringify(areas));
writeFileSync(resolve(out, 'shapes.json'), JSON.stringify(shapes));
writeFileSync(resolve(out, 'outlines.json'), JSON.stringify({ size: OUTLINE, paths: outlines }));
// ---------- The world for the browser to project itself ----------
// The Atlas's True size and Projections tools redraw the world as the learner drags it,
// which ready-made paths cannot do. They get the base map as it came (shared borders
// stored once, so it stays small), with the app's ids and the same territories cut out.
// Antarctica is kept: how a projection treats it is half of what there is to see.
const atlas = JSON.parse(readFileSync(require.resolve(`world-atlas/${BASE}`), 'utf8')) as Atlas;
const world = {
	type: 'Topology',
	transform: atlas.transform,
	arcs: atlas.arcs,
	objects: {
		countries: {
			type: 'GeometryCollection',
			geometries: carve(atlas, atlas.objects.countries.geometries as CountryGeometry[]).map(
				(g) => ({ type: g.type, arcs: g.arcs, id: slug(nameOf(g.properties.name)) })
			)
		}
	}
};
writeFileSync(resolve(out, 'world.json'), JSON.stringify(world));

// For the other build scripts (scripts/projection.ts); the browser never loads it.
writeFileSync(
	resolve(out, 'projection.json'),
	JSON.stringify({ scale: projection.scale(), translate: projection.translate() })
);
writeFileSync(
	resolve(out, 'meta.json'),
	JSON.stringify({ width, height, views, points, extras, extraNames: names })
);
console.log(
	`${Object.keys(shapes).length} shapes, ${width}x${height}, ${extras.length} without lessons (${extras.join(', ')})`
);
console.log(
	`${Object.keys(outlines).length} outlines, ${Math.round(JSON.stringify(outlines).length / 1024)} kB`
);
