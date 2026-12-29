import { list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

/** A position in an order, masculine: "تیسرا سب سے زیادہ", "26واں". */
const nth = (n: number) =>
	['پہلا', 'دوسرا', 'تیسرا', 'چوتھا', 'پانچواں', 'چھٹا'][n - 1] ?? `${num(n)}واں`;

/** A singular noun before a postposition: "صوبے یا علاقے میں". Not for a proper name. */
const ofOne = (one: string) =>
	one.replace(/(صوب|علاق|سلسل|خط|حص)ہ/g, '$1ے').replace(' کا حصے', ' کے حصے');

/** A plural noun before a postposition: "50 ریاستوں میں". Keyed by `many`. */
const OBLIQUE: Record<string, string> = {
	ممالک: 'ممالک',
	علاقے: 'علاقوں',
	جگہیں: 'جگہوں',
	ریاستیں: 'ریاستوں',
	پریفیکچر: 'پریفیکچروں',
	'وفاقی اکائیاں': 'وفاقی اکائیوں',
	'صوبے اور علاقے': 'صوبوں اور علاقوں',
	'ریاستیں اور علاقے': 'ریاستوں اور علاقوں',
	'کمیونٹیاں اور شہر': 'کمیونٹیوں اور شہروں'
};
const ofMany = (many: string) => OBLIQUE[many] ?? many;

/** Feminine nouns among the values: "50 ریاستیں دیکھی گئیں". */
const fem = (noun: string) => /^(ریاست|وفاقی اکائی|کمیونٹی|جگہ|جھیل)/.test(noun);

/** The verb follows the last noun: "ریاستیں اور علاقے" is masculine. */
const femAll = (many: string) => fem(many) && !many.includes(' اور ');

/** "افریقہ", or "دنیا" for the whole world. */
const where = (continent: string | null) => continent ?? 'دنیا';

/** "54 میں سے 12" */
const outOf = (n: number, total: number) => `${num(total)} میں سے ${num(n)}`;

/** "54 میں سے 12 دیکھے گئے" */
const sawOf = (n: number, total: number) =>
	plural(n, {
		one: `${outOf(n, total)} دیکھا گیا`,
		other: `${outOf(n, total)} دیکھے گئے`
	});

export const learn: Messages['learn'] = {
	common: {
		title: 'سیکھیں',
		noScores: 'سیکھیں · یہاں کوئی اسکور نہیں',
		back: '‹ پیچھے',
		next: 'آگے ›',
		finish: 'مکمل کریں ›',
		anotherLesson: 'کوئی اور سبق',
		backToLearn: '‹ سیکھیں',
		lastLesson: 'آپ کا پچھلا سبق',
		continueWith: (name) => `جاری رکھیں: ${name}`,
		seen: (seen, total) => sawOf(seen, total),
		seenChoose: (seen, total) => `${sawOf(seen, total)} · کسی ایک پر جانے کے لیے اسے منتخب کریں`,
		capital: 'دارالحکومت',
		neighbours: 'پڑوسی',
		neighbourList: (names) => list(names),
		more: (name) => `${name} کے بارے میں مزید ›`
	},

	topics: {
		places: {
			name: 'جگہیں',
			about: 'ہر ملک کا مقام، اس کا دارالحکومت اور اس کے پڑوسی جانیں۔'
		},
		population: {
			name: 'آبادی',
			about: 'جانیں کہ ہر ملک میں کتنے لوگ رہتے ہیں، اور ہر ملک کتنا گنجان ہے۔'
		},
		size: {
			name: 'سائز',
			about: 'جانیں کہ ہر ملک کتنا بڑا ہے، اور اس کی زمین کا کتنا حصہ جنگلات یا زرعی زمین ہے۔'
		},
		income: {
			name: 'فی کس پیداوار',
			about:
				'جانیں کہ ہر ملک میں بننے والی ہر چیز کی مالیت فی کس کتنی ہے۔ یہ بھی جانیں کہ وہاں کے لوگ کتنے سال جیتے ہیں اور کتنے سال اسکول جاتے ہیں۔'
		},
		climate: {
			name: 'آب و ہوا',
			about: 'جانیں کہ ایک سال میں ہر ملک کتنا گرم تھا، اور وہاں کتنی بارش اور برف پڑی۔'
		}
	},

	theWorld: 'دنیا',

	standing: {
		highest: (count, continent) => `${where(continent)} کے ${num(count)} میں سے سب سے زیادہ`,
		jointHighest: (count, continent) =>
			`${where(continent)} کے ${num(count)} میں سے مشترکہ سب سے زیادہ`,
		lowest: (count, continent) => `${where(continent)} کے ${num(count)} میں سے سب سے کم`,
		nth: (place, count, continent) =>
			`${where(continent)} کے ${num(count)} میں سے ${nth(place)} سب سے زیادہ`,
		jointNth: (place, count, continent) =>
			`${where(continent)} کے ${num(count)} میں سے مشترکہ ${nth(place)} سب سے زیادہ`
	},

	index: {
		heading: 'آپ کیا سیکھنا چاہتے ہیں؟',
		topic: 'موضوع',
		oneAtATime: 'سبق ایک وقت میں ایک ملک دکھاتا ہے۔',
		inOrder: 'سبق ممالک کو ترتیب سے دکھاتا ہے، سب سے زیادہ عدد والا ملک پہلے۔',
		whichContinent: 'کون سا براعظم؟',
		worldOrContinent: 'دنیا، یا کوئی براعظم',
		lands: 'ایک ملک تفصیل سے',
		landProgress: (tagline, seen, total) => `${tagline} · ${sawOf(seen, total)}`
	},

	lesson: {
		title: (continent) => `${continent} کو جانیں`,
		at: (continent, n, total) => `${continent} کو جانیں · ${outOf(n, total)}`,
		done: (continent) => `${continent} کو جانیں · مکمل`,
		sawAll: (n) =>
			plural(n, {
				one: `آپ نے ${num(n)} جگہ دیکھ لی`,
				other: `آپ نے تمام ${num(n)} جگہیں دیکھ لیں`
			}),
		doneAbout: (continent) =>
			`سبق نے ${continent} کی ہر جگہ دکھائی: اس کا مقام، اس کا دارالحکومت اور اس کے پڑوسی۔ آپ کو کتنا یاد ہے، یہ دیکھنے کے لیے کوئی کھیل کھیلیں۔`,
		status: 'حیثیت',
		ownName: 'اس کا اپنا نام',
		noLandBorders: 'کوئی زمینی سرحد نہیں',
		listLabel: (continent) => `${continent} کی جگہیں`,
		quiz: (continent) => `${continent} کے بارے میں کوئز شروع کریں`
	},

	topic: {
		title: (topic, place) => `${topic}: ${place}`,
		kicker: (place, topic) => `${place} · ${topic}`,
		kickerAt: (place, topic, n, total) => `${place} · ${topic} · ${outOf(n, total)}`,
		kickerDone: (place, topic) => `${place} · ${topic} · مکمل`,
		sawAll: (n) =>
			plural(n, {
				one: `آپ نے ${num(n)} ملک دیکھ لیا`,
				other: `آپ نے تمام ${num(n)} ممالک دیکھ لیے`
			}),
		sawTop: (n) =>
			plural(n, {
				one: `آپ نے سب سے اوپر کا ${num(n)} ملک دیکھ لیا`,
				other: `آپ نے سب سے اوپر کے ${num(n)} ممالک دیکھ لیے`
			}),
		summary: (figure, continent, most) => `${where(continent)} میں ${figure}۔ ${most} پہلے۔`,
		regionOrder: (region, most) => `${region} · ${most} پہلے`,
		rankInWorld: (place, count) => `دنیا کے ${num(count)} ممالک میں سے ${nth(place)}`,
		rankInContinent: (place, count, continent) =>
			`${continent} کے ${num(count)} میں سے ${nth(place)}`,
		rankInBoth: (place, count, continent, worldPlace, worldCount) =>
			`${continent} کے ${num(count)} میں سے ${nth(place)} · دنیا کے ${num(worldCount)} میں سے ${nth(worldPlace)}`,
		shareOf: (continent) => `${where(continent)} میں حصہ`,
		listLabel: (topic, continent) => `${where(continent)} میں ${topic}، ترتیب سے`,
		figuresFor: (year) => `اعداد و شمار ${year} کے ہیں۔`,
		atlasLink: 'اٹلس میں ہر جگہ اور مآخذ دیکھیں'
	},

	continueCard: {
		kicker: 'سیکھنا جاری رکھیں',
		figure: (topic, continent) => `${topic}: ${where(continent)}`,
		continueFigure: (topic, continent) => `جاری رکھیں: ${topic}، ${where(continent)}`,
		// "کیا آپ نئے ہیں؟" would show the reader's gender.
		newHere: 'کیا یہ سائٹ آپ کے لیے نئی ہے؟',
		learnContinent: 'کسی براعظم کو جانیں',
		aboutLesson: 'سبق اس کے ممالک ایک ایک کر کے دکھاتا ہے۔ کوئی اسکور نہیں ہے۔'
	},

	land: {
		title: (the, count, many) => `${the}: ${fem(many) ? 'اس کی' : 'اس کے'} ${num(count)} ${many}`,
		heading: (the) => the,
		chosen: (name) => `آپ نے ${name} کو منتخب کیا۔`,
		seen: (seen, count, many) =>
			plural(seen, {
				one: `${num(count)} ${ofMany(many)} میں سے ${num(seen)} ${fem(many) ? 'دیکھی گئی' : 'دیکھا گیا'}`,
				other: `${num(count)} میں سے ${num(seen)} ${many} ${femAll(many) ? 'دیکھی گئیں' : 'دیکھے گئے'}`
			}),
		intro: (tagline, one) =>
			`${tagline}۔ نقشے پر کوئی بھی ${one} منتخب کریں۔ یا سبق شروع کریں، یا کوئی کھیل کھیلیں۔`,
		learnUnits: (count, many) => `${num(count)} ${ofMany(many)} کو جانیں`,
		lessonWithCapitals: (one) =>
			`سبق ایک وقت میں ایک ${one} دکھاتا ہے: اس کا مقام، اس کا دارالحکومت اور اس کے پڑوسی۔`,
		lessonNoCapitals: (one) => `سبق ایک وقت میں ایک ${one} دکھاتا ہے: اس کا مقام اور اس کے پڑوسی۔`,
		byRegion: (many, label) => `${many}، ${ofOne(label)} کے لحاظ سے`,
		figures: (many) => `${ofMany(many)} کے اعداد و شمار`,
		chooseFigure: 'نقشے میں رنگ بھرنے کے لیے کوئی ایک منتخب کریں',
		onTheMap: (unit) => `نقشے پر · ${unit}`,
		plainMap: 'سادہ نقشہ',
		games: 'کھیل'
	},

	landLesson: {
		backTo: (name) => `‹ ${name}`,
		at: (many, n, total) => `${ofMany(many)} کو جانیں · ${outOf(n, total)}`,
		done: (many) => `${ofMany(many)} کو جانیں · مکمل`,
		sawAll: (n, many) => `آپ نے تمام ${num(n)} ${many} ${femAll(many) ? 'دیکھ لیں' : 'دیکھ لیے'}`,
		doneAbout: (many) =>
			`آپ نے ${ofMany(many)} کا سبق مکمل کیا۔ آپ کو کتنا یاد ہے، یہ دیکھنے کے لیے کوئی کھیل کھیلیں۔`,
		backToLand: (the) => `${the} پر واپس جائیں`,
		largestCity: 'سب سے بڑا شہر',
		cityIsCapital: (city) => `${city}، جو دارالحکومت بھی ہے`,
		type: 'قسم',
		languages: 'زبانیں',
		joinedIn: (year) => `${year} میں`,
		joinedInOrder: (year, order, count) => `${year} میں، ${num(count)} میں سے نمبر ${num(order)}`,
		noNeighbour: (one) => `${fem(one) ? 'کوئی دوسری' : 'کوئی دوسرا'} ${one} نہیں`,
		listLabel: (many) => many,
		quizUnits: (many) => `${ofMany(many)} کے بارے میں کوئز شروع کریں`,
		quizCapitals: () => 'دارالحکومتوں کے بارے میں کوئز شروع کریں'
	},

	scope: {
		all: (count) => `تمام ${num(count)}`,
		every: (one) => `ہر ${one}`,
		count: (n, one, many) => plural(n, { one: `${num(n)} ${one}`, other: `${num(n)} ${many}` }),
		allNamed: (count, many) => `تمام ${num(count)} ${many}`
	},

	map: {
		world: 'دنیا کا نقشہ',
		country: 'ملک'
	}
};
