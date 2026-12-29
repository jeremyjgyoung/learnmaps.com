// Japan: its 47 prefectures, with what the lesson teaches about each and the figures its
// map can show. The map is drawn by scripts/build-land.ts (`pnpm land japan`), the flags
// are fetched by scripts/build-land-flags.ts (`pnpm land:flags japan`) and the figures by
// scripts/build-land-data.ts (`pnpm land:data japan`).
// Keep this file free of imports, bar types: the build scripts load it directly with Node.

import type { LandLayer, LandTable, Region, Unit } from './types.ts';

// The eight regions Japan is taught by, from the north-east to the south-west.
const REGIONS: readonly Region[] = [
	{ id: 'jp-hokkaido', name: 'Hokkaido' },
	{ id: 'jp-tohoku', name: 'Tohoku' },
	{ id: 'jp-kanto', name: 'Kanto' },
	{ id: 'jp-chubu', name: 'Chubu' },
	{ id: 'jp-kansai', name: 'Kansai' },
	{ id: 'jp-chugoku', name: 'Chugoku' },
	{ id: 'jp-shikoku', name: 'Shikoku' },
	{ id: 'jp-kyushu', name: 'Kyushu and Okinawa' }
];

type More = Partial<Pick<Unit, 'city' | 'kind' | 'also'>>;

/**
 * A prefecture: its region, its name, its code (the number Japan gives it, which is its
 * ISO code too), its capital where that has another name than the prefecture, its
 * highest point and how high that is in metres, and its biggest city where that is not
 * the capital.
 *
 * Thirty prefectures are named after their capital, so Japan has no game of capitals,
 * and a card shows a capital only where it tells something new: Sapporo, Yokohama, Kobe.
 */
function prefecture(
	region: string,
	name: string,
	code: string,
	capital: string | null,
	peak: string,
	height: number,
	more: More = {}
): Unit {
	return {
		id: `jp-${name.toLowerCase()}`,
		name,
		code,
		region: `jp-${region}`,
		capital,
		askCapital: false,
		peak,
		height,
		shapes: true,
		jigsaw: true,
		...more
	};
}

// In teaching order, which is the order of their codes: from Hokkaido to Okinawa.
const UNITS: readonly Unit[] = [
	prefecture('hokkaido', 'Hokkaido', '01', 'Sapporo', 'Asahi-dake', 2291, { also: ['Hokkaidō'] }),
	prefecture('tohoku', 'Aomori', '02', null, 'Mount Iwaki', 1625),
	prefecture('tohoku', 'Iwate', '03', 'Morioka', 'Mount Iwate', 2038),
	prefecture('tohoku', 'Miyagi', '04', 'Sendai', 'Mount Byōbu', 1825),
	prefecture('tohoku', 'Akita', '05', null, 'Mount Akita-Komagatake', 1637),
	prefecture('tohoku', 'Yamagata', '06', null, 'Mount Chōkai', 2236),
	prefecture('tohoku', 'Fukushima', '07', null, 'Mount Hiuchigatake', 2356, { city: 'Iwaki' }),
	prefecture('kanto', 'Ibaraki', '08', 'Mito', 'Mount Yamizo', 1022),
	prefecture('kanto', 'Tochigi', '09', 'Utsunomiya', 'Mount Nikkō-Shirane', 2578),
	prefecture('kanto', 'Gunma', '10', 'Maebashi', 'Mount Nikkō-Shirane', 2578, {
		city: 'Takasaki',
		also: ['Gumma']
	}),
	prefecture('kanto', 'Saitama', '11', null, 'Mount Sanpō', 2483),
	prefecture('kanto', 'Chiba', '12', null, 'Mount Atago', 408),
	prefecture('kanto', 'Tokyo', '13', null, 'Mount Kumotori', 2017, {
		kind: 'Metropolis',
		also: ['Tōkyō']
	}),
	prefecture('kanto', 'Kanagawa', '14', 'Yokohama', 'Mount Hiru', 1673),
	prefecture('chubu', 'Niigata', '15', null, 'Mount Korenge', 2766),
	prefecture('chubu', 'Toyama', '16', null, 'Mount Tate', 3015),
	prefecture('chubu', 'Ishikawa', '17', 'Kanazawa', 'Mount Haku', 2702),
	prefecture('chubu', 'Fukui', '18', null, 'Mount Sannomine', 2095),
	prefecture('chubu', 'Yamanashi', '19', 'Kofu', 'Mount Fuji', 3776),
	prefecture('chubu', 'Nagano', '20', null, 'Mount Hotakadake', 3190),
	prefecture('chubu', 'Gifu', '21', null, 'Mount Hotakadake', 3190),
	prefecture('chubu', 'Shizuoka', '22', null, 'Mount Fuji', 3776, { city: 'Hamamatsu' }),
	prefecture('chubu', 'Aichi', '23', 'Nagoya', 'Mount Chausu', 1415),
	prefecture('kansai', 'Mie', '24', 'Tsu', 'Mount Ōdaigahara', 1695, { city: 'Yokkaichi' }),
	prefecture('kansai', 'Shiga', '25', 'Otsu', 'Mount Ibuki', 1377),
	prefecture('kansai', 'Kyoto', '26', null, 'Mount Minago', 972, { also: ['Kyōto'] }),
	prefecture('kansai', 'Osaka', '27', null, 'Mount Yamato Katsuragi', 959, { also: ['Ōsaka'] }),
	prefecture('kansai', 'Hyogo', '28', 'Kobe', 'Mount Hyōno', 1510, { also: ['Hyōgo'] }),
	prefecture('kansai', 'Nara', '29', null, 'Mount Hakkyō', 1915),
	prefecture('kansai', 'Wakayama', '30', null, 'Mount Ryūjin', 1382),
	prefecture('chugoku', 'Tottori', '31', null, 'Mount Daisen', 1729),
	prefecture('chugoku', 'Shimane', '32', 'Matsue', 'Mount Osorakan', 1346),
	prefecture('chugoku', 'Okayama', '33', null, 'Mount Ushiro', 1345),
	prefecture('chugoku', 'Hiroshima', '34', null, 'Mount Osorakan', 1346),
	prefecture('chugoku', 'Yamaguchi', '35', null, 'Mount Jakuchi', 1337, { city: 'Shimonoseki' }),
	prefecture('shikoku', 'Tokushima', '36', null, 'Mount Tsurugi', 1955),
	prefecture('shikoku', 'Kagawa', '37', 'Takamatsu', 'Mount Ryūō', 1060),
	prefecture('shikoku', 'Ehime', '38', 'Matsuyama', 'Mount Ishizuchi', 1982),
	prefecture('shikoku', 'Kochi', '39', null, 'Mount Miune', 1893, { also: ['Kōchi'] }),
	prefecture('kyushu', 'Fukuoka', '40', null, 'Mount Shaka', 1230),
	prefecture('kyushu', 'Saga', '41', null, 'Mount Kyō', 1076),
	prefecture('kyushu', 'Nagasaki', '42', null, 'Mount Unzen', 1486),
	prefecture('kyushu', 'Kumamoto', '43', null, 'Mount Kunimi', 1739),
	prefecture('kyushu', 'Oita', '44', null, 'Mount Kujū', 1791, { also: ['Ōita'] }),
	prefecture('kyushu', 'Miyazaki', '45', null, 'Mount Sobo', 1756),
	prefecture('kyushu', 'Kagoshima', '46', null, 'Mount Miyanoura', 1936),
	prefecture('kyushu', 'Okinawa', '47', 'Naha', 'Mount Omoto', 526)
];

const YEARBOOK = 'Statistics Bureau of Japan, Japan Statistical Yearbook 2027';

const LAYERS: readonly LandLayer[] = [
	{
		id: 'population',
		group: 'people',
		name: 'Population',
		unit: 'people',
		suffix: '',
		about:
			'This is the number of people that the census counted there on 1 October, rounded to the nearest 1,000.',
		most: 'Most people',
		least: 'Fewest people',
		digits: 0,
		breaks: [8.8e5, 1.26e6, 1.8e6, 3.4e6],
		cite: `${YEARBOOK}, table 2-3, Population by Prefecture (Population Census)`,
		sources: ['japan-yearbook'],
		range: [4e5, 1.6e7],
		sum: true
	},
	{
		id: 'density',
		group: 'people',
		name: 'How crowded',
		unit: 'people per km²',
		suffix: ' per km²',
		about: 'This is the number of people for each km² of the prefecture.',
		most: 'Most crowded',
		least: 'Least crowded',
		digits: 0,
		breaks: [131, 182, 293, 540],
		cite: `${YEARBOOK}, table 2-3, population density`,
		sources: ['japan-yearbook'],
		range: [40, 8000]
	},
	{
		id: 'growth',
		group: 'people',
		name: 'Change in 10 years',
		unit: '% more people than 10 years before',
		suffix: '%',
		about:
			'This shows how many more people the census counted there than the census 10 years before, as a percentage. A figure below 0 means fewer people. Most prefectures of Japan lose people.',
		most: 'Largest increase',
		least: 'Largest decrease',
		digits: 1,
		breaks: [-10.4, -7.4, -6.3, -3.9],
		cite: `${YEARBOOK}, table 2-3, the newest census over the census ten years before`,
		sources: ['japan-yearbook'],
		range: [-25, 15]
	},
	{
		id: 'under-15',
		group: 'people',
		name: 'Aged under 15',
		unit: '% of people',
		suffix: '%',
		about: 'This is the share of people who are younger than 15 years old.',
		most: 'Most aged under 15',
		least: 'Fewest aged under 15',
		digits: 1,
		breaks: [10.5, 10.8, 11.2, 11.85],
		cite: `${YEARBOOK}, table 2-7, Population of Three Age Groups by Prefecture`,
		sources: ['japan-yearbook'],
		range: [7, 20]
	},
	{
		id: 'over-65',
		group: 'people',
		name: 'Aged 65 and over',
		unit: '% of people',
		suffix: '%',
		about: 'This is the share of people who are 65 years old or older.',
		most: 'Most aged 65 and over',
		least: 'Fewest aged 65 and over',
		digits: 1,
		breaks: [28.5, 31.1, 32.9, 34.4],
		cite: `${YEARBOOK}, table 2-7, Population of Three Age Groups by Prefecture`,
		sources: ['japan-yearbook'],
		range: [18, 45]
	},
	{
		id: 'over-75',
		group: 'people',
		name: 'Aged 75 and over',
		unit: '% of people',
		suffix: '%',
		about: 'This is the share of people who are 75 years old or older.',
		most: 'Most aged 75 and over',
		least: 'Fewest aged 75 and over',
		digits: 1,
		breaks: [16.3, 17.8, 18.6, 19.6],
		cite: `${YEARBOOK}, table 2-7, Population of Three Age Groups by Prefecture`,
		sources: ['japan-yearbook'],
		range: [9, 28]
	},
	{
		id: 'births',
		group: 'people',
		name: 'Births',
		unit: 'births per 1,000 people per year',
		suffix: ' per 1,000',
		about:
			'This is the number of babies born there in a year for each 1,000 people who live there.',
		most: 'Most births',
		least: 'Fewest births',
		digits: 1,
		breaks: [5.1, 5.3, 5.6, 6.1],
		cite: `${YEARBOOK}, table 2-17, live birth rate (Vital Statistics)`,
		sources: ['japan-yearbook'],
		range: [2, 12]
	},
	{
		id: 'household',
		group: 'people',
		name: 'People in a household',
		unit: 'people in an average household',
		suffix: ' people',
		about: 'This is the average number of people who live together in a household.',
		most: 'Largest households',
		least: 'Smallest households',
		digits: 2,
		breaks: [2.15, 2.27, 2.34, 2.4],
		cite: `${YEARBOOK}, table 2-15, members per private household (Population Census)`,
		sources: ['japan-yearbook'],
		range: [1.7, 3.2]
	},
	{
		id: 'area',
		group: 'land',
		name: 'Area',
		unit: 'km²',
		suffix: ' km²',
		about: 'This is the area of the prefecture.',
		most: 'Largest',
		least: 'Smallest',
		digits: 0,
		breaks: [3790, 4980, 6400, 9180],
		cite: `${YEARBOOK}, table 1-1, Area by Prefecture (Geospatial Information Authority of Japan)`,
		sources: ['japan-yearbook'],
		range: [1500, 90000],
		sum: true
	},
	{
		id: 'islands',
		group: 'land',
		name: 'Islands',
		unit: 'islands',
		suffix: ' islands',
		about:
			'This is the number of islands in the prefecture on the maps of January 2022. It includes each island with a coast of 100 m or more. The 8 prefectures with no coast have no islands.',
		most: 'Most islands',
		least: 'Fewest islands',
		digits: 0,
		breaks: [1, 111, 244, 540],
		cite: `${YEARBOOK}, table 1-2, Number of Islands by Prefecture (Geospatial Information Authority of Japan)`,
		sources: ['japan-yearbook'],
		range: [0, 2000]
	},
	{
		id: 'gdp',
		group: 'economy',
		name: 'Size of the economy',
		unit: 'yen per year',
		suffix: '',
		prefix: '¥',
		about:
			'This is the value of everything made and every service sold there in a year, in yen of that year. The year is from April to March.',
		most: 'Largest economy',
		least: 'Smallest economy',
		digits: 0,
		breaks: [3.76e12, 4.9e12, 8.2e12, 1.82e13],
		cite: `${YEARBOOK}, table 3-10, gross prefectural domestic product (Cabinet Office)`,
		sources: ['japan-yearbook'],
		range: [1e12, 1.5e14],
		sum: true
	},
	{
		id: 'income',
		group: 'economy',
		name: 'Income per person',
		unit: 'yen per person per year',
		suffix: '',
		prefix: '¥',
		about:
			'This is the money that the people and the companies there earned in a year, divided by the number of people. The year is from April to March.',
		most: 'Highest income per person',
		least: 'Lowest income per person',
		digits: 0,
		breaks: [2.72e6, 2.89e6, 3.12e6, 3.29e6],
		cite: `${YEARBOOK}, table 3-10, prefectural income per person (Cabinet Office)`,
		sources: ['japan-yearbook'],
		range: [1.8e6, 7e6]
	}
];

export const TABLE: LandTable = {
	id: 'japan',
	regions: REGIONS,
	units: UNITS,
	example: 'Nagano',
	pinWithin: 40,
	regionLabel: 'Region',
	figuresFrom: 'the Statistics Bureau of Japan',
	figuresTitle: 'The figures of the prefectures of Japan',
	figuresIntro:
		'The figures come from the Japan Statistical Yearbook 2027 of the Statistics Bureau of Japan. The yearbook takes them from the census and from other offices of the government.',
	figuresLicence:
		'The Statistics Bureau lets all people use the data it publishes if they name the source and say where they changed the data (the Public Data License, version 1.0).',
	figuresNote:
		'Created by Learn Maps by editing the Japan Statistical Yearbook 2027 (Statistics Bureau, Ministry of Internal Affairs and Communications). Learn Maps calculates Change in 10 years and the 3 shares by age from the counts in the yearbook, and rounds the other figures. The flags are from Wikimedia Commons. The highest points are from the lists in Wikipedia. Learn Maps wrote the descriptions of the prefectures.',
	groups: [
		{ id: 'people', name: 'People' },
		{ id: 'land', name: 'Land' },
		{ id: 'economy', name: 'Economy' }
	],
	layers: LAYERS
};
