// India's map: its 28 states and 8 union territories, from Natural Earth, with the
// borders the world's map draws.
import { geoConicConformal } from 'd3-geo';
import type { LandBuild } from './types.ts';

// Natural Earth keeps four codes India has since changed.
const NOW: Record<string, string> = { CT: 'CG', OR: 'OD', TG: 'TS', UT: 'UK' };

export const BUILD: LandBuild = {
	countries: ['IN'],
	unitOf: ({ iso_3166_2 }) => {
		const code = iso_3166_2.slice(3);
		return NOW[code] ?? code;
	},
	projection: () => geoConicConformal().parallels([12, 30]).rotate([-82.5, 0]),
	// Far enough for the Andaman and Nicobar Islands, 1,300 km out in the Bay of Bengal.
	far: 1600,
	// The coasts of Gujarat, the Sundarbans and the islands are heavy with detail.
	smooth: 0.6,
	capitals: {
		AN: [92.73, 11.67], // Sri Vijaya Puram
		AP: [80.52, 16.51], // Amaravati
		AR: [93.61, 27.08], // Itanagar
		AS: [91.79, 26.14], // Dispur
		BR: [85.14, 25.59], // Patna
		CH: [76.78, 30.73], // Chandigarh
		CG: [81.63, 21.25], // Raipur
		DH: [72.83, 20.41], // Daman
		DL: [77.21, 28.61], // New Delhi
		GA: [73.83, 15.49], // Panaji
		GJ: [72.64, 23.22], // Gandhinagar
		HP: [77.17, 31.1], // Shimla
		HR: [76.78, 30.73], // Chandigarh
		JH: [85.31, 23.34], // Ranchi
		JK: [74.8, 34.08], // Srinagar
		KA: [77.59, 12.97], // Bengaluru
		KL: [76.94, 8.52], // Thiruvananthapuram
		LA: [77.58, 34.16], // Leh
		LD: [72.64, 10.57], // Kavaratti
		MH: [72.88, 19.08], // Mumbai
		ML: [91.88, 25.57], // Shillong
		MN: [93.94, 24.82], // Imphal
		MP: [77.41, 23.26], // Bhopal
		MZ: [92.72, 23.73], // Aizawl
		NL: [94.11, 25.67], // Kohima
		OD: [85.82, 20.3], // Bhubaneswar
		PB: [76.78, 30.73], // Chandigarh
		PY: [79.83, 11.93], // Puducherry
		RJ: [75.79, 26.91], // Jaipur
		SK: [88.61, 27.33], // Gangtok
		TS: [78.47, 17.39], // Hyderabad
		TN: [80.27, 13.08], // Chennai
		TR: [91.28, 23.83], // Agartala
		UP: [80.95, 26.85], // Lucknow
		UK: [78.03, 30.32], // Dehradun
		WB: [88.36, 22.57] // Kolkata
	}
};
