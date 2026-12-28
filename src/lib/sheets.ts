// The maps the app can draw. The one map on the page (MapView) shows a sheet at a time:
// the world, or the United States. A sheet has its own units, its own places and its
// own drawing, fetched the first time it is shown.
import { COUNTRIES } from './data/countries.ts';
import { STATES, USA } from './data/states.ts';
import {
	HEIGHT,
	POINTS,
	USA_HEIGHT,
	USA_POINTS,
	USA_VIEWS,
	USA_WIDTH,
	VIEWS,
	WIDTH,
	type Box,
	type Point
} from './geo.ts';

export type SheetId = 'world' | 'usa';

export type Outlines = { size: number; paths: Record<string, string> };

export type Sheet = {
	/** Also the name of the view that shows the whole sheet. */
	id: SheetId;
	width: number;
	height: number;
	/** The windows the map can zoom to: continents, or regions of the country. */
	views: Record<string, Box>;
	/** Where each place drawn on the sheet is. */
	points: Record<string, Point>;
	/** The places with a lesson. Anything else drawn on the sheet is greyed out. */
	places: readonly string[];
	/** What a screen reader calls the map, and one of its places. */
	title: string;
	one: string;
	/** Every place as an SVG path. */
	shapes: () => Promise<Record<string, string>>;
	/** Each place drawn on its own, for the games that show a bare outline. */
	outlines: () => Promise<Outlines>;
};

export const SHEETS: Record<SheetId, Sheet> = {
	world: {
		id: 'world',
		width: WIDTH,
		height: HEIGHT,
		views: VIEWS,
		points: POINTS,
		places: COUNTRIES.map((c) => c.id),
		title: 'World map',
		one: 'country',
		shapes: () => import('./data/generated/shapes.json').then((m) => m.default),
		outlines: () => import('./data/generated/outlines.json').then((m) => m.default)
	},
	usa: {
		id: USA,
		width: USA_WIDTH,
		height: USA_HEIGHT,
		views: USA_VIEWS,
		points: USA_POINTS,
		places: STATES.map((s) => s.id),
		title: 'Map of the United States',
		one: 'state',
		shapes: () => import('./data/generated/usa-shapes.json').then((m) => m.default),
		outlines: () => import('./data/generated/usa-outlines.json').then((m) => m.default)
	}
};

/** The sheet a place is drawn on. */
export function sheetOf(id: string): SheetId {
	return id in USA_POINTS ? 'usa' : 'world';
}
