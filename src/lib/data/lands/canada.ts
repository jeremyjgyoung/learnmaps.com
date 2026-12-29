// Canada: its ten provinces and three territories, with what the lesson teaches about
// each and the figures its map can show. The map is drawn by scripts/build-land.ts
// (`pnpm land canada`), the flags are fetched by scripts/build-land-flags.ts
// (`pnpm land:flags canada`) and the figures by scripts/build-land-data.ts
// (`pnpm land:data canada`).
// Keep this file free of imports, bar types: the build scripts load it directly with Node.

import type { LandLayer, LandTable, Unit } from './types.ts';

// The four parts Canadians split the country into.
const REGIONS = [
	{ id: 'ca-west', name: 'West' },
	{ id: 'ca-central', name: 'Central' },
	{ id: 'ca-atlantic', name: 'Atlantic' },
	{ id: 'ca-north', name: 'North' }
] as const;

type RegionId = (typeof REGIONS)[number]['id'];

const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

type More = Partial<Pick<Unit, 'city' | 'also' | 'the' | 'plural'>>;

/**
 * A province or territory: its name, its postal code, its capital, the year it joined
 * Confederation, its highest point and how high that is in metres, and its biggest city
 * where that is not the capital (by the census of 2021). The three of the North are the
 * territories. No place in the order of joining is given: four joined on the same day.
 */
function unit(
	region: RegionId,
	name: string,
	code: string,
	capital: string,
	joined: number,
	peak: string,
	height: number,
	more: More = {}
): Unit {
	return {
		id: `ca-${slug(name)}`,
		name,
		code,
		region,
		capital,
		// A capital with its province's name in it would give the answer away.
		askCapital: !capital.startsWith(name),
		joined,
		peak,
		height,
		kind: region === 'ca-north' ? 'Territory' : 'Province',
		shapes: true,
		jigsaw: true,
		...more
	};
}

// In teaching order: from the Pacific to the Atlantic, then the territories of the North.
const UNITS: readonly Unit[] = [
	unit('ca-west', 'British Columbia', 'BC', 'Victoria', 1871, 'Mount Fairweather', 4663, {
		city: 'Vancouver'
	}),
	unit('ca-west', 'Alberta', 'AB', 'Edmonton', 1905, 'Mount Columbia', 3747, { city: 'Calgary' }),
	unit('ca-west', 'Saskatchewan', 'SK', 'Regina', 1905, 'Cypress Hills', 1392, {
		city: 'Saskatoon'
	}),
	unit('ca-west', 'Manitoba', 'MB', 'Winnipeg', 1870, 'Baldy Mountain', 832),

	unit('ca-central', 'Ontario', 'ON', 'Toronto', 1867, 'Ishpatina Ridge', 693),
	unit('ca-central', 'Quebec', 'QC', 'Quebec City', 1867, 'Mont D’Iberville', 1652, {
		city: 'Montreal',
		also: ['Québec']
	}),

	unit('ca-atlantic', 'New Brunswick', 'NB', 'Fredericton', 1867, 'Mount Carleton', 817, {
		city: 'Moncton'
	}),
	unit('ca-atlantic', 'Prince Edward Island', 'PE', 'Charlottetown', 1873, 'Springton Peak', 138, {
		also: ['PEI']
	}),
	unit('ca-atlantic', 'Nova Scotia', 'NS', 'Halifax', 1867, 'White Hill', 532),
	unit(
		'ca-atlantic',
		'Newfoundland and Labrador',
		'NL',
		'St. John’s',
		1949,
		'Mount Caubvick',
		1652,
		{
			also: ['Newfoundland', 'Newfoundland & Labrador']
		}
	),

	unit('ca-north', 'Yukon', 'YT', 'Whitehorse', 1898, 'Mount Logan', 5959, {
		also: ['The Yukon', 'Yukon Territory']
	}),
	unit('ca-north', 'Northwest Territories', 'NT', 'Yellowknife', 1870, 'Mount Nirvana', 2773, {
		also: ['NWT'],
		the: true,
		plural: true
	}),
	unit('ca-north', 'Nunavut', 'NU', 'Iqaluit', 1999, 'Barbeau Peak', 2616)
];

const ESTIMATES = 'Statistics Canada, Population estimates on July 1';
const CENSUS = 'Statistics Canada, Census of Population 2021';

const LAYERS: readonly LandLayer[] = [
	{
		id: 'population',
		group: 'people',
		name: 'Population',
		unit: 'people',
		suffix: '',
		about:
			'This is the number of people who lived there on 1 July, as Statistics Canada estimates it.',
		most: 'Most people',
		least: 'Fewest people',
		digits: 0,
		breaks: [1e5, 6e5, 1.3e6, 5e6],
		cite: `${ESTIMATES}, all ages`,
		sources: ['statcan-estimates'],
		range: [2e4, 2.5e7],
		sum: true
	},
	{
		id: 'density',
		group: 'people',
		name: 'How crowded',
		unit: 'people per km² of land',
		suffix: ' per km²',
		about:
			'This is the number of people for each km² of land. The land does not include lakes and rivers.',
		most: 'Most crowded',
		least: 'Least crowded',
		digits: 2,
		breaks: [0.2, 2.5, 7, 13],
		cite: `${ESTIMATES}, over the land area of the Census of Population 2021`,
		sources: ['statcan-estimates', 'statcan-census'],
		range: [0.01, 40]
	},
	{
		id: 'growth',
		group: 'people',
		name: 'Growth in 10 years',
		unit: '% more people than 10 years before',
		suffix: '%',
		about:
			'This shows how many more people lived there than on 1 July 10 years before, as a percentage.',
		most: 'Most growth',
		least: 'Least growth',
		digits: 1,
		breaks: [10, 15, 17, 18],
		cite: `${ESTIMATES}, all ages, the newest year over the year ten before`,
		sources: ['statcan-estimates'],
		range: [-10, 60]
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
		breaks: [37.5, 38.3, 41, 43],
		cite: `${ESTIMATES}, median age`,
		sources: ['statcan-estimates'],
		range: [22, 55]
	},
	{
		id: 'over-65',
		group: 'people',
		name: 'Aged 65 and over',
		unit: '% of people',
		suffix: '%',
		about: 'This is the share of people who are 65 years old or older.',
		most: 'Most aged 65 and over',
		least: 'Fewest aged 65 and over',
		digits: 1,
		breaks: [15, 17.5, 21, 22.2],
		cite: `${ESTIMATES}, 65 years and older over all ages`,
		sources: ['statcan-estimates'],
		range: [2, 35]
	},
	{
		id: 'immigrants',
		group: 'people',
		name: 'Immigrants',
		unit: '% of people',
		suffix: '%',
		about:
			'This is the share of people who came from another country and have the right to stay in Canada permanently, at the census of 2021.',
		most: 'Most immigrants',
		least: 'Fewest immigrants',
		digits: 1,
		breaks: [5.5, 7.5, 13, 19.5],
		cite: `${CENSUS}, immigrant status`,
		sources: ['statcan-census'],
		range: [0.5, 45]
	},
	{
		id: 'french',
		group: 'people',
		name: 'French as first language',
		unit: '% of people',
		suffix: '%',
		about:
			'This is the share of people whose only first language as a child was French, at the census of 2021.',
		most: 'Most with French as first language',
		least: 'Fewest with French as first language',
		digits: 1,
		breaks: [1.1, 1.5, 2.8, 3.25],
		cite: `${CENSUS}, mother tongue`,
		sources: ['statcan-census'],
		range: [0.1, 90]
	},
	{
		id: 'indigenous',
		group: 'people',
		name: 'Indigenous people',
		unit: '% of people',
		suffix: '%',
		about:
			'This is the share of people who said at the census of 2021 that they are First Nations, Métis or Inuit.',
		most: 'Most Indigenous people',
		least: 'Fewest Indigenous people',
		digits: 1,
		breaks: [2.8, 5.4, 9, 18],
		cite: `${CENSUS}, Indigenous identity`,
		sources: ['statcan-census'],
		range: [0.5, 95]
	},
	{
		id: 'area',
		group: 'land',
		name: 'Land area',
		unit: 'km² of land',
		suffix: ' km²',
		about: 'This is the area of the land there. It does not include lakes and rivers.',
		most: 'Largest',
		least: 'Smallest',
		digits: 0,
		breaks: [70000, 450000, 600000, 900000],
		cite: `${CENSUS}, land area in square kilometres`,
		sources: ['statcan-census'],
		range: [5000, 2e6],
		sum: true
	},
	{
		id: 'gdp',
		group: 'economy',
		name: 'Size of the economy',
		unit: 'Canadian dollars per year',
		suffix: '',
		prefix: '$',
		about:
			'This is the value of everything made and every service sold there in a year, in Canadian dollars of that year.',
		most: 'Largest economy',
		least: 'Smallest economy',
		digits: 0,
		breaks: [7e9, 4e10, 1e11, 4.4e11],
		cite: 'Statistics Canada, Gross domestic product at market prices, current prices',
		sources: ['statcan-accounts'],
		range: [1e9, 2e12],
		sum: true
	},
	{
		id: 'gdp-per-person',
		group: 'economy',
		name: 'Output per person',
		unit: 'Canadian dollars per person per year',
		suffix: '',
		prefix: '$',
		about:
			'This is the size of the economy, divided by the number of people who lived there that year.',
		most: 'Most output per person',
		least: 'Least output per person',
		digits: 0,
		breaks: [63000, 71000, 79000, 94000],
		cite: `Statistics Canada, Gross domestic product at market prices, over its population estimate for 1 July of the year`,
		sources: ['statcan-accounts', 'statcan-estimates'],
		range: [30000, 200000]
	},
	{
		id: 'life-expectancy',
		group: 'living',
		name: 'Life expectancy',
		unit: 'years',
		suffix: ' years',
		about:
			'This is the average number of years that a baby born there will live if death rates stay as they were in 3 recent years. Statistics Canada gives no figure for Yukon.',
		most: 'Longest life expectancy',
		least: 'Shortest life expectancy',
		digits: 1,
		breaks: [78, 79.2, 80.3, 82],
		cite: 'Statistics Canada, Life expectancy at birth, both sexes, three-year average',
		sources: ['statcan-life'],
		range: [60, 90],
		gaps: ['YT']
	},
	{
		id: 'degree',
		group: 'living',
		name: 'People with a degree',
		unit: '% of people aged 25 to 64',
		suffix: '%',
		about:
			'This is the share of people aged 25 to 64 who had a bachelor’s degree or a higher degree at the census of 2021.',
		most: 'Most with a degree',
		least: 'Fewest with a degree',
		digits: 1,
		breaks: [23, 26, 29, 31],
		cite: `${CENSUS}, highest certificate, diploma or degree`,
		sources: ['statcan-census'],
		range: [5, 60]
	}
];

export const TABLE: LandTable = {
	id: 'canada',
	regions: REGIONS,
	units: UNITS,
	example: 'Manitoba',
	pinWithin: 100,
	regionLabel: 'Region',
	joinedLabel: 'Joined Confederation',
	figuresFrom: 'Statistics Canada',
	figuresTitle: 'The figures of the provinces and territories of Canada',
	figuresIntro: 'The figures come from the tables of Statistics Canada.',
	figuresLicence:
		'Statistics Canada lets all people use its figures under its Open Licence, if they show a notice that names the source.',
	figuresNote:
		'Learn Maps calculates 5 of them from the counts in the tables. These are How crowded, Growth in 10 years, Output per person, Aged 65 and over and French as first language. Statistics Canada did not make these 5 figures, and Statistics Canada does not endorse any of this. The flags are from Wikimedia Commons. The highest points are from the lists in Wikipedia. Learn Maps wrote the descriptions.',
	groups: [
		{ id: 'people', name: 'People' },
		{ id: 'land', name: 'Land' },
		{ id: 'economy', name: 'Economy' },
		{ id: 'living', name: 'Quality of life' }
	],
	layers: LAYERS
};
