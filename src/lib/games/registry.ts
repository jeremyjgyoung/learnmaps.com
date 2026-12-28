// Every game. The Play page, each game's setup and the daily challenge all read this
// list, so a new game is added here and nowhere else. The daily challenge takes its turn
// through the list in this order: add to the end, and leave the order alone.
//
// The games about a land's units (the states of the United States) are not written out
// here: each land names its own (data/lands/index.ts) and LAND_GAMES gathers them.
import { gamesOf, LANDS } from '../data/lands/index.ts';
import type { GameKind } from '../data/lands/types.ts';

/** What the games test, in the order the Play page lists the groups. */
export const GAME_GROUPS = [
	{ id: 'places', name: 'Where places are' },
	{ id: 'looks', name: 'Shapes and flags' },
	{ id: 'capitals', name: 'Capitals' },
	{ id: 'figures', name: 'Facts and figures' },
	{ id: 'lands', name: 'One country, closer in' }
] as const;

export type GameGroupId = (typeof GAME_GROUPS)[number]['id'];

export type Game = {
	id: string;
	name: string;
	/** What it tests: the group the Play page lists it under. */
	group: GameGroupId;
	/** What you do, short enough for one line of the Play page's list. */
	blurb: string;
	/** Where the game lives. */
	path: string;
	/** Whether it can be the game of the day. */
	daily: boolean;
	/** The land it is about, for a game about one land's units: "United States". */
	land?: string;
};

export const GAMES = [
	{
		id: 'quiz',
		name: 'Quiz',
		group: 'places',
		blurb: 'Find a country, or name the one lit up.',
		path: '/quiz',
		daily: false
	},
	{
		id: 'shapes',
		name: 'Shapes',
		group: 'looks',
		blurb: 'Name a country from its bare outline.',
		path: '/shapes',
		daily: false
	},
	{
		id: 'higher-or-lower',
		name: 'Higher or lower',
		group: 'figures',
		blurb: 'Two places, one figure. Which has more?',
		path: '/play/higher-or-lower',
		daily: true
	},
	{
		id: 'which-figure',
		name: 'Which figure?',
		group: 'figures',
		blurb: 'The map is shaded by a figure. Which one?',
		path: '/play/which-figure',
		daily: true
	},
	{
		id: 'hot-and-cold',
		name: 'Hot and cold',
		group: 'places',
		blurb: 'Guess the place from how far off you are.',
		path: '/play/hot-and-cold',
		daily: true
	},
	{
		id: 'border-route',
		name: 'Border route',
		group: 'places',
		blurb: 'Join two countries by their neighbours.',
		path: '/play/border-route',
		daily: true
	},
	{
		id: 'size-sort',
		name: 'Size sort',
		group: 'looks',
		blurb: 'Put five outlines in order of size.',
		path: '/play/size-sort',
		daily: true
	},
	{
		id: 'resized',
		name: 'Resized',
		group: 'figures',
		blurb: 'Countries redrawn by a total. Which one?',
		path: '/play/resized',
		daily: true
	},
	{
		id: 'jigsaw',
		name: 'Jigsaw',
		group: 'places',
		blurb: 'Drag countries into place on a blank map.',
		path: '/play/jigsaw',
		daily: false
	},
	{
		id: 'further-north',
		name: 'Further north?',
		group: 'capitals',
		blurb: 'Which of two capitals is further north?',
		path: '/play/further-north',
		daily: true
	},
	{
		id: 'capitals',
		name: 'Capitals',
		group: 'capitals',
		blurb: 'Match capitals, or pin one on the map.',
		path: '/play/capitals',
		daily: true
	},
	{
		id: 'flags',
		name: 'Flags',
		group: 'looks',
		blurb: 'Name a flag’s country, or pick its flag.',
		path: '/play/flags',
		daily: true
	},
	{
		id: 'land-and-water',
		name: 'Land and water',
		group: 'places',
		blurb: 'Find or name rivers, mountains and seas.',
		path: '/play/land-and-water',
		daily: true
	},
	{
		id: 'mystery-place',
		name: 'Mystery place',
		group: 'figures',
		blurb: 'Name a place from clues about its figures.',
		path: '/play/mystery-place',
		daily: true
	},
	{
		id: 'name-them-all',
		name: 'Name them all',
		group: 'places',
		blurb: 'Type every name until the map is full.',
		path: '/play/name-them-all',
		daily: false
	}
] as const satisfies readonly Game[];

/** The games about each land's units. They live with the land: /usa/quiz, /usa/capitals. */
export const LAND_GAMES: readonly Game[] = LANDS.flatMap((land) =>
	gamesOf(land).map((g) => ({
		id: g.id,
		name: g.name,
		group: 'lands' as const,
		blurb: g.blurb,
		path: g.path,
		daily: false,
		land: land.name
	}))
);

/** Every game there is: the world's, then each land's. */
export const ALL_GAMES: readonly Game[] = [...GAMES, ...LAND_GAMES];

/** A game of the world's by its id, or a land's: "us-capitals". */
export type GameId = (typeof GAMES)[number]['id'] | `${string}-${GameKind}`;
