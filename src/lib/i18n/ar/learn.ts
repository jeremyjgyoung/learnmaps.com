import { list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

/** A noun of a unit, a place or a feature with "the". Keyed by the form in data.json. */
const THE: Record<string, string> = {
	دولة: 'الدولة',
	إقليم: 'الإقليم',
	مكان: 'المكان',
	ولاية: 'الولاية',
	محافظة: 'المحافظة',
	'كيان اتحادي': 'الكيان الاتحادي',
	'وحدة اتحادية': 'الوحدة الاتحادية',
	'مقاطعة أو إقليم': 'المقاطعة أو الإقليم',
	'منطقة أو مدينة': 'المنطقة أو المدينة',
	'ولاية أو إقليم': 'الولاية أو الإقليم',
	'مقاطعة أو منطقة': 'المقاطعة أو المنطقة',
	دول: 'الدول',
	أقاليم: 'الأقاليم',
	أماكن: 'الأماكن',
	ولايات: 'الولايات',
	محافظات: 'المحافظات',
	'كيانات اتحادية': 'الكيانات الاتحادية',
	'وحدات اتحادية': 'الوحدات الاتحادية',
	'مقاطعات وأقاليم': 'المقاطعات والأقاليم',
	'مناطق ومدن': 'المناطق والمدن',
	'ولايات وأقاليم': 'الولايات والأقاليم',
	'مقاطعات ومناطق': 'المقاطعات والمناطق',
	نهر: 'النهر',
	بحيرة: 'البحيرة',
	'سلسلة جبلية': 'السلسلة الجبلية',
	صحراء: 'الصحراء',
	بحر: 'البحر',
	محيط: 'المحيط'
};
export const the = (noun: string) => THE[noun] ?? noun;

/** "الولايات الـ50" */
export const theAll = (count: number, many: string) => `${the(many)} الـ${num(count)}`;

/** An adjective after the noun agrees with the last noun: "المقاطعة أو الإقليم المظلّل". */
export const fem = (one: string) => /(ة|صحراء)$/.test(one);

/** The units of a land as its own: "ولاياتها". The name of every land is feminine. */
const ITS: Record<string, string> = {
	أقاليم: 'أقاليمها',
	ولايات: 'ولاياتها',
	محافظات: 'محافظاتها',
	'كيانات اتحادية': 'كياناتها الاتحادية',
	'وحدات اتحادية': 'وحداتها الاتحادية',
	'مقاطعات وأقاليم': 'مقاطعاتها وأقاليمها',
	'مناطق ومدن': 'مناطقها ومدنها',
	'ولايات وأقاليم': 'ولاياتها وأقاليمها',
	'مقاطعات ومناطق': 'مقاطعاتها ومناطقها'
};

/** The units after a count, by `many`: 3 to 10, 11 to 99, 100 and more. No land or region has 1 or 2. */
const COUNTED: Record<string, [string, string, string]> = {
	أقاليم: ['أقاليم', 'إقليمًا', 'إقليم'],
	ولايات: ['ولايات', 'ولاية', 'ولاية'],
	محافظات: ['محافظات', 'محافظة', 'محافظة'],
	'كيانات اتحادية': ['كيانات اتحادية', 'كيانًا اتحاديًا', 'كيان اتحادي'],
	'وحدات اتحادية': ['وحدات اتحادية', 'وحدة اتحادية', 'وحدة اتحادية'],
	'مقاطعات وأقاليم': ['مقاطعات وأقاليم', 'مقاطعة وإقليمًا', 'مقاطعة وإقليم'],
	'مناطق ومدن': ['مناطق ومدن', 'منطقة ومدينة', 'منطقة ومدينة'],
	'ولايات وأقاليم': ['ولايات وأقاليم', 'ولاية وإقليمًا', 'ولاية وإقليم'],
	'مقاطعات ومناطق': ['مقاطعات ومناطق', 'مقاطعة ومنطقة', 'مقاطعة ومنطقة']
};
export const countUnits = (n: number, manyName: string) => {
	const [few, many, other] = COUNTED[manyName] ?? [manyName, manyName, manyName];
	return `${num(n)} ${plural(n, { few, many, other })}`;
};

const NTH = ['', '', 'ثاني', 'ثالث', 'رابع', 'خامس', 'سادس', 'سابع', 'ثامن', 'تاسع', 'عاشر'];
/** "ثالث أعلى"; from 11 on: "المرتبة 26 من الأعلى". */
const nthHighest = (n: number) =>
	n === 1 ? 'الأعلى' : NTH[n] ? `${NTH[n]} أعلى` : `المرتبة ${num(n)} من الأعلى`;

const within = (continent: string | null) => `في ${continent ?? 'العالم'}`;

/** "المرتبة 3 من 54" */
const rank = (place: number, of: number) => `المرتبة ${num(place)} من ${num(of)}`;

const seen = (n: number, total: number) => `شاهدت ${num(n)} من ${num(total)}`;

export const learn: Messages['learn'] = {
	common: {
		title: 'التعلّم',
		noScores: 'التعلّم · لا نتائج هنا',
		back: '‹ السابق',
		next: 'التالي ›',
		finish: 'إنهاء ›',
		anotherLesson: 'درس آخر',
		backToLearn: '‹ التعلّم',
		lastLesson: 'آخر درس لك',
		continueWith: (name) => `تابع: ${name}`,
		seen,
		seenChoose: (n, total) => `${seen(n, total)} · اختر اسمًا للانتقال إليه`,
		capital: 'العاصمة',
		neighbours: 'الجيران',
		neighbourList: (names) => list(names),
		more: (name) => `المزيد عن ${name} ›`
	},

	topics: {
		places: {
			name: 'الأماكن',
			about: 'تعرّف على موضع كل دولة وعاصمتها وجيرانها.'
		},
		population: {
			name: 'عدد السكان',
			about: 'تعرّف على عدد السكان في كل دولة، وعلى مدى ازدحامها.'
		},
		size: {
			name: 'المساحة',
			about: 'تعرّف على مساحة كل دولة، وعلى نسبة الغابات والأراضي الزراعية من أرضها.'
		},
		income: {
			name: 'الناتج للفرد',
			about:
				'تعرّف على قيمة كل ما تنتجه كل دولة، لكل فرد فيها. وتعرّف أيضًا على مدة حياة سكانها ومدة دراستهم.'
		},
		climate: {
			name: 'المناخ',
			about: 'تعرّف على درجة الحرارة في كل دولة في سنة واحدة، وعلى كمية الأمطار والثلوج فيها.'
		}
	},

	theWorld: 'العالم',

	standing: {
		highest: (of, continent) => `الأعلى بين ${num(of)} ${within(continent)}`,
		jointHighest: (of, continent) => `الأعلى بالتساوي بين ${num(of)} ${within(continent)}`,
		lowest: (of, continent) => `الأدنى بين ${num(of)} ${within(continent)}`,
		nth: (place, of, continent) => `${nthHighest(place)} بين ${num(of)} ${within(continent)}`,
		jointNth: (place, of, continent) =>
			`${nthHighest(place)} بالتساوي بين ${num(of)} ${within(continent)}`
	},

	index: {
		heading: 'ماذا تريد أن تتعلّم؟',
		topic: 'الموضوع',
		oneAtATime: 'يعرض الدرس دولة واحدة في كل مرة.',
		inOrder: 'يعرض الدرس الدول بالترتيب، ويبدأ بالمؤشر الأعلى.',
		whichContinent: 'أي قارة؟',
		worldOrContinent: 'العالم، أو قارة',
		lands: 'دولة واحدة بالتفصيل',
		landProgress: (tagline, n, total) => `${tagline} · ${seen(n, total)}`
	},

	lesson: {
		title: (continent) => `تعرّف على ${continent}`,
		at: (continent, n, total) => `تعرّف على ${continent} · ${num(n)} من ${num(total)}`,
		done: (continent) => `تعرّف على ${continent} · اكتمل`,
		sawAll: (n) => `شاهدت كل ${theAll(n, 'أماكن')}`,
		doneAbout: (continent) =>
			`عرض الدرس كل مكان في ${continent}: موضعه وعاصمته وجيرانه. العب لعبة لترى كم تتذكر.`,
		status: 'الوضع',
		ownName: 'كما يسمّي نفسه',
		noLandBorders: 'لا حدود برية',
		listLabel: (continent) => `الأماكن في ${continent}`,
		quiz: (continent) => `ابدأ الاختبار عن ${continent}`
	},

	topic: {
		title: (topic, where) => `${topic}: ${where}`,
		kicker: (where, topic) => `${where} · ${topic}`,
		kickerAt: (where, topic, n, total) => `${where} · ${topic} · ${num(n)} من ${num(total)}`,
		kickerDone: (where, topic) => `${where} · ${topic} · اكتمل`,
		sawAll: (n) => `شاهدت كل ${theAll(n, 'دول')}`,
		sawTop: (n) =>
			plural(n, {
				zero: 'لم تشاهد أي دولة',
				one: 'شاهدت أعلى دولة',
				two: 'شاهدت أعلى دولتين',
				few: `شاهدت أعلى ${num(n)} دول`,
				many: `شاهدت أعلى ${num(n)} دولة`,
				other: `شاهدت أعلى ${num(n)} دولة`
			}),
		summary: (figure, continent, most) => `${figure} ${within(continent)}. ${most} أولًا.`,
		regionOrder: (region, most) => `${region} · ${most} أولًا`,
		rankInWorld: (place, of) =>
			plural(of, {
				few: `${rank(place, of)} دول في العالم`,
				other: `${rank(place, of)} دولة في العالم`
			}),
		rankInContinent: (place, of, continent) => `${rank(place, of)} في ${continent}`,
		rankInBoth: (place, of, continent, worldPlace, worldOf) =>
			`${rank(place, of)} في ${continent} · ${rank(worldPlace, worldOf)} في العالم`,
		shareOf: (continent) => `الحصة من إجمالي ${continent ?? 'العالم'}`,
		listLabel: (topic, continent) => `${topic} ${within(continent)}، بالترتيب`,
		figuresFor: (year) => `المؤشرات لعام ${num(year, { useGrouping: false })}.`,
		atlasLink: 'شاهد كل الأماكن والمصادر في الأطلس'
	},

	continueCard: {
		kicker: 'تابع التعلّم',
		figure: (topic, continent) => `${topic}: ${continent ?? 'العالم'}`,
		continueFigure: (topic, continent) => `تابع: ${topic}، ${continent ?? 'العالم'}`,
		newHere: 'هل هذه زيارتك الأولى للموقع؟',
		learnContinent: 'تعرّف على قارة',
		aboutLesson: 'يعرض الدرس دولها واحدة تلو الأخرى. لا توجد نتائج.'
	},

	land: {
		title: (name, count, many) => `${name}: ${ITS[many] ?? the(many)} الـ${num(count)}`,
		heading: (name) => name,
		chosen: (name) => `اخترت ${name}.`,
		seen: (n, count, many) => `شاهدت ${num(n)} من ${theAll(count, many)}`,
		intro: (tagline, one) =>
			`${tagline}. اختر أي ${one} على الخريطة. يمكنك أيضًا أن تبدأ الدرس أو تلعب لعبة.`,
		learnUnits: (count, many) => `تعرّف على ${theAll(count, many)}`,
		lessonWithCapitals: (one) => `يعرض الدرس كل ${one} على حدة: الموضع والعاصمة والجيران.`,
		lessonNoCapitals: (one) => `يعرض الدرس كل ${one} على حدة: الموضع والجيران.`,
		byRegion: (many, label) => `${the(many)} حسب ${label}`,
		figures: (many) => `مؤشرات ${the(many)}`,
		chooseFigure: 'اختر مؤشرًا لتلوين الخريطة',
		onTheMap: (unit) => `على الخريطة · ${unit}`,
		plainMap: 'خريطة بلا مؤشر',
		games: 'الألعاب'
	},

	landLesson: {
		backTo: (name) => `‹ ${name}`,
		at: (many, n, total) => `تعرّف على ${the(many)} · ${num(n)} من ${num(total)}`,
		done: (many) => `تعرّف على ${the(many)} · اكتمل`,
		sawAll: (n, many) => `شاهدت كل ${theAll(n, many)}`,
		doneAbout: (many) => `أكملت الدرس عن ${the(many)}. العب لعبة لترى كم تتذكر.`,
		backToLand: (name) => `العودة إلى ${name}`,
		largestCity: 'أكبر مدينة',
		cityIsCapital: (city) => `${city}، وهي العاصمة أيضًا`,
		type: 'النوع',
		languages: 'اللغات',
		joinedIn: (year) => `في عام ${num(year, { useGrouping: false })}`,
		joinedInOrder: (year, order, count) =>
			`في عام ${num(year, { useGrouping: false })}، والترتيب ${num(order)} من ${num(count)}`,
		noNeighbour: (one) => `لا ${one} ${fem(one) ? 'أخرى' : 'آخر'}`,
		listLabel: (many) => the(many),
		quizUnits: (many) => `ابدأ الاختبار عن ${the(many)}`,
		quizCapitals: () => 'ابدأ الاختبار عن العواصم'
	},

	scope: {
		all: (count, many) => `كل ${theAll(count, many)}`,
		every: (one) => `كل ${one}`,
		count: (n, _one, many) => countUnits(n, many),
		allNamed: (count, many) => `كل ${theAll(count, many)}`
	},

	map: {
		world: 'خريطة العالم',
		country: 'دولة'
	}
};
