// Moving a shape over the globe, for the Atlas's True size tool. Pure functions only.
import type { MultiPolygon, Polygon, Position } from 'geojson';
import type { Spot } from './geo.ts';

/** A spot as [longitude, latitude] in degrees, the order GeoJSON uses. */
export type LonLat = [number, number];

type Vec = [number, number, number];

const rad = (degrees: number) => (degrees * Math.PI) / 180;
const deg = (radians: number) => (radians * 180) / Math.PI;

function toVec([lon, lat]: Position): Vec {
	const l = rad(lon);
	const p = rad(lat);
	return [Math.cos(p) * Math.cos(l), Math.cos(p) * Math.sin(l), Math.sin(p)];
}

function toLonLat([x, y, z]: Vec): LonLat {
	return [deg(Math.atan2(y, x)), deg(Math.asin(Math.max(-1, Math.min(1, z))))];
}

// Turn about the axis through the poles: longitudes shift, latitudes stay.
function spin([x, y, z]: Vec, by: number): Vec {
	const c = Math.cos(by);
	const s = Math.sin(by);
	return [x * c - y * s, x * s + y * c, z];
}

// Turn about the axis through longitudes 90° east and west: the meridian at 0° slides
// south by `by`, so a spot on it at latitude `by` ends up on the equator.
function tilt([x, y, z]: Vec, by: number): Vec {
	const c = Math.cos(by);
	const s = Math.sin(by);
	return [x * c + z * s, y, -x * s + z * c];
}

/**
 * The turn of the globe that carries `from` to `to`, as a function on spots. The shape
 * is first brought to where the equator meets the meridian at 0°, then out to `to`, so
 * that north stays as near to up as it can. Every distance and angle on the ground is
 * kept: the shape is the same size wherever it goes, and only the map distorts it.
 */
export function carry(from: Spot, to: Spot): (spot: Position) => LonLat {
	const out = -rad(from.lon);
	const across = rad(from.lat) - rad(to.lat);
	const back = rad(to.lon);
	return (spot) => toLonLat(spin(tilt(spin(toVec(spot), out), across), back));
}

/** The same land with every point moved by `move`. */
export function moveLand<L extends Polygon | MultiPolygon>(
	land: L,
	move: (spot: Position) => Position
): L {
	const ring = (points: Position[]) => points.map(move);
	if (land.type === 'Polygon') return { ...land, coordinates: land.coordinates.map(ring) };
	return { ...land, coordinates: land.coordinates.map((poly) => poly.map(ring)) };
}

/**
 * How many times too big Mercator draws land at a latitude, by area. It is true on the
 * equator; at 60° it draws land four times too big, and at the poles without end.
 */
export function stretch(lat: number): number {
	return 1 / Math.cos(rad(lat)) ** 2;
}
