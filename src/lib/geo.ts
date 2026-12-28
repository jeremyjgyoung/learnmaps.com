// Typed access to the small, always-loaded half of the generated map data.
// The country outlines themselves (shapes.json) are loaded lazily by MapView.
import { COUNTRY } from './data/countries.ts';
import meta from './data/generated/meta.json';
import usa from './data/generated/usa.json';
import { STATE } from './data/states.ts';

export type Box = [x: number, y: number, width: number, height: number];
export type Point = { x: number; y: number; a: number; lat: number; lon: number; nb: string[] };

export const WIDTH: number = meta.width;
export const HEIGHT: number = meta.height;
export const POINTS = meta.points as Record<string, Point>;
export const VIEWS = meta.views as unknown as Record<string, Box>;
/** Shapes on the map that have no lesson (territories and disputed areas). */
export const EXTRAS: readonly string[] = meta.extras;

// The map of the United States is a sheet of its own, in its own units (see sheets.ts).
// A state's id starts with "us-", so a state and a country never share one.
export const USA_WIDTH: number = usa.width;
export const USA_HEIGHT: number = usa.height;
export const USA_POINTS = usa.points as Record<string, Point>;
export const USA_VIEWS = usa.views as unknown as Record<string, Box>;

const extraNames: Record<string, string> = { ...meta.extraNames, ...usa.extraNames };

/** Where a place is on its own sheet, whichever sheet that is. */
export function pointOf(id: string): Point | undefined {
	return POINTS[id] ?? USA_POINTS[id];
}

export function nameOf(id: string): string {
	return COUNTRY[id]?.name ?? STATE[id]?.name ?? extraNames[id] ?? id;
}

// The places whose name takes "the" in a sentence.
const THE: ReadonlySet<string> = new Set([
	'bahamas',
	'british-virgin-islands',
	'cayman-islands',
	'central-african-republic',
	'comoros',
	'cook-islands',
	'dominican-republic',
	'dr-congo',
	'falkland-islands',
	'faroe-islands',
	'gambia',
	'isle-of-man',
	'maldives',
	'marshall-islands',
	'netherlands',
	'northern-mariana-islands',
	'philippines',
	'pitcairn-islands',
	'republic-of-the-congo',
	'seychelles',
	'solomon-islands',
	'turks-and-caicos-islands',
	'u-s-virgin-islands',
	'united-arab-emirates',
	'united-kingdom',
	'united-states'
]);

/** The name as it reads in a sentence: "the Netherlands", but "Japan". */
export function nameInSentence(id: string): string {
	return THE.has(id) ? `the ${nameOf(id)}` : nameOf(id);
}

/** The part of its sheet a place is taught with: a country's continent, a state's region. */
export function groupOf(id: string): string {
	return COUNTRY[id]?.continent ?? STATE[id]?.region ?? '';
}

/** The capital as it is written: a country's or a state's. */
export function capitalOf(id: string): string {
	return COUNTRY[id]?.capital ?? STATE[id]?.capital ?? '';
}

export function neighboursOf(id: string): readonly string[] {
	return pointOf(id)?.nb ?? [];
}

/** "10.7°S 53.2°W" for the place's main landmass. */
export function coordsOf(id: string): string {
	const p = pointOf(id);
	if (!p) return '';
	const part = (v: number, pos: string, neg: string) =>
		`${Math.abs(v).toFixed(1)}°${v >= 0 ? pos : neg}`;
	return `${part(p.lat, 'N', 'S')} ${part(p.lon, 'E', 'W')}`;
}

/** A spot on the globe, in degrees. */
export type Spot = { lat: number; lon: number };

const EARTH_KM = 6371;
const rad = (degrees: number) => (degrees * Math.PI) / 180;

/** How far apart two spots are over the ground, in kilometres. */
export function distanceKm(a: Spot, b: Spot): number {
	const dLat = rad(b.lat - a.lat);
	const dLon = rad(b.lon - a.lon);
	const h =
		Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
	return 2 * EARTH_KM * Math.asin(Math.min(1, Math.sqrt(h)));
}

/**
 * The way `b` lies from `a` on the map as drawn, in degrees clockwise from up. Taken
 * from the map and not from the globe on purpose: a learner told to "go east" looks to
 * the right, and the islands drawn past the map's right-hand edge are to the right.
 */
export function directionOnMap(a: { x: number; y: number }, b: { x: number; y: number }): number {
	const degrees = (Math.atan2(b.x - a.x, a.y - b.y) * 180) / Math.PI;
	return (degrees + 360) % 360;
}

export type Heading = { name: string; arrow: string };

const HEADINGS: readonly Heading[] = [
	{ name: 'north', arrow: '↑' },
	{ name: 'north-east', arrow: '↗' },
	{ name: 'east', arrow: '→' },
	{ name: 'south-east', arrow: '↘' },
	{ name: 'south', arrow: '↓' },
	{ name: 'south-west', arrow: '↙' },
	{ name: 'west', arrow: '←' },
	{ name: 'north-west', arrow: '↖' }
];

/** The nearest of the eight compass points to a bearing. */
export function compass(degrees: number): Heading {
	return HEADINGS[Math.round((((degrees % 360) + 360) % 360) / 45) % 8];
}
