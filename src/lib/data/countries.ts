// Country facts used across the app. Geometry lives in ./generated (see scripts/build-map.ts).
// Keep this file free of imports: the build script loads it directly with Node.

export const CONTINENTS = [
	{ id: 'africa', name: 'Africa' },
	{ id: 'asia', name: 'Asia' },
	{ id: 'europe', name: 'Europe' },
	{ id: 'north-america', name: 'North America' },
	{ id: 'south-america', name: 'South America' },
	{ id: 'oceania', name: 'Oceania' }
] as const;

export type ContinentId = (typeof CONTINENTS)[number]['id'];

export type Kind = 'country' | 'territory';

export type Country = {
	id: string;
	name: string;
	capital: string;
	continent: ContinentId;
	/** Heading the place is taught under, e.g. "West Africa" or "Territories". */
	region: string;
	/** 'country' for the 197 states; 'territory' for dependencies and disputed areas. */
	kind: Kind;
	/** What the place is: "UN member state", "Autonomous territory of Denmark" and so on. */
	status: string;
	/** The name a state that others dispute uses for itself, e.g. "Republic of Kosovo". */
	ownName: string | null;
	/** It has no coast on the open sea. The Caspian Sea counts as a lake. */
	landlocked: boolean;
};

type RegionDef = [continent: ContinentId, region: string, capitals: Record<string, string>];
type TerritoryDef = [
	continent: ContinentId,
	heading: string,
	places: Record<string, [capital: string, status: string]>
];

export const MEMBER = 'UN member state';

// The countries below that are not UN member states.
const OTHER_STATES: Record<string, string> = {
	'Vatican City': 'UN observer state',
	Palestine: 'UN observer state',
	Taiwan: 'Partially recognised state',
	Kosovo: 'Partially recognised state'
};

// States whose standing is disputed, by the name each uses for itself.
const OWN_NAMES: Record<string, string> = {
	'Vatican City': 'Vatican City State',
	Palestine: 'State of Palestine',
	Taiwan: 'Republic of China (Taiwan)',
	Kosovo: 'Republic of Kosovo',
	'Northern Cyprus': 'Turkish Republic of Northern Cyprus',
	Somaliland: 'Republic of Somaliland',
	'Western Sahara': 'Sahrawi Arab Democratic Republic'
};

// The places with no coast on the open sea. Azerbaijan, Kazakhstan and Turkmenistan have
// shores on the Caspian Sea only, which is a lake. countries.test.ts checks the names.
export const LANDLOCKED: readonly string[] = [
	'Afghanistan',
	'Andorra',
	'Armenia',
	'Austria',
	'Azerbaijan',
	'Belarus',
	'Bhutan',
	'Bolivia',
	'Botswana',
	'Burkina Faso',
	'Burundi',
	'Central African Republic',
	'Chad',
	'Czechia',
	'Eswatini',
	'Ethiopia',
	'Hungary',
	'Kazakhstan',
	'Kosovo',
	'Kyrgyzstan',
	'Laos',
	'Lesotho',
	'Liechtenstein',
	'Luxembourg',
	'Malawi',
	'Mali',
	'Moldova',
	'Mongolia',
	'Nepal',
	'Niger',
	'North Macedonia',
	'Paraguay',
	'Rwanda',
	'San Marino',
	'Serbia',
	'Slovakia',
	'South Sudan',
	'Switzerland',
	'Tajikistan',
	'Turkmenistan',
	'Uganda',
	'Uzbekistan',
	'Vatican City',
	'Zambia',
	'Zimbabwe'
];

// Transcontinental countries follow one convention: Russia is listed under Europe;
// Turkey, Cyprus, Georgia, Armenia, Azerbaijan and Kazakhstan under Asia.
//
// The countries are the 193 UN member states, the two UN observer states (Vatican City
// and Palestine), Taiwan and Kosovo: 197. Territories and disputed areas are listed
// separately in TERRITORIES. countries.test.ts counts both.
//
// A place has one capital here: the city its pin marks, and the name the games ask for.
// A note in brackets after it says what else is true: a second seat, a dispute. The other
// cities a typed answer may give are in CAPITAL_ALSO (../games/naming.ts).
const REGIONS: RegionDef[] = [
	[
		'north-america',
		'North America',
		{
			Canada: 'Ottawa',
			'United States': 'Washington, D.C.',
			Mexico: 'Mexico City'
		}
	],
	[
		'north-america',
		'Central America & Caribbean',
		{
			Guatemala: 'Guatemala City',
			Belize: 'Belmopan',
			Honduras: 'Tegucigalpa',
			'El Salvador': 'San Salvador',
			Nicaragua: 'Managua',
			'Costa Rica': 'San José',
			Panama: 'Panama City',
			Cuba: 'Havana',
			Haiti: 'Port-au-Prince',
			'Dominican Republic': 'Santo Domingo',
			Jamaica: 'Kingston',
			Bahamas: 'Nassau',
			'Saint Kitts and Nevis': 'Basseterre',
			'Antigua and Barbuda': "St. John's",
			Dominica: 'Roseau',
			'Saint Lucia': 'Castries',
			'Saint Vincent and the Grenadines': 'Kingstown',
			Barbados: 'Bridgetown',
			Grenada: "St. George's",
			'Trinidad and Tobago': 'Port of Spain'
		}
	],
	[
		'south-america',
		'South America',
		{
			Brazil: 'Brasília',
			Argentina: 'Buenos Aires',
			Chile: 'Santiago',
			Peru: 'Lima',
			Colombia: 'Bogotá',
			Venezuela: 'Caracas',
			Ecuador: 'Quito',
			Bolivia: 'Sucre (the government is in La Paz)',
			Paraguay: 'Asunción',
			Uruguay: 'Montevideo',
			Guyana: 'Georgetown',
			Suriname: 'Paramaribo'
		}
	],
	[
		'europe',
		'Northern Europe',
		{
			Iceland: 'Reykjavík',
			Norway: 'Oslo',
			Sweden: 'Stockholm',
			Finland: 'Helsinki',
			Denmark: 'Copenhagen',
			Estonia: 'Tallinn',
			Latvia: 'Riga',
			Lithuania: 'Vilnius',
			Ireland: 'Dublin',
			'United Kingdom': 'London'
		}
	],
	[
		'europe',
		'Western Europe',
		{
			France: 'Paris',
			Germany: 'Berlin',
			Netherlands: 'Amsterdam',
			Belgium: 'Brussels',
			Luxembourg: 'Luxembourg',
			Switzerland: 'Bern',
			Austria: 'Vienna',
			Portugal: 'Lisbon',
			Spain: 'Madrid',
			Italy: 'Rome',
			Andorra: 'Andorra la Vella',
			Monaco: 'Monaco',
			Liechtenstein: 'Vaduz',
			'San Marino': 'San Marino',
			'Vatican City': 'Vatican City',
			Malta: 'Valletta'
		}
	],
	[
		'europe',
		'Eastern Europe & Balkans',
		{
			Poland: 'Warsaw',
			Czechia: 'Prague',
			Slovakia: 'Bratislava',
			Hungary: 'Budapest',
			Romania: 'Bucharest',
			Bulgaria: 'Sofia',
			Serbia: 'Belgrade',
			Croatia: 'Zagreb',
			'Bosnia and Herzegovina': 'Sarajevo',
			Slovenia: 'Ljubljana',
			Albania: 'Tirana',
			'North Macedonia': 'Skopje',
			Greece: 'Athens',
			Kosovo: 'Pristina',
			Montenegro: 'Podgorica',
			Moldova: 'Chișinău',
			Ukraine: 'Kyiv',
			Belarus: 'Minsk',
			Russia: 'Moscow'
		}
	],
	[
		'asia',
		'Central Asia & Caucasus',
		{
			Kazakhstan: 'Astana',
			Uzbekistan: 'Tashkent',
			Turkmenistan: 'Ashgabat',
			Kyrgyzstan: 'Bishkek',
			Tajikistan: 'Dushanbe',
			Georgia: 'Tbilisi',
			Armenia: 'Yerevan',
			Azerbaijan: 'Baku'
		}
	],
	[
		'asia',
		'Middle East',
		{
			Turkey: 'Ankara',
			Syria: 'Damascus',
			Lebanon: 'Beirut',
			Israel: 'Jerusalem (status disputed)',
			Palestine: 'Ramallah (administrative)',
			Jordan: 'Amman',
			Iraq: 'Baghdad',
			Iran: 'Tehran',
			'Saudi Arabia': 'Riyadh',
			Yemen: "Sana'a",
			Oman: 'Muscat',
			'United Arab Emirates': 'Abu Dhabi',
			Qatar: 'Doha',
			Kuwait: 'Kuwait City',
			Bahrain: 'Manama',
			Cyprus: 'Nicosia'
		}
	],
	[
		'asia',
		'South Asia',
		{
			India: 'New Delhi',
			Pakistan: 'Islamabad',
			Afghanistan: 'Kabul',
			Nepal: 'Kathmandu',
			Bhutan: 'Thimphu',
			Bangladesh: 'Dhaka',
			'Sri Lanka': 'Sri Jayawardenepura Kotte',
			Maldives: 'Malé'
		}
	],
	[
		'asia',
		'East Asia',
		{
			China: 'Beijing',
			Mongolia: 'Ulaanbaatar',
			Japan: 'Tokyo',
			'South Korea': 'Seoul',
			'North Korea': 'Pyongyang',
			Taiwan: 'Taipei'
		}
	],
	[
		'asia',
		'South-East Asia',
		{
			Myanmar: 'Naypyidaw',
			Thailand: 'Bangkok',
			Laos: 'Vientiane',
			Vietnam: 'Hanoi',
			Cambodia: 'Phnom Penh',
			Malaysia: 'Kuala Lumpur',
			Singapore: 'Singapore',
			Indonesia: 'Jakarta',
			Philippines: 'Manila',
			Brunei: 'Bandar Seri Begawan',
			'Timor-Leste': 'Dili'
		}
	],
	[
		'africa',
		'North Africa',
		{
			Morocco: 'Rabat',
			Algeria: 'Algiers',
			Tunisia: 'Tunis',
			Libya: 'Tripoli',
			Egypt: 'Cairo',
			Sudan: 'Khartoum'
		}
	],
	[
		'africa',
		'West Africa',
		{
			Mauritania: 'Nouakchott',
			Mali: 'Bamako',
			Niger: 'Niamey',
			Nigeria: 'Abuja',
			Senegal: 'Dakar',
			'Cabo Verde': 'Praia',
			Gambia: 'Banjul',
			'Guinea-Bissau': 'Bissau',
			Guinea: 'Conakry',
			'Sierra Leone': 'Freetown',
			Liberia: 'Monrovia',
			"Côte d'Ivoire": 'Yamoussoukro',
			Ghana: 'Accra',
			Togo: 'Lomé',
			Benin: 'Porto-Novo',
			'Burkina Faso': 'Ouagadougou'
		}
	],
	[
		'africa',
		'Central Africa',
		{
			Chad: "N'Djamena",
			Cameroon: 'Yaoundé',
			'Central African Republic': 'Bangui',
			'DR Congo': 'Kinshasa',
			'Republic of the Congo': 'Brazzaville',
			Gabon: 'Libreville',
			'Equatorial Guinea': 'Ciudad de la Paz',
			'São Tomé and Príncipe': 'São Tomé'
		}
	],
	[
		'africa',
		'East Africa',
		{
			'South Sudan': 'Juba',
			Ethiopia: 'Addis Ababa',
			Eritrea: 'Asmara',
			Djibouti: 'Djibouti City',
			Somalia: 'Mogadishu',
			Kenya: 'Nairobi',
			Uganda: 'Kampala',
			Rwanda: 'Kigali',
			Burundi: 'Gitega',
			Tanzania: 'Dodoma',
			Madagascar: 'Antananarivo',
			Comoros: 'Moroni',
			Seychelles: 'Victoria',
			Mauritius: 'Port Louis'
		}
	],
	[
		'africa',
		'Southern Africa',
		{
			Angola: 'Luanda',
			Zambia: 'Lusaka',
			Malawi: 'Lilongwe',
			Mozambique: 'Maputo',
			Zimbabwe: 'Harare',
			Botswana: 'Gaborone',
			Namibia: 'Windhoek',
			'South Africa': 'Pretoria (one of 3 capitals, with Cape Town and Bloemfontein)',
			Lesotho: 'Maseru',
			Eswatini: 'Mbabane'
		}
	],
	[
		'oceania',
		'Oceania',
		{
			Australia: 'Canberra',
			'New Zealand': 'Wellington',
			'Papua New Guinea': 'Port Moresby',
			Fiji: 'Suva',
			'Solomon Islands': 'Honiara',
			Vanuatu: 'Port Vila',
			Palau: 'Ngerulmud',
			Micronesia: 'Palikir',
			'Marshall Islands': 'Majuro',
			Nauru: 'Yaren (no official capital)',
			Kiribati: 'South Tarawa',
			Tuvalu: 'Funafuti',
			Samoa: 'Apia',
			Tonga: 'Nukuʻalofa'
		}
	]
];

const UK = 'British Overseas Territory';
const CROWN = 'British Crown Dependency';
const US = 'Territory of the United States';
const FRENCH_DEPARTMENT = 'Overseas department of France';
const FRENCH_COLLECTIVITY = 'Overseas collectivity of France';
const DUTCH = 'Country in the Kingdom of the Netherlands';
const DANISH = 'Autonomous territory of Denmark';
const WITH_NEW_ZEALAND = 'Self-governing, in free association with New Zealand';

// Places that are not on the list of countries: territories that belong to a country,
// and areas whose status is disputed. Each continent teaches them after its countries.
// Only inhabited places that the map data can draw are here (see scripts/build-map.ts).
const TERRITORIES: TerritoryDef[] = [
	[
		'north-america',
		'Territories',
		{
			Greenland: ['Nuuk', DANISH],
			'Saint Pierre and Miquelon': ['Saint-Pierre', FRENCH_COLLECTIVITY],
			Bermuda: ['Hamilton', UK],
			'Turks and Caicos Islands': ['Cockburn Town', UK],
			'Cayman Islands': ['George Town', UK],
			'Puerto Rico': ['San Juan', US],
			'U.S. Virgin Islands': ['Charlotte Amalie', US],
			'British Virgin Islands': ['Road Town', UK],
			Anguilla: ['The Valley', UK],
			'Saint Martin': ['Marigot', FRENCH_COLLECTIVITY],
			'Sint Maarten': ['Philipsburg', DUTCH],
			'Saint Barthélemy': ['Gustavia', FRENCH_COLLECTIVITY],
			Montserrat: ['Brades (Plymouth was abandoned)', UK],
			Guadeloupe: ['Basse-Terre', FRENCH_DEPARTMENT],
			Martinique: ['Fort-de-France', FRENCH_DEPARTMENT],
			Aruba: ['Oranjestad', DUTCH],
			Curaçao: ['Willemstad', DUTCH]
		}
	],
	[
		'south-america',
		'Territories',
		{
			'French Guiana': ['Cayenne', FRENCH_DEPARTMENT],
			'Falkland Islands': ['Stanley', `${UK}, claimed by Argentina`]
		}
	],
	[
		'europe',
		'Territories',
		{
			'Faroe Islands': ['Tórshavn', DANISH],
			Åland: ['Mariehamn', 'Autonomous region of Finland'],
			'Isle of Man': ['Douglas', CROWN],
			Guernsey: ['Saint Peter Port', CROWN],
			Jersey: ['Saint Helier', CROWN],
			Gibraltar: ['Gibraltar', `${UK}, claimed by Spain`]
		}
	],
	[
		'asia',
		'Territories & disputed areas',
		{
			'Northern Cyprus': ['North Nicosia', 'Self-declared state, recognised only by Turkey'],
			'Hong Kong': ['Hong Kong', 'Special administrative region of China'],
			Macao: ['Macao', 'Special administrative region of China']
		}
	],
	[
		'africa',
		'Territories & disputed areas',
		{
			// The map draws only the part Morocco does not control; the rest is drawn in Morocco.
			'Western Sahara': [
				'Laayoune (in the part that Morocco controls)',
				'Disputed territory: the map shows only the part that Morocco does not control'
			],
			Somaliland: ['Hargeisa', 'Self-declared state, claimed by Somalia'],
			'Saint Helena': ['Jamestown', UK],
			Mayotte: ['Mamoudzou', `${FRENCH_DEPARTMENT}, claimed by Comoros`],
			Réunion: ['Saint-Denis', FRENCH_DEPARTMENT]
		}
	],
	[
		'oceania',
		'Territories',
		{
			'New Caledonia': ['Nouméa', 'Special collectivity of France'],
			'Norfolk Island': ['Kingston', 'External territory of Australia'],
			Guam: ['Hagåtña', US],
			'Northern Mariana Islands': ['Saipan', US],
			'Wallis and Futuna': ['Mata-Utu', FRENCH_COLLECTIVITY],
			Tokelau: ['None (each of the 3 atolls governs itself)', 'Territory of New Zealand'],
			'American Samoa': ['Pago Pago', US],
			Niue: ['Alofi', WITH_NEW_ZEALAND],
			'Cook Islands': ['Avarua', WITH_NEW_ZEALAND],
			'French Polynesia': ['Papeete', FRENCH_COLLECTIVITY],
			'Pitcairn Islands': ['Adamstown', UK]
		}
	]
];

/** URL- and key-safe id from a country name: "Côte d'Ivoire" -> "cote-d-ivoire". */
export function slug(name: string): string {
	return name
		.normalize('NFD')
		.replace(/[̀-ͯ]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
}

/**
 * Every place with a lesson, in teaching order: grouped by continent, then by region,
 * with a continent's territories after its countries.
 */
export const COUNTRIES: Country[] = CONTINENTS.flatMap((continent) => [
	...REGIONS.filter(([c]) => c === continent.id).flatMap(([, region, capitals]) =>
		Object.entries(capitals).map(([name, capital]): Country => ({
			id: slug(name),
			name,
			capital,
			continent: continent.id,
			region,
			kind: 'country',
			status: OTHER_STATES[name] ?? MEMBER,
			ownName: OWN_NAMES[name] ?? null,
			landlocked: LANDLOCKED.includes(name)
		}))
	),
	...TERRITORIES.filter(([c]) => c === continent.id).flatMap(([, region, places]) =>
		Object.entries(places).map(([name, [capital, status]]): Country => ({
			id: slug(name),
			name,
			capital,
			continent: continent.id,
			region,
			kind: 'territory',
			status,
			ownName: OWN_NAMES[name] ?? null,
			landlocked: LANDLOCKED.includes(name)
		}))
	)
]);

export const COUNTRY: Record<string, Country> = Object.fromEntries(COUNTRIES.map((c) => [c.id, c]));

export function continentName(id: ContinentId): string {
	return CONTINENTS.find((c) => c.id === id)!.name;
}

export function isContinent(value: string): value is ContinentId {
	return CONTINENTS.some((c) => c.id === value);
}

/** What a round's "where" is called: a continent's name, or "Everywhere" for the world. */
export function scopeName(scope: string): string {
	return isContinent(scope) ? continentName(scope) : 'Everywhere';
}

/** A round's places in words, for the line that sums up its setup: "Europe · countries only". */
export function placesName(scope: string, territories: boolean): string {
	return `${scopeName(scope)} · ${territories ? 'with territories' : 'countries only'}`;
}

/** Every place in a continent, territories included. */
export function countriesIn(continent: ContinentId): Country[] {
	return COUNTRIES.filter((c) => c.continent === continent);
}

/** The places a quiz can ask about: a continent or 'world', with or without territories. */
export function quizPool(scope: string, territories: boolean): Country[] {
	const places = isContinent(scope) ? countriesIn(scope) : COUNTRIES;
	return territories ? places : places.filter((c) => c.kind === 'country');
}

/** Countries of a continent grouped under their region heading, in teaching order. */
export function regionsIn(continent: ContinentId): { region: string; countries: Country[] }[] {
	const groups: { region: string; countries: Country[] }[] = [];
	for (const country of countriesIn(continent)) {
		const last = groups[groups.length - 1];
		if (last && last.region === country.region) last.countries.push(country);
		else groups.push({ region: country.region, countries: [country] });
	}
	return groups;
}
