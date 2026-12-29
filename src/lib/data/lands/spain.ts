// Spain: its 17 autonomous communities and two autonomous cities, with what the lesson
// teaches about each and the figures its map can show. The map is drawn by
// scripts/build-land.ts (`pnpm land spain`), the flags are fetched by
// scripts/build-land-flags.ts (`pnpm land:flags spain`) and the figures by
// scripts/build-land-data.ts (`pnpm land:data spain`).
// Keep this file free of imports that Node cannot load directly: the build scripts do.

import { EUROPE_GROUPS, europeLayers } from './europe.ts';
import type { LandTable, Unit } from './types.ts';

const slug = (name: string) =>
	name
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-');

type More = Partial<
	Pick<Unit, 'city' | 'also' | 'the' | 'plural' | 'languages' | 'note' | 'askCapital'>
>;

/**
 * A community: its name in English, its code (ISO 3166-2), its capital, the year its
 * statute of autonomy began, and its biggest city where that is not the capital.
 * Spain is taught as one piece, so a community has no region.
 */
function community(
	name: string,
	code: string,
	capital: string,
	joined: number,
	more: More = {}
): Unit {
	return {
		id: `es-${slug(name)}`,
		name,
		code,
		region: 'spain',
		capital,
		// A capital with its community's name would give the answer away: Madrid, Murcia,
		// Valencia.
		askCapital: !name.startsWith(capital),
		joined,
		kind: 'Autonomous community',
		shapes: true,
		jigsaw: true,
		...more
	};
}

/** One of the two cities on the coast of Africa: found on the map, and no more. */
function city(name: string, code: string): Unit {
	return {
		id: `es-${slug(name)}`,
		name,
		code,
		region: 'spain',
		capital: null,
		askCapital: false,
		joined: 1995,
		kind: 'Autonomous city',
		shapes: false,
		jigsaw: false
	};
}

// In teaching order: along the north coast, down the middle, round the east and south,
// and out to the islands and the two cities.
const UNITS: readonly Unit[] = [
	community('Galicia', 'GA', 'Santiago de Compostela', 1981, {
		city: 'Vigo',
		languages: 'Galician'
	}),
	community('Asturias', 'AS', 'Oviedo', 1981, { city: 'Gijón' }),
	community('Cantabria', 'CB', 'Santander', 1981),
	community('Basque Country', 'PV', 'Vitoria-Gasteiz', 1979, {
		the: true,
		city: 'Bilbao',
		languages: 'Basque',
		also: ['País Vasco', 'Euskadi']
	}),
	community('Navarre', 'NC', 'Pamplona', 1982, {
		languages: 'Basque, in the north',
		also: ['Navarra']
	}),
	community('La Rioja', 'RI', 'Logroño', 1982, { also: ['Rioja'] }),
	community('Aragon', 'AR', 'Zaragoza', 1982, { also: ['Aragón'] }),
	community('Catalonia', 'CT', 'Barcelona', 1979, {
		languages: 'Catalan, and Aranese in one valley',
		also: ['Cataluña', 'Catalunya']
	}),
	community('Castile and León', 'CL', 'Valladolid', 1983, {
		also: ['Castilla y León', 'Castile-León']
	}),
	community('Madrid', 'MD', 'Madrid', 1983, { also: ['Community of Madrid'] }),
	community('Extremadura', 'EX', 'Mérida', 1983, { city: 'Badajoz' }),
	community('Castilla-La Mancha', 'CM', 'Toledo', 1982, {
		city: 'Albacete',
		also: ['Castile-La Mancha']
	}),
	community('Valencian Community', 'VC', 'Valencia', 1982, {
		the: true,
		languages: 'Valencian',
		also: ['Valencia', 'Comunitat Valenciana']
	}),
	community('Murcia', 'MC', 'Murcia', 1982, { also: ['Region of Murcia'] }),
	community('Andalusia', 'AN', 'Seville', 1981, { also: ['Andalucía'] }),
	community('Balearic Islands', 'IB', 'Palma', 1983, {
		the: true,
		plural: true,
		languages: 'Catalan',
		also: ['Balearics', 'Illes Balears', 'Islas Baleares']
	}),
	community('Canary Islands', 'CN', 'Las Palmas de Gran Canaria', 1982, {
		the: true,
		plural: true,
		// Two cities share the seat, so neither is asked for by name.
		askCapital: false,
		note: 'Shared with Santa Cruz de Tenerife',
		also: ['Canaries', 'Canarias', 'Islas Canarias']
	}),
	city('Ceuta', 'CE'),
	city('Melilla', 'ML')
];

export const TABLE: LandTable = {
	id: 'spain',
	regions: [],
	units: UNITS,
	example: 'Aragon',
	pinWithin: 50,
	regionLabel: 'Region',
	joinedLabel: 'Gained self-government',
	figuresFrom: 'Eurostat',
	figuresTitle: 'The figures of the communities of Spain',
	figuresIntro: 'The figures come from Eurostat, the statistics office of the European Union.',
	figuresLicence: 'Eurostat lets all people use its figures if they name Eurostat as the source.',
	figuresNote:
		'Learn Maps calculates 2 of them from the counts of Eurostat. These are How crowded and Growth in 10 years. Eurostat is not responsible for these 2 figures. The flags are from Wikimedia Commons, for the communities whose flag is in the public domain there. Learn Maps wrote the descriptions of the communities.',
	groups: EUROPE_GROUPS,
	layers: europeLayers('community', {
		population: [5.9e5, 1.24e6, 2.1e6, 2.7e6],
		density: [28, 95, 140, 300],
		growth: [-1.2, 2.9, 3.4, 8.3],
		'median-age': [43.2, 45.4, 45.7, 48.3],
		'over-65': [17, 19.7, 21, 24.2],
		area: [5000, 8000, 11300, 41600],
		gdp: [1.77e10, 4.2e10, 5.5e10, 9.1e10],
		'gdp-per-person': [25200, 27600, 30200, 36700],
		income: [15300, 16100, 18500, 19900],
		unemployment: [8, 8.4, 8.8, 13.5],
		'life-expectancy': [83.2, 83.5, 83.9, 84.3],
		degree: [34.5, 36.7, 41.4, 46.9],
		internet: [96.85, 97.25, 97.55, 98.5]
	})
};
