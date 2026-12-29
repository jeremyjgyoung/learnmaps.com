// Typed access to the small, always-loaded half of the generated map data.
// The country outlines themselves (shapes.json) are loaded lazily by MapView.
import { COUNTRY } from './data/countries.ts';
import { called, type Physical } from './data/physical.ts';
import meta from './data/generated/meta.json';
import { lang, m, type Messages } from '#lib/i18n/index.ts';
import { own } from '#lib/i18n/overlay.ts';
import { landHolding, unitOf } from './lands.ts';

export type Box = [x: number, y: number, width: number, height: number];
export type Point = { x: number; y: number; a: number; lat: number; lon: number; nb: string[] };

export const WIDTH: number = meta.width;
export const HEIGHT: number = meta.height;
export const POINTS = meta.points as Record<string, Point>;
export const VIEWS = meta.views as unknown as Record<string, Box>;
/** Shapes on the map that have no lesson (territories and disputed areas). */
export const EXTRAS: readonly string[] = meta.extras;

// A land (the United States, Mexico) is a sheet of its own, in its own units (see
// sheets.ts). A unit's id starts with its land's prefix ("us-"), so a state and a
// country never share one. What is known of a unit is known once its land is opened
// (lands.ts): the pages that name a unit have waited for that.
const extraNames: Record<string, string> = meta.extraNames;

/** Where a place is on its own sheet, whichever sheet that is. */
export function pointOf(id: string): Point | undefined {
	return POINTS[id] ?? landHolding(id)?.points[id];
}

export function nameOf(id: string): string {
	return (
		COUNTRY[id]?.name ?? unitOf(id)?.name ?? extraNames[id] ?? landHolding(id)?.extraNames[id] ?? id
	);
}

// The places whose name takes "the" in an English sentence.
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

/**
 * The name as it reads in a sentence: in English "the Netherlands", but "Japan". The
 * article is English grammar. Another language gives the names that a sentence takes in
 * another form ("la France") in its own words, and for the rest it is the plain name.
 */
export function nameInSentence(id: string): string {
	const given = own(COUNTRY[id] ? 'countries' : 'units', id, 'inSentence');
	if (given) return given;
	const the = lang().code === 'en' && (THE.has(id) || unitOf(id)?.the);
	return the ? `the ${nameOf(id)}` : nameOf(id);
}

/** A river, sea or range as it reads in a sentence: "the Nile", but "Lake Victoria". */
export function featureInSentence(feature: Physical): string {
	const given = own('features', feature.id, 'inSentence');
	if (given) return given;
	return lang().code === 'en' ? called(feature) : feature.name;
}

/** The part of its sheet a place is taught with: a country's continent, a state's region. */
export function groupOf(id: string): string {
	return COUNTRY[id]?.continent ?? unitOf(id)?.region ?? '';
}

/** The capital as it is written: a country's or a state's. */
export function capitalOf(id: string): string {
	return COUNTRY[id]?.capital ?? unitOf(id)?.capital ?? '';
}

export function neighboursOf(id: string): readonly string[] {
	return pointOf(id)?.nb ?? [];
}

/** "10.7°S 53.2°W" for the place's main landmass. */
export function coordsOf(id: string): string {
	const p = pointOf(id);
	return p ? m.atlas.numbers.coords(p.lat, p.lon) : '';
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

/** A compass point: its name in the language of the page, and an arrow that points that way. */
export type Heading = { name: string; arrow: string };

// Clockwise from north. The names are in the messages, by these ids.
const HEADINGS: readonly { id: keyof Messages['atlas']['compass']; arrow: string }[] = [
	{ id: 'north', arrow: '↑' },
	{ id: 'northEast', arrow: '↗' },
	{ id: 'east', arrow: '→' },
	{ id: 'southEast', arrow: '↘' },
	{ id: 'south', arrow: '↓' },
	{ id: 'southWest', arrow: '↙' },
	{ id: 'west', arrow: '←' },
	{ id: 'northWest', arrow: '↖' }
];

/** The nearest of the eight compass points to a bearing. */
export function compass(degrees: number): Heading {
	const { id, arrow } = HEADINGS[Math.round((((degrees % 360) + 360) % 360) / 45) % 8];
	return { name: m.atlas.compass[id], arrow };
}
