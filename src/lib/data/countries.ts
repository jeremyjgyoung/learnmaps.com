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

export type Country = {
	id: string;
	name: string;
	capital: string;
	continent: ContinentId;
	region: string;
};

type RegionDef = [continent: ContinentId, region: string, capitals: Record<string, string>];

// Transcontinental countries follow one convention: Russia is listed under Europe;
// Turkey, Cyprus, Georgia, Armenia, Azerbaijan and Kazakhstan under Asia.
//
// The list is the 193 UN member states, the two UN observer states (Vatican City and
// Palestine), Taiwan and Kosovo, plus four territories that are large on the map:
// Greenland, Puerto Rico, Western Sahara and New Caledonia. countries.test.ts counts them.
const REGIONS: RegionDef[] = [
	[
		'north-america',
		'North America',
		{
			Canada: 'Ottawa',
			'United States': 'Washington, D.C.',
			Mexico: 'Mexico City',
			Greenland: 'Nuuk'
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
			'Puerto Rico': 'San Juan',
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
			Bolivia: 'Sucre and La Paz',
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
		'Southeast Asia',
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
			'Western Sahara': 'Laayoune (disputed territory)',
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
			'Equatorial Guinea': 'Malabo',
			'São Tomé and Príncipe': 'São Tomé',
			'South Sudan': 'Juba'
		}
	],
	[
		'africa',
		'East Africa',
		{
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
			'South Africa': 'Pretoria',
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
			'New Caledonia': 'Nouméa',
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

/** URL- and key-safe id from a country name: "Côte d'Ivoire" -> "cote-d-ivoire". */
export function slug(name: string): string {
	return name
		.normalize('NFD')
		.replace(/[̀-ͯ]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
}

/** Every country, in teaching order: grouped by continent, then by region. */
export const COUNTRIES: Country[] = CONTINENTS.flatMap((continent) =>
	REGIONS.filter(([c]) => c === continent.id).flatMap(([, region, capitals]) =>
		Object.entries(capitals).map(([name, capital]) => ({
			id: slug(name),
			name,
			capital,
			continent: continent.id,
			region
		}))
	)
);

export const COUNTRY: Record<string, Country> = Object.fromEntries(COUNTRIES.map((c) => [c.id, c]));

export function continentName(id: ContinentId): string {
	return CONTINENTS.find((c) => c.id === id)!.name;
}

export function isContinent(value: string): value is ContinentId {
	return CONTINENTS.some((c) => c.id === value);
}

export function countriesIn(continent: ContinentId): Country[] {
	return COUNTRIES.filter((c) => c.continent === continent);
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
