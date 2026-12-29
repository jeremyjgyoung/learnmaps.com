// Every land: a country with a map, a lesson and games of its own. Each page knows this
// short list; a land's table, map and figures are fetched when the land is opened
// (../../lands.ts). A new land is added here, with a file of its own beside this one.
// Keep this file free of imports, bar types and ./types.ts: the build scripts load it.

import { GAME_KINDS, GAME_PAGE, type GameKind, type LandInfo } from './types.ts';

export type { LandInfo };

export const LANDS: readonly LandInfo[] = [
	{
		id: 'usa',
		prefix: 'us',
		country: 'united-states',
		name: 'United States',
		the: 'the United States',
		one: 'state',
		many: 'states',
		count: 50,
		title: 'Map of the United States',
		tagline: 'Its 50 states and their capitals',
		games: {
			states: { name: 'US states', blurb: 'Find a state, or name the highlighted one.' },
			capitals: {
				name: 'State capitals',
				blurb: 'Match states and capitals, or put a pin on the map.'
			},
			shapes: { name: 'State shapes', blurb: 'Name a state from its outline.' },
			jigsaw: { name: 'State jigsaw', blurb: 'Drag each state to its position on a blank map.' }
		}
	},
	{
		id: 'mexico',
		prefix: 'mx',
		country: 'mexico',
		name: 'Mexico',
		the: 'Mexico',
		// Mexico City is not a state. Mexico's own name for the 32 together, the states and
		// the city, is "entidades federativas".
		one: 'federal entity',
		many: 'federal entities',
		count: 32,
		title: 'Map of Mexico',
		tagline: 'Its 31 states and Mexico City',
		games: {
			states: { name: 'Mexico’s states', blurb: 'Find a state, or name the highlighted one.' },
			capitals: {
				name: 'Mexico’s capitals',
				blurb: 'Match states and capitals, or put a pin on the map.'
			},
			shapes: { name: 'Mexico’s shapes', blurb: 'Name a state from its outline.' },
			jigsaw: { name: 'Mexico jigsaw', blurb: 'Drag each state to its position on a blank map.' }
		}
	},
	{
		id: 'canada',
		prefix: 'ca',
		country: 'canada',
		name: 'Canada',
		the: 'Canada',
		one: 'province or territory',
		many: 'provinces and territories',
		count: 13,
		title: 'Map of Canada',
		tagline: 'Its 10 provinces and 3 territories',
		games: {
			states: {
				name: 'Canada’s provinces',
				blurb: 'Find a province, or name the highlighted one.'
			},
			capitals: {
				name: 'Canada’s capitals',
				blurb: 'Match provinces and capitals, or put a pin on the map.'
			},
			shapes: {
				name: 'Canada’s shapes',
				blurb: 'Name a province from its outline.'
			},
			jigsaw: {
				name: 'Canada jigsaw',
				blurb: 'Drag each province to its position on a blank map.'
			}
		}
	},
	{
		id: 'brazil',
		prefix: 'br',
		country: 'brazil',
		name: 'Brazil',
		the: 'Brazil',
		// The Federal District is not a state. Brazil's own name for the 27 together, the
		// states and the district, is "unidades federativas".
		one: 'federative unit',
		many: 'federative units',
		count: 27,
		title: 'Map of Brazil',
		tagline: 'Its 26 states and the Federal District',
		games: {
			states: { name: 'Brazil’s states', blurb: 'Find a state, or name the highlighted one.' },
			capitals: {
				name: 'Brazil’s capitals',
				blurb: 'Match states and capitals, or put a pin on the map.'
			},
			shapes: { name: 'Brazil’s shapes', blurb: 'Name a state from its outline.' },
			jigsaw: { name: 'Brazil jigsaw', blurb: 'Drag each state to its position on a blank map.' }
		}
	},
	{
		id: 'germany',
		prefix: 'de',
		country: 'germany',
		name: 'Germany',
		the: 'Germany',
		one: 'state',
		many: 'states',
		count: 16,
		title: 'Map of Germany',
		tagline: 'Its 16 states',
		games: {
			states: { name: 'Germany’s states', blurb: 'Find a state, or name the highlighted one.' },
			capitals: {
				name: 'Germany’s capitals',
				blurb: 'Match states and capitals, or put a pin on the map.'
			},
			shapes: { name: 'Germany’s shapes', blurb: 'Name a state from its outline.' },
			jigsaw: { name: 'Germany jigsaw', blurb: 'Drag each state to its position on a blank map.' }
		}
	},
	{
		id: 'italy',
		prefix: 'it',
		country: 'italy',
		name: 'Italy',
		the: 'Italy',
		one: 'region',
		many: 'regions',
		count: 20,
		title: 'Map of Italy',
		tagline: 'Its 20 regions',
		games: {
			states: { name: 'Italy’s regions', blurb: 'Find a region, or name the highlighted one.' },
			capitals: {
				name: 'Italy’s capitals',
				blurb: 'Match regions and capitals, or put a pin on the map.'
			},
			shapes: { name: 'Italy’s shapes', blurb: 'Name a region from its outline.' },
			jigsaw: { name: 'Italy jigsaw', blurb: 'Drag each region to its position on a blank map.' }
		}
	},
	{
		id: 'spain',
		prefix: 'es',
		country: 'spain',
		name: 'Spain',
		the: 'Spain',
		one: 'community or city',
		many: 'communities and cities',
		count: 19,
		title: 'Map of Spain',
		tagline: 'Its 17 communities and 2 cities',
		games: {
			states: {
				name: 'Spain’s communities',
				blurb: 'Find a community, or name the highlighted one.'
			},
			capitals: { name: 'Spain’s capitals', blurb: 'Match communities and capitals.' },
			shapes: { name: 'Spain’s shapes', blurb: 'Name a community from its outline.' },
			jigsaw: { name: 'Spain jigsaw', blurb: 'Drag each community to its position on a blank map.' }
		}
	},
	{
		id: 'japan',
		prefix: 'jp',
		country: 'japan',
		name: 'Japan',
		the: 'Japan',
		one: 'prefecture',
		many: 'prefectures',
		count: 47,
		title: 'Map of Japan',
		tagline: 'Its 47 prefectures',
		// No game of capitals: thirty prefectures are named after theirs.
		games: {
			states: {
				name: 'Japan’s prefectures',
				blurb: 'Find a prefecture, or name the highlighted one.'
			},
			shapes: { name: 'Japan’s shapes', blurb: 'Name a prefecture from its outline.' },
			jigsaw: {
				name: 'Japan jigsaw',
				blurb: 'Drag each prefecture to its position on a blank map.'
			}
		}
	},
	{
		id: 'india',
		prefix: 'in',
		country: 'india',
		name: 'India',
		the: 'India',
		one: 'state or territory',
		many: 'states and territories',
		count: 36,
		title: 'Map of India',
		tagline: 'Its 28 states and 8 union territories',
		games: {
			states: { name: 'India’s states', blurb: 'Find a state, or name the highlighted one.' },
			capitals: { name: 'India’s capitals', blurb: 'Match states and capitals.' },
			shapes: { name: 'India’s shapes', blurb: 'Name a state from its outline.' },
			jigsaw: { name: 'India jigsaw', blurb: 'Drag each state to its position on a blank map.' }
		}
	},
	{
		id: 'china',
		prefix: 'cn',
		country: 'china',
		name: 'China',
		the: 'China',
		one: 'province or region',
		many: 'provinces and regions',
		count: 33,
		title: 'Map of China',
		tagline: 'Its provinces and regions, with Hong Kong and Macau',
		games: {
			states: { name: 'China’s provinces', blurb: 'Find a province, or name the highlighted one.' },
			capitals: { name: 'China’s capitals', blurb: 'Match provinces and capitals.' },
			shapes: { name: 'China’s shapes', blurb: 'Name a province from its outline.' },
			jigsaw: { name: 'China jigsaw', blurb: 'Drag each province to its position on a blank map.' }
		}
	}
];

export const LAND: Record<string, LandInfo> = Object.fromEntries(LANDS.map((l) => [l.id, l]));

export function isLand(value: string): boolean {
	return value in LAND;
}

/** The land a place belongs to, told by the start of its id: "us-ohio" is in "usa". */
export function landOf(id: string): LandInfo | undefined {
	const prefix = id.slice(0, id.indexOf('-'));
	return LANDS.find((l) => l.prefix === prefix && id.length > prefix.length + 1);
}

/** The land a country of the world's map has, if it has one. */
export function landOfCountry(country: string): LandInfo | undefined {
	return LANDS.find((l) => l.country === country);
}

/** The lands that have a game of one kind, for the pages that list them. */
export function landsWith(kind: GameKind): LandInfo[] {
	return LANDS.filter((l) => l.games[kind]);
}

/** A land's games, in the order the lists show them, each with its id and address. */
export function gamesOf(land: LandInfo) {
	return GAME_KINDS.flatMap((kind) => {
		const game = land.games[kind];
		return game
			? [
					{
						...game,
						kind,
						id: `${land.prefix}-${kind}`,
						page: GAME_PAGE[kind],
						path: `/${land.id}/${GAME_PAGE[kind]}`
					}
				]
			: [];
	});
}
