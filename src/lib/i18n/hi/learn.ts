import { list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

/** A position in an order, as a label: "तीसरा सबसे ज़्यादा", "26वाँ". Not before a feminine noun. */
const nth = (n: number) =>
	['पहला', 'दूसरा', 'तीसरा', 'चौथा', 'पाँचवाँ', 'छठा'][n - 1] ?? `${num(n)}वाँ`;

/** The plural of a unit noun before a postposition: "50 राज्यों में". Keyed by `many`. */
const OBLIQUE: Record<string, string> = {
	देश: 'देशों',
	क्षेत्र: 'क्षेत्रों',
	स्थान: 'स्थानों',
	राज्य: 'राज्यों',
	प्रांत: 'प्रांतों',
	'संघीय इकाइयाँ': 'संघीय इकाइयों',
	'प्रांत और क्षेत्र': 'प्रांतों और क्षेत्रों',
	'समुदाय और शहर': 'समुदायों और शहरों',
	'राज्य और केंद्र शासित प्रदेश': 'राज्यों और केंद्र शासित प्रदेशों'
};
const of = (many: string) => OBLIQUE[many] ?? many;

/** Feminine nouns among the values: "32 संघीय इकाइयाँ देखीं". */
const fem = (noun: string) => /इकाई|इकाइयाँ/.test(noun);
const saw = (many: string) => (fem(many) ? 'देखीं' : 'देखे');
/** After a count that stands alone: "54 में से 1 देखा", "54 में से 12 देखे". */
const sawOf = (n: number, many = '') => (n === 1 ? (fem(many) ? 'देखी' : 'देखा') : saw(many));

/** "अफ़्रीका", or "दुनिया" for the whole world. */
const where = (continent: string | null) => continent ?? 'दुनिया';

/** "54 में से 12" */
const outOf = (n: number, total: number) => `${num(total)} में से ${num(n)}`;

export const learn: Messages['learn'] = {
	common: {
		title: 'सीखें',
		noScores: 'सीखें · यहाँ कोई स्कोर नहीं',
		back: '‹ पीछे',
		next: 'आगे ›',
		finish: 'पूरा करें ›',
		anotherLesson: 'कोई और पाठ',
		backToLearn: '‹ सीखें',
		lastLesson: 'आपका पिछला पाठ',
		continueWith: (name) => `जारी रखें: ${name}`,
		seen: (seen, total) => `${outOf(seen, total)} ${sawOf(seen)}`,
		seenChoose: (seen, total) =>
			`${outOf(seen, total)} ${sawOf(seen)} · किसी एक पर जाने के लिए उसे चुनें`,
		capital: 'राजधानी',
		neighbours: 'पड़ोसी',
		neighbourList: (names) => list(names),
		more: (name) => `${name} के बारे में और ›`
	},

	topics: {
		places: {
			name: 'स्थान',
			about: 'हर देश की जगह, उसकी राजधानी और उसके पड़ोसी जानें।'
		},
		population: {
			name: 'जनसंख्या',
			about: 'जानें कि हर देश में कितने लोग रहते हैं और हर देश में कितनी भीड़ है।'
		},
		size: {
			name: 'आकार',
			about: 'जानें कि हर देश कितना बड़ा है और उसकी कितनी ज़मीन पर वन या खेती है।'
		},
		income: {
			name: 'प्रति व्यक्ति उत्पादन',
			about:
				'जानें कि हर देश में बनी सभी चीज़ों का मूल्य प्रति व्यक्ति कितना है। यह भी जानें कि वहाँ के लोग कितने साल जीते हैं और कितने साल स्कूल जाते हैं।'
		},
		climate: {
			name: 'जलवायु',
			about: 'जानें कि एक साल में हर देश कितना गर्म था और वहाँ कितनी बारिश और बर्फ़ गिरी।'
		}
	},

	theWorld: 'दुनिया',

	standing: {
		highest: (count, continent) => `${where(continent)} के ${num(count)} में सबसे ज़्यादा`,
		jointHighest: (count, continent) => `${where(continent)} के ${num(count)} में संयुक्त रूप से सबसे ज़्यादा`,
		lowest: (count, continent) => `${where(continent)} के ${num(count)} में सबसे कम`,
		nth: (place, count, continent) =>
			`${where(continent)} के ${num(count)} में ${nth(place)} सबसे ज़्यादा`,
		jointNth: (place, count, continent) =>
			`${where(continent)} के ${num(count)} में संयुक्त रूप से ${nth(place)} सबसे ज़्यादा`
	},

	index: {
		// "आप क्या सीखना चाहते हैं?" would show the reader's gender.
		heading: 'आपको क्या सीखना है?',
		topic: 'विषय',
		oneAtATime: 'पाठ एक बार में एक देश दिखाता है।',
		inOrder: 'पाठ देशों को क्रम में दिखाता है, सबसे ज़्यादा आँकड़े वाला देश पहले।',
		whichContinent: 'कौन-सा महाद्वीप?',
		worldOrContinent: 'दुनिया, या कोई महाद्वीप',
		lands: 'एक देश विस्तार से',
		landProgress: (tagline, seen, total) => `${tagline} · ${outOf(seen, total)} ${sawOf(seen)}`
	},

	lesson: {
		title: (continent) => `${continent} सीखें`,
		at: (continent, n, total) => `${continent} सीखें · ${outOf(n, total)}`,
		done: (continent) => `${continent} सीखें · पूरा`,
		sawAll: (n) =>
			plural(n, {
				one: `आपने ${num(n)} स्थान देखा`,
				other: `आपने सभी ${num(n)} स्थान देखे`
			}),
		doneAbout: (continent) =>
			`पाठ ने ${continent} का हर स्थान दिखाया: उसकी जगह, उसकी राजधानी और उसके पड़ोसी। आपको कितना याद है, यह देखने के लिए कोई खेल खेलें।`,
		status: 'स्थिति',
		ownName: 'इसका अपना नाम',
		noLandBorders: 'कोई ज़मीनी सीमा नहीं',
		listLabel: (continent) => `${continent} के स्थान`,
		quiz: (continent) => `${continent} पर क्विज़ शुरू करें`
	},

	topic: {
		title: (topic, place) => `${topic}: ${place}`,
		kicker: (place, topic) => `${place} · ${topic}`,
		kickerAt: (place, topic, n, total) => `${place} · ${topic} · ${outOf(n, total)}`,
		kickerDone: (place, topic) => `${place} · ${topic} · पूरा`,
		sawAll: (n) =>
			plural(n, {
				one: `आपने ${num(n)} देश देखा`,
				other: `आपने सभी ${num(n)} देश देखे`
			}),
		sawTop: (n) =>
			plural(n, {
				one: `आपने सबसे ऊपर का ${num(n)} देश देखा`,
				other: `आपने सबसे ऊपर के ${num(n)} देश देखे`
			}),
		summary: (figure, continent, most) => `${where(continent)} में ${figure}। ${most} पहले।`,
		regionOrder: (region, most) => `${region} · ${most} पहले`,
		rankInWorld: (place, count) => `दुनिया के ${num(count)} देशों में रैंक ${num(place)}`,
		rankInContinent: (place, count, continent) => `${continent} के ${num(count)} में रैंक ${num(place)}`,
		rankInBoth: (place, count, continent, worldPlace, worldCount) =>
			`${continent} के ${num(count)} में रैंक ${num(place)} · दुनिया के ${num(worldCount)} में रैंक ${num(worldPlace)}`,
		shareOf: (continent) => `${where(continent)} में हिस्सा`,
		listLabel: (topic, continent) => `${where(continent)} में ${topic}, क्रम में`,
		figuresFor: (year) => `ये आँकड़े ${year} के हैं।`,
		atlasLink: 'एटलस में हर स्थान और स्रोत देखें'
	},

	continueCard: {
		kicker: 'सीखना जारी रखें',
		figure: (topic, continent) => `${topic}: ${where(continent)}`,
		continueFigure: (topic, continent) => `जारी रखें: ${topic}, ${where(continent)}`,
		newHere: 'साइट पर पहली बार?',
		learnContinent: 'कोई महाद्वीप सीखें',
		aboutLesson: 'पाठ महाद्वीप के देश एक-एक करके दिखाता है। इसमें कोई स्कोर नहीं है।'
	},

	land: {
		title: (the, count, many) => `${the}: ${fem(many) ? 'इसकी' : 'इसके'} ${num(count)} ${many}`,
		heading: (the) => the,
		chosen: (name) => `आपने ${name} को चुना।`,
		seen: (seen, count, many) => `${num(count)} ${of(many)} में से ${num(seen)} ${sawOf(seen, many)}`,
		intro: (tagline, one) => `${tagline}। नक्शे पर कोई भी ${one} चुनें। या पाठ शुरू करें, या कोई खेल खेलें।`,
		learnUnits: (count, many) => `${num(count)} ${many} सीखें`,
		lessonWithCapitals: (one) => `पाठ एक बार में एक ${one} दिखाता है, और साथ में जगह, राजधानी और पड़ोसी।`,
		lessonNoCapitals: (one) => `पाठ एक बार में एक ${one} दिखाता है, और साथ में जगह और पड़ोसी।`,
		byRegion: (many, label) => `हर ${label} ${fem(many) ? 'की' : 'के'} ${many}`,
		figures: (many) => `${of(many)} के आँकड़े`,
		chooseFigure: 'नक्शे में रंग भरने के लिए एक चुनें',
		onTheMap: (unit) => `नक्शे पर · ${unit}`,
		plainMap: 'सादा नक्शा',
		games: 'खेल'
	},

	landLesson: {
		backTo: (name) => `‹ ${name}`,
		at: (many, n, total) => `${many} सीखें · ${outOf(n, total)}`,
		done: (many) => `${many} सीखें · पूरा`,
		sawAll: (n, many) => `आपने सभी ${num(n)} ${many} ${saw(many)}`,
		doneAbout: (many) =>
			`आपने ${of(many)} का पाठ पूरा किया। आपको कितना याद है, यह देखने के लिए कोई खेल खेलें।`,
		backToLand: (the) => `${the} पर वापस जाएँ`,
		largestCity: 'सबसे बड़ा शहर',
		cityIsCapital: (city) => `${city}, जो राजधानी भी है`,
		type: 'प्रकार',
		languages: 'भाषाएँ',
		joinedIn: (year) => `${year} में`,
		joinedInOrder: (year, order, count) => `${year} में, ${num(count)} में नंबर ${num(order)}`,
		noNeighbour: (one) => `कोई और ${one} नहीं`,
		listLabel: (many) => `${of(many)} की सूची`,
		quizUnits: (many) => `${of(many)} पर क्विज़ शुरू करें`,
		quizCapitals: () => 'राजधानियों पर क्विज़ शुरू करें'
	},

	scope: {
		all: (count) => `सभी ${num(count)}`,
		every: (one) => `हर ${one}`,
		count: (n, one, many) => plural(n, { one: `${num(n)} ${one}`, other: `${num(n)} ${many}` }),
		allNamed: (count, many) => `सभी ${num(count)} ${many}`
	},

	map: {
		world: 'दुनिया का नक्शा',
		country: 'देश'
	}
};
