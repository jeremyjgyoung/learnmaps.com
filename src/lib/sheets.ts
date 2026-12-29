// The maps the app can draw. The one map on the page (MapView) shows a sheet at a time:
// the world, or a land such as the United States. A sheet has its own units, its own
// places and its own drawing, fetched the first time it is shown.
import { COUNTRIES } from './data/countries.ts';
import { isLand, landOf } from './data/lands/index.ts';
import { HEIGHT, POINTS, VIEWS, WIDTH, type Box, type Point } from './geo.ts';
import { m } from './i18n/index.ts';
import { land, landFile } from './lands.ts';

/** "world", or a land's id: "usa". */
export type SheetId = string;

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

const WORLD: Sheet = {
	id: 'world',
	width: WIDTH,
	height: HEIGHT,
	views: VIEWS,
	points: POINTS,
	places: COUNTRIES.map((c) => c.id),
	// Read when the map is drawn, so that they are in the language of the page.
	get title() {
		return m.learn.map.world;
	},
	get one() {
		return m.learn.map.country;
	},
	shapes: () => import('./data/generated/shapes.json').then((m) => m.default),
	outlines: () => import('./data/generated/outlines.json').then((m) => m.default)
};

const made: Record<SheetId, Sheet> = { world: WORLD };

/** A sheet. A land's is there once the land is opened, which its pages wait for. */
export function sheetFor(id: SheetId): Sheet {
	if (made[id]) return made[id];
	const l = land(id);
	return (made[id] = {
		id,
		width: l.width,
		height: l.height,
		views: l.views,
		points: l.points,
		places: l.units.map((u) => u.id),
		// Read from the land each time: a sheet is made once, for the pages of every language.
		get title() {
			return l.title;
		},
		get one() {
			return l.one;
		},
		shapes: () => landFile(id, 'shapes'),
		outlines: () => landFile(id, 'outlines')
	});
}

export function isSheet(id: string): boolean {
	return id === 'world' || isLand(id);
}

/** The sheet a place is drawn on. */
export function sheetOf(id: string): SheetId {
	return id in POINTS ? 'world' : (landOf(id)?.id ?? 'world');
}
