// Draws the map of one land once, at build time: its units as ready-made SVG paths, where
// each capital is, and each unit's outline for the Shapes game. Run with
// `pnpm land <id>` (`pnpm land mexico`). The browser never loads d3 or the raw map.
//
// The borders are Natural Earth's states and provinces (./land-shapes.ts). They are
// projected for the land (./lands/<id>.ts), joined into one drawing so that neighbours
// share their borders exactly, and then thinned: a sheet is about as heavy as the
// United States' (which is drawn from us-atlas by ./build-usa.ts and not by this script).
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { geoCentroid, geoContains, geoPath, geoStereographic } from 'd3-geo';
import { feature, neighbors } from 'topojson-client';
import { topology } from 'topojson-server';
import { presimplify, simplify } from 'topojson-simplify';
import type { GeometryObject, Objects, Topology } from 'topojson-specification';
import { km, landOf, onGlobe, outFolder } from './land-shapes.ts';
import { ringArea, ringsToPath, type Ring } from './rings.ts';

const WIDTH = 1000;
const PAD = 6;
// A piece of a unit smaller than this, in map units squared, is not drawn, unless it is
// all there is of the unit.
const MIN_PIECE = 1.2;
// How much detail is dropped: the area, in map units squared, of the smallest kink kept.
const TOLERANCE = 0.35;
// A capital further than this from its unit is a mistake in the table. Capitals on the
// coast can fall just off a simplified shoreline, so "inside" is not asked for.
const CAPITAL_WITHIN_KM = 15;

const id = process.argv[2];
if (!id) throw new Error('Which land? pnpm land <id>');
const { info, table, build } = await landOf(id);
const globe = await onGlobe(table, build);
const units = table.units;
const round = (n: number, digits = 1) => Number(n.toFixed(digits));

// ---------- The projection, fitted to the sheet ----------
const insetOf = (code: string) => build.insets?.find((inset) => inset.units.includes(code));
const fitted: GeoJSON.GeometryCollection = {
	type: 'GeometryCollection',
	geometries: units.filter((u) => !insetOf(u.code)).map((u) => globe.get(u.code)!.shape)
};
const projection = build.projection().fitWidth(WIDTH - PAD * 2, fitted);
const [tx, ty] = projection.translate();
projection.translate([tx + PAD, ty + PAD]);
let height = Math.ceil(geoPath(projection).bounds(fitted)[1][1] + PAD);

/** Where a spot on the globe is on the sheet, for a unit: an inset is moved from its place. */
function placer(code: string) {
	const [dx, dy] = insetOf(code)?.move ?? [0, 0];
	return (spot: [number, number]): [number, number] => {
		const at = projection(spot);
		if (!at) throw new Error(`${code}: a point is off the map`);
		return [at[0] + dx, at[1] + dy];
	};
}

// ---------- One drawing with shared borders, then less detail ----------
const flat: Record<string, GeoJSON.MultiPolygon> = {};
for (const unit of units) {
	const place = placer(unit.code);
	flat[unit.code] = {
		type: 'MultiPolygon',
		coordinates: globe
			.get(unit.code)!
			.shape.coordinates.map((polygon) =>
				polygon.map((ring) => ring.map((spot) => place(spot as [number, number])))
			)
	};
}
// An inset put under the rest makes the sheet as much taller.
for (const unit of units) {
	if (!insetOf(unit.code)) continue;
	const bottom = geoPath(null).bounds(flat[unit.code])[1][1];
	height = Math.max(height, Math.ceil(bottom + PAD));
}
const drawing = simplify(
	presimplify(topology(flat, 1e5) as unknown as Topology<Objects<object>>),
	build.smooth ?? TOLERANCE
);
const geometries = units.map((u) => drawing.objects[u.code] as GeometryObject);
const adjacency = neighbors(geometries);
const plain = geoPath(null);
const path = geoPath(null).digits(1);
const areaOf = (ring: GeoJSON.Position[]) =>
	Math.abs(plain.area({ type: 'Polygon', coordinates: [ring] }));

const shapes: Record<string, string> = {};
const points: Record<
	string,
	{ x: number; y: number; a: number; lat: number; lon: number; nb: string[] }
> = {};
const bounds: Record<string, [[number, number], [number, number]]> = {};

units.forEach((unit, i) => {
	const drawn = (feature(drawing, geometries[i]) as GeoJSON.Feature).geometry as
		GeoJSON.MultiPolygon | GeoJSON.Polygon;
	const all = (drawn.type === 'Polygon' ? [drawn.coordinates] : drawn.coordinates).filter(
		(polygon) => polygon[0].length >= 4
	);
	// The name goes on the largest piece.
	const biggest = all.reduce((a, b) => (areaOf(b[0]) > areaOf(a[0]) ? b : a));
	const shape: GeoJSON.MultiPolygon = {
		type: 'MultiPolygon',
		coordinates: all.filter((p) => p === biggest || areaOf(p[0]) >= MIN_PIECE)
	};
	const [x, y] = plain.centroid({ type: 'Polygon', coordinates: biggest });
	const [lon, lat] = geoCentroid(globe.get(unit.code)!.main);
	shapes[unit.id] = path(shape) ?? '';
	bounds[unit.id] = plain.bounds(shape);
	points[unit.id] = {
		x: round(x),
		y: round(y),
		a: round(plain.area(shape)),
		lat: round(lat),
		lon: round(lon),
		nb: [...new Set(adjacency[i].map((j: number) => units[j].id))].sort()
	};
});

// The whole land, and the window each region's round zooms to: its units' own edges.
const views: Record<string, [number, number, number, number]> = {
	[info.id]: [0, 0, WIDTH, height]
};
for (const region of table.regions) {
	const boxes = units.filter((u) => u.region === region.id).map((u) => bounds[u.id]);
	if (!boxes.length) throw new Error(`${region.name} has no units`);
	const x0 = Math.min(...boxes.map((b) => b[0][0]));
	const y0 = Math.min(...boxes.map((b) => b[0][1]));
	const x1 = Math.max(...boxes.map((b) => b[1][0]));
	const y1 = Math.max(...boxes.map((b) => b[1][1]));
	views[region.id] = [round(x0), round(y0), round(x1 - x0), round(y1 - y0)];
}

// ---------- Capitals ----------
const capitals: Record<
	string,
	{ name: string; x: number; y: number; lat: number; lon: number; k: number }
> = {};
const astray: string[] = [];
for (const unit of units) {
	if (unit.capital === null) continue;
	const spot = build.capitals[unit.code];
	if (!spot) throw new Error(`No place given for ${unit.capital}, ${unit.name}`);
	const [lon, lat] = spot;
	const { shape } = globe.get(unit.code)!;
	let off = 0;
	if (!geoContains(shape, spot)) {
		off = Infinity;
		for (const polygon of shape.coordinates)
			for (const corner of polygon[0]) off = Math.min(off, km(spot, corner as [number, number]));
	}
	if (off > CAPITAL_WITHIN_KM)
		astray.push(`${unit.capital} is ${Math.round(off)} km outside ${unit.name}`);
	const place = placer(unit.code);
	const at = place(spot);
	// Kilometres to one map unit here: it is not the same all over a projected sheet.
	const step = 0.2;
	const across = place([lon + step, lat]);
	const up = place([lon, lat + step]);
	const k =
		(km(spot, [lon + step, lat]) / Math.hypot(across[0] - at[0], across[1] - at[1]) +
			km(spot, [lon, lat + step]) / Math.hypot(up[0] - at[0], up[1] - at[1])) /
		2;
	capitals[unit.id] = {
		name: unit.capital,
		x: round(at[0]),
		y: round(at[1]),
		lat: round(lat, 2),
		lon: round(lon, 2),
		k: round(k)
	};
}
if (astray.length) throw new Error(`Capitals not in their units:\n${astray.join('\n')}`);
const spare = Object.keys(build.capitals).filter(
	(code) => !units.some((u) => u.code === code && u.capital !== null)
);
if (spare.length)
	throw new Error(`A place is given for a capital no unit has: ${spare.join(', ')}`);

// ---------- Outlines for the Shapes game ----------
// Each unit on its own, turned to face the viewer and scaled to fill a square, as the
// countries' outlines are (scripts/build-map.ts).
const OUTLINE = 1000;
const OUTLINE_MARGIN = 40;
const OUTLINE_TOLERANCE = 2;
const MIN_RING = 6;

function outline(shape: GeoJSON.MultiPolygon): string {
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
		OUTLINE_TOLERANCE
	);
}

const outlines: Record<string, string> = {};
for (const unit of units) outlines[unit.id] = outline(globe.get(unit.code)!.shape);

// ---------- Written out ----------
const out = outFolder(id);
const write = (file: string, value: unknown) =>
	writeFileSync(resolve(out, file), JSON.stringify(value));
write('meta.json', { width: WIDTH, height, views, points, extras: [], extraNames: {} });
write('shapes.json', shapes);
write('capitals.json', capitals);
write('outlines.json', { size: OUTLINE, paths: outlines });

const kB = (value: unknown) => `${Math.round(JSON.stringify(value).length / 1024)} kB`;
const smallest = units
	.map((u) => ({ name: u.name, a: points[u.id].a }))
	.sort((a, b) => a.a - b.a)
	.slice(0, 5);
console.log(
	`${units.length} shapes (${kB(shapes)}), ${WIDTH}x${height}, ${Object.keys(capitals).length} capitals, ${units.length} outlines (${kB(outlines)})`
);
console.log(`Smallest on the sheet: ${smallest.map((s) => `${s.name} ${s.a}`).join(', ')}`);
