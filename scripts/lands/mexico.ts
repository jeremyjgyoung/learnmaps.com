// Mexico's map: its 31 states and Mexico City, from Natural Earth.
import { geoConicConformal } from 'd3-geo';
import type { LandBuild } from './types.ts';

export const BUILD: LandBuild = {
	countries: ['MX'],
	// Natural Earth still files Mexico City under its old name, the Federal District.
	// The one shape it gives no code is a reef far out in the Gulf.
	unitOf: ({ iso_3166_2 }) =>
		iso_3166_2.endsWith('~') ? null : iso_3166_2 === 'MX-DIF' ? 'CMX' : iso_3166_2.slice(3),
	// The conic projection Mexico's own maps use, with its two standard parallels.
	projection: () => geoConicConformal().parallels([17.5, 29.5]).rotate([102, 0]),
	// The Revillagigedo Islands and Guadalupe Island, far out in the Pacific, are left off.
	far: 250,
	capitals: {
		BCN: [-115.47, 32.62], // Mexicali
		SON: [-110.96, 29.07], // Hermosillo
		CHH: [-106.08, 28.64], // Chihuahua
		COA: [-101.0, 25.42], // Saltillo
		NLE: [-100.32, 25.67], // Monterrey
		TAM: [-99.14, 23.74], // Ciudad Victoria
		BCS: [-110.31, 24.14], // La Paz
		SIN: [-107.39, 24.81], // Culiacán
		DUR: [-104.67, 24.02], // Durango
		ZAC: [-102.57, 22.77], // Zacatecas
		SLP: [-100.98, 22.15], // San Luis Potosí
		AGU: [-102.29, 21.88], // Aguascalientes
		NAY: [-104.89, 21.51], // Tepic
		JAL: [-103.35, 20.67], // Guadalajara
		COL: [-103.72, 19.24], // Colima
		MIC: [-101.19, 19.7], // Morelia
		GUA: [-101.26, 21.02], // Guanajuato
		QUE: [-100.39, 20.59], // Querétaro
		HID: [-98.73, 20.12], // Pachuca
		MEX: [-99.66, 19.29], // Toluca
		TLA: [-98.24, 19.32], // Tlaxcala
		MOR: [-99.23, 18.92], // Cuernavaca
		PUE: [-98.2, 19.04], // Puebla
		GRO: [-99.5, 17.55], // Chilpancingo
		OAX: [-96.73, 17.06], // Oaxaca
		VER: [-96.92, 19.54], // Xalapa
		TAB: [-92.93, 17.99], // Villahermosa
		CHP: [-93.12, 16.75], // Tuxtla Gutiérrez
		CAM: [-90.53, 19.85], // Campeche
		YUC: [-89.62, 20.97], // Mérida
		ROO: [-88.3, 18.5] // Chetumal
	}
};
