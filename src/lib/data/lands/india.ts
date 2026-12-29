// India: its 28 states and 8 union territories, with what the lesson teaches about each.
// The map is drawn by scripts/build-land.ts (`pnpm land india`).
// Keep this file free of imports, bar types: the build scripts load it directly with Node.
//
// India has no figures here yet. The Reserve Bank of India's Handbook of Statistics on
// Indian States is published as PDF from a server that turns a build script away, and
// the census of 2011 could not be reached; the census of 2027 will replace it. When a
// source can be read, give it a file in scripts/lands and the layers below.

import type { LandTable, Region, Unit } from './types.ts';

// The zones of India's zonal councils, and the North Eastern Council's eight states.
// Lakshadweep and the Andaman and Nicobar Islands sit on no council: they come to the
// southern one as guests, and are taught with the south.
const REGIONS: readonly Region[] = [
	{ id: 'in-north', name: 'North' },
	{ id: 'in-central', name: 'Central' },
	{ id: 'in-east', name: 'East' },
	{ id: 'in-north-east', name: 'North-East' },
	{ id: 'in-west', name: 'West' },
	{ id: 'in-south', name: 'South' }
];

type More = Partial<
	Pick<
		Unit,
		| 'askCapital'
		| 'the'
		| 'plural'
		| 'note'
		| 'city'
		| 'peak'
		| 'height'
		| 'languages'
		| 'also'
		| 'shapes'
		| 'jigsaw'
	>
>;

const slug = (name: string) => name.toLowerCase().replaceAll(' ', '-');

/**
 * A state: its zone, its name, its code and its capital. Then what only some have: a
 * second seat or a shared one (`note`), a biggest city that is not the capital, the
 * highest point where it has a name (as Wikipedia lists them) and the language of the
 * state beside Hindi and English.
 *
 * A capital is not asked by name where two states share it (Chandigarh), where the
 * unit has two (Jammu and Kashmir, Ladakh) or where it gives the unit away.
 */
function state(zone: string, name: string, code: string, capital: string, more: More = {}): Unit {
	return {
		id: `in-${slug(name)}`,
		name,
		code,
		region: `in-${zone}`,
		capital,
		askCapital: true,
		shapes: true,
		jigsaw: true,
		...more
	};
}

/**
 * A union territory, ruled from New Delhi. Four are specks or scattered pieces, found
 * on the map but left out of the games of shapes: Chandigarh, Puducherry, Lakshadweep,
 * and Dadra and Nagar Haveli and Daman and Diu.
 */
const territory = (
	zone: string,
	name: string,
	code: string,
	capital: string,
	more: More = {}
): Unit => ({ ...state(zone, name, code, capital, more), kind: 'Union territory' });

// In teaching order: each zone from the north or west to the south or east.
const UNITS: readonly Unit[] = [
	territory('north', 'Jammu and Kashmir', 'JK', 'Srinagar', {
		askCapital: false,
		note: 'Jammu in winter',
		peak: 'Nun Peak',
		languages: 'Kashmiri and Dogri',
		height: 7135
	}),
	territory('north', 'Ladakh', 'LA', 'Leh', {
		askCapital: false,
		note: 'Shared with Kargil',
		peak: 'Saltoro Kangri',
		languages: 'Ladakhi',
		height: 7742
	}),
	state('north', 'Himachal Pradesh', 'HP', 'Shimla', {
		note: 'Dharamshala in winter',
		peak: 'Reo Purgyil',
		height: 6816
	}),
	state('north', 'Punjab', 'PB', 'Chandigarh', {
		askCapital: false,
		note: 'Shared with Haryana',
		city: 'Ludhiana',
		languages: 'Punjabi'
	}),
	territory('north', 'Chandigarh', 'CH', 'Chandigarh', {
		askCapital: false,
		shapes: false,
		jigsaw: false
	}),
	state('north', 'Haryana', 'HR', 'Chandigarh', {
		askCapital: false,
		note: 'Shared with Punjab',
		city: 'Faridabad',
		peak: 'Karoh Peak',
		height: 1467
	}),
	territory('north', 'Delhi', 'DL', 'New Delhi', {
		askCapital: false,
		peak: 'Deheri',
		height: 315,
		jigsaw: false
	}),
	state('north', 'Rajasthan', 'RJ', 'Jaipur', { peak: 'Guru Shikhar', height: 1722 }),
	state('central', 'Uttarakhand', 'UK', 'Dehradun', {
		note: 'Gairsain in summer',
		peak: 'Nanda Devi',
		height: 7817
	}),
	state('central', 'Uttar Pradesh', 'UP', 'Lucknow', { peak: 'Amsot Peak', height: 957 }),
	state('central', 'Madhya Pradesh', 'MP', 'Bhopal', {
		city: 'Indore',
		peak: 'Dhupgarh',
		height: 1352
	}),
	state('central', 'Chhattisgarh', 'CG', 'Raipur', { peak: 'Nandiraj', height: 1276 }),
	state('east', 'Bihar', 'BR', 'Patna', { peak: 'Someshwar Fort', height: 880 }),
	state('east', 'Jharkhand', 'JH', 'Ranchi', {
		city: 'Jamshedpur',
		peak: 'Parasnath',
		height: 1365
	}),
	state('east', 'West Bengal', 'WB', 'Kolkata', {
		peak: 'Sandakphu',
		languages: 'Bengali',
		height: 3636
	}),
	state('east', 'Odisha', 'OD', 'Bhubaneswar', {
		peak: 'Deomali',
		languages: 'Odia',
		height: 1672,
		also: ['Orissa']
	}),
	state('north-east', 'Sikkim', 'SK', 'Gangtok', {
		peak: 'Kangchenjunga',
		languages: 'Nepali',
		height: 8586
	}),
	state('north-east', 'Arunachal Pradesh', 'AR', 'Itanagar', { peak: 'Kangto', height: 7090 }),
	state('north-east', 'Assam', 'AS', 'Dispur', { city: 'Guwahati', languages: 'Assamese' }),
	state('north-east', 'Nagaland', 'NL', 'Kohima', {
		city: 'Dimapur',
		peak: 'Mount Saramati',
		height: 3826
	}),
	state('north-east', 'Manipur', 'MN', 'Imphal', {
		peak: 'Mount Tempü',
		languages: 'Meitei',
		height: 2994
	}),
	state('north-east', 'Mizoram', 'MZ', 'Aizawl', {
		peak: 'Phawngpui',
		languages: 'Mizo',
		height: 2157
	}),
	state('north-east', 'Tripura', 'TR', 'Agartala', {
		peak: 'Betlingchhip',
		languages: 'Bengali and Kokborok',
		height: 930
	}),
	state('north-east', 'Meghalaya', 'ML', 'Shillong', {
		peak: 'Shillong Peak',
		languages: 'Khasi and Garo',
		height: 1965
	}),
	state('west', 'Gujarat', 'GJ', 'Gandhinagar', {
		city: 'Ahmedabad',
		peak: 'Palghatiya Dongar',
		languages: 'Gujarati',
		height: 1340
	}),
	territory('west', 'Dadra and Nagar Haveli and Daman and Diu', 'DH', 'Daman', {
		city: 'Silvassa',
		languages: 'Gujarati',
		shapes: false,
		jigsaw: false
	}),
	state('west', 'Maharashtra', 'MH', 'Mumbai', {
		note: 'Nagpur in winter',
		peak: 'Kalsubai',
		languages: 'Marathi',
		height: 1646
	}),
	state('west', 'Goa', 'GA', 'Panaji', {
		city: 'Vasco da Gama',
		peak: 'Sonsogor',
		languages: 'Konkani',
		height: 1026
	}),
	state('south', 'Telangana', 'TS', 'Hyderabad', {
		peak: 'Doli Gutta',
		languages: 'Telugu',
		height: 965,
		also: ['TG']
	}),
	state('south', 'Andhra Pradesh', 'AP', 'Amaravati', {
		city: 'Visakhapatnam',
		peak: 'Arma Konda',
		languages: 'Telugu',
		height: 1680
	}),
	state('south', 'Karnataka', 'KA', 'Bengaluru', {
		peak: 'Mullayyanagiri',
		languages: 'Kannada',
		height: 1925
	}),
	state('south', 'Kerala', 'KL', 'Thiruvananthapuram', {
		peak: 'Anamudi',
		languages: 'Malayalam',
		height: 2695
	}),
	state('south', 'Tamil Nadu', 'TN', 'Chennai', {
		peak: 'Doddabetta',
		languages: 'Tamil',
		height: 2637
	}),
	territory('south', 'Puducherry', 'PY', 'Puducherry', {
		askCapital: false,
		languages: 'Tamil',
		also: ['Pondicherry'],
		shapes: false,
		jigsaw: false
	}),
	territory('south', 'Lakshadweep', 'LD', 'Kavaratti', {
		languages: 'Malayalam',
		shapes: false,
		jigsaw: false
	}),
	territory('south', 'Andaman and Nicobar Islands', 'AN', 'Sri Vijaya Puram', {
		the: true,
		plural: true,
		note: 'Called Port Blair until 2024',
		peak: 'Saddle Peak',
		height: 732
	})
];

export const TABLE: LandTable = {
	id: 'india',
	regions: REGIONS,
	units: UNITS,
	example: 'Rajasthan',
	pinWithin: 100,
	regionLabel: 'Zone',
	figuresTitle: 'The states and territories of India',
	figuresNote:
		'Learn Maps shows no figures for the states and territories of India at this time. It found no official table of them that it can read and credit. The highest points are from the lists in Wikipedia. Learn Maps wrote the descriptions.',
	groups: [],
	layers: []
};
