// Spain's map: its 17 autonomous communities and its two autonomous cities in Africa,
// each joined from the provinces Natural Earth draws.
import { geoConicConformal } from 'd3-geo';
import type { LandBuild } from './types.ts';

// Natural Earth names each province's community in its own way.
const COMMUNITY: Record<string, string> = {
	Andalucía: 'AN',
	Aragón: 'AR',
	Asturias: 'AS',
	'Canary Is.': 'CN',
	Cantabria: 'CB',
	'Castilla y León': 'CL',
	'Castilla-La Mancha': 'CM',
	Cataluña: 'CT',
	Ceuta: 'CE',
	Extremadura: 'EX',
	'Foral de Navarra': 'NC',
	Galicia: 'GA',
	'Islas Baleares': 'IB',
	'La Rioja': 'RI',
	Madrid: 'MD',
	Melilla: 'ML',
	Murcia: 'MC',
	'País Vasco': 'PV',
	Valenciana: 'VC'
};

export const BUILD: LandBuild = {
	countries: ['ES'],
	unitOf: ({ region }) => (region && COMMUNITY[region]) || 'unknown',
	merged: true,
	projection: () => geoConicConformal().parallels([37, 42]).rotate([3.5, 0]),
	// The Canary Islands are one unit, spread over 450 km of sea.
	far: 500,
	capitals: {
		GA: [-8.54, 42.88], // Santiago de Compostela
		AS: [-5.85, 43.36], // Oviedo
		CB: [-3.81, 43.46], // Santander
		PV: [-2.67, 42.85], // Vitoria-Gasteiz
		NC: [-1.64, 42.82], // Pamplona
		RI: [-2.45, 42.47], // Logroño
		AR: [-0.88, 41.65], // Zaragoza
		CT: [2.17, 41.39], // Barcelona
		CL: [-4.72, 41.65], // Valladolid
		MD: [-3.7, 40.42], // Madrid
		EX: [-6.34, 38.92], // Mérida
		CM: [-4.02, 39.86], // Toledo
		VC: [-0.38, 39.47], // Valencia
		MC: [-1.13, 37.99], // Murcia
		AN: [-5.98, 37.39], // Seville
		IB: [2.65, 39.57], // Palma
		CN: [-15.43, 28.12] // Las Palmas de Gran Canaria
	},
	// Only the flags Wikimedia Commons holds as public domain or with no rights kept.
	// Those of Andalusia, the Basque Country, Cantabria, Castile and León, Ceuta and
	// Melilla are there under licences that ask for more, which the flags script does
	// not take.
	flags: {
		GA: 'Flag of Galicia.svg',
		AS: 'Flag of Asturias.svg',
		NC: 'Bandera de Navarra.svg',
		RI: 'Bandera de La Rioja.svg',
		AR: 'Bandera de Aragón.svg',
		CT: 'Flag of Catalonia.svg',
		MD: 'Flag of the Community of Madrid.svg',
		EX: 'Flag of Extremadura, Spain (with coat of arms).svg',
		CM: 'Flag of Castilla-La Mancha.svg',
		VC: 'Flag of the Valencian Community (2x3).svg',
		MC: 'Flag of the Region of Murcia.svg',
		IB: 'Flag of the Balearic Islands.svg',
		CN: 'Flag of the Canary Islands.svg'
	},
	// The Canary Islands lie 1,000 km to the south-west, off Africa: they are drawn in
	// the bottom corner of the sheet, as maps of Spain draw them.
	insets: [{ units: ['CN'], move: [875, -490] }]
};
