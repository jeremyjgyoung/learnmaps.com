// The figures the map of the United States can show, one layer each: the states' own
// counterpart of ./layers.ts. The numbers are fetched by scripts/build-usa-data.ts
// (`pnpm usa:data`) into ./generated/usa-figures.json.
// Keep this file free of imports, bar types: the build script loads it directly with Node.

import type { GroupId, Measure } from './layers.ts';
import type { SourceId } from './sources.ts';

/** A figure of the 50 states, with who gathered it. */
export type StateLayer = Measure & {
	/** Who gathered the figures and what they call them. */
	cite: string;
	/** The works the figures come from (./sources.ts), the main one first. */
	sources: readonly SourceId[];
};

/** The kinds of figure the states have, in the order a card lists them. */
export const STATE_GROUPS = [
	{ id: 'people', name: 'People' },
	{ id: 'land', name: 'Land' },
	{ id: 'economy', name: 'Economy' },
	{ id: 'living', name: 'Quality of life' }
] as const satisfies readonly { id: GroupId; name: string }[];

export const STATE_LAYERS: readonly StateLayer[] = [
	{
		id: 'population',
		group: 'people',
		name: 'Population',
		unit: 'people',
		suffix: '',
		about: 'This is the number of people who live there.',
		most: 'Most people',
		least: 'Fewest people',
		digits: 0,
		breaks: [1.5e6, 3.5e6, 6e6, 1e7],
		cite: 'Census Bureau, annual estimates of the resident population',
		sources: ['us-popest'],
		range: [3e5, 6e7],
		sum: true
	},
	{
		id: 'density',
		group: 'people',
		name: 'How crowded',
		unit: 'people per km²',
		suffix: ' per km²',
		about: 'This is the number of people for each km² of land.',
		most: 'Most crowded',
		least: 'Least crowded',
		digits: 0,
		breaks: [15, 30, 65, 100],
		cite: 'Census Bureau, population estimates over the land area of the Gazetteer Files',
		sources: ['us-popest', 'us-gazetteer'],
		range: [0.2, 800]
	},
	{
		id: 'growth',
		group: 'people',
		name: 'Growth since 2020',
		unit: '% more people than in 2020',
		suffix: '%',
		about:
			'This shows how many more people live there than at the census of April 2020, as a percentage. A figure below 0 means that the state lost people.',
		most: 'Most growth',
		least: 'Least growth',
		digits: 1,
		breaks: [0, 2, 3.5, 6],
		cite: 'Census Bureau, annual estimates of the resident population against the 2020 base',
		sources: ['us-popest'],
		range: [-10, 25]
	},
	{
		id: 'cities',
		group: 'people',
		name: 'People in towns and cities',
		unit: '% of people',
		suffix: '%',
		about: 'This is the share of people who live in towns and cities, and not in the countryside.',
		most: 'Most in towns and cities',
		least: 'Fewest in towns and cities',
		digits: 0,
		breaks: [60, 70, 76, 86],
		cite: 'Census Bureau, urban and rural population at the 2020 Census',
		sources: ['us-urban'],
		range: [25, 100]
	},
	{
		id: 'median-age',
		group: 'people',
		name: 'Median age',
		unit: 'years',
		suffix: ' years',
		about: 'Half of the people are older than this age and half are younger.',
		most: 'Highest median age',
		least: 'Lowest median age',
		digits: 1,
		breaks: [38.5, 39.5, 40.3, 41.4],
		cite: 'Census Bureau, American Community Survey, table B01002',
		sources: ['us-acs'],
		range: [28, 50]
	},
	{
		id: 'born-abroad',
		group: 'people',
		name: 'Born in another country',
		unit: '% of people',
		suffix: '%',
		about:
			'This is the share of people who were born in another country and moved to the United States.',
		most: 'Most born in another country',
		least: 'Fewest born in another country',
		digits: 1,
		breaks: [5.4, 7, 10, 16],
		cite: 'Census Bureau, American Community Survey, table B05002',
		sources: ['us-acs'],
		range: [0.5, 35]
	},
	{
		id: 'area',
		group: 'land',
		name: 'Land area',
		unit: 'km² of land',
		suffix: ' km²',
		about:
			'This is the area of the land of the state. It does not include lakes, rivers and coastal water.',
		most: 'Largest',
		least: 'Smallest',
		digits: 0,
		breaks: [7e4, 1.2e5, 1.5e5, 2.2e5],
		cite: 'Census Bureau, Gazetteer Files, land area',
		sources: ['us-gazetteer'],
		range: [2000, 1.6e6],
		sum: true
	},
	{
		id: 'water',
		group: 'land',
		name: 'Water',
		unit: '% of the state',
		suffix: '%',
		about: 'This is the share of the state that is lakes, rivers and coastal water, and not land.',
		most: 'Most water',
		least: 'Least water',
		digits: 1,
		breaks: [1, 2.5, 5, 15],
		cite: 'Census Bureau, Gazetteer Files, water area over land and water area',
		sources: ['us-gazetteer'],
		range: [0.1, 45]
	},
	{
		id: 'highest-point',
		group: 'land',
		name: 'Highest point',
		unit: 'm above sea level',
		suffix: ' m',
		about: 'This is the height of the highest point in the state above sea level.',
		most: 'Highest',
		least: 'Lowest',
		digits: 0,
		breaks: [500, 1000, 1600, 3800],
		cite: 'U.S. Geological Survey, Elevations and Distances in the United States',
		sources: ['usgs-elevations'],
		range: [100, 6200],
		exact: true
	},
	{
		id: 'temperature',
		group: 'land',
		name: 'Temperature',
		unit: '°C, average for the year',
		suffix: ' °C',
		about:
			'This is the average air temperature of the whole state in a year. It is the average of 30 years.',
		most: 'Hottest',
		least: 'Coldest',
		digits: 1,
		breaks: [7, 10, 13, 16],
		cite: 'NOAA National Centers for Environmental Information, Climate at a Glance: statewide average temperature',
		sources: ['noaa-climate'],
		range: [-10, 26]
	},
	{
		id: 'rain',
		group: 'land',
		name: 'Rain and snow',
		unit: 'mm per year',
		suffix: ' mm',
		about:
			'This is the average rain and snow that falls on the whole state in a year. It is the average of 30 years.',
		most: 'Wettest',
		least: 'Driest',
		digits: 0,
		breaks: [600, 950, 1150, 1270],
		cite: 'NOAA National Centers for Environmental Information, Climate at a Glance: statewide precipitation',
		sources: ['noaa-climate'],
		range: [100, 2500]
	},
	{
		id: 'economy',
		group: 'economy',
		name: 'Size of the economy',
		unit: 'dollars per year',
		prefix: '$',
		suffix: '',
		about: 'This is the value of everything made and every service sold in the state in a year.',
		most: 'Largest economy',
		least: 'Smallest economy',
		digits: 0,
		breaks: [1.2e11, 2.8e11, 5e11, 9e11],
		cite: 'Bureau of Economic Analysis, gross domestic product by state in current dollars',
		sources: ['bea-gdp'],
		range: [2e10, 7e12],
		sum: true
	},
	{
		id: 'output',
		group: 'economy',
		name: 'Output per person',
		unit: 'dollars per person per year',
		prefix: '$',
		suffix: '',
		about:
			'This is the size of the economy of the state, divided by the number of people who live there.',
		most: 'Most output per person',
		least: 'Least output per person',
		digits: 0,
		breaks: [72000, 80000, 87000, 97000],
		cite: 'Bureau of Economic Analysis, gross domestic product by state, over the Census Bureau’s population estimate',
		sources: ['bea-gdp', 'us-popest'],
		range: [30000, 200000]
	},
	{
		id: 'household-income',
		group: 'economy',
		name: 'Household income',
		unit: 'dollars per year',
		prefix: '$',
		suffix: '',
		about:
			'This is the median income of a household in a year. Half of the households earn more and half earn less.',
		most: 'Highest household income',
		least: 'Lowest household income',
		digits: 0,
		breaks: [75000, 81000, 85000, 99000],
		cite: 'Census Bureau, American Community Survey, table B19013',
		sources: ['us-acs'],
		range: [40000, 150000]
	},
	{
		id: 'poverty',
		group: 'economy',
		name: 'Poverty',
		unit: '% of people',
		suffix: '%',
		about:
			'This is the share of people who live in a household with an income below the national poverty line.',
		most: 'Most in poverty',
		least: 'Fewest in poverty',
		digits: 1,
		breaks: [9.5, 10.3, 11.6, 13],
		cite: 'Census Bureau, American Community Survey, table B17001',
		sources: ['us-acs'],
		range: [3, 30]
	},
	{
		id: 'home-value',
		group: 'economy',
		name: 'Value of a home',
		unit: 'dollars',
		prefix: '$',
		suffix: '',
		about:
			'This is the median value of a home, as its owners estimate it. Half of the homes have a higher value.',
		most: 'Highest value of a home',
		least: 'Lowest value of a home',
		digits: 0,
		breaks: [255000, 310000, 390000, 475000],
		cite: 'Census Bureau, American Community Survey, table B25077',
		sources: ['us-acs'],
		range: [80000, 1500000]
	},
	{
		id: 'life-expectancy',
		group: 'living',
		name: 'Life expectancy',
		unit: 'years',
		suffix: ' years',
		about:
			'This is the average number of years that a baby born there today will live if death rates do not change.',
		most: 'Longest life expectancy',
		least: 'Shortest life expectancy',
		digits: 1,
		breaks: [74, 75.5, 77.2, 78.3],
		cite: 'National Center for Health Statistics, U.S. State Life Tables',
		sources: ['nchs-life'],
		range: [65, 90]
	},
	{
		id: 'degree',
		group: 'living',
		name: 'People with a degree',
		unit: '% of adults',
		suffix: '%',
		about: 'This is the share of people aged 25 and over who finished a 4-year university degree.',
		most: 'Most with a degree',
		least: 'Fewest with a degree',
		digits: 0,
		breaks: [32, 34.3, 37, 41],
		cite: 'Census Bureau, American Community Survey, table B15003',
		sources: ['us-acs'],
		range: [15, 60]
	},
	{
		id: 'home-owners',
		group: 'living',
		name: 'Home owners',
		unit: '% of households',
		suffix: '%',
		about: 'This is the share of households that own the home they live in.',
		most: 'Most home owners',
		least: 'Fewest home owners',
		digits: 0,
		breaks: [64.5, 67, 68.2, 71.2],
		cite: 'Census Bureau, American Community Survey, table B25003',
		sources: ['us-acs'],
		range: [45, 85]
	}
];

export const STATE_LAYER: Record<string, StateLayer> = Object.fromEntries(
	STATE_LAYERS.map((l) => [l.id, l])
);

export function stateLayersIn(group: GroupId): StateLayer[] {
	return STATE_LAYERS.filter((l) => l.group === group);
}
