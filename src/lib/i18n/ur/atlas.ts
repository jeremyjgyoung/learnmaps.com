import { list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

/** A position in an order, masculine: "تیسرا سب سے زیادہ", "26واں". */
const nth = (n: number) =>
	['پہلا', 'دوسرا', 'تیسرا', 'چوتھا', 'پانچواں', 'چھٹا'][n - 1] ?? `${num(n)}واں`;

/** A year, with no mark between the thousands. */
const year = (y: number) => num(y, { useGrouping: false });

const tenths = (n: number) => num(n, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** An angle, already written. The mark keeps "°" on the right of the number in a right-to-left line. */
const angle = (degrees: string) => `\u200e${degrees}°`;

const parallel = (degrees: number) =>
	`${angle(num(Math.abs(degrees)))} ${degrees > 0 ? 'شمال' : 'جنوب'}`;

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

/** "آدھے سے زیادہ حصہ" or "آدھا حصہ" of a total. */
const half = (more: boolean) => (more ? 'آدھے سے زیادہ' : 'آدھا');

const listed = (whole: string) => `فہرست کی تمام جگہوں کا کل: ${whole}۔`;

/** At its true size, or how many times too large. */
const drawnAt = (times: number | null) =>
	times === null
		? 'نقشہ اسے اس کے اصل سائز میں دکھاتا ہے۔'
		: `نقشہ اسے اس کے اصل سائز کا ${tenths(times)} گنا دکھاتا ہے۔`;

export const atlas: Messages['atlas'] = {
	common: {
		atlas: 'اٹلس',
		inAtlas: (page) => `${page} — اٹلس`,
		countries: 'ممالک',
		riversAndMountains: 'دریا اور پہاڑ',
		world: 'دنیا',
		country: 'ملک',
		territory: 'علاقہ',
		noData: 'کوئی ڈیٹا نہیں',
		clear: 'انتخاب ختم کریں',
		selected: (name) => `آپ نے ${name} کو منتخب کیا۔`,
		sources: 'مآخذ اور لائسنس',
		twoFigures: 'دو اشاریے',
		trueSize: 'اصل سائز',
		projections: 'پروجیکشن',
		test: (game) => `اپنا علم آزمائیں: ${game}`,
		mapWait: 'نقشے کا انتظار کریں۔',
		mapFailed: 'نقشہ لوڈ نہیں ہوا۔ صفحہ دوبارہ لوڈ کریں۔'
	},

	loading: {
		figures: 'اعداد و شمار کا انتظار کریں۔',
		figuresFailed: 'اعداد و شمار لوڈ نہیں ہوئے۔ صفحہ دوبارہ لوڈ کریں۔',
		description: 'تعارف کا انتظار کریں۔',
		descriptionFailed: 'تعارف لوڈ نہیں ہوا۔ صفحہ دوبارہ لوڈ کریں۔',
		capitals: 'دارالحکومتوں کا انتظار کریں۔',
		capitalsFailed: 'دارالحکومت لوڈ نہیں ہوئے۔ صفحہ دوبارہ لوڈ کریں۔',
		water: 'دریاؤں اور سمندروں کا انتظار کریں۔',
		waterFailed: 'دریا اور سمندر لوڈ نہیں ہوئے۔ صفحہ دوبارہ لوڈ کریں۔'
	},

	numbers: {
		ordinal: (n) => nth(n),
		percent: (n) => `${n}%`,
		under: (figure) => `${figure} سے کم`,
		inYear: (figure, y) => `${year(y)} میں ${figure}`,
		withUnit: (figure, unit) => `${figure} ${unit}`,
		ofTotal: (share) => `کل کا ${share}`,
		yearLabel: (y) => year(y),
		yearsLabel: (from, to) => `${year(from)}–${year(to)}`,
		coords: (lat, lon) =>
			`${angle(tenths(Math.abs(lat)))} ${lat >= 0 ? 'شمال' : 'جنوب'}، ${angle(tenths(Math.abs(lon)))} ${lon >= 0 ? 'مشرق' : 'مغرب'}`,
		latitude: (degrees) => parallel(degrees),

		keyUnder: (limit) => `${limit} سے کم`,
		keyRange: (from, to) => `${from} سے ${to}`,
		keyOver: (limit) => `${limit} یا زیادہ`,

		rank: (place, count, joint, among) => {
			const all =
				among === 'countries'
					? `${num(count)} ممالک`
					: among === 'places'
						? plural(count, { one: `${num(count)} جگہ`, other: `${num(count)} جگہوں` })
						: num(count);
			return `${all} میں سے ${joint ? 'مشترکہ ' : ''}${nth(place)}`;
		},
		standout: (end, place, joint) => {
			const most = end === 'top' ? 'سب سے زیادہ' : 'سب سے کم';
			return `${joint ? 'مشترکہ ' : ''}${place === 1 ? '' : `${nth(place)} `}${most}`;
		},
		standoutInWorld: (standout, count) => `${num(count)} میں سے ${standout}`,
		standoutInContinent: (standout, count, continent) =>
			`${continent} کے ${num(count)} میں سے ${standout}`,
		standoutInRegion: (standout, count, region) => `${region} کے ${num(count)} میں سے ${standout}`,
		standoutInLand: (standout, count, land) => `${land} کے ${num(count)} میں سے ${standout}`,

		middle: (figure) => `درمیانی عدد ${figure} ہے۔`,
		middleHalves: (figure) => `درمیانی عدد ${figure} ہے۔ آدھے اس سے زیادہ ہیں اور آدھے اس سے کم۔`,

		onlyHolder: (name, whole) => `فہرست میں صرف ایک جگہ ہے: ${name}۔ اس کا کل: ${whole}۔`,
		holderOne: (name, more, whole) =>
			`کل کا ${half(more)} حصہ اکیلے ${name} کے پاس ہے۔ ${listed(whole)}`,
		holdersFew: (names, more, whole) =>
			`${list(names)} کے پاس مل کر کل کا ${half(more)} حصہ ہے۔ ${listed(whole)}`,
		holdersMany: (count, more, whole) =>
			`سب سے بڑی ${num(count)} جگہوں کے پاس مل کر کل کا ${half(more)} حصہ ہے۔ ${listed(whole)}`,

		missing: (names) => `${list(names)} کا کوئی عدد نہیں ہے۔`,
		noCrop: (count, among) =>
			among === 'countries'
				? plural(count, {
						one: 'باقی ایک ملک کی کوئی ریکارڈ شدہ پیداوار نہیں ہے۔ نقشہ اس میں رنگ نہیں بھرتا۔',
						other: `باقی ${num(count)} ممالک کی کوئی ریکارڈ شدہ پیداوار نہیں ہے۔ نقشہ ان میں رنگ نہیں بھرتا۔`
					})
				: plural(count, {
						one: 'باقی ایک جگہ کی کوئی ریکارڈ شدہ پیداوار نہیں ہے۔ نقشہ اس میں رنگ نہیں بھرتا۔',
						other: `باقی ${num(count)} جگہوں کی کوئی ریکارڈ شدہ پیداوار نہیں ہے۔ نقشہ ان میں رنگ نہیں بھرتا۔`
					}),

		yearsOne: (y) => `اعداد و شمار ${year(y)} کے ہیں۔`,
		yearsSpan: (from, to) => `اعداد و شمار ${year(from)} سے ${year(to)} تک کے ہیں۔`,
		yearsMostLast: (from, to) =>
			`اعداد و شمار ${year(from)} سے ${year(to)} تک کے ہیں۔ زیادہ تر ${year(to)} کے ہیں۔`,
		yearsMostFrom: (from, to, most) =>
			`اعداد و شمار ${year(from)} سے ${year(to)} تک کے ہیں۔ زیادہ تر ${year(most)} یا اس کے بعد کے ہیں۔`,
		cardYear: (y) =>
			`زیادہ تر اعداد و شمار ${year(y)} کے ہیں۔ کسی دوسرے سال کے عدد کے ساتھ اس کا سال لکھا ہے۔`,
		cardYears: (from, to) =>
			`زیادہ تر اعداد و شمار ${year(from)} سے ${year(to)} تک کے ہیں۔ کسی دوسرے سال کے عدد کے ساتھ اس کا سال لکھا ہے۔`
	},

	compass: {
		north: 'شمال',
		northEast: 'شمال مشرق',
		east: 'مشرق',
		southEast: 'جنوب مشرق',
		south: 'جنوب',
		southWest: 'جنوب مغرب',
		west: 'مغرب',
		northWest: 'شمال مغرب'
	},

	home: {
		title: 'دنیا کو دریافت کریں',
		seen: (seen, total) =>
			plural(seen, {
				one: `${num(total)} ممالک اور علاقوں میں سے ${num(seen)} دیکھا گیا`,
				other: `${num(total)} ممالک اور علاقوں میں سے ${num(seen)} دیکھے گئے`
			}),
		heading: 'کسی ملک کے بارے میں جاننے کے لیے اسے منتخب کریں',
		intro:
			'یہ سیکھنے کے لیے دنیا کا نقشہ ہے۔ اس میں ہر براعظم کے لیے ایک سبق ہے۔ اس میں کھیل اور اعداد و شمار کا اٹلس بھی ہے۔',
		find: 'تلاش کریں',
		startHere: 'یا یہاں سے شروع کریں',
		waterCount: (find, oceans) => `تلاش کرنے کے لیے ${num(find)} · ${num(oceans)} بحر`,
		waterHint:
			'کسی دریا، جھیل، پہاڑی سلسلے، صحرا یا سمندر کا نام دیکھنے کے لیے اسے نقشے پر منتخب کریں۔',
		theOceans: 'بحر'
	},

	find: {
		placeholder: 'ملک کا نام ٹائپ کریں',
		show: 'فہرست دکھائیں',
		hide: 'فہرست چھپائیں',
		list: 'جگہیں',
		none: 'اس نام کی کوئی جگہ نہیں'
	},

	card: {
		share: (name) => `${name} شیئر کریں`,
		capital: 'دارالحکومت',
		continent: 'براعظم',
		coast: 'ساحل',
		landlocked: 'کوئی نہیں۔ اس کے چاروں طرف خشکی ہے۔',
		status: 'حیثیت',
		ownName: 'اس کا اپنا نام',
		about: (name) => `${name} کے بارے میں`,
		suppliedBy: (source) => `${source} یہ اعداد و شمار فراہم کرتا ہے۔`,
		rankOne: 'درجہ 1 سب سے زیادہ ہے۔',
		line: 'ہر عدد کے نیچے کی لکیر سب سے کم اور سب سے زیادہ عدد کے درمیان اس کا مقام دکھاتی ہے۔',
		neighbours: (count) =>
			plural(count, {
				one: `${num(count)} پڑوسی سے سرحد ملتی ہے`,
				other: `${num(count)} پڑوسیوں سے سرحد ملتی ہے`
			}),
		noNeighbours: 'کوئی زمینی سرحد نہیں',
		learn: (continent) => `${continent} کو جانیں`,
		quiz: (continent) => `${continent} کے بارے میں کوئز شروع کریں`,
		notInLesson:
			'یہ جگہ کسی سبق میں نہیں ہے۔ اس کا کوئی پڑوسی منتخب کریں، یا دنیا کے نقشے پر واپس جائیں۔',

		standsOut: 'خاص باتیں',
		allFigures: 'اس کے تمام اعداد و شمار',
		chooseOne: 'نقشے پر دیکھنے کے لیے کوئی ایک منتخب کریں',
		similar: 'سب سے ملتی جلتی جگہیں',
		byRank: 'درجے کے لحاظ سے، ان اشاریوں میں جن میں دونوں کا عدد ہے'
	},

	unit: {
		all: (many) => `تمام ${many}`,
		kind: (kind) => kind,
		capital: () => 'دارالحکومت',
		capitalAndCity: 'دارالحکومت اور سب سے بڑا شہر',
		city: 'سب سے بڑا شہر',
		joined: (order, count) => `${num(count)} میں سے نمبر ${num(order)}`,
		languages: 'دیگر زبانیں',
		peak: 'بلند ترین مقام',
		height: (peak, metres) => `${peak}، ${metres} میٹر`,
		figuresFrom: (who) => `اعداد و شمار ${who} سے لیے گئے ہیں۔`,
		rankOne: (count, many) => `${num(count)} ${ofMany(many)} میں درجہ 1 سب سے زیادہ ہے۔`,
		plainMap: 'سادہ نقشہ',
		learn: (many) => `یہاں سے ${ofMany(many)} کو جانیں`,
		quiz: (many) => `${ofMany(many)} کے بارے میں کوئز شروع کریں`
	},

	showing: {
		// The thing that the map shows follows: "نقشے پر" + "آبادی".
		label: 'نقشے پر',
		menu: 'نقشہ کیا دکھاتا ہے',
		places: 'جگہیں',
		tools: 'ٹولز'
	},

	legend: {
		scale: 'ہلکا رنگ کم دکھاتا ہے۔ گہرا رنگ زیادہ دکھاتا ہے۔',
		less: 'کم',
		more: 'زیادہ',
		notStarted: 'شروع نہیں کیا',
		seen: 'دیکھا',
		known: 'جان لیا',
		selected: 'منتخب'
	},

	figure: {
		share: 'یہ نقشہ شیئر کریں',
		anchor: (name) =>
			`رقبے کے مقابلے میں یہ سب سے زیادہ ${name} میں ہے۔ اس کا سائز وہی رہتا ہے، اور دوسری جگہیں چھوٹی ہو جاتی ہیں۔`,
		allFigures: 'اس کے تمام اعداد و شمار',
		where: 'کہاں',
		withTerritories: 'علاقوں سمیت',
		inOrder: (count, territories, continent, unit) => {
			const places = territories
				? plural(count, { one: `${num(count)} جگہ`, other: `${num(count)} جگہیں` })
				: plural(count, { one: `${num(count)} ملک`, other: `${num(count)} ممالک` });
			return `${continent === null ? '' : `${continent} میں `}${places}، ترتیب سے · ${unit}`;
		},
		first: (end) => `${end} پہلے`,
		ranges: 'ہر حد میں کتنی جگہیں ہیں',
		holders: 'سب سے زیادہ والی جگہیں',
		have: (count, total) => `نقشے کی ${num(total)} جگہوں میں سے ${num(count)} کا عدد موجود ہے۔`,
		compare: 'دوسرے اشاریے سے موازنہ کریں',
		source: 'ماخذ',
		allSources: 'تمام مآخذ اور لائسنس'
	},

	totals: {
		people: {
			name: 'لوگ',
			resize: 'جگہوں کا سائز لوگوں کے مطابق بدلیں',
			drawn: 'نقشہ ہر جگہ کو اتنا بڑا دکھاتا ہے جتنا لوگوں میں اس کا حصہ ہے۔'
		},
		'city-people': {
			name: 'شہروں کے لوگ',
			resize: 'جگہوں کا سائز شہروں کے لوگوں کے مطابق بدلیں',
			drawn: 'نقشہ ہر جگہ کو اتنا بڑا دکھاتا ہے جتنا شہروں میں رہنے والے لوگوں میں اس کا حصہ ہے۔'
		},
		'forest-area': {
			name: 'جنگلات',
			resize: 'جگہوں کا سائز جنگلات کے مطابق بدلیں',
			drawn: 'نقشہ ہر جگہ کو اتنا بڑا دکھاتا ہے جتنا جنگلات میں اس کا حصہ ہے۔'
		},
		'farmland-area': {
			name: 'زرعی زمین',
			resize: 'جگہوں کا سائز زرعی زمین کے مطابق بدلیں',
			drawn: 'نقشہ ہر جگہ کو اتنا بڑا دکھاتا ہے جتنا زرعی زمین میں اس کا حصہ ہے۔'
		},
		'protected-area': {
			name: 'محفوظ زمین',
			resize: 'جگہوں کا سائز محفوظ زمین کے مطابق بدلیں',
			drawn: 'نقشہ ہر جگہ کو اتنا بڑا دکھاتا ہے جتنا محفوظ زمین میں اس کا حصہ ہے۔'
		},
		earnings: {
			name: 'کل پیداوار',
			resize: 'جگہوں کا سائز کل پیداوار کے مطابق بدلیں',
			drawn:
				'نقشہ ہر جگہ کو اتنا بڑا دکھاتا ہے جتنا دنیا میں ایک سال میں بنی ہوئی ہر چیز کی مالیت میں اس کا حصہ ہے۔'
		},
		'co2-total': {
			name: 'خارج ہونے والی CO₂',
			resize: 'جگہوں کا سائز خارج ہونے والی CO₂ کے مطابق بدلیں',
			drawn: 'نقشہ ہر جگہ کو اتنا بڑا دکھاتا ہے جتنا خارج ہونے والی CO₂ میں اس کا حصہ ہے۔'
		},
		'fish-catch': {
			name: 'مچھلی اور سمندری خوراک',
			resize: 'جگہوں کا سائز مچھلی اور سمندری خوراک کے مطابق بدلیں',
			drawn: 'نقشہ ہر جگہ کو اتنا بڑا دکھاتا ہے جتنا پکڑی اور پالی گئی مچھلی میں اس کا حصہ ہے۔'
		},
		'coffee-crop': {
			name: 'کافی',
			resize: 'جگہوں کا سائز کافی کے مطابق بدلیں',
			drawn: 'نقشہ ہر جگہ کو اتنا بڑا دکھاتا ہے جتنا اگائی گئی کافی میں اس کا حصہ ہے۔'
		},
		'cocoa-crop': {
			name: 'کوکو',
			resize: 'جگہوں کا سائز کوکو کے مطابق بدلیں',
			drawn: 'نقشہ ہر جگہ کو اتنا بڑا دکھاتا ہے جتنا اگائے گئے کوکو میں اس کا حصہ ہے۔'
		},
		'rice-crop': {
			name: 'چاول',
			resize: 'جگہوں کا سائز چاول کے مطابق بدلیں',
			drawn: 'نقشہ ہر جگہ کو اتنا بڑا دکھاتا ہے جتنا اگائے گئے چاول میں اس کا حصہ ہے۔'
		},
		'wheat-crop': {
			name: 'گندم',
			resize: 'جگہوں کا سائز گندم کے مطابق بدلیں',
			drawn: 'نقشہ ہر جگہ کو اتنا بڑا دکھاتا ہے جتنا اگائی گئی گندم میں اس کا حصہ ہے۔'
		},
		'banana-crop': {
			name: 'کیلے',
			resize: 'جگہوں کا سائز کیلوں کے مطابق بدلیں',
			drawn: 'نقشہ ہر جگہ کو اتنا بڑا دکھاتا ہے جتنا اگائے گئے کیلوں میں اس کا حصہ ہے۔'
		},
		'sugar-cane-crop': {
			name: 'گنا',
			resize: 'جگہوں کا سائز گنے کے مطابق بدلیں',
			drawn: 'نقشہ ہر جگہ کو اتنا بڑا دکھاتا ہے جتنا اگائے گئے گنے میں اس کا حصہ ہے۔'
		},
		'palm-oil-crop': {
			name: 'پام آئل',
			resize: 'جگہوں کا سائز پام آئل کے مطابق بدلیں',
			drawn: 'نقشہ ہر جگہ کو اتنا بڑا دکھاتا ہے جتنا بنائے گئے پام آئل میں اس کا حصہ ہے۔'
		}
	},

	compare: {
		heading: 'دو اشاریوں کا موازنہ کریں',
		intro:
			'ہر ملک ایک نقطہ ہے۔ ایک اشاریہ بائیں سے دائیں کے لیے اور ایک اشاریہ نیچے سے اوپر کے لیے منتخب کریں۔ پھر دیکھیں: جن ممالک میں ایک زیادہ ہے، کیا ان میں دوسرا بھی زیادہ ہے؟',
		up: 'نیچے سے اوپر',
		across: 'بائیں سے دائیں',
		swap: 'دونوں اشاریے آپس میں بدلیں',
		// Quote marks: some names have "اور" in them, and none can change before a postposition.
		chart: (up, across, pattern) => `“${up}” اور “${across}” کا موازنہ۔ ${pattern}`,
		highlight: 'براعظم کو نمایاں کریں',
		shows: (count, continent) =>
			(continent === null ? '' : `${continent} کے `) +
			plural(count, {
				one: `${num(count)} ملک سے کیا پتا چلتا ہے`,
				other: `${num(count)} ممالک سے کیا پتا چلتا ہے`
			}),
		caution: 'یہ ایک رجحان ہے، وجہ نہیں۔ کوئی اور چیز دونوں اشاریوں کو بدل سکتی ہے۔',

		tooFew: 'دونوں اعداد بہت کم جگہوں کے پاس ہیں، اس لیے کوئی رجحان نظر نہیں آتا۔',
		same: 'ان تمام جگہوں میں ایک اشاریے کا عدد ایک ہی ہے، اس لیے کوئی رجحان نہیں ہے۔',
		little: 'ایک کے زیادہ ہونے سے دوسرے کے بارے میں کم ہی پتا چلتا ہے۔',
		more: (often) =>
			often === 3
				? 'جن جگہوں میں ایک زیادہ ہے، ان میں دوسرا تقریباً ہمیشہ زیادہ ہوتا ہے۔'
				: often === 2
					? 'جن جگہوں میں ایک زیادہ ہے، ان میں دوسرا عام طور پر زیادہ ہوتا ہے۔'
					: 'جن جگہوں میں ایک زیادہ ہے، ان میں سے آدھی سے زیادہ میں دوسرا بھی زیادہ ہوتا ہے۔',
		less: (often) =>
			often === 3
				? 'جن جگہوں میں ایک زیادہ ہے، ان میں دوسرا تقریباً ہمیشہ کم ہوتا ہے۔'
				: often === 2
					? 'جن جگہوں میں ایک زیادہ ہے، ان میں دوسرا عام طور پر کم ہوتا ہے۔'
					: 'جن جگہوں میں ایک زیادہ ہے، ان میں سے آدھی سے زیادہ میں دوسرا کم ہوتا ہے۔',

		linesBoth: (times) =>
			`دونوں سمتوں میں ہر لکیر اپنے سے پہلی لکیر کا ${times === 100 ? 'سو' : 'دس'} گنا ہے۔`,
		linesAcross: (times) =>
			`بائیں سے دائیں، ہر لکیر اپنے سے پہلی لکیر کا ${times === 100 ? 'سو' : 'دس'} گنا ہے۔`,
		linesUp: (times) =>
			`نیچے سے اوپر، ہر لکیر اپنے سے پہلی لکیر کا ${times === 100 ? 'سو' : 'دس'} گنا ہے۔`,
		hidden: (count) =>
			plural(count, {
				one: `${num(count)} ملک نہیں دکھایا گیا، کیونکہ اس کا ایک عدد صفر ہے۔`,
				other: `${num(count)} ممالک نہیں دکھائے گئے، کیونکہ ان کا ایک عدد صفر ہے۔`
			}),
		sentences: (sentences) => sentences.join(' ')
	},

	trueSize: {
		heading: 'اس کا اصل سائز کیا ہے؟',
		intro: `یہ نقشہ مرکیٹر پروجیکشن استعمال کرتا ہے۔ یہ پروجیکشن چھوٹے حصوں کی شکلیں درست رکھتی ہے۔ لیکن زمین خط استوا سے جتنی زیادہ دور ہو، یہ اسے اتنا ہی زیادہ پھیلاتی ہے۔ ${angle('60')} پر یہ زمین کو اس کے اصل سائز کا 4 گنا دکھاتی ہے۔ ایک ملک منتخب کریں۔ پھر اسے شمال یا جنوب کی طرف گھسیٹیں اور اس کا سائز بدلتا دیکھیں۔`,
		area: (area) => `اس کا اصل رقبہ ${area} ہے۔ نیا مقام اسے نہیں بدلتا۔`,
		atHome: (lat, times) =>
			lat === null
				? `اس کے اصل مقام پر، یعنی خط استوا پر، ${drawnAt(times)}`
				: `اس کے اصل مقام پر، یعنی ${parallel(lat)} پر، ${drawnAt(times)}`,
		moved: (lat, times) =>
			lat === null ? `خط استوا پر ${drawnAt(times)}` : `${parallel(lat)} پر ${drawnAt(times)}`,
		note: 'یہ پیمائش ملک کے درمیان کی ہے۔ نقشہ اس کے دور کے کناروں کو زیادہ پھیلاتا ہے۔',
		toEquator: 'اسے خط استوا پر لے جائیں',
		back: 'اسے واپس لے جائیں',
		orChoose: 'یا نقشے پر کوئی ملک منتخب کریں۔',
		map: 'مرکیٹر پروجیکشن میں دنیا کا نقشہ۔ ایک ملک منتخب کریں۔',
		piece: (name) =>
			`${name}۔ اسے کسی دوسرے عرض بلد تک گھسیٹیں، یا اس کا مقام بدلنے کے لیے تیر والے بٹن دبائیں۔`,
		equator: 'خط استوا'
	},

	projections: {
		heading: 'گول دنیا، ہموار نقشے پر',
		intro:
			'گول دنیا کو ہموار بنانے کے لیے اس کا کوئی نہ کوئی حصہ پھیلانا پڑتا ہے۔ ہر پروجیکشن کچھ چیزیں درست رکھتی ہے اور دوسری چیزیں بدل دیتی ہے۔ ہر پروجیکشن منتخب کریں اور دیکھیں کہ زمین کیسے حرکت کرتی ہے۔',
		group: 'پروجیکشن',
		keeps: 'درست رکھتی ہے:',
		stretches: 'پھیلاتی ہے:',
		circles: 'برابر سائز کے دائرے',
		circlesNote:
			'ہر دائرہ زمین کے برابر رقبے پر ہے۔ جہاں نقشہ زمین کو پھیلاتا ہے، وہاں دائرے بڑے ہو جاتے ہیں یا گول نہیں رہتے۔',
		globe: 'گلوب پر دنیا۔ گلوب کو گھمانے کے لیے اسے گھسیٹیں یا تیر والے بٹن دبائیں۔',
		flat: 'ہموار نقشے پر دنیا',
		kinds: {
			mercator: {
				name: 'مرکیٹر',
				short: 'بحری جہاز چلانے کے لیے',
				keeps:
					'یہ زاویے درست رکھتی ہے۔ اس لیے چھوٹے حصوں کی شکلیں نہیں بدلتیں، اور قطب نما کی ایک ہی سمت میں سفر کا راستہ سیدھی لکیر ہوتا ہے۔',
				stretches:
					'یہ خط استوا سے دور کی زمین کو پھیلاتی ہے، اور قطبین کے قریب زمین کو زیادہ پھیلاتی ہے۔ یہ قطبین کو نہیں دکھا سکتی۔ گرین لینڈ افریقہ جتنا بڑا نظر آتا ہے، لیکن افریقہ اس سے 14 گنا بڑا ہے۔'
			},
			'equal-earth': {
				name: 'ایکول ارتھ',
				short: 'تمام رقبے درست ہیں',
				keeps:
					'یہ ہر جگہ کا رقبہ درست رکھتی ہے۔ اس لیے آپ نقشے کے تمام حصوں میں سائز کا موازنہ کر سکتے ہیں۔',
				stretches:
					'یہ شکلیں بدل دیتی ہے۔ نقشے کے کناروں کے قریب شکلیں زیادہ چپٹی اور ترچھی ہوتی ہیں۔'
			},
			'natural-earth': {
				name: 'نیچرل ارتھ',
				short: 'اس سائٹ کا نقشہ',
				keeps:
					'یہ کوئی چیز پوری طرح درست نہیں رکھتی۔ یہ ہر چیز کو تھوڑا سا بدلتی ہے، تاکہ پوری دنیا تقریباً درست نظر آئے۔',
				stretches:
					'یہ رقبوں اور شکلوں کو پھیلاتی ہے، لیکن صرف تھوڑا سا۔ قطبین کے قریب یہ انہیں زیادہ پھیلاتی ہے۔'
			},
			globe: {
				name: 'گلوب',
				short: 'کچھ نہیں پھیلاتی',
				keeps:
					'یہ تمام چیزیں درست رکھتی ہے: رقبے، شکلیں، فاصلے اور سمتیں۔ اصل گلوب بھی ایسا ہی کرتا ہے۔',
				stretches:
					'یہ کچھ نہیں پھیلاتی۔ لیکن یہ ایک وقت میں صرف آدھی دنیا دکھاتی ہے، اور کنارے آپ کو ترچھے نظر آتے ہیں۔ گلوب کو گھمانے کے لیے اسے گھسیٹیں۔'
			}
		}
	}
};
