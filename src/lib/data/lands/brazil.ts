// Brazil: its 26 states and the Federal District, with what the lesson teaches about
// each and the figures its map can show. The map is drawn by scripts/build-land.ts
// (`pnpm land brazil`), the flags are fetched by scripts/build-land-flags.ts
// (`pnpm land:flags brazil`) and the figures by scripts/build-land-data.ts
// (`pnpm land:data brazil`).
// Keep this file free of imports, bar types: the build scripts load it directly with Node.

import type { LandLayer, LandTable, Unit } from './types.ts';

// The five regions IBGE, the statistics office of Brazil, groups the states into.
const REGIONS = [
	{ id: 'br-north', name: 'North' },
	{ id: 'br-northeast', name: 'Northeast' },
	{ id: 'br-central-west', name: 'Central-West' },
	{ id: 'br-southeast', name: 'Southeast' },
	{ id: 'br-south', name: 'South' }
] as const;

type RegionId = (typeof REGIONS)[number]['id'];

const slug = (name: string) =>
	name
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-');

type More = Partial<Pick<Unit, 'city' | 'kind' | 'also' | 'the'>>;

/**
 * A state: its name, its two-letter code, its capital, and its biggest city where that
 * is not the capital (by the census of 2022).
 */
function state(
	region: RegionId,
	name: string,
	code: string,
	capital: string,
	more: More = {}
): Unit {
	return {
		id: `br-${slug(name)}`,
		name,
		code,
		region,
		capital,
		// A capital with its state's name would give the answer away.
		askCapital: capital !== name,
		shapes: true,
		jigsaw: true,
		...more
	};
}

// In teaching order: region by region from the north, and west to east within each.
const UNITS: readonly Unit[] = [
	state('br-north', 'Acre', 'AC', 'Rio Branco'),
	state('br-north', 'Amazonas', 'AM', 'Manaus'),
	state('br-north', 'Roraima', 'RR', 'Boa Vista'),
	state('br-north', 'Rondônia', 'RO', 'Porto Velho'),
	state('br-north', 'Pará', 'PA', 'Belém'),
	state('br-north', 'Amapá', 'AP', 'Macapá'),
	state('br-north', 'Tocantins', 'TO', 'Palmas'),

	state('br-northeast', 'Maranhão', 'MA', 'São Luís'),
	state('br-northeast', 'Piauí', 'PI', 'Teresina'),
	state('br-northeast', 'Ceará', 'CE', 'Fortaleza'),
	state('br-northeast', 'Rio Grande do Norte', 'RN', 'Natal'),
	state('br-northeast', 'Paraíba', 'PB', 'João Pessoa'),
	state('br-northeast', 'Pernambuco', 'PE', 'Recife'),
	state('br-northeast', 'Alagoas', 'AL', 'Maceió'),
	state('br-northeast', 'Sergipe', 'SE', 'Aracaju'),
	state('br-northeast', 'Bahia', 'BA', 'Salvador'),

	state('br-central-west', 'Mato Grosso', 'MT', 'Cuiabá'),
	state('br-central-west', 'Mato Grosso do Sul', 'MS', 'Campo Grande'),
	state('br-central-west', 'Goiás', 'GO', 'Goiânia'),
	state('br-central-west', 'Federal District', 'DF', 'Brasília', {
		kind: 'Federal district',
		also: ['Distrito Federal'],
		the: true
	}),

	state('br-southeast', 'Minas Gerais', 'MG', 'Belo Horizonte'),
	state('br-southeast', 'Espírito Santo', 'ES', 'Vitória', { city: 'Serra' }),
	state('br-southeast', 'Rio de Janeiro', 'RJ', 'Rio de Janeiro'),
	state('br-southeast', 'São Paulo', 'SP', 'São Paulo'),

	state('br-south', 'Paraná', 'PR', 'Curitiba'),
	state('br-south', 'Santa Catarina', 'SC', 'Florianópolis', { city: 'Joinville' }),
	state('br-south', 'Rio Grande do Sul', 'RS', 'Porto Alegre')
];

const CENSUS = 'IBGE, Demographic Census 2022';

const LAYERS: readonly LandLayer[] = [
	{
		id: 'population',
		group: 'people',
		name: 'Population',
		unit: 'people',
		suffix: '',
		about: 'The number of people who lived there on 1 July, as IBGE estimates it.',
		most: 'Most people',
		least: 'Fewest people',
		digits: 0,
		breaks: [1.7e6, 3.4e6, 7e6, 1.1e7],
		cite: 'IBGE, Population Estimates, resident population',
		sources: ['ibge-estimates'],
		range: [4e5, 6e7],
		sum: true
	},
	{
		id: 'density',
		group: 'people',
		name: 'How crowded',
		unit: 'people per km²',
		suffix: ' per km²',
		about: 'The number of people for each square kilometre of the state.',
		most: 'Most crowded',
		least: 'Least crowded',
		digits: 1,
		breaks: [5.5, 21, 59, 97],
		cite: 'IBGE, Population Estimates, over the area of the state in the Demographic Census 2022',
		sources: ['ibge-estimates', 'ibge-census'],
		range: [1, 700]
	},
	{
		id: 'growth',
		group: 'people',
		name: 'Growth since 2010',
		unit: '% more people than in 2010',
		suffix: '%',
		about: 'How many more people the census of 2022 counted there than the census of 2010.',
		most: 'Grew most',
		least: 'Grew least',
		digits: 1,
		breaks: [1.7, 4.8, 9, 13],
		cite: `${CENSUS}, change in the resident population since 2010`,
		sources: ['ibge-census'],
		range: [-5, 60]
	},
	{
		id: 'cities',
		group: 'people',
		name: 'Living in towns',
		unit: '% of people',
		suffix: '%',
		about: 'The share of people whose home the census of 2022 counted as urban.',
		most: 'Most in towns',
		least: 'Fewest in towns',
		digits: 1,
		breaks: [76.5, 80.5, 85.8, 88.7],
		cite: `${CENSUS}, resident population by urban or rural home`,
		sources: ['ibge-census'],
		range: [50, 100]
	},
	{
		id: 'median-age',
		group: 'people',
		name: 'Median age',
		unit: 'years',
		suffix: ' years',
		about: 'Half the people are younger than this age and half are older.',
		most: 'Oldest',
		least: 'Youngest',
		digits: 0,
		breaks: [30, 33, 35, 36],
		cite: `${CENSUS}, median age`,
		sources: ['ibge-census'],
		range: [20, 45]
	},
	{
		id: 'over-65',
		group: 'people',
		name: 'Aged 65 and over',
		unit: '% of people',
		suffix: '%',
		about: 'The share of people who were 65 years old or older at the census of 2022.',
		most: 'Most aged 65 and over',
		least: 'Fewest aged 65 and over',
		digits: 1,
		breaks: [7.2, 8.9, 10.3, 11.2],
		cite: `${CENSUS}, resident population by age`,
		sources: ['ibge-census'],
		range: [2, 25]
	},
	{
		id: 'indigenous',
		group: 'people',
		name: 'Indigenous people',
		unit: '% of people',
		suffix: '%',
		about:
			'The share of people who said at the census of 2022 that their colour or race is Indigenous.',
		most: 'Most Indigenous people',
		least: 'Fewest Indigenous people',
		digits: 2,
		breaks: [0.19, 0.3, 0.64, 1.4],
		cite: `${CENSUS}, resident population by colour or race`,
		sources: ['ibge-census'],
		range: [0.01, 40]
	},
	{
		id: 'area',
		group: 'land',
		name: 'Area',
		unit: 'km²',
		suffix: ' km²',
		about: 'How big it is, as IBGE measures it.',
		most: 'Biggest',
		least: 'Smallest',
		digits: 0,
		breaks: [46000, 148000, 248000, 357000],
		cite: `${CENSUS}, area of the territorial unit`,
		sources: ['ibge-census'],
		range: [5000, 1.7e6],
		sum: true
	},
	{
		id: 'gdp',
		group: 'economy',
		name: 'Size of the economy',
		unit: 'reais a year',
		suffix: '',
		prefix: 'R$',
		about: 'The value of everything made and done there in a year, in reais of that year.',
		most: 'Biggest economies',
		least: 'Smallest economies',
		digits: 0,
		breaks: [6.4e10, 1.49e11, 2.54e11, 5.1e11],
		cite: 'IBGE, Gross Domestic Product of the Municipalities, at current prices',
		sources: ['ibge-accounts'],
		range: [1e10, 5e12],
		sum: true
	},
	{
		id: 'gdp-per-person',
		group: 'economy',
		name: 'Output per person',
		unit: 'reais a year for each person',
		suffix: '',
		prefix: 'R$',
		about: 'The size of the economy shared out among the people the census of 2022 counted there.',
		most: 'Most output per person',
		least: 'Least output per person',
		digits: 0,
		breaks: [27500, 31600, 47300, 66800],
		cite: 'IBGE, Gross Domestic Product of the Municipalities, over the resident population of the Demographic Census 2022',
		sources: ['ibge-accounts', 'ibge-census'],
		range: [10000, 200000]
	},
	{
		id: 'illiteracy',
		group: 'living',
		name: 'Cannot read or write',
		unit: '% of people aged 15 and over',
		suffix: '%',
		about:
			'The share of people aged 15 and over who could not read and write a simple note at the census of 2022.',
		most: 'Most who cannot read',
		least: 'Fewest who cannot read',
		digits: 1,
		breaks: [3.25, 5.8, 8.7, 13.8],
		cite: `${CENSUS}, literacy rate of people aged 15 and over`,
		sources: ['ibge-census'],
		range: [1, 30]
	},
	{
		id: 'sewers',
		group: 'living',
		name: 'Homes on a sewer',
		unit: '% of homes',
		suffix: '%',
		about:
			'The share of homes whose waste water went into a network of sewers or storm drains at the census of 2022.',
		most: 'Most homes on a sewer',
		least: 'Fewest homes on a sewer',
		digits: 1,
		breaks: [19.9, 36.7, 53.5, 70],
		cite: `${CENSUS}, permanent private homes by kind of sewage disposal`,
		sources: ['ibge-census'],
		range: [3, 100]
	}
];

export const TABLE: LandTable = {
	id: 'brazil',
	regions: REGIONS,
	units: UNITS,
	example: 'Bahia',
	pinWithin: 100,
	regionLabel: 'Region',
	figuresFrom: 'IBGE, the statistics office of Brazil',
	figuresTitle: 'The figures of the states of Brazil',
	figuresIntro:
		'come from the tables of IBGE, the statistics office of Brazil. The tables were read',
	figuresLicence:
		'A decree of 2016 makes the figures the federal government of Brazil publishes free for anyone to use, with the source named.',
	figuresNote:
		'Learn Maps works out five of them itself from the counts in the tables: how crowded a state is, its growth since 2010, the shares of its people who are aged 65 and over or cannot read and write, and its output for each person (over the people of the census of 2022, a year before the newest output). IBGE did not make these five and has not checked them. The flags are from Wikimedia Commons. The descriptions of the states are Learn Maps’ own.',
	groups: [
		{ id: 'people', name: 'People' },
		{ id: 'land', name: 'Land' },
		{ id: 'economy', name: 'Economy' },
		{ id: 'living', name: 'Living' }
	],
	layers: LAYERS
};
