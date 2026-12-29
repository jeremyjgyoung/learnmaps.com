// A land is a country with a map of its own: its states, provinces or prefectures drawn
// on a sheet apart from the world's, with a lesson and games about them. These are the
// shapes of what a land's files hold.
// Keep this file free of imports, bar types: the build scripts load it directly with Node.

import type { GroupId, Measure } from '../layers.ts';
import type { SourceId } from '../sources.ts';

/** A part of a land its units are taught by: the Midwest, the Northeast. */
export type Region = { id: string; name: string };

/** One state, province or prefecture. */
export type Unit = {
	/** "us-new-york". The land's prefix keeps Georgia the state apart from the country. */
	id: string;
	name: string;
	/** Its name takes "the" in a sentence: the Northwest Territories. */
	the?: true;
	/** Its name is of more than one: the Canary Islands go here. */
	plural?: true;
	/** The short code it goes by: "NY". */
	code: string;
	region: string;
	/** Its capital. Null when it has none worth naming, as a city that is its own. */
	capital: string | null;
	/**
	 * Whether "name the capital" asks about it. Not when the capital has the unit's own
	 * name, or is shared, or is one of two: the answer would be given away, or unfair.
	 */
	askCapital: boolean;
	/** Its biggest city. */
	city?: string;
	/** Its highest point, and how high that is in metres. */
	peak?: string;
	height?: number;
	/** The year it joined, and its place in the order of joining. */
	joined?: number;
	order?: number;
	/** What it is, when the land has more than one kind: "Territory". */
	kind?: string;
	/** The language it speaks beside the land's own. */
	languages?: string;
	/** Other names a typed answer may give it: "CDMX". Its code always counts. */
	also?: readonly string[];
	/** Something the card should say about its capital: a second seat, a winter one. */
	note?: string;
	/** Whether the Shapes and Jigsaw games use it. Not a speck, or scattered enclaves. */
	shapes: boolean;
	jigsaw: boolean;
};

/** A figure of a land's units, with who gathered it. */
export type LandLayer = Measure & {
	/** Who gathered the figures and what they call them. */
	cite: string;
	/** The works the figures come from (../sources.ts), the main one first. */
	sources: readonly SourceId[];
	/** The units the source has no figure for, by their codes. Every other unit has one. */
	gaps?: readonly string[];
};

/** One game about a land's units, as the lists of games show it. */
export type LandGame = { name: string; blurb: string };

/** The kinds of game a land can have. A land has only the ones that suit it. */
export const GAME_KINDS = ['states', 'capitals', 'shapes', 'jigsaw'] as const;
export type GameKind = (typeof GAME_KINDS)[number];

/** The last part of each game's address: /usa/quiz, /usa/capitals. */
export const GAME_PAGE = {
	states: 'quiz',
	capitals: 'capitals',
	shapes: 'shapes',
	jigsaw: 'jigsaw'
} as const satisfies Record<GameKind, string>;

/**
 * What every page knows about a land without fetching it: enough to list it, link to it
 * and name its games. The rest (./usa.ts and its like) is fetched when the land is opened.
 */
export type LandInfo = {
	/** "usa": the land's address, the name of its sheet and of the sheet's widest view. */
	id: string;
	/** Starts the id of each of its units: "us". */
	prefix: string;
	/** The country it is, on the world's map. */
	country: string;
	/** "United States", and as it reads in a sentence: "the United States". */
	name: string;
	the: string;
	/** What a unit is called: "state", "states". */
	one: string;
	many: string;
	/** How many units it teaches. */
	count: number;
	/** What a screen reader calls its map. */
	title: string;
	/** Under its name in a list of lands: "Its 50 states and their capitals". */
	tagline: string;
	/** Its games. The first is always there; the others only where they make sense. */
	games: { states: LandGame } & Partial<Record<GameKind, LandGame>>;
};

/** The facts a land's lesson teaches, and the figures its map can show. */
export type LandTable = {
	id: string;
	/** In teaching order. Empty when the land is taught as one piece. */
	regions: readonly Region[];
	/** In teaching order. */
	units: readonly Unit[];
	/** A unit's name, for the games' examples: "Find Ohio". */
	example: string;
	/** A pin this many kilometres from a capital counts as right: less in a small land. */
	pinWithin: number;
	/** What a unit's region is called on its card: "Region". */
	regionLabel: string;
	/** What the year a unit joined is called: "Became a state". */
	joinedLabel?: string;
	/**
	 * Who the figures are from, to end "The latest figures, 2020 to 2026, from …". A land
	 * with no figures has none of the three that tell of them: this, how they were got and
	 * the terms they come under.
	 */
	figuresFrom?: string;
	/**
	 * For the Sources page: the heading over the land's figures, how they were got (to
	 * follow "All 19 "), the terms they come under, and what Learn Maps did to them. A
	 * land with no figures says why under the same heading.
	 */
	figuresTitle: string;
	figuresIntro?: string;
	figuresLicence?: string;
	figuresNote: string;
	/**
	 * The kinds of figure, in the order a card lists them, and the figures. Both empty for
	 * a land whose statistics office publishes nothing a build can read: its card and its
	 * page then say nothing of figures.
	 */
	groups: readonly { id: GroupId; name: string }[];
	layers: readonly LandLayer[];
};
