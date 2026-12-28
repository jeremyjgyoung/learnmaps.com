// Every game. The Play page, each game's setup and the daily challenge all read this
// list, so a new game is added here and nowhere else. The daily challenge takes its turn
// through the list in this order: add to the end, and leave the order alone.

/** What the games test, in the order the Play page lists the groups. */
export const GAME_GROUPS = [
	{ id: 'places', name: 'Where places are' },
	{ id: 'looks', name: 'Shapes and flags' },
	{ id: 'capitals', name: 'Capitals' },
	{ id: 'figures', name: 'Facts and figures' },
	{ id: 'usa', name: 'United States' }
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
	},
	{
		id: 'us-states',
		name: 'US states',
		group: 'usa',
		blurb: 'Find a state, or name the one lit up.',
		path: '/usa/states',
		daily: false
	},
	{
		id: 'us-capitals',
		name: 'State capitals',
		group: 'usa',
		blurb: 'Match states and capitals, or pin one.',
		path: '/usa/capitals',
		daily: false
	},
	{
		id: 'us-shapes',
		name: 'State shapes',
		group: 'usa',
		blurb: 'Name a state from its bare outline.',
		path: '/usa/shapes',
		daily: false
	},
	{
		id: 'us-jigsaw',
		name: 'State jigsaw',
		group: 'usa',
		blurb: 'Drag the states into place on a blank map.',
		path: '/usa/jigsaw',
		daily: false
	}
] as const satisfies readonly Game[];

export type GameId = (typeof GAMES)[number]['id'];
