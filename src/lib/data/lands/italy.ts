// Italy: its 20 regions, with what the lesson teaches about each and the figures its map
// can show. The map is drawn by scripts/build-land.ts (`pnpm land italy`), the flags are
// fetched by scripts/build-land-flags.ts (`pnpm land:flags italy`) and the figures by
// scripts/build-land-data.ts (`pnpm land:data italy`).
// Keep this file free of imports that Node cannot load directly: the build scripts do.

import { EUROPE_GROUPS, europeLayers } from './europe.ts';
import type { LandTable, Region, Unit } from './types.ts';

// The five areas ISTAT, the statistics office of Italy, sorts the regions into.
const REGIONS: readonly Region[] = [
	{ id: 'it-north-west', name: 'North-West' },
	{ id: 'it-north-east', name: 'North-East' },
	{ id: 'it-centre', name: 'Centre' },
	{ id: 'it-south', name: 'South' },
	{ id: 'it-islands', name: 'Islands' }
];

const slug = (name: string) =>
	name
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-');

type More = Partial<Pick<Unit, 'city' | 'kind' | 'also' | 'the'>>;

/**
 * A region: its area, its name in English, its code (ISO 3166-2), its capital, its
 * highest point and how high that is in metres, and its biggest city where that is not
 * the capital.
 */
function region(
	area: string,
	name: string,
	code: string,
	capital: string,
	peak: string,
	height: number,
	more: More = {}
): Unit {
	return {
		id: `it-${slug(name)}`,
		name,
		code,
		region: `it-${area}`,
		capital,
		// A capital with its region's name would give the answer away: Aosta.
		askCapital: !name.startsWith(capital),
		peak,
		height,
		shapes: true,
		jigsaw: true,
		...more
	};
}

// Five regions have a statute of their own, with more say over their own affairs.
const OWN = { kind: 'Autonomous region' } as const;

// In teaching order: each area from the north-west round.
const UNITS: readonly Unit[] = [
	region('north-west', 'Aosta Valley', '23', 'Aosta', 'Mont Blanc', 4806, {
		...OWN,
		the: true,
		also: ['Valle d’Aosta', 'Val d’Aosta']
	}),
	region('north-west', 'Piedmont', '21', 'Turin', 'Monte Rosa', 4618, { also: ['Piemonte'] }),
	region('north-west', 'Liguria', '42', 'Genoa', 'Monte Saccarello', 2201),
	region('north-west', 'Lombardy', '25', 'Milan', 'Piz Bernina', 4020, { also: ['Lombardia'] }),
	region('north-east', 'Trentino-Alto Adige', '32', 'Trento', 'Ortler', 3905, {
		...OWN,
		also: ['Trentino-South Tyrol', 'Trentino', 'South Tyrol', 'Südtirol']
	}),
	region('north-east', 'Veneto', '34', 'Venice', 'Marmolada', 3343),
	region('north-east', 'Friuli-Venezia Giulia', '36', 'Trieste', 'Monte Coglians', 2780, {
		...OWN,
		also: ['Friuli']
	}),
	region('north-east', 'Emilia-Romagna', '45', 'Bologna', 'Monte Cimone', 2165),
	region('centre', 'Tuscany', '52', 'Florence', 'Monte Prado', 2054, { also: ['Toscana'] }),
	region('centre', 'Umbria', '55', 'Perugia', 'Cima del Redentore', 2448),
	region('centre', 'Marche', '57', 'Ancona', 'Monte Vettore', 2476, { also: ['The Marches'] }),
	region('centre', 'Lazio', '62', 'Rome', 'Monte Gorzano', 2458, { also: ['Latium'] }),
	region('south', 'Abruzzo', '65', 'L’Aquila', 'Corno Grande', 2912, { city: 'Pescara' }),
	region('south', 'Molise', '67', 'Campobasso', 'La Meta', 2185),
	region('south', 'Campania', '72', 'Naples', 'La Gallinola', 1923),
	region('south', 'Apulia', '75', 'Bari', 'Monte Cornacchia', 1151, { also: ['Puglia'] }),
	region('south', 'Basilicata', '77', 'Potenza', 'Monte Pollino', 2248),
	region('south', 'Calabria', '78', 'Catanzaro', 'Serra Dolcedorme', 2267, {
		city: 'Reggio Calabria'
	}),
	region('islands', 'Sicily', '82', 'Palermo', 'Mount Etna', 3403, { ...OWN, also: ['Sicilia'] }),
	region('islands', 'Sardinia', '88', 'Cagliari', 'Punta La Marmora', 1834, {
		...OWN,
		also: ['Sardegna']
	})
];

// Eurostat counts Trentino-Alto Adige as two provinces, and these three figures cannot
// be put together from the two.
const TWO = ['32'] as const;

export const TABLE: LandTable = {
	id: 'italy',
	regions: REGIONS,
	units: UNITS,
	example: 'Umbria',
	pinWithin: 50,
	regionLabel: 'Part of Italy',
	figuresFrom: 'Eurostat',
	figuresTitle: 'The figures of the regions of Italy',
	figuresIntro: 'The figures come from Eurostat, the statistics office of the European Union.',
	figuresLicence: 'Eurostat lets all people use its figures if they name Eurostat as the source.',
	figuresNote:
		'Learn Maps calculates 2 of them from the counts of Eurostat. These are How crowded and Growth in 10 years. Eurostat counts Trentino-Alto Adige as 2 provinces, Bolzano and Trento. Learn Maps adds the 2 provinces together where the figure of the region follows exactly from their figures. It shows no figure where it does not: Life expectancy, People with a degree and Homes with internet. Eurostat is not responsible for these figures. The flags are from Wikimedia Commons, for the regions whose flag is in the public domain there. The highest points are from the lists in Wikipedia. Learn Maps wrote the descriptions of the regions.',
	groups: EUROPE_GROUPS,
	layers: europeLayers(
		'region',
		{
			population: [8.5e5, 1.45e6, 3.6e6, 4.7e6],
			density: [64, 120, 167, 263],
			growth: [-5.3, -4.3, -3.8, -1.1],
			'median-age': [48.1, 49.2, 50.2, 50.7],
			'over-65': [23.8, 24.9, 26.1, 27.3],
			area: [7800, 10800, 17200, 22900],
			gdp: [2.7e10, 4.6e10, 9.4e10, 1.64e11],
			'gdp-per-person': [24600, 32100, 39000, 43200],
			income: [17200, 19700, 23000, 23800],
			unemployment: [3.9, 4.6, 5.5, 9.3],
			'life-expectancy': [82.7, 83.5, 83.8, 84.2],
			degree: [18.6, 21.2, 23.5, 24.6],
			internet: [87.3, 92.4, 93.3, 94.5]
		},
		{ 'life-expectancy': TWO, degree: TWO, internet: TWO }
	)
};
