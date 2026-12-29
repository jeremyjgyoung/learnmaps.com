// Germany: its 16 states, with what the lesson teaches about each and the figures its map
// can show. The map is drawn by scripts/build-land.ts (`pnpm land germany`), the flags
// are fetched by scripts/build-land-flags.ts (`pnpm land:flags germany`) and the figures
// by scripts/build-land-data.ts (`pnpm land:data germany`).
// Keep this file free of imports that Node cannot load directly: the build scripts do.

import { EUROPE_GROUPS, europeLayers } from './europe.ts';
import type { LandLayer, LandTable, Unit } from './types.ts';

const slug = (name: string) =>
	name
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-');

type More = Partial<Pick<Unit, 'city' | 'kind' | 'also'>>;

/**
 * A state: its name in English, its code (ISO 3166-2), its capital (a city-state that is
 * one city has none), the year it became part of the Federal Republic, its highest point
 * and how high that is in metres, and its biggest city where that is not the capital.
 * Germany is taught as one piece, so a state has no region.
 */
function state(
	name: string,
	code: string,
	capital: string | null,
	joined: number,
	peak: string,
	height: number,
	more: More = {}
): Unit {
	return {
		id: `de-${slug(name)}`,
		name,
		code,
		region: 'germany',
		capital,
		// A capital with its state's name would give the answer away.
		askCapital: capital !== null && capital !== name,
		joined,
		peak,
		height,
		shapes: true,
		jigsaw: true,
		...more
	};
}

const CITY = { kind: 'City-state' } as const;

// In teaching order: from the north to the south, and west to east on the way.
const UNITS: readonly Unit[] = [
	state('Schleswig-Holstein', 'SH', 'Kiel', 1949, 'Bungsberg', 167),
	state('Hamburg', 'HH', null, 1949, 'Hasselbrack', 116, CITY),
	state('Mecklenburg-Vorpommern', 'MV', 'Schwerin', 1990, 'Helpt Hills', 179, {
		city: 'Rostock',
		also: ['Mecklenburg-Western Pomerania', 'Mecklenburg']
	}),
	state('Bremen', 'HB', 'Bremen', 1949, 'Friedehorst Park', 33, CITY),
	state('Lower Saxony', 'NI', 'Hanover', 1949, 'Wurmberg', 971, { also: ['Niedersachsen'] }),
	state('Berlin', 'BE', null, 1990, 'Arkenberge', 122, CITY),
	state('Brandenburg', 'BB', 'Potsdam', 1990, 'Kutschenberg', 201),
	state('Saxony-Anhalt', 'ST', 'Magdeburg', 1990, 'Brocken', 1141, { also: ['Sachsen-Anhalt'] }),
	state('North Rhine-Westphalia', 'NW', 'Düsseldorf', 1949, 'Langenberg', 843, {
		city: 'Cologne',
		also: ['Nordrhein-Westfalen', 'NRW']
	}),
	state('Hesse', 'HE', 'Wiesbaden', 1949, 'Wasserkuppe', 950, {
		city: 'Frankfurt',
		also: ['Hessen']
	}),
	state('Thuringia', 'TH', 'Erfurt', 1990, 'Großer Beerberg', 983, { also: ['Thüringen'] }),
	state('Saxony', 'SN', 'Dresden', 1990, 'Fichtelberg', 1215, {
		city: 'Leipzig',
		also: ['Sachsen']
	}),
	state('Rhineland-Palatinate', 'RP', 'Mainz', 1949, 'Erbeskopf', 816, {
		also: ['Rheinland-Pfalz']
	}),
	state('Saarland', 'SL', 'Saarbrücken', 1957, 'Dollberg', 695),
	state('Baden-Württemberg', 'BW', 'Stuttgart', 1949, 'Feldberg', 1493),
	state('Bavaria', 'BY', 'Munich', 1949, 'Zugspitze', 2962, { also: ['Bayern'] })
];

const DWD = 'Based on data from Deutscher Wetterdienst';
// The weather service averages the weather over each state with land around it: it
// gives no figure for a city-state alone.
const CITIES = ['BE', 'HH', 'HB'] as const;

const CLIMATE: readonly LandLayer[] = [
	{
		id: 'temperature',
		group: 'land',
		name: 'Temperature',
		unit: '°C, average for the year',
		suffix: ' °C',
		about:
			'This is the average air temperature of the whole state in a year. It is the average of the 30 years 1991 to 2020. The weather service gives no figure for a city-state alone.',
		most: 'Hottest',
		least: 'Coldest',
		digits: 1,
		breaks: [9.05, 9.2, 9.6, 9.7],
		cite: `${DWD}, yearly mean air temperature of each state, averaged over 1991 to 2020`,
		sources: ['dwd-regional'],
		range: [5, 13],
		gaps: CITIES
	},
	{
		id: 'rain',
		group: 'land',
		name: 'Rain and snow',
		unit: 'mm per year',
		suffix: ' mm',
		about:
			'This is the average rain and snow that falls on the whole state in a year. It is the average of the 30 years 1991 to 2020. The weather service gives no figure for a city-state alone.',
		most: 'Wettest',
		least: 'Driest',
		digits: 0,
		breaks: [615, 720, 770, 865],
		cite: `${DWD}, yearly precipitation of each state, averaged over 1991 to 2020`,
		sources: ['dwd-regional'],
		range: [400, 1300],
		gaps: CITIES
	},
	{
		id: 'sunshine',
		group: 'land',
		name: 'Sunshine',
		unit: 'hours per year',
		suffix: ' hours',
		about:
			'This is the average number of hours of sunshine in the whole state in a year. It is the average of the 30 years 1991 to 2020. The weather service gives no figure for a city-state alone.',
		most: 'Most sunshine',
		least: 'Least sunshine',
		digits: 0,
		breaks: [1585, 1635, 1685, 1705],
		cite: `${DWD}, yearly sunshine duration of each state, averaged over 1991 to 2020`,
		sources: ['dwd-regional'],
		range: [1300, 2100],
		gaps: CITIES
	}
];

const EUROSTAT = europeLayers('state', {
	population: [1.5e6, 2.1e6, 4e6, 8e6],
	density: [104, 187, 297, 528],
	growth: [-1.6, 2.2, 4, 4.9],
	'median-age': [42.2, 44.8, 47.5, 49.9],
	'over-65': [20.8, 21.7, 24, 27.2],
	area: [890, 16200, 21100, 34100],
	gdp: [6.1e10, 9.7e10, 1.84e11, 3.8e11],
	'gdp-per-person': [38300, 42200, 48600, 58900],
	income: [25000, 25400, 27300, 28900],
	unemployment: [3.4, 3.5, 4.1, 4.9],
	'life-expectancy': [79.7, 80.7, 81, 81.4],
	degree: [28.3, 32.2, 33.3, 38.6],
	internet: [88, 92.1, 93.4, 93.8]
});

// The weather goes with the land: after the area, the last of Eurostat's first six.
const LAYERS: readonly LandLayer[] = [...EUROSTAT.slice(0, 6), ...CLIMATE, ...EUROSTAT.slice(6)];

export const TABLE: LandTable = {
	id: 'germany',
	regions: [],
	units: UNITS,
	example: 'Hesse',
	pinWithin: 40,
	regionLabel: 'Region',
	joinedLabel: 'Joined the Federal Republic',
	figuresFrom: 'Eurostat and the German weather service',
	figuresTitle: 'The figures of the states of Germany',
	figuresIntro:
		'The figures come from Eurostat, the statistics office of the European Union, or from Deutscher Wetterdienst, the weather service of Germany.',
	figuresLicence:
		'Eurostat lets all people use its figures if they name Eurostat as the source. The weather service gives its open data under the Creative Commons Attribution 4.0 licence.',
	figuresNote:
		'Learn Maps calculates 5 of them. It calculates How crowded and Growth in 10 years from the counts of Eurostat. It calculates Temperature, Rain and snow and Sunshine as averages of the yearly figures of the weather service for 1991 to 2020. Eurostat and the weather service are not responsible for these 5 figures. The flags are from Wikimedia Commons. The highest points are from the lists in Wikipedia. Learn Maps wrote the descriptions of the states.',
	groups: EUROPE_GROUPS,
	layers: LAYERS
};
