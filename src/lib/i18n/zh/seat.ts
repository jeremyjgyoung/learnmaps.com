// What Chinese calls a capital: 首都 for a country, 省会 for a province of China, 首府 for
// a territory, for an autonomous region of China and for a part of another country.

import { COUNTRIES } from '../../data/countries.ts';

/** Each province of China that has a 省会, with that city. */
const PROVINCES: Record<string, string> = {
	河北: '石家庄',
	山西: '太原',
	辽宁: '沈阳',
	吉林: '长春',
	黑龙江: '哈尔滨',
	江苏: '南京',
	浙江: '杭州',
	安徽: '合肥',
	福建: '福州',
	江西: '南昌',
	山东: '济南',
	河南: '郑州',
	湖北: '武汉',
	湖南: '长沙',
	广东: '广州',
	海南: '海口',
	四川: '成都',
	贵州: '贵阳',
	云南: '昆明',
	陕西: '西安',
	甘肃: '兰州',
	青海: '西宁'
};
const SEATS = new Set(Object.values(PROVINCES));

/** The capitals of the prefectures of Japan that do not have the name of their prefecture. */
const JAPAN = new Set(
	'盛冈 仙台 水户 宇都宫 前桥 横滨 金泽 甲府 名古屋 津市 大津 神户 松江 高松 松山 那霸'.split(' ')
);

/** What the capital of a place is called. */
export const seat = (place: string) =>
	COUNTRIES.some((c) => c.kind === 'country' && c.name === place)
		? '首都'
		: place in PROVINCES
			? '省会'
			: '首府';

/** What the parts of a land call their capitals, by the word for one part. */
export const seatOf = (one: string) => (one === '省级行政区' ? '省会或首府' : '首府');

/** What a city that is the capital of a part of a land is called. */
export const seatCalled = (city: string) =>
	SEATS.has(city)
		? '省会'
		: JAPAN.has(city)
			? '县厅所在地'
			: city === '札幌'
				? '道厅所在地'
				: '首府';
