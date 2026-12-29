// The figures the map can show, one layer each. The numbers themselves are fetched by
// scripts/build-data.ts (`pnpm data`) into ./generated/figures.json.
// Keep this file free of imports, bar types: the build script loads it directly with Node.

import type { Processing, SourceId } from './sources.ts';

export const GROUPS = [
	{ id: 'people', name: 'People' },
	{ id: 'land', name: 'Land' },
	{ id: 'economy', name: 'Economy' },
	{ id: 'living', name: 'Quality of life' },
	{ id: 'air', name: 'Air and sea' },
	{ id: 'grows', name: 'Crops and fish' }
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
	/**
	 * The source gives no figure below this one: a place at it has less, and its figure is
	 * written "under 2.5%". All such places have the same figure, so they share a rank.
	 */
	floor?: number;
	/** Every digit is known and is written (a height in metres): 4,421 and not 4,420. */
	exact?: true;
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
	/** What Higher or lower asks about two places: "Which place has more people?" */
	question: string;
};

export const LAYERS: readonly Layer[] = [
	{
		id: 'population',
		group: 'people',
		name: 'Population',
		unit: 'people',
		suffix: '',
		about: 'This is the number of people who live there.',
		most: 'Most people',
		least: 'Fewest people',
		question: 'Which place has more people?',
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
		about: 'This is the number of people for each km² of land.',
		most: 'Most crowded',
		least: 'Least crowded',
		question: 'Which place is more crowded?',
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
		name: 'People in towns and cities',
		unit: '% of people',
		suffix: '%',
		about: 'This is the share of people who live in towns and cities, and not in the countryside.',
		most: 'Most in towns and cities',
		least: 'Fewest in towns and cities',
		question: 'Which place has a larger share of its people in towns and cities?',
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
		about: 'Half of the people are older than this age and half are younger.',
		most: 'Highest median age',
		least: 'Lowest median age',
		question: 'Which place has the higher median age?',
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
		name: 'Children per woman',
		unit: 'children per woman',
		suffix: ' per woman',
		about:
			'This is the average number of children that a woman has in her life, at the birth rates of today.',
		most: 'Most children per woman',
		least: 'Fewest children per woman',
		question: 'Which place has more children per woman?',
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
		about:
			'This is the average number of years that a baby born there today will live if death rates do not change.',
		most: 'Longest life expectancy',
		least: 'Shortest life expectancy',
		question: 'Which place has the longer life expectancy?',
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
			'Learn Maps measures the area on this map and includes lakes. For a place that is too small to measure, it uses the land area that the World Bank publishes.',
		most: 'Largest',
		least: 'Smallest',
		question: 'Which place has the larger area?',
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
		about: 'This is the share of the land that people use for crops and for farm animals.',
		most: 'Most farmland',
		least: 'Least farmland',
		question: 'Which place has a larger share of farmland?',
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
		about: 'This is the share of the land that forest covers.',
		most: 'Most forest',
		least: 'Least forest',
		question: 'Which place has a larger share of forest?',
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
		about: 'This is the share of the land that is protected as national parks and reserves.',
		most: 'Most protected land',
		least: 'Least protected land',
		question: 'Which place has a larger share of protected land?',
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
		unit: '°C, average for one year',
		suffix: ' °C',
		about:
			'This is the average air temperature of the whole place in one year. It is not the average of many years.',
		most: 'Hottest',
		least: 'Coldest',
		question: 'Which place had the higher average temperature for the year?',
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
		unit: 'mm in one year',
		suffix: ' mm',
		about:
			'This is the average rain and snow that fell on the whole place in one year. It is not the average of many years.',
		most: 'Wettest',
		least: 'Driest',
		question: 'Which place had more rain and snow in the year?',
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
		name: 'Output per person',
		unit: 'international $ per person per year',
		suffix: '',
		prefix: '$',
		about:
			'This is the value of everything made there in a year, divided by the number of people. The dollars are adjusted for the prices there.',
		most: 'Most output per person',
		least: 'Least output per person',
		question: 'Which place has more output per person?',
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
		name: 'Share from farming',
		unit: '% of the economy',
		suffix: '%',
		about:
			'This is the share of the value of everything made there that comes from farming, forestry and fishing.',
		most: 'Most from farming',
		least: 'Least from farming',
		question: 'Which place gets a larger share of its output from farming?',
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
		name: 'Farm workers',
		unit: '% of workers',
		suffix: '%',
		about: 'This is the share of workers whose work is farming, forestry or fishing.',
		most: 'Most farm workers',
		least: 'Fewest farm workers',
		question: 'Which place has a larger share of farm workers?',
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
		name: 'Share from manufacturing',
		unit: '% of the economy',
		suffix: '%',
		about:
			'This is the share of the value of everything made there that comes from goods made in factories and workshops.',
		most: 'Most from manufacturing',
		least: 'Least from manufacturing',
		question: 'Which place gets a larger share of its output from manufacturing?',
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
			'This is the share of people who live on less than $3 each day, adjusted for the prices there. The figures come from surveys, so the year is different for each place.',
		most: 'Most in extreme poverty',
		least: 'Fewest in extreme poverty',
		question: 'Which place has a larger share of people in extreme poverty?',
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
		name: 'Income inequality',
		unit: 'Gini index, 0 to 1',
		suffix: '',
		about:
			'This shows how unequal incomes are. At 0, all people have the same income. At 1, one person has all the income.',
		most: 'Most income inequality',
		least: 'Least income inequality',
		question: 'Which place has more income inequality?',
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
			'This is the measure that the United Nations uses for a good life. It combines 3 things: how long people live, how long they go to school and how much they earn.',
		most: 'Highest human development',
		least: 'Lowest human development',
		question: 'Which place has the higher human development index?',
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
		about: 'This is the average number of years that adults aged 25 and over went to school.',
		most: 'Most years of school',
		least: 'Fewest years of school',
		question: 'Which place has more years of school?',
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
		name: 'Not enough food',
		unit: '% of people',
		suffix: '%',
		about:
			'This is the share of people who do not get enough food for an active and healthy life. The source gives no figure below 2.5%, so the lowest figure is ‘under 2.5%’.',
		most: 'Most without enough food',
		least: 'Fewest without enough food',
		question: 'Which place has a larger share of people without enough food?',
		digits: 1,
		breaks: [3, 6, 12, 25],
		chart: 'prevalence-of-undernourishment',
		cite: 'Food and Agriculture Organization of the United Nations (2026)',
		processing: 'major',
		sources: ['fao-sdg'],
		range: [2.5, 80],
		floor: 2.5
	},
	{
		id: 'electricity',
		group: 'living',
		name: 'Electricity at home',
		unit: '% of people',
		suffix: '%',
		about: 'This is the share of people who have electricity at home.',
		most: 'Most with electricity at home',
		least: 'Fewest with electricity at home',
		question: 'Which place has a larger share of people with electricity at home?',
		// One decimal place: 99.9% is not written as the 100% that half the world has.
		digits: 1,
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
		name: 'Internet users',
		unit: '% of people',
		suffix: '%',
		about:
			'This is the share of people who used the internet in the last 3 months, from any location and on any device.',
		most: 'Most internet users',
		least: 'Fewest internet users',
		question: 'Which place has a larger share of internet users?',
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
			'This is the share of seats in the national parliament that women hold. If the parliament has 2 houses, this is the share in the lower house.',
		most: 'Most women in parliament',
		least: 'Fewest women in parliament',
		question: 'Which place has a larger share of women in its parliament?',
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
		unit: 'tonnes per person per year',
		suffix: ' tonnes',
		about:
			'This is the carbon dioxide released when coal, oil and gas burn and when cement is made, divided by the number of people. It does not include fuel burned in other countries to make goods that the place buys.',
		most: 'Most CO₂ per person',
		least: 'Least CO₂ per person',
		question: 'Which place emits more CO₂ per person?',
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
			'This is the amount of fine particles in the air outdoors, as an average for where people live. The guideline of the World Health Organization is 5.',
		most: 'Most air pollution',
		least: 'Least air pollution',
		question: 'Which place has more air pollution?',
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
		unit: '% of the sea near the coast',
		suffix: '%',
		about:
			'This is the share of the sea near the coast that is protected as marine parks and reserves. A place with no coast has no figure.',
		most: 'Most protected sea',
		least: 'Least protected sea',
		question: 'Which place has a larger share of protected sea?',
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
		unit: 'tonnes per year',
		suffix: ' tonnes',
		about:
			'This is the weight of green coffee beans harvested in the year, before they are roasted.',
		most: 'Most coffee',
		least: 'Least coffee',
		question: 'Which place harvests more coffee?',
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
		unit: 'tonnes per year',
		suffix: ' tonnes',
		about:
			'This is the weight of cocoa beans harvested in the year. Chocolate is made from cocoa beans.',
		most: 'Most cocoa',
		least: 'Least cocoa',
		question: 'Which place harvests more cocoa?',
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
		unit: 'tonnes per year',
		suffix: ' tonnes',
		about: 'This is the weight of rice harvested in the year, before it is milled.',
		most: 'Most rice',
		least: 'Least rice',
		question: 'Which place harvests more rice?',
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
		unit: 'tonnes per year',
		suffix: ' tonnes',
		about: 'This is the weight of wheat harvested in the year.',
		most: 'Most wheat',
		least: 'Least wheat',
		question: 'Which place harvests more wheat?',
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
		unit: 'tonnes per year',
		suffix: ' tonnes',
		about:
			'This is the weight of bananas harvested in the year. It does not include plantains and other bananas for cooking.',
		most: 'Most bananas',
		least: 'Fewest bananas',
		question: 'Which place harvests more bananas?',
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
		unit: 'tonnes per year',
		suffix: ' tonnes',
		about:
			'This is the weight of sugar cane harvested in the year. Most of the sugar in the world is made from sugar cane.',
		most: 'Most sugar cane',
		least: 'Least sugar cane',
		question: 'Which place harvests more sugar cane?',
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
		unit: 'tonnes per year',
		suffix: ' tonnes',
		about: 'This is the weight of oil pressed in the year from the fruit of oil palms.',
		most: 'Most palm oil',
		least: 'Least palm oil',
		question: 'Which place makes more palm oil?',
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
		unit: 'tonnes per year',
		suffix: ' tonnes',
		about:
			'This is the weight of fish and seafood caught in the sea, rivers and lakes, or grown on fish farms, in the year.',
		most: 'Most fish and seafood',
		least: 'Least fish and seafood',
		question: 'Which place catches and farms more fish and seafood?',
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
