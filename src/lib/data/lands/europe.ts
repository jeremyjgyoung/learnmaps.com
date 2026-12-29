// The figures Eurostat, the statistics office of the European Union, gives for the
// regions of its countries: the same thirteen for Germany's states, Italy's regions and
// Spain's communities, each with its own shades. They are fetched by scripts/eurostat.ts.
// Keep this file free of imports, bar types: the build scripts load it directly with Node.

import type { LandLayer, LandTable } from './types.ts';

const EUROSTAT = 'Eurostat, regional statistics';

export const EUROPE_GROUPS: LandTable['groups'] = [
	{ id: 'people', name: 'People' },
	{ id: 'land', name: 'Land' },
	{ id: 'economy', name: 'Economy' },
	{ id: 'living', name: 'Quality of life' }
];

type Breaks = [number, number, number, number];

/** The ids of the thirteen, in the order they are listed. */
export type EuropeFigure =
	| 'population'
	| 'density'
	| 'growth'
	| 'median-age'
	| 'over-65'
	| 'area'
	| 'gdp'
	| 'gdp-per-person'
	| 'income'
	| 'unemployment'
	| 'life-expectancy'
	| 'degree'
	| 'internet';

/**
 * The thirteen figures for one land. `one` is its word for a unit ("state"), `breaks`
 * where each figure's five shades change, and `gaps` the units with no figure, by code.
 */
export function europeLayers(
	one: string,
	breaks: Record<EuropeFigure, Breaks>,
	gaps: Partial<Record<EuropeFigure, readonly string[]>> = {}
): LandLayer[] {
	const layers: LandLayer[] = [
		{
			id: 'population',
			group: 'people',
			name: 'Population',
			unit: 'people',
			suffix: '',
			about: 'This is the number of people who lived there on 1 January.',
			most: 'Most people',
			least: 'Fewest people',
			digits: 0,
			breaks: breaks.population,
			cite: `${EUROSTAT}, population on 1 January (demo_r_d2jan)`,
			sources: ['eurostat-regions'],
			range: [2e4, 2.5e7],
			sum: true
		},
		{
			id: 'density',
			group: 'people',
			name: 'How crowded',
			unit: 'people per km²',
			suffix: ' per km²',
			about: `This is the number of people for each km² of the ${one}.`,
			most: 'Most crowded',
			least: 'Least crowded',
			digits: 0,
			breaks: breaks.density,
			cite: `${EUROSTAT}, population on 1 January (demo_r_d2jan) over total area (reg_area3)`,
			sources: ['eurostat-regions'],
			range: [10, 8000]
		},
		{
			id: 'growth',
			group: 'people',
			name: 'Growth in 10 years',
			unit: '% more people than 10 years before',
			suffix: '%',
			about:
				'This shows how many more people lived there than on 1 January 10 years before, as a percentage.',
			most: 'Most growth',
			least: 'Least growth',
			digits: 1,
			breaks: breaks.growth,
			cite: `${EUROSTAT}, population on 1 January (demo_r_d2jan), the newest year over the year ten before`,
			sources: ['eurostat-regions'],
			range: [-15, 30]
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
			breaks: breaks['median-age'],
			cite: `${EUROSTAT}, median age of the population (demo_r_pjanind2)`,
			sources: ['eurostat-regions'],
			range: [30, 58]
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
			breaks: breaks['over-65'],
			cite: `${EUROSTAT}, share of the population aged 65 and over (demo_r_pjanind2)`,
			sources: ['eurostat-regions'],
			range: [8, 35]
		},
		{
			id: 'area',
			group: 'land',
			name: 'Area',
			unit: 'km²',
			suffix: ' km²',
			about: `This is the total area of the ${one}.`,
			most: 'Largest',
			least: 'Smallest',
			digits: 0,
			breaks: breaks.area,
			cite: `${EUROSTAT}, total area (reg_area3)`,
			sources: ['eurostat-regions'],
			range: [10, 100000],
			sum: true
		},
		{
			id: 'gdp',
			group: 'economy',
			name: 'Size of the economy',
			unit: 'euros per year',
			suffix: '',
			prefix: '€',
			about:
				'This is the value of everything made and every service sold there in a year, in euros of that year.',
			most: 'Largest economy',
			least: 'Smallest economy',
			digits: 0,
			breaks: breaks.gdp,
			cite: `${EUROSTAT}, gross domestic product at current market prices (nama_10r_2gdp)`,
			sources: ['eurostat-regions'],
			range: [1e9, 1.2e12],
			sum: true
		},
		{
			id: 'gdp-per-person',
			group: 'economy',
			name: 'Output per person',
			unit: 'euros per person per year',
			suffix: '',
			prefix: '€',
			about: 'This is the size of the economy, divided by the number of people who live there.',
			most: 'Most output per person',
			least: 'Least output per person',
			digits: 0,
			breaks: breaks['gdp-per-person'],
			cite: `${EUROSTAT}, gross domestic product for each inhabitant (nama_10r_2gdp)`,
			sources: ['eurostat-regions'],
			range: [12000, 110000]
		},
		{
			id: 'income',
			group: 'economy',
			name: 'Income per person',
			unit: 'euros per person per year',
			suffix: '',
			prefix: '€',
			about:
				'This is the money that the households there can spend or save in a year after taxes, divided by the number of people.',
			most: 'Highest income per person',
			least: 'Lowest income per person',
			digits: 0,
			breaks: breaks.income,
			cite: `${EUROSTAT}, disposable income of households for each inhabitant (nama_10r_2hhinc)`,
			sources: ['eurostat-regions'],
			range: [8000, 45000]
		},
		{
			id: 'unemployment',
			group: 'economy',
			name: 'Unemployment',
			unit: '% of people who work or look for work',
			suffix: '%',
			about:
				'This is the share of people aged 15 to 74 who have no job, among those who work or look for work.',
			most: 'Most unemployment',
			least: 'Least unemployment',
			digits: 1,
			breaks: breaks.unemployment,
			cite: `${EUROSTAT}, unemployment rate of people aged 15 to 74 (lfst_r_lfu3rt)`,
			sources: ['eurostat-regions'],
			range: [1, 35]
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
			breaks: breaks['life-expectancy'],
			cite: `${EUROSTAT}, life expectancy at birth (demo_r_mlifexp)`,
			sources: ['eurostat-regions'],
			range: [74, 90]
		},
		{
			id: 'degree',
			group: 'living',
			name: 'People with a degree',
			unit: '% of people aged 25 to 64',
			suffix: '%',
			about:
				'This is the share of people aged 25 to 64 who finished university or other study at the same level.',
			most: 'Most with a degree',
			least: 'Fewest with a degree',
			digits: 1,
			breaks: breaks.degree,
			cite: `${EUROSTAT}, people aged 25 to 64 with tertiary education (edat_lfse_04)`,
			sources: ['eurostat-regions'],
			range: [8, 70]
		},
		{
			id: 'internet',
			group: 'living',
			name: 'Homes with internet',
			unit: '% of homes',
			suffix: '%',
			about: 'This is the share of households that can use the internet at home.',
			most: 'Most homes with internet',
			least: 'Fewest homes with internet',
			digits: 1,
			breaks: breaks.internet,
			cite: `${EUROSTAT}, households with access to the internet at home (isoc_r_iacc_h)`,
			sources: ['eurostat-regions'],
			range: [60, 100]
		}
	];
	return layers.map((layer) => {
		const without = gaps[layer.id as EuropeFigure];
		return without ? { ...layer, gaps: without } : layer;
	});
}
