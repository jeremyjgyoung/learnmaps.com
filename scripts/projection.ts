// The map's projection, shared by the build scripts so that everything they draw (the
// countries, the capitals, the rivers) lands in the same place.
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { geoNaturalEarth1, type GeoProjection } from 'd3-geo';

export type Place = (lon: number, lat: number) => [x: number, y: number];

/**
 * Map position of a longitude/latitude. A longitude past 180° lands in the strip to the
 * right of the map, where the islands of Oceania east of the date line are drawn.
 */
export function placer(projection: GeoProjection): Place {
	return (lon, lat) => {
		if (lon <= 180) return projection([lon, lat])!;
		const [x, y] = projection([lon - 360, lat])!;
		return [x + projection([180, lat])![0] - projection([-180, lat])![0], y];
	};
}

const SAVED = resolve(
	dirname(fileURLToPath(import.meta.url)),
	'../src/lib/data/generated/projection.json'
);

/**
 * The projection `pnpm geo` fitted to the map, read back from where it saved it. Run
 * `pnpm geo` first: the other scripts draw on top of the map it makes.
 */
export function mapProjection(): { projection: GeoProjection; place: Place } {
	const { scale, translate } = JSON.parse(readFileSync(SAVED, 'utf8')) as {
		scale: number;
		translate: [number, number];
	};
	const projection = geoNaturalEarth1().scale(scale).translate(translate);
	return { projection, place: placer(projection) };
}
