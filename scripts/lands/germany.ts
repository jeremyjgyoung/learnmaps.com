// Germany's map: its 16 states, from Natural Earth.
import { geoConicConformal } from 'd3-geo';
import type { LandBuild } from './types.ts';

export const BUILD: LandBuild = {
	countries: ['DE'],
	unitOf: ({ iso_3166_2 }) => iso_3166_2.slice(3),
	// The conic projection Germany's own maps of the whole country use, with its two
	// standard parallels and its middle meridian.
	projection: () => geoConicConformal().parallels([48.67, 53.67]).rotate([-10.5, 0]),
	// Heligoland and the other islands of the North Sea and the Baltic are near and kept.
	far: 200,
	// Berlin and Hamburg are cities with no capital of their own, so they have no place here.
	capitals: {
		SH: [10.13, 54.32], // Kiel
		MV: [11.41, 53.63], // Schwerin
		HB: [8.81, 53.08], // Bremen
		NI: [9.73, 52.37], // Hanover
		BB: [13.06, 52.4], // Potsdam
		ST: [11.63, 52.13], // Magdeburg
		NW: [6.78, 51.23], // Düsseldorf
		HE: [8.24, 50.08], // Wiesbaden
		TH: [11.03, 50.98], // Erfurt
		SN: [13.74, 51.05], // Dresden
		RP: [8.27, 50.0], // Mainz
		SL: [7.0, 49.24], // Saarbrücken
		BW: [9.18, 48.78], // Stuttgart
		BY: [11.58, 48.14] // Munich
	},
	flags: {
		SH: 'Flag of Schleswig-Holstein.svg',
		HH: 'Flag of Hamburg.svg',
		MV: 'Flag of Mecklenburg-Western Pomerania.svg',
		HB: 'Flag of Bremen.svg',
		NI: 'Flag of Lower Saxony.svg',
		BE: 'Flag of Berlin.svg',
		BB: 'Flag of Brandenburg.svg',
		ST: 'Flag of Saxony-Anhalt.svg',
		NW: 'Flag of North Rhine-Westphalia.svg',
		HE: 'Flag of Hesse.svg',
		TH: 'Flag of Thuringia.svg',
		SN: 'Flag of Saxony.svg',
		RP: 'Flag of Rhineland-Palatinate.svg',
		SL: 'Flag of Saarland.svg',
		BW: 'Flag of Baden-Württemberg.svg',
		BY: 'Flag of Bavaria (lozengy).svg'
	}
};
