// Mexico: its 31 states and Mexico City, with what the lesson teaches about each and the
// figures its map can show. The map is drawn by scripts/build-land.ts (`pnpm land mexico`)
// and the figures are fetched by scripts/build-land-data.ts (`pnpm land:data mexico`).
// Keep this file free of imports, bar types: the build scripts load it directly with Node.

import type { LandLayer, LandTable, Unit } from './types.ts';

// The four regions the Bank of Mexico reports the country's economy by.
const REGIONS = [
	{ id: 'mx-north', name: 'North' },
	{ id: 'mx-centre-north', name: 'Centre-North' },
	{ id: 'mx-centre', name: 'Centre' },
	{ id: 'mx-south', name: 'South' }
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
 * A state: its name, its code (ISO 3166-2), its capital, the year it joined the
 * federation and its place in the order of joining, and its biggest city where that is
 * not the capital (by the 2020 census, which the figures script checks).
 */
function state(
	region: RegionId,
	name: string,
	code: string,
	capital: string | null,
	joined: number,
	order: number,
	more: More = {}
): Unit {
	return {
		id: `mx-${slug(name)}`,
		name,
		code,
		region,
		capital,
		// A capital with its state's name would give the answer away.
		askCapital: capital !== null && capital !== name,
		joined,
		order,
		// Said on its card, where "federal entity" would not do. Mexico City has its own.
		kind: 'State',
		shapes: true,
		jigsaw: true,
		...more
	};
}

// In teaching order: region by region from the north, and west to east within each.
const UNITS: readonly Unit[] = [
	state('mx-north', 'Baja California', 'BCN', 'Mexicali', 1952, 29, { city: 'Tijuana' }),
	state('mx-north', 'Sonora', 'SON', 'Hermosillo', 1824, 12),
	state('mx-north', 'Chihuahua', 'CHH', 'Chihuahua', 1824, 18, { city: 'Ciudad Juárez' }),
	state('mx-north', 'Coahuila', 'COA', 'Saltillo', 1824, 16),
	state('mx-north', 'Nuevo León', 'NLE', 'Monterrey', 1824, 15),
	state('mx-north', 'Tamaulipas', 'TAM', 'Ciudad Victoria', 1824, 14, { city: 'Reynosa' }),

	state('mx-centre-north', 'Baja California Sur', 'BCS', 'La Paz', 1974, 31),
	state('mx-centre-north', 'Sinaloa', 'SIN', 'Culiacán', 1830, 20),
	state('mx-centre-north', 'Durango', 'DUR', 'Durango', 1824, 17),
	state('mx-centre-north', 'Zacatecas', 'ZAC', 'Zacatecas', 1823, 10, { city: 'Guadalupe' }),
	state('mx-centre-north', 'San Luis Potosí', 'SLP', 'San Luis Potosí', 1823, 6),
	state('mx-centre-north', 'Aguascalientes', 'AGU', 'Aguascalientes', 1857, 24),
	state('mx-centre-north', 'Nayarit', 'NAY', 'Tepic', 1917, 28),
	state('mx-centre-north', 'Jalisco', 'JAL', 'Guadalajara', 1823, 9),
	state('mx-centre-north', 'Colima', 'COL', 'Colima', 1856, 22, { city: 'Manzanillo' }),
	state('mx-centre-north', 'Michoacán', 'MIC', 'Morelia', 1823, 5),

	state('mx-centre', 'Guanajuato', 'GUA', 'Guanajuato', 1823, 2, { city: 'León' }),
	state('mx-centre', 'Querétaro', 'QUE', 'Querétaro', 1823, 11),
	state('mx-centre', 'Hidalgo', 'HID', 'Pachuca', 1869, 26),
	state('mx-centre', 'State of Mexico', 'MEX', 'Toluca', 1823, 1, {
		city: 'Ecatepec',
		also: ['Mexico', 'México', 'Estado de México', 'Mexico State', 'Edomex'],
		the: true
	}),
	state('mx-centre', 'Mexico City', 'CMX', null, 2016, 32, {
		kind: 'The capital of Mexico',
		also: ['Ciudad de México', 'CDMX']
	}),
	state('mx-centre', 'Tlaxcala', 'TLA', 'Tlaxcala', 1856, 23, { city: 'San Pablo del Monte' }),
	state('mx-centre', 'Morelos', 'MOR', 'Cuernavaca', 1869, 27),
	state('mx-centre', 'Puebla', 'PUE', 'Puebla', 1823, 4),

	state('mx-south', 'Guerrero', 'GRO', 'Chilpancingo', 1849, 21, { city: 'Acapulco' }),
	state('mx-south', 'Oaxaca', 'OAX', 'Oaxaca', 1823, 3),
	state('mx-south', 'Veracruz', 'VER', 'Xalapa', 1823, 7),
	state('mx-south', 'Tabasco', 'TAB', 'Villahermosa', 1824, 13),
	state('mx-south', 'Chiapas', 'CHP', 'Tuxtla Gutiérrez', 1824, 19),
	state('mx-south', 'Campeche', 'CAM', 'Campeche', 1863, 25),
	state('mx-south', 'Yucatán', 'YUC', 'Mérida', 1823, 8),
	state('mx-south', 'Quintana Roo', 'ROO', 'Chetumal', 1974, 30, { city: 'Cancún' })
];

const CENSUS = 'INEGI, Population and Housing Census 2020';

const LAYERS: readonly LandLayer[] = [
	{
		id: 'population',
		group: 'people',
		name: 'Population',
		unit: 'people',
		suffix: '',
		about: 'This is the number of people who lived there at the census of 2020.',
		most: 'Most people',
		least: 'Fewest people',
		digits: 0,
		breaks: [1.5e6, 2.5e6, 3.5e6, 6e6],
		cite: `${CENSUS}, total population`,
		sources: ['inegi-census'],
		range: [5e5, 2.5e7],
		sum: true
	},
	{
		id: 'density',
		group: 'people',
		name: 'How crowded',
		unit: 'people per km²',
		suffix: ' per km²',
		about: 'This is the number of people for each km² of the state.',
		most: 'Most crowded',
		least: 'Least crowded',
		digits: 0,
		breaks: [20, 50, 90, 200],
		cite: `${CENSUS}, over the area of the state on the map`,
		sources: ['inegi-census', 'natural-earth-states'],
		range: [5, 8000]
	},
	{
		id: 'growth',
		group: 'people',
		name: 'Growth since 2010',
		unit: '% more people than in 2010',
		suffix: '%',
		about:
			'This shows how many more people the census of 2020 counted there than the census of 2010, as a percentage.',
		most: 'Most growth',
		least: 'Least growth',
		digits: 1,
		breaks: [9, 11, 14, 19],
		cite: 'INEGI, Population and Housing Censuses of 2020 and 2010, total population',
		sources: ['inegi-census'],
		range: [-5, 60]
	},
	{
		id: 'cities',
		group: 'people',
		name: 'People in towns and cities',
		unit: '% of people',
		suffix: '%',
		about:
			'This is the share of people who live in a locality of 2,500 people or more. The census counts such a locality as urban.',
		most: 'Most in towns and cities',
		least: 'Fewest in towns and cities',
		digits: 0,
		breaks: [62, 74, 84, 90],
		cite: `${CENSUS}, population of each locality`,
		sources: ['inegi-census'],
		range: [30, 100]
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
		breaks: [28.4, 29.3, 29.8, 30.5],
		cite: `${CENSUS}, population by five years of age`,
		sources: ['inegi-census'],
		range: [18, 45]
	},
	{
		id: 'born-elsewhere',
		group: 'people',
		name: 'Born in another state',
		unit: '% of people',
		suffix: '%',
		about:
			'This is the share of people who were born in a different state of Mexico and moved there.',
		most: 'Most born in another state',
		least: 'Fewest born in another state',
		digits: 1,
		breaks: [9, 12, 18, 25],
		cite: `${CENSUS}, population born in another state`,
		sources: ['inegi-census'],
		range: [1, 70]
	},
	{
		id: 'indigenous',
		group: 'people',
		name: 'Speakers of an Indigenous language',
		unit: '% of people aged 3 and over',
		suffix: '%',
		about:
			'This is the share of people aged 3 and over who speak an Indigenous language, such as Nahuatl or Maya. People spoke these languages in Mexico before Spanish.',
		most: 'Most speakers',
		least: 'Fewest speakers',
		digits: 1,
		breaks: [0.75, 1.8, 3, 10],
		cite: `${CENSUS}, population aged 3 and over that speaks an Indigenous language`,
		sources: ['inegi-census'],
		range: [0, 50]
	},
	{
		id: 'area',
		group: 'land',
		name: 'Area',
		unit: 'km²',
		suffix: ' km²',
		about: 'This is the area of the state. Learn Maps measures it on the borders of this map.',
		most: 'Largest',
		least: 'Smallest',
		digits: 0,
		breaks: [12000, 38000, 64000, 79000],
		cite: 'Learn Maps, from the borders of Natural Earth',
		sources: ['natural-earth-states'],
		range: [1000, 3e5],
		sum: true
	},
	{
		id: 'gdp',
		group: 'economy',
		name: 'Size of the economy',
		unit: 'pesos per year',
		suffix: ' pesos',
		about:
			'This is the value of everything made and every service sold there in a year, in Mexican pesos. It is the gross domestic product.',
		most: 'Largest economy',
		least: 'Smallest economy',
		digits: 0,
		breaks: [3.8e11, 6e11, 8.6e11, 1.4e12],
		cite: 'INEGI, System of National Accounts, gross domestic product by state at current prices',
		sources: ['inegi-gdp'],
		range: [5e10, 1e13],
		sum: true
	},
	{
		id: 'gdp-per-person',
		group: 'economy',
		name: 'Output per person',
		unit: 'pesos per person per year',
		suffix: ' pesos',
		about:
			'This is the size of the economy, divided by the number of people that the census of 2020 counted there. Oil is counted in the state it comes from.',
		most: 'Most output per person',
		least: 'Least output per person',
		digits: 0,
		breaks: [190000, 255000, 300000, 365000],
		cite: 'INEGI, gross domestic product by state, over the population at the census of 2020',
		sources: ['inegi-gdp', 'inegi-census'],
		range: [3e4, 2e6]
	},
	{
		id: 'schooling',
		group: 'living',
		name: 'Years of school',
		unit: 'years',
		suffix: ' years',
		about:
			'This is the average number of years of school that people aged 15 and over finished. Lower secondary school ends after 9 years.',
		most: 'Most years of school',
		least: 'Fewest years of school',
		digits: 1,
		breaks: [9.1, 9.7, 10, 10.35],
		cite: `${CENSUS}, average years of schooling of the population aged 15 and over`,
		sources: ['inegi-census'],
		range: [5, 14]
	},
	{
		id: 'illiteracy',
		group: 'living',
		name: 'Cannot read or write',
		unit: '% of people aged 15 and over',
		suffix: '%',
		about: 'This is the share of people aged 15 and over who cannot read or write a short message.',
		most: 'Most who cannot read or write',
		least: 'Fewest who cannot read or write',
		digits: 1,
		breaks: [2.1, 3.1, 4.4, 6.6],
		cite: `${CENSUS}, population aged 15 and over that cannot read or write`,
		sources: ['inegi-census'],
		range: [0.5, 25]
	},
	{
		id: 'internet',
		group: 'living',
		name: 'Homes with internet',
		unit: '% of homes',
		suffix: '%',
		about: 'This is the share of homes that had an internet connection at the census of 2020.',
		most: 'Most homes with internet',
		least: 'Fewest homes with internet',
		digits: 0,
		breaks: [40, 47, 57, 63],
		cite: `${CENSUS}, inhabited private homes with internet`,
		sources: ['inegi-census'],
		range: [10, 95]
	},
	{
		id: 'no-health-cover',
		group: 'living',
		name: 'No health service',
		unit: '% of people',
		suffix: '%',
		about:
			'This is the share of people who were not registered with a public or private health service at the census of 2020.',
		most: 'Most without a health service',
		least: 'Fewest without a health service',
		digits: 0,
		breaks: [18.5, 21, 25, 29],
		cite: `${CENSUS}, population not affiliated to health services`,
		sources: ['inegi-census'],
		range: [5, 60]
	}
];

export const TABLE: LandTable = {
	id: 'mexico',
	regions: REGIONS,
	units: UNITS,
	example: 'Sonora',
	pinWithin: 60,
	regionLabel: 'Region',
	joinedLabel: 'Joined the federation',
	figuresFrom: 'INEGI, the statistics office of Mexico',
	figuresTitle: 'The figures of the states of Mexico',
	figuresIntro:
		'The figures come from the files of INEGI, the statistics office of Mexico. Some of them are measured on the map.',
	figuresLicence: 'INEGI lets all people use its figures if they name INEGI as the source.',
	figuresNote:
		'Learn Maps calculates 6 of them. These are How crowded, Growth since 2010, People in towns and cities, Median age, Area and Output per person. It calculates Median age from the number of people in each 5 years of age, and measures Area on the map. For Output per person, it divides by the people of the census of 2020, which is the newest count. INEGI did not make these 6 figures and did not check them. Learn Maps wrote the descriptions of the states.',
	groups: [
		{ id: 'people', name: 'People' },
		{ id: 'land', name: 'Land' },
		{ id: 'economy', name: 'Economy' },
		{ id: 'living', name: 'Quality of life' }
	],
	layers: LAYERS
};
