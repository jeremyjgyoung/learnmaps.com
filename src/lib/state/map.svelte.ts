// What the one persistent map shows. Each page describes the map it wants with
// `setMap(...)` inside an `$effect`; MapView reads this and never knows about pages.

export type MapState = {
	/** 'world' or a continent id: where the map is zoomed. */
	view: string;
	/** Country drawn on its own, as a bare outline, in place of the map (the Shapes game). */
	shape: string | null;
	/** Country ids in play; everything else is dimmed and not clickable. null = all. */
	scope: readonly string[] | null;
	/** 'progress' tints countries by how well they are known; 'plain' gives nothing away. */
	colour: 'progress' | 'plain';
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
	/** Whether hovering or a screen reader may reveal names (off while being quizzed). */
	names: boolean;
	clickable: boolean;
	onpick: ((id: string) => void) | null;
};

const defaults: MapState = {
	view: 'world',
	shape: null,
	scope: null,
	colour: 'progress',
	selected: null,
	correct: null,
	wrong: null,
	pulse: null,
	focus: null,
	outline: [],
	labels: [],
	names: true,
	clickable: false,
	onpick: null
};

export const map = $state<MapState>({ ...defaults });

/** Replace the whole map description; anything not mentioned returns to its default. */
export function setMap(next: Partial<MapState>) {
	Object.assign(map, defaults, next);
}
