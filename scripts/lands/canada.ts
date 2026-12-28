// Canada's map: its ten provinces and three territories, from Natural Earth.
import { geoConicConformal } from 'd3-geo';
import type { LandBuild } from './types.ts';

export const BUILD: LandBuild = {
	countries: ['CA'],
	unitOf: ({ iso_3166_2 }) => iso_3166_2.slice(3),
	// The conic projection Statistics Canada draws the country in, with its two standard
	// parallels and its middle meridian.
	projection: () => geoConicConformal().parallels([49, 77]).rotate([91.87, 0]),
	// The islands of the Arctic are a long way from the mainland and all are kept.
	far: 4000,
	// Thousands of islands: drawn a little plainer, the map is two thirds the weight.
	smooth: 1,
	capitals: {
		BC: [-123.37, 48.43], // Victoria
		AB: [-113.49, 53.55], // Edmonton
		SK: [-104.62, 50.45], // Regina
		MB: [-97.14, 49.9], // Winnipeg
		ON: [-79.38, 43.65], // Toronto
		QC: [-71.21, 46.81], // Quebec City
		NB: [-66.64, 45.96], // Fredericton
		PE: [-63.13, 46.24], // Charlottetown
		NS: [-63.57, 44.65], // Halifax
		NL: [-52.71, 47.56], // St. John's
		YT: [-135.06, 60.72], // Whitehorse
		NT: [-114.37, 62.45], // Yellowknife
		NU: [-68.52, 63.75] // Iqaluit
	},
	flags: {
		BC: 'Flag of British Columbia.svg',
		AB: 'Flag of Alberta.svg',
		SK: 'Flag of Saskatchewan.svg',
		MB: 'Flag of Manitoba.svg',
		ON: 'Flag of Ontario.svg',
		QC: 'Flag of Quebec.svg',
		NB: 'Flag of New Brunswick.svg',
		PE: 'Flag of Prince Edward Island.svg',
		NS: 'Flag of Nova Scotia.svg',
		NL: 'Flag of Newfoundland and Labrador.svg',
		YT: 'Flag of Yukon.svg',
		NT: 'Flag of the Northwest Territories.svg',
		NU: 'Flag of Nunavut.svg'
	}
};
