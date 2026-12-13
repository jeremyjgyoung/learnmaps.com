// Every game, in the order the Play page lists them. The Play page, the home page and
// the daily challenge all read this list, so a new game is added here and nowhere else.

export type Game = {
	id: string;
	name: string;
	/** One line on what you do, shown on the game's tile. */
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
		blurb: 'Find a country on the map, or name the one lit up.',
		path: '/quiz',
		daily: false
	},
	{
		id: 'shapes',
		name: 'Shapes',
		blurb: 'Name a country from its bare outline.',
		path: '/shapes',
		daily: false
	},
	{
		id: 'higher-or-lower',
		name: 'Higher or lower',
		blurb: 'Two places, one figure: pick the one with more.',
		path: '/play/higher-or-lower',
		daily: true
	},
	{
		id: 'which-figure',
		name: 'Which figure?',
		blurb: 'The map is shaded by a figure. Work out which.',
		path: '/play/which-figure',
		daily: true
	},
	{
		id: 'hot-and-cold',
		name: 'Hot and cold',
		blurb: 'Guess the place. Each miss says how far and which way.',
		path: '/play/hot-and-cold',
		daily: true
	},
	{
		id: 'border-route',
		name: 'Border route',
		blurb: 'Join two countries through their neighbours.',
		path: '/play/border-route',
		daily: true
	},
	{
		id: 'size-sort',
		name: 'Size sort',
		blurb: 'Put five outlines in order, smallest to largest.',
		path: '/play/size-sort',
		daily: true
	},
	{
		id: 'resized',
		name: 'Resized',
		blurb: 'Countries are redrawn by a total. Work out which.',
		path: '/play/resized',
		daily: true
	},
	{
		id: 'jigsaw',
		name: 'Jigsaw',
		blurb: 'Drag each country into its place on a blank map.',
		path: '/play/jigsaw',
		daily: false
	},
	{
		id: 'further-north',
		name: 'Further north?',
		blurb: 'Pick which of two capitals lies further north or east.',
		path: '/play/further-north',
		daily: true
	},
	{
		id: 'capitals',
		name: 'Capitals',
		blurb: 'Match countries and capitals, or pin a capital on the map.',
		path: '/play/capitals',
		daily: true
	},
	{
		id: 'flags',
		name: 'Flags',
		blurb: 'Name the country a flag belongs to, or pick its flag.',
		path: '/play/flags',
		daily: true
	},
	{
		id: 'land-and-water',
		name: 'Land and water',
		blurb: 'Find or name rivers, lakes, mountains, deserts and seas.',
		path: '/play/land-and-water',
		daily: true
	}
] as const satisfies readonly Game[];

export type GameId = (typeof GAMES)[number]['id'];
