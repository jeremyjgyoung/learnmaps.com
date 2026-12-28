// Italy's map: its 20 regions, each joined from the provinces Natural Earth draws.
import { geoConicConformal } from 'd3-geo';
import type { LandBuild } from './types.ts';

export const BUILD: LandBuild = {
	countries: ['IT'],
	// Natural Earth names each province's region by its ISO code: "IT-21".
	unitOf: ({ region_cod }) => region_cod?.slice(3) ?? null,
	merged: true,
	projection: () => geoConicConformal().parallels([38, 46]).rotate([-12.5, 0]),
	// Near enough for Elba, the Aeolian Islands and Pantelleria; Lampedusa, nearer Africa
	// than Sicily, is kept too.
	far: 320,
	capitals: {
		'21': [7.69, 45.07], // Turin
		'23': [7.32, 45.74], // Aosta
		'25': [9.19, 45.46], // Milan
		'32': [11.12, 46.07], // Trento
		'34': [12.33, 45.44], // Venice
		'36': [13.77, 45.65], // Trieste
		'42': [8.93, 44.41], // Genoa
		'45': [11.34, 44.49], // Bologna
		'52': [11.25, 43.77], // Florence
		'55': [12.39, 43.11], // Perugia
		'57': [13.52, 43.62], // Ancona
		'62': [12.5, 41.9], // Rome
		'65': [13.4, 42.35], // L’Aquila
		'67': [14.66, 41.56], // Campobasso
		'72': [14.27, 40.85], // Naples
		'75': [16.87, 41.12], // Bari
		'77': [15.8, 40.64], // Potenza
		'78': [16.6, 38.91], // Catanzaro
		'82': [13.36, 38.12], // Palermo
		'88': [9.11, 39.22] // Cagliari
	},
	// Only the flags Wikimedia Commons holds as public domain. Those of Veneto, Tuscany,
	// Emilia-Romagna, Apulia and Sardinia are there under a share-alike licence, which the
	// flags script does not take.
	flags: {
		'21': 'Flag of Piedmont.svg',
		'23': "Flag of Valle d'Aosta.svg",
		'25': 'Flag of Lombardy.svg',
		'32': 'Flag of Trentino-South Tyrol.svg',
		'36': 'Flag of Friuli-Venezia Giulia.svg',
		'42': 'Flag of Liguria.svg',
		'55': 'Flag of Umbria.svg',
		'57': 'Flag of Marche.svg',
		'62': 'Flag of Lazio.svg',
		'65': 'Flag of Abruzzo.svg',
		'67': 'Flag of Molise.svg',
		'72': 'Flag of Campania.svg',
		'77': 'Flag of Basilicata.svg',
		'78': 'Flag of Calabria.svg',
		'82': 'Flag of Sicily.svg'
	}
};
