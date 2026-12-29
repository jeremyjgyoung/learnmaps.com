import type { Snippet } from 'svelte';

// What the one persistent map shows. Each page describes the map it wants with
// `setMap(...)` inside an `$effect`; MapView reads this and never knows about pages.

/** A data layer: every country drawn in one of five shades, by a figure. */
export type Shade = {
	/** Heading of the key under the map, e.g. "years". */
	title: string;
	/** What each shade stands for, lightest first. Empty for a shade that is not used. */
	key: readonly string[];
	/** A country's shade, 0 (lightest) to 4, or null when it has no figure. */
	shadeOf: (id: string) => number | null;
	/** A country's figure as written beside its name: "84.7 years". Null when it has none. */
	textOf: (id: string) => string | null;
	/**
	 * Leave a place with no shade as plain land instead of hatching it as "no figure":
	 * for a game that shades only the places guessed so far.
	 */
	bare?: boolean;
};

/**
 * Something drawn on the map besides the countries: a capital, a river, a sea. In map
 * units. A point is a dot; a line or an area is drawn from `d`, and `x`, `y` is where its
 * name goes.
 */
export type Feature = {
	id: string;
	kind: 'point' | 'line' | 'area';
	x: number;
	y: number;
	/** The drawing of a line or an area, as an SVG path. */
	d?: string;
	/** Written beside it, when it is to be named. */
	label?: string;
	/**
	 * How it is drawn. 'pin' is a spot the learner put down. The physical kinds ('river',
	 * 'sea' and so on) get colours of their own; 'lit', 'right' and 'wrong' stand out.
	 */
	tone?: 'pin' | 'lit' | 'right' | 'wrong';
	/** A lit line or area beats, to be found at a glance: the one a question is about. */
	beat?: boolean;
	look?: 'river' | 'lake' | 'range' | 'desert' | 'sea' | 'ocean';
};

export type MapState = {
	/**
	 * Which map is drawn: the world, or a land such as the United States with its 50
	 * states. Each is a sheet of its own (sheets.ts), and every id below is a place on
	 * that sheet.
	 */
	sheet: string;
	/** Where the map is zoomed: the sheet's own id for all of it, or a continent or region. */
	view: string;
	/** Country drawn on its own, as a bare outline, in place of the map (the Shapes game). */
	shape: string | null;
	/**
	 * A drawing of the page's own, shown in place of the map: a jigsaw board, a globe.
	 * The page declares it as a snippet, so it stays part of the page and reads its state.
	 */
	stage: Snippet | null;
	/** Country ids in play; everything else is dimmed and not clickable. null = all. */
	scope: readonly string[] | null;
	/** 'progress' tints countries by how well they are known; 'plain' gives nothing away. */
	colour: 'progress' | 'plain';
	/** Data layer to shade the map by (the Atlas). It takes the place of `colour` and of the accent fill. */
	shade: Shade | null;
	/** Whether the key says what the shades stand for (off while a game asks which figure it is). */
	key: boolean;
	/**
	 * Redraw each country bigger or smaller about its own middle: 1 leaves it as it is,
	 * 0.5 halves its width. For a map where area stands for something else (a cartogram).
	 */
	resize: ((id: string) => number) | null;
	/** Country shown in the accent colour. */
	selected: string | null;
	correct: string | null;
	wrong: string | null;
	/** Country whose outline pulses (the "here it is" hint). */
	pulse: string | null;
	/** Country the page is about. If it is a speck in `view`, the map moves in closer to it. */
	focus: string | null;
	/** Countries drawn with a darker outline. */
	outline: readonly string[];
	/** Countries whose name is written on the map. */
	labels: readonly string[];
	/** Things drawn on top of the countries, such as capital cities. */
	features: readonly Feature[];
	/** Whether hovering or a screen reader may reveal names (off while being quizzed). */
	names: boolean;
	/**
	 * Countries whose name may be revealed whatever `names` says, and whether or not they
	 * can be clicked: the ones a game has already had named.
	 */
	named: readonly string[];
	clickable: boolean;
	onpick: ((id: string) => void) | null;
	/**
	 * Take a click as a spot on the map rather than as a country: where it landed, in map
	 * units. Used in place of `onpick` when set (pinning a capital).
	 */
	onpoint: ((x: number, y: number) => void) | null;
	/** Take a click on a line or an area among the features (a river, a sea) as a pick. */
	onfeature: ((id: string) => void) | null;
};

const defaults: MapState = {
	sheet: 'world',
	view: 'world',
	shape: null,
	stage: null,
	scope: null,
	colour: 'progress',
	shade: null,
	key: true,
	resize: null,
	selected: null,
	correct: null,
	wrong: null,
	pulse: null,
	focus: null,
	outline: [],
	labels: [],
	features: [],
	names: true,
	named: [],
	clickable: false,
	onpick: null,
	onpoint: null,
	onfeature: null
};

export const map = $state<MapState>({ ...defaults });

/** Replace the whole map description; anything not mentioned returns to its default. */
export function setMap(next: Partial<MapState>) {
	Object.assign(map, defaults, next);
}
