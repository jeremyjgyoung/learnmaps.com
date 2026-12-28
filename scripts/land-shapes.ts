// The units of a land on the globe, read from Natural Earth's states and provinces
// (1:10m, public domain). Shared by the script that draws a land's map and the one that
// fetches its figures, which measures each unit's area on the same borders.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { geoArea, geoCentroid, geoDistance } from 'd3-geo';
import { merge } from 'topojson-client';
import { topology } from 'topojson-server';
import type { MultiPolygon, Objects, Polygon, Topology } from 'topojson-specification';
import { LAND } from '../src/lib/data/lands/index.ts';
import type { LandTable } from '../src/lib/data/lands/types.ts';
import { bytes } from './fetching.ts';
import type { LandBuild, NaturalEarth, OnGlobe } from './lands/types.ts';

// One edition, named, so that a new one changes the maps only when it is asked for.
const EDITION = 'v5.1.2';
const FILE = 'ne_10m_admin_1_states_provinces.geojson';
const URL = `https://raw.githubusercontent.com/nvkelso/natural-earth-vector/${EDITION}/geojson/${FILE}`;

export const EARTH_KM = 6371;
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

export const km = (a: [number, number], b: [number, number]) => geoDistance(a, b) * EARTH_KM;

type Shape = GeoJSON.Polygon | GeoJSON.MultiPolygon;
const polygonsOf = (shape: Shape | null): GeoJSON.Position[][][] =>
	!shape ? [] : shape.type === 'Polygon' ? [shape.coordinates] : shape.coordinates;

/**
 * Several shapes that share borders, as one: the provinces of a region. Corners the
 * shapes share are the same numbers in Natural Earth, so the borders between them drop
 * out exactly.
 */
function joined(polygons: GeoJSON.Position[][][]): GeoJSON.Position[][][] {
	const whole: GeoJSON.MultiPolygon = { type: 'MultiPolygon', coordinates: polygons };
	const drawing = topology({ whole }) as unknown as Topology<Objects<object>>;
	const one = merge(drawing, [drawing.objects.whole as Polygon | MultiPolygon]);
	// A ring wound the wrong way is the rest of the globe to d3.
	return one.coordinates.map((rings) =>
		geoArea({ type: 'Polygon', coordinates: rings }) > 2 * Math.PI
			? rings.map((ring) => [...ring].reverse())
			: rings
	);
}

/** The whole file: fetched once, then kept in a folder git does not track. */
async function naturalEarth(): Promise<GeoJSON.Feature<Shape | null, NaturalEarth>[]> {
	const kept = resolve(root, '.cache', FILE);
	if (!existsSync(kept)) {
		mkdirSync(dirname(kept), { recursive: true });
		writeFileSync(kept, await bytes(URL));
	}
	const all = JSON.parse(readFileSync(kept, 'utf8')) as GeoJSON.FeatureCollection<
		Shape | null,
		NaturalEarth
	>;
	return all.features;
}

/** A land's table and what the build scripts know of it beside. */
export async function landOf(id: string) {
	const info = LAND[id];
	if (!info) throw new Error(`No land ${id}`);
	const { TABLE } = (await import(`../src/lib/data/lands/${id}.ts`)) as { TABLE: LandTable };
	const { BUILD } = (await import(`./lands/${id}.ts`)) as { BUILD: LandBuild };
	return { info, table: TABLE, build: BUILD };
}

/**
 * Each unit on the globe, by its code. Every unit of the table must have a shape and
 * every shape a unit (or be left off on purpose): a mismatch stops the build.
 */
export async function onGlobe(table: LandTable, build: LandBuild): Promise<Map<string, OnGlobe>> {
	const codes = new Set(table.units.map((u) => u.code));
	const pieces = new Map<string, GeoJSON.Position[][][]>();
	const stray: string[] = [];
	for (const { properties, geometry } of await naturalEarth()) {
		if (!build.countries.includes(properties.iso_a2)) continue;
		const code = build.unitOf(properties);
		if (code === null) continue;
		if (!codes.has(code)) {
			stray.push(`${properties.name} [${properties.iso_3166_2}]`);
			continue;
		}
		pieces.set(code, [...(pieces.get(code) ?? []), ...polygonsOf(geometry)]);
	}
	const missing = table.units.filter((u) => !pieces.has(u.code)).map((u) => u.name);
	if (missing.length) throw new Error(`No shape for: ${missing.join(', ')}`);
	if (stray.length) throw new Error(`Shapes that are no unit's: ${stray.join(', ')}`);

	const found = new Map<string, OnGlobe>();
	for (const [code, every] of pieces) {
		const all = build.merged ? joined(every) : every;
		const polygons = all.map((coordinates): GeoJSON.Polygon => ({ type: 'Polygon', coordinates }));
		const main = polygons.reduce((a, b) => (geoArea(b) > geoArea(a) ? b : a));
		// A far-off island would shrink everything else on the sheet, so it is left off.
		const corners = main.coordinates[0].filter((_, i) => i % 5 === 0) as [number, number][];
		const kept = polygons.filter((p) => {
			if (p === main) return true;
			const centre = geoCentroid(p);
			return Math.min(...corners.map((corner) => km(centre, corner))) <= build.far;
		});
		found.set(code, {
			main,
			shape: { type: 'MultiPolygon', coordinates: kept.map((p) => p.coordinates) }
		});
	}
	return found;
}

/** Where a land's generated files go. */
export function outFolder(id: string): string {
	const out = resolve(root, 'src/lib/data/generated/lands', id);
	mkdirSync(out, { recursive: true });
	return out;
}
