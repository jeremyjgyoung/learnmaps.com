// The figures the map can show, one layer each. The numbers themselves are fetched by
// scripts/build-data.ts (`pnpm data`) into ./generated/figures.json.
// Keep this file free of imports, bar types: the build script loads it directly with Node.

import type { Processing, SourceId } from './sources.ts';

export const GROUPS = [
	{ id: 'people', name: 'People' },
	{ id: 'land', name: 'Land' },
	{ id: 'economy', name: 'Economy' },
	{ id: 'living', name: 'Living' },
	{ id: 'air', name: 'Air and sea' },
	{ id: 'grows', name: 'Grows and catches' }
] as const;

export type GroupId = (typeof GROUPS)[number]['id'];

/** A figure a map can show: what it is called, how it is written and how it is shaded. */
export type Measure = {
	id: string;
	group: GroupId;
	name: string;
	/** What the number counts, for the picker and the map's key: "years", "% of people". */
	unit: string;
	/** Written straight after a figure: " years", "%". */
	suffix: string;
	/** Written straight before a figure: "$". */
	prefix?: string;
	/** One plain sentence on what the figure means. */
	about: string;
	/** Headings for the places at the top and bottom: "Longest" and "Shortest". */
	most: string;
	least: string;
	/** Decimal places shown. */
	digits: number;
	/** Splits the map into five shades. A figure equal to a break takes the darker shade. */
	breaks: readonly [number, number, number, number];
	/** A figure outside this range stops the build: something has changed at the source. */
	range: readonly [number, number];
	/**
	 * The figures are amounts that add up (people, km², tonnes), so a place has a share of
	 * the total for every place on the map.
	 */
	sum?: true;
	/**
	 * Only the places that make some are listed (a crop). A place with no figure is drawn
	 * as plain land and not hatched, and coming last is nothing to remark on.
	 */
	sparse?: true;
};

/** A figure of the world's countries, with the Our World in Data chart it comes from. */
export type Layer = Measure & {
	/** The Our World in Data chart the figures come from. */
	chart: string;
	/** Who gathered the figures, as Our World in Data cites them. */
	cite: string;
	/** How much Our World in Data changed them. */
	processing: Processing;
	/** The works the figures on the map come from (./sources.ts), the main one first. */
	sources: readonly SourceId[];
	/** The chart runs on into forecasts after this year; leave them out. */
	until?: number;
};

export const LAYERS: readonly Layer[] = [
	{
		id: 'population',
		group: 'people',
		name: 'Population',
		unit: 'people',
		suffix: '',
		about: 'The number of people who live there.',
		most: 'Most people',
		least: 'Fewest people',
		digits: 0,
		breaks: [1e6, 1e7, 3e7, 1e8],
		chart: 'population',
		cite: 'HYDE (2023); Gapminder (2022); UN WPP (2024)',
		processing: 'major',
		sources: ['wpp'],
		range: [10, 2e9],
		sum: true
	},
	{
		id: 'density',
		group: 'people',
		name: 'How crowded',
		unit: 'people per km²',
		suffix: ' per km²',
		about: 'The number of people for each square kilometre of land.',
		most: 'Most crowded',
		least: 'Least crowded',
		digits: 0,
		breaks: [25, 75, 150, 400],
		chart: 'population-density',
		cite: 'HYDE (2023); Gapminder (2022); UN WPP (2024); UN FAO (2024)',
		processing: 'major',
		sources: ['wpp', 'faostat'],
		until: 2023,
		range: [0.01, 40000]
	},
	{
		id: 'cities',
		group: 'people',
		name: 'Living in cities',
		unit: '% of people',
		suffix: '%',
		about: 'The share of people who live in towns and cities rather than the countryside.',
		most: 'Most in cities',
		least: 'Fewest in cities',
		digits: 0,
		breaks: [40, 55, 70, 85],
		chart: 'share-of-population-urban',
		cite: 'United Nations Department of Economic and Social Affairs, Population Division (2025)',
		processing: 'minor',
		sources: ['wup'],
		range: [0, 100]
	},
	{
		id: 'median-age',
		group: 'people',
		name: 'Median age',
		unit: 'years',
		suffix: ' years',
		about: 'Half the people are older than this and half are younger.',
		most: 'Oldest',
		least: 'Youngest',
		digits: 1,
		breaks: [20, 27, 34, 41],
		chart: 'median-age',
		cite: 'UN, World Population Prospects (2024)',
		processing: 'some',
		sources: ['wpp'],
		range: [10, 65]
	},
	{
		id: 'children',
		group: 'people',
		name: 'Children',
		unit: 'births per woman',
		suffix: ' per woman',
		about: 'The number of children a woman would have, on average, at today’s birth rates.',
		most: 'Most children',
		least: 'Fewest children',
		digits: 1,
		breaks: [1.5, 2.1, 3, 4.5],
		chart: 'children-born-per-woman',
		cite: 'Human Fertility Database (2026); UN, World Population Prospects (2024)',
		processing: 'major',
		sources: ['wpp'],
		range: [0.5, 9]
	},
	{
		id: 'life-expectancy',
		group: 'people',
		name: 'Life expectancy',
		unit: 'years',
		suffix: ' years',
		about: 'The years a newborn would live if death rates stayed as they are today.',
		most: 'Longest',
		least: 'Shortest',
		digits: 1,
		breaks: [62, 68, 74, 80],
		chart: 'life-expectancy',
		cite: 'Riley (2005); Zijdeman et al. (2015); HMD (2025); UN WPP (2024)',
		processing: 'major',
		sources: ['wpp'],
		range: [40, 95]
	},
	{
		id: 'area',
		group: 'land',
		name: 'Area',
		unit: 'km²',
		suffix: ' km²',
		about:
			'Measured from this map, lakes included. Places too small to measure this way use the land area the World Bank publishes.',
		most: 'Biggest',
		least: 'Smallest',
		digits: 0,
		breaks: [1e4, 1e5, 5e5, 2e6],
		chart: 'land-area-km',
		cite: 'Food and Agriculture Organization of the United Nations (FAO), via World Bank (2026)',
		processing: 'some',
		sources: ['natural-earth', 'faostat', 'wdi'],
		range: [1, 2e7],
		sum: true
	},
	{
		id: 'farmland',
		group: 'land',
		name: 'Farmland',
		unit: '% of land',
		suffix: '%',
		about: 'The share of the land used for crops and for grazing animals.',
		most: 'Most farmland',
		least: 'Least farmland',
		digits: 0,
		breaks: [15, 30, 45, 60],
		chart: 'share-of-land-area-used-for-agriculture',
		cite: 'Food and Agriculture Organization of the United Nations (FAO), via World Bank (2026)',
		processing: 'some',
		sources: ['faostat', 'wdi'],
		range: [0, 100]
	},
	{
		id: 'forest',
		group: 'land',
		name: 'Forest',
		unit: '% of land',
		suffix: '%',
		about: 'The share of the land covered by forest.',
		most: 'Most forest',
		least: 'Least forest',
		digits: 0,
		breaks: [10, 25, 40, 60],
		chart: 'forest-area-as-share-of-land-area',
		cite: 'Food and Agriculture Organization of the United Nations and historical sources',
		processing: 'major',
		sources: ['fra', 'faostat', 'chen'],
		range: [0, 100]
	},
	{
		id: 'protected',
		group: 'land',
		name: 'Protected land',
		unit: '% of land',
		suffix: '%',
		about: 'The share of the land set aside as national parks and reserves.',
		most: 'Most protected',
		least: 'Least protected',
		digits: 0,
		breaks: [5, 12, 20, 30],
		chart: 'terrestrial-protected-areas',
		cite: 'Protected Planet WDPA and WD-OECM data, UNEP-WCMC and IUCN, via World Bank (2026)',
		processing: 'some',
		sources: ['protected-planet', 'wdi'],
		range: [0, 100]
	},
	{
		id: 'temperature',
		group: 'land',
		name: 'Temperature',
		unit: '°C, average for the year',
		suffix: ' °C',
		about: 'The air temperature averaged over the whole place and the whole year.',
		most: 'Hottest',
		least: 'Coldest',
		digits: 1,
		breaks: [8, 15, 22, 26],
		chart: 'average-annual-surface-temperature',
		cite: 'Contains modified Copernicus Climate Change Service information (2026)',
		processing: 'major',
		sources: ['era5'],
		range: [-30, 35]
	},
	{
		id: 'rain',
		group: 'land',
		name: 'Rain and snow',
		unit: 'mm a year',
		suffix: ' mm',
		about: 'The rain and snow that fell in the year, averaged over the whole place.',
		most: 'Wettest',
		least: 'Driest',
		digits: 0,
		breaks: [300, 700, 1200, 2000],
		chart: 'average-precipitation-per-year',
		cite: 'Contains modified Copernicus Climate Change Service information (2026)',
		processing: 'major',
		sources: ['era5'],
		range: [0, 12000]
	},
	{
		id: 'income',
		group: 'economy',
		name: 'Income per person',
		unit: 'international $ a year',
		suffix: '',
		prefix: '$',
		about:
			'Everything the country earns in a year, shared out equally among its people. The dollars are adjusted for what money buys there.',
		most: 'Richest',
		least: 'Poorest',
		digits: 0,
		breaks: [5000, 12000, 25000, 50000],
		chart: 'gdp-per-capita-worldbank',
		cite: 'Eurostat, OECD, IMF, and World Bank (2026)',
		processing: 'minor',
		sources: ['wdi'],
		range: [200, 300000]
	},
	{
		id: 'farming',
		group: 'economy',
		name: 'Farming’s share',
		unit: '% of the economy',
		suffix: '%',
		about:
			'The share of everything the country earns that comes from farming, forestry and fishing.',
		most: 'Most from farming',
		least: 'Least from farming',
		digits: 0,
		breaks: [2, 5, 10, 20],
		chart: 'agriculture-share-gdp',
		cite: 'National statistical organizations and central banks, OECD national accounts, and World Bank staff estimates (2026)',
		processing: 'some',
		sources: ['wdi'],
		range: [0, 100]
	},
	{
		id: 'farm-workers',
		group: 'economy',
		name: 'Workers who farm',
		unit: '% of workers',
		suffix: '%',
		about: 'The share of people in work whose work is farming, forestry or fishing.',
		most: 'Most farm workers',
		least: 'Fewest farm workers',
		digits: 0,
		breaks: [4, 10, 25, 40],
		chart: 'share-of-the-labor-force-employed-in-agriculture',
		cite: 'ILO Modelled Estimates, via World Bank (2026); Broadberry and Gardner (2013); International Labor Organization (via World Bank) (2013)',
		processing: 'major',
		sources: ['wdi'],
		range: [0, 100]
	},
	{
		id: 'manufacturing',
		group: 'economy',
		name: 'Manufacturing’s share',
		unit: '% of the economy',
		suffix: '%',
		about:
			'The share of everything the country earns that comes from making goods in factories and workshops.',
		most: 'Most from manufacturing',
		least: 'Least from manufacturing',
		digits: 0,
		breaks: [5, 9, 12, 16],
		chart: 'manufacturing-value-added-to-gdp',
		cite: 'National statistical organizations and central banks, OECD national accounts, and World Bank staff estimates (2026)',
		processing: 'some',
		sources: ['wdi'],
		range: [0, 100]
	},
	{
		id: 'poverty',
		group: 'economy',
		name: 'Extreme poverty',
		unit: '% of people',
		suffix: '%',
		about:
			'The share of people who live on less than $3 a day, adjusted for what money buys there. Taken from surveys, so the year differs from place to place.',
		most: 'Most in poverty',
		least: 'Fewest in poverty',
		digits: 0,
		breaks: [0.5, 2, 8, 25],
		chart: 'share-of-population-in-extreme-poverty',
		cite: 'World Bank Poverty and Inequality Platform (2026)',
		processing: 'major',
		sources: ['pip'],
		range: [0, 100]
	},
	{
		id: 'inequality',
		group: 'economy',
		name: 'Rich and poor',
		unit: 'Gini index, 0 to 1',
		suffix: '',
		about:
			'How unevenly income is shared out. At 0 everyone would have the same; at 1 one person would have it all.',
		most: 'Most unequal',
		least: 'Most equal',
		digits: 2,
		breaks: [0.3, 0.34, 0.37, 0.42],
		chart: 'economic-inequality-gini-index',
		cite: 'World Bank Poverty and Inequality Platform (2026)',
		processing: 'major',
		sources: ['pip'],
		range: [0.15, 0.75]
	},
	{
		id: 'development',
		group: 'living',
		name: 'Human development',
		unit: 'index, 0 to 1',
		suffix: '',
		about:
			'The United Nations’ measure of a good life, made from three things: how long people live, how long they go to school and what they earn.',
		most: 'Highest',
		least: 'Lowest',
		digits: 3,
		breaks: [0.55, 0.7, 0.8, 0.9],
		chart: 'human-development-index',
		cite: 'UNDP, Human Development Report (2026)',
		processing: 'minor',
		sources: ['hdr'],
		range: [0.2, 1]
	},
	{
		id: 'schooling',
		group: 'living',
		name: 'Years of school',
		unit: 'years',
		suffix: ' years',
		about: 'The years that adults aged 25 and over spent at school, on average.',
		most: 'Longest at school',
		least: 'Shortest at school',
		digits: 1,
		breaks: [6, 9, 11, 12.5],
		chart: 'average-years-of-schooling',
		cite: 'UNDP, Human Development Report (2026)',
		processing: 'minor',
		sources: ['hdr'],
		range: [0.5, 16]
	},
	{
		id: 'hunger',
		group: 'living',
		name: 'Not enough to eat',
		unit: '% of people',
		suffix: '%',
		about:
			'The share of people who do not get enough food for an active and healthy life. Anything under 2.5% is recorded as 2.5.',
		most: 'Most hungry',
		least: 'Least hungry',
		digits: 1,
		breaks: [3, 6, 12, 25],
		chart: 'prevalence-of-undernourishment',
		cite: 'Food and Agriculture Organization of the United Nations (2026)',
		processing: 'major',
		sources: ['fao-sdg'],
		range: [2.5, 80]
	},
	{
		id: 'electricity',
		group: 'living',
		name: 'Electricity at home',
		unit: '% of people',
		suffix: '%',
		about: 'The share of people who have electricity where they live.',
		most: 'Most with electricity',
		least: 'Fewest with electricity',
		digits: 0,
		breaks: [40, 70, 90, 99],
		chart: 'share-of-the-population-with-access-to-electricity',
		cite: 'Data compiled from multiple sources by the World Bank',
		processing: 'minor',
		sources: ['wdi'],
		range: [0, 100]
	},
	{
		id: 'internet',
		group: 'living',
		name: 'Using the internet',
		unit: '% of people',
		suffix: '%',
		about:
			'The share of people who used the internet in the last three months, from any place and on any device.',
		most: 'Most online',
		least: 'Fewest online',
		digits: 0,
		breaks: [40, 65, 80, 90],
		chart: 'share-of-individuals-using-the-internet',
		cite: 'World Telecommunication/ICT Indicators Database - International Telecommunication Union (ITU), via World Bank (2026)',
		processing: 'major',
		sources: ['wdi'],
		range: [0, 100]
	},
	{
		id: 'women-in-parliament',
		group: 'living',
		name: 'Women in parliament',
		unit: '% of seats',
		suffix: '%',
		about:
			'The share of seats in the national parliament held by women. Where there are two houses, this is the lower one.',
		most: 'Most women',
		least: 'Fewest women',
		digits: 0,
		breaks: [15, 22, 30, 40],
		chart: 'seats-held-by-women-in-national-parliaments',
		cite: 'Inter-Parliamentary Union (IPU) monthly ranking of women in national parliaments, via World Bank (2026)',
		processing: 'some',
		sources: ['wdi'],
		range: [0, 100]
	},
	{
		id: 'co2',
		group: 'air',
		name: 'CO₂ per person',
		unit: 'tonnes a year',
		suffix: ' tonnes',
		about:
			'The carbon dioxide from burning coal, oil and gas and from making cement, shared out among the people. What is burned abroad to make the goods a country buys is not counted.',
		most: 'Most CO₂',
		least: 'Least CO₂',
		digits: 1,
		breaks: [0.5, 2, 4, 7],
		chart: 'co-emissions-per-capita',
		cite: 'Global Carbon Budget (2026); Population based on various sources (2024)',
		processing: 'major',
		sources: ['gcb', 'wpp'],
		range: [0, 80]
	},
	{
		id: 'air-pollution',
		group: 'air',
		name: 'Air pollution',
		unit: 'µg of fine particles per m³',
		suffix: ' µg/m³',
		about:
			'The fine particles in the air outdoors, averaged over where people live. The World Health Organization’s guideline is 5.',
		most: 'Dirtiest air',
		least: 'Cleanest air',
		digits: 1,
		breaks: [10, 15, 20, 30],
		chart: 'pm25-air-pollution',
		cite: 'SatPM, Atmospheric Composition Analysis Group, Washington University in St. Louis (2026)',
		processing: 'minor',
		sources: ['satpm'],
		range: [0.5, 200]
	},
	{
		id: 'protected-sea',
		group: 'air',
		name: 'Protected sea',
		unit: '% of home waters',
		suffix: '%',
		about:
			'The share of the sea near the coast that is set aside as marine parks and reserves. A country with no coast has no figure.',
		most: 'Most protected sea',
		least: 'Least protected sea',
		digits: 0,
		breaks: [0.5, 2, 5, 15],
		chart: 'marine-protected-areas',
		cite: 'Protected Planet WDPA and WD-OECM data, UNEP-WCMC and IUCN, via World Bank (2026)',
		processing: 'some',
		sources: ['protected-planet', 'wdi'],
		range: [0, 100]
	},
	{
		id: 'coffee',
		group: 'grows',
		name: 'Coffee',
		unit: 'tonnes a year',
		suffix: ' tonnes',
		about: 'Green coffee beans harvested in the year, before they are roasted.',
		most: 'Most coffee',
		least: 'Least coffee',
		digits: 0,
		breaks: [1e3, 1e4, 1e5, 5e5],
		chart: 'coffee-bean-production',
		cite: 'Food and Agriculture Organization of the United Nations (2025)',
		processing: 'major',
		sources: ['faostat-crops'],
		range: [0, 1e9],
		sum: true,
		sparse: true
	},
	{
		id: 'cocoa',
		group: 'grows',
		name: 'Cocoa',
		unit: 'tonnes a year',
		suffix: ' tonnes',
		about: 'Cocoa beans harvested in the year: what chocolate is made from.',
		most: 'Most cocoa',
		least: 'Least cocoa',
		digits: 0,
		breaks: [500, 5e3, 3e4, 2e5],
		chart: 'cocoa-bean-production',
		cite: 'Food and Agriculture Organization of the United Nations (2025)',
		processing: 'major',
		sources: ['faostat-crops'],
		range: [0, 1e9],
		sum: true,
		sparse: true
	},
	{
		id: 'rice',
		group: 'grows',
		name: 'Rice',
		unit: 'tonnes a year',
		suffix: ' tonnes',
		about: 'Rice harvested in the year, weighed before it is milled.',
		most: 'Most rice',
		least: 'Least rice',
		digits: 0,
		breaks: [1e4, 1e5, 1e6, 1e7],
		chart: 'rice-production',
		cite: 'Food and Agriculture Organization of the United Nations (2025)',
		processing: 'major',
		sources: ['faostat-crops'],
		range: [0, 1e9],
		sum: true,
		sparse: true
	},
	{
		id: 'wheat',
		group: 'grows',
		name: 'Wheat',
		unit: 'tonnes a year',
		suffix: ' tonnes',
		about: 'Wheat harvested in the year.',
		most: 'Most wheat',
		least: 'Least wheat',
		digits: 0,
		breaks: [1e4, 1e5, 1e6, 1e7],
		chart: 'wheat-production',
		cite: 'Food and Agriculture Organization of the United Nations (2025)',
		processing: 'major',
		sources: ['faostat-crops'],
		range: [0, 1e9],
		sum: true,
		sparse: true
	},
	{
		id: 'bananas',
		group: 'grows',
		name: 'Bananas',
		unit: 'tonnes a year',
		suffix: ' tonnes',
		about:
			'Bananas harvested in the year. Plantains and other cooking bananas are counted apart and left out.',
		most: 'Most bananas',
		least: 'Least bananas',
		digits: 0,
		breaks: [1e3, 3e4, 3e5, 2e6],
		chart: 'banana-production',
		cite: 'Food and Agriculture Organization of the United Nations (2025)',
		processing: 'major',
		sources: ['faostat-crops'],
		range: [0, 1e9],
		sum: true,
		sparse: true
	},
	{
		id: 'sugar-cane',
		group: 'grows',
		name: 'Sugar cane',
		unit: 'tonnes a year',
		suffix: ' tonnes',
		about: 'Sugar cane cut in the year: most of the world’s sugar is made from it.',
		most: 'Most sugar cane',
		least: 'Least sugar cane',
		digits: 0,
		breaks: [1e5, 1e6, 5e6, 2e7],
		chart: 'sugar-cane-production',
		cite: 'Food and Agriculture Organization of the United Nations (2025)',
		processing: 'major',
		sources: ['faostat-crops'],
		range: [0, 1e9],
		sum: true,
		sparse: true
	},
	{
		id: 'palm-oil',
		group: 'grows',
		name: 'Palm oil',
		unit: 'tonnes a year',
		suffix: ' tonnes',
		about: 'Oil pressed in the year from the fruit of oil palms.',
		most: 'Most palm oil',
		least: 'Least palm oil',
		digits: 0,
		breaks: [5e3, 5e4, 3e5, 2e6],
		chart: 'palm-oil-production',
		cite: 'Food and Agriculture Organization of the United Nations (2025)',
		processing: 'major',
		sources: ['faostat-crops'],
		range: [0, 1e9],
		sum: true,
		sparse: true
	},
	{
		id: 'fish',
		group: 'grows',
		name: 'Fish and seafood',
		unit: 'tonnes a year',
		suffix: ' tonnes',
		about:
			'Fish and seafood caught at sea, in rivers and in lakes, and raised on fish farms, in the year.',
		most: 'Most fish',
		least: 'Least fish',
		digits: 0,
		breaks: [1e4, 5e4, 2e5, 1e6],
		chart: 'fish-seafood-production',
		cite: 'Food and Agriculture Organization of the United Nations (2026)',
		processing: 'some',
		sources: ['faostat-food'],
		range: [0, 1e9],
		sum: true
	}
];

export const LAYER: Record<string, Layer> = Object.fromEntries(LAYERS.map((l) => [l.id, l]));

export function layersIn(group: GroupId): Layer[] {
	return LAYERS.filter((l) => l.group === group);
}
