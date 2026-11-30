// The figures the map can show, one layer each. The numbers themselves are fetched by
// scripts/build-data.ts (`pnpm data`) into ./generated/figures.json.
// Keep this file free of imports: the build script loads it directly with Node.

export const GROUPS = [
	{ id: 'people', name: 'People' },
	{ id: 'land', name: 'Land' }
] as const;

export type GroupId = (typeof GROUPS)[number]['id'];

export type Layer = {
	id: string;
	group: GroupId;
	name: string;
	/** What the number counts, for the picker and the map's key: "years", "% of people". */
	unit: string;
	/** Written straight after a figure: " years", "%". */
	suffix: string;
	/** One plain sentence on what the figure means. */
	about: string;
	/** Headings for the countries at the top and bottom: "Longest" and "Shortest". */
	most: string;
	least: string;
	/** Decimal places shown. */
	digits: number;
	/** Splits the map into five shades. A figure equal to a break takes the darker shade. */
	breaks: readonly [number, number, number, number];
	/** The Our World in Data chart the figures come from. */
	chart: string;
	/** Who gathered the figures. */
	source: string;
	/** The chart runs on into forecasts after this year; leave them out. */
	until?: number;
	/** A figure outside this range stops `pnpm data`: something has changed at the source. */
	range: readonly [number, number];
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
		source: 'the UN World Population Prospects',
		range: [10, 2e9]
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
		source: 'the UN World Population Prospects',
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
		source: 'the UN World Urbanization Prospects',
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
		source: 'the UN World Population Prospects',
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
		source: 'the UN World Population Prospects',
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
		source: 'the UN World Population Prospects and others',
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
		source: 'this map, and for small places the FAO and the World Bank',
		range: [1, 2e7]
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
		source: 'the FAO and the World Bank',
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
		source: 'the FAO',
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
		source: 'Protected Planet (UNEP-WCMC and IUCN) and the World Bank',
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
		source: 'the Copernicus Climate Change Service',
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
		source: 'the Copernicus Climate Change Service',
		range: [0, 12000]
	}
];

export const LAYER: Record<string, Layer> = Object.fromEntries(LAYERS.map((l) => [l.id, l]));

export function layersIn(group: GroupId): Layer[] {
	return LAYERS.filter((l) => l.group === group);
}
