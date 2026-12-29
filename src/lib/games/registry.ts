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
	{ id: 'figures', name: 'Figures' },
	{ id: 'lands', name: 'One country in detail' }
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
		blurb: 'Find a country, or name the highlighted one.',
		path: '/quiz',
		daily: false
	},
	{
		id: 'shapes',
		name: 'Shapes',
		group: 'looks',
		blurb: 'Name a country from its outline.',
		path: '/shapes',
		daily: false
	},
	{
		id: 'higher-or-lower',
		name: 'Higher or lower',
		group: 'figures',
		blurb: 'Compare 2 places. Choose the place with the higher figure.',
		path: '/play/higher-or-lower',
		daily: true
	},
	{
		id: 'which-figure',
		name: 'What does the map show?',
		group: 'figures',
		blurb: 'The map shows one figure. Choose the figure it shows.',
		path: '/play/which-figure',
		daily: true
	},
	{
		id: 'hot-and-cold',
		name: 'Near or far',
		group: 'places',
		blurb: 'Guess the place. Each guess shows how far away you are.',
		path: '/play/hot-and-cold',
		daily: true
	},
	{
		id: 'border-route',
		name: 'Border route',
		group: 'places',
		blurb: 'Name the neighbours that join 2 countries.',
		path: '/play/border-route',
		daily: true
	},
	{
		id: 'size-sort',
		name: 'Size sort',
		group: 'looks',
		blurb: 'Put 5 outlines in order of size.',
		path: '/play/size-sort',
		daily: true
	},
	{
		id: 'resized',
		name: 'Resized',
		group: 'figures',
		blurb: 'Each country is resized by one figure. Guess the figure.',
		path: '/play/resized',
		daily: true
	},
	{
		id: 'jigsaw',
		name: 'Jigsaw',
		group: 'places',
		blurb: 'Drag each country to its position on a blank map.',
		path: '/play/jigsaw',
		daily: false
	},
	{
		id: 'further-north',
		name: 'Further north?',
		group: 'capitals',
		blurb: 'Choose the capital that is further north.',
		path: '/play/further-north',
		daily: true
	},
	{
		id: 'capitals',
		name: 'Capitals',
		group: 'capitals',
		blurb: 'Match capitals and countries, or put a pin on the map.',
		path: '/play/capitals',
		daily: true
	},
	{
		id: 'flags',
		name: 'Flags',
		group: 'looks',
		blurb: 'Name the country of a flag, or choose the flag of a country.',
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
		group: 'lands' as const,
		path: g.path,
		daily: false,
		// Read from the land each time: its words are in the language of the page
		// (i18n/tables.ts), and this list is made once for the pages of every language.
		get name() {
			return land.games[g.kind]!.name;
		},
		get blurb() {
			return land.games[g.kind]!.blurb;
		},
		get land() {
			return land.name;
		}
	}))
);

/** Every game there is: the world's, then each land's. */
export const ALL_GAMES: readonly Game[] = [...GAMES, ...LAND_GAMES];

/** A game of the world's by its id, or a land's: "us-capitals". */
export type GameId = (typeof GAMES)[number]['id'] | `${string}-${GameKind}`;
