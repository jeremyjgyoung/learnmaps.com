// China: its 22 provinces, 5 autonomous regions and 4 municipalities, with Hong Kong and
// Macau, and what the lesson teaches about each. The map is drawn by scripts/build-land.ts
// (`pnpm land china`) and the two flags are fetched by scripts/build-land-flags.ts.
// Keep this file free of imports, bar types: the build scripts load it directly with Node.
//
// Taiwan is not here: the world's map draws it as a country of its own, and this map
// follows the world's.
//
// China has no figures here yet. The China Statistical Yearbook is published online as
// pictures of its tables, and the statistics bureau's data service turns a build script
// away. When a source can be read, give it a file in scripts/lands and the layers below.

import type { LandTable, Region, Unit } from './types.ts';

// The six regions China's provinces are grouped by, from the north round to the west.
const REGIONS: readonly Region[] = [
	{ id: 'cn-north', name: 'North' },
	{ id: 'cn-north-east', name: 'North-East' },
	{ id: 'cn-east', name: 'East' },
	{ id: 'cn-south-central', name: 'South Central' },
	{ id: 'cn-south-west', name: 'South-West' },
	{ id: 'cn-north-west', name: 'North-West' }
];

type More = Partial<
	Pick<Unit, 'peak' | 'height' | 'city' | 'languages' | 'also' | 'shapes' | 'jigsaw'>
>;

const slug = (name: string) => name.toLowerCase().replaceAll(' ', '-');

function unit(
	kind: string,
	region: string,
	name: string,
	code: string,
	capital: string | null,
	more: More
): Unit {
	return {
		id: `cn-${slug(name)}`,
		name,
		code,
		region: `cn-${region}`,
		capital,
		// A capital is asked by name wherever there is one: none has its province's name.
		askCapital: capital !== null,
		kind,
		shapes: true,
		jigsaw: true,
		...more
	};
}

/**
 * A province: its region, name, code and capital, then its highest point (as Wikipedia
 * lists them), its biggest city where that is not the capital, and its own language.
 */
const province = (region: string, name: string, code: string, capital: string, more: More = {}) =>
	unit('Province', region, name, code, capital, more);

/** An autonomous region: a province in all but name, the home of one of China's peoples. */
const region = (zone: string, name: string, code: string, capital: string, more: More = {}) =>
	unit('Autonomous region', zone, name, code, capital, more);

/** A municipality: a city that answers to the central government, as a province does. */
const municipality = (zone: string, name: string, code: string, more: More = {}) =>
	unit('Municipality', zone, name, code, null, more);

/**
 * Hong Kong and Macau: cities with their own laws, money and flags. Both are specks on
 * a map of China, found on it but left out of the games of shapes.
 */
const special = (zone: string, name: string, code: string, more: More = {}) =>
	unit('Special administrative region', zone, name, code, null, more);

// In teaching order: each region from the capital or the coast outwards.
const UNITS: readonly Unit[] = [
	municipality('north', 'Beijing', 'BJ', { peak: 'Mount Ling', height: 2303 }),
	municipality('north', 'Tianjin', 'TJ', { peak: 'Jiushan Peak', height: 1078 }),
	province('north', 'Hebei', 'HE', 'Shijiazhuang', { peak: 'Mount Xiaowutai', height: 2882 }),
	province('north', 'Shanxi', 'SX', 'Taiyuan', { peak: 'Mount Wutai', height: 3058 }),
	region('north', 'Inner Mongolia', 'NM', 'Hohhot', { peak: 'Helan Mountains', height: 3556 }),
	province('north-east', 'Liaoning', 'LN', 'Shenyang', { peak: 'Mount Huabozi', height: 1336 }),
	province('north-east', 'Jilin', 'JL', 'Changchun', { peak: 'Baiyun Peak', height: 2691 }),
	province('north-east', 'Heilongjiang', 'HL', 'Harbin', {
		peak: 'Datudingzi Mountain',
		height: 1690
	}),
	municipality('east', 'Shanghai', 'SH', { jigsaw: false }),
	province('east', 'Jiangsu', 'JS', 'Nanjing', {
		peak: 'Mount Huaguo',
		height: 625,
		city: 'Suzhou'
	}),
	province('east', 'Zhejiang', 'ZJ', 'Hangzhou', { peak: 'Huangmao Peak', height: 1921 }),
	province('east', 'Anhui', 'AH', 'Hefei', { peak: 'Lianhua Peak', height: 1873 }),
	province('east', 'Fujian', 'FJ', 'Fuzhou', { peak: 'Mount Huanggang', height: 2158 }),
	province('east', 'Jiangxi', 'JX', 'Nanchang', { peak: 'Mount Huanggang', height: 2158 }),
	province('east', 'Shandong', 'SD', 'Jinan', { peak: 'Mount Tai', height: 1545, city: 'Qingdao' }),
	province('south-central', 'Henan', 'HA', 'Zhengzhou', { peak: 'Laoyachan’ao', height: 2414 }),
	province('south-central', 'Hubei', 'HB', 'Wuhan', { peak: 'Shennong Peak', height: 3105 }),
	province('south-central', 'Hunan', 'HN', 'Changsha', { peak: 'Mount Huping', height: 2099 }),
	province('south-central', 'Guangdong', 'GD', 'Guangzhou', { peak: 'Shikengkong', height: 1902 }),
	region('south-central', 'Guangxi', 'GX', 'Nanning', { peak: 'Mount Mao’er', height: 2141 }),
	province('south-central', 'Hainan', 'HI', 'Haikou', { peak: 'Mount Wuzhi', height: 1867 }),
	special('south-central', 'Hong Kong', 'HK', {
		peak: 'Tai Mo Shan',
		height: 957,
		languages: 'Cantonese and English',
		shapes: false,
		jigsaw: false
	}),
	special('south-central', 'Macau', 'MO', {
		peak: 'Coloane Alto',
		height: 172,
		languages: 'Cantonese and Portuguese',
		also: ['Macao'],
		shapes: false,
		jigsaw: false
	}),
	municipality('south-west', 'Chongqing', 'CQ', { peak: 'Mount Guangtou', height: 2685 }),
	province('south-west', 'Sichuan', 'SC', 'Chengdu', { peak: 'Mount Gongga', height: 7556 }),
	province('south-west', 'Guizhou', 'GZ', 'Guiyang', { peak: 'Jiucaiping', height: 2900 }),
	province('south-west', 'Yunnan', 'YN', 'Kunming', { peak: 'Kawagebo', height: 6740 }),
	region('south-west', 'Tibet', 'XZ', 'Lhasa', {
		peak: 'Mount Everest',
		height: 8849,
		languages: 'Tibetan',
		also: ['Xizang']
	}),
	province('north-west', 'Shaanxi', 'SN', 'Xi’an', { peak: 'Mount Taibai', height: 3767 }),
	province('north-west', 'Gansu', 'GS', 'Lanzhou', { peak: 'Altyn-Tagh', height: 5798 }),
	province('north-west', 'Qinghai', 'QH', 'Xining', { peak: 'Bukadaban Feng', height: 6860 }),
	region('north-west', 'Ningxia', 'NX', 'Yinchuan', { peak: 'Helan Mountains', height: 3556 }),
	region('north-west', 'Xinjiang', 'XJ', 'Urumqi', {
		peak: 'K2',
		height: 8611,
		languages: 'Uyghur',
		also: ['Sinkiang']
	})
];

export const TABLE: LandTable = {
	id: 'china',
	regions: REGIONS,
	units: UNITS,
	example: 'Sichuan',
	pinWithin: 150,
	regionLabel: 'Region',
	figuresTitle: 'The provinces and regions of China',
	figuresNote:
		'Learn Maps shows no figures for the provinces and regions of China at this time. The statistics bureau of China publishes its tables online as pictures, and Learn Maps cannot read pictures. The flags of Hong Kong and Macau are from Wikimedia Commons. The highest points are from the lists in Wikipedia. Learn Maps wrote the descriptions.',
	groups: [],
	layers: []
};
