import { list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

type Games = Messages['games'];

/** A level in a line of small text: "یورپ، آسان". */
const levelInLine = {
	easy: 'آسان',
	medium: 'درمیانہ',
	hard: 'مشکل',
	all: 'تمام سطحیں'
};

/** A position in an order, masculine: "تیسرا سب سے زیادہ", "26واں". */
const nth = (n: number) =>
	['پہلا', 'دوسرا', 'تیسرا', 'چوتھا', 'پانچواں', 'چھٹا'][n - 1] ?? `${num(n)}واں`;

const common: Games['common'] = {
	quit: 'چھوڑ دیں',
	changeGame: 'کھیل بدلیں',
	preparing: 'تھوڑا انتظار کریں۔ سائٹ آج کا کھیل تیار کر رہی ہے۔',
	showAnswer: 'جواب دکھائیں',
	answerIs: (name) => `جواب ${name} ہے۔`,

	howHard: 'کتنا مشکل',
	levels: { easy: 'آسان', medium: 'درمیانہ', hard: 'مشکل', all: 'تمام' },
	placesOfLevel: {
		easy: 'سب سے بڑے اور سب سے مشہور ممالک',
		medium: 'درمیانے سائز کے ممالک',
		hard: 'چھوٹے ممالک',
		all: 'تمام جگہیں'
	},

	whichFigures: 'کون سے اشاریے',
	allFigures: (count) => `تمام ${num(count)}`,
	allFiguresDetail: 'تمام گروپوں کے اشاریے',
	groupExamples: (names) => `مثلاً: ${list(names)}`,

	title: (where, level) => `${where}، ${levelInLine[level]}`,
	done: (game, title) => `${game} · ${title} · مکمل`,
	doneBare: (game) => `${game} · مکمل`,

	progress: {
		pair: (n, total, title) => `${num(total)} میں سے جوڑا ${num(n)} · ${title}`,
		map: (n, total, where) => `${num(total)} میں سے نقشہ ${num(n)} · ${where}`,
		place: (n, total, title) => `${num(total)} میں سے جگہ ${num(n)} · ${title}`,
		route: (n, total, title) => `${num(total)} میں سے راستہ ${num(n)} · ${title}`,
		set: (n, total, title) => `${num(total)} میں سے سیٹ ${num(n)} · ${title}`
	},

	start: {
		pairs: (n) =>
			plural(n, { one: `شروع کریں: ${num(n)} جوڑا`, other: `شروع کریں: ${num(n)} جوڑے` }),
		maps: (n) =>
			plural(n, { one: `شروع کریں: ${num(n)} نقشہ`, other: `شروع کریں: ${num(n)} نقشے` }),
		places: (n) =>
			plural(n, { one: `شروع کریں: ${num(n)} جگہ`, other: `شروع کریں: ${num(n)} جگہیں` }),
		routes: (n) =>
			plural(n, { one: `شروع کریں: ${num(n)} راستہ`, other: `شروع کریں: ${num(n)} راستے` }),
		sets: (n) => `شروع کریں: ${num(n)} سیٹ`
	},
	noPlaces: 'ان ترتیبات میں کوئی جگہ نہیں ہے',

	howMany: {
		pairs: 'کتنے جوڑے',
		maps: 'کتنے نقشے',
		places: 'کتنی جگہیں',
		routes: 'کتنے راستے'
	},

	summary: (places, level) => `${places} · ${levelInLine[level]}`,

	guessesLeft: (n) =>
		plural(n, {
			one: `آپ کے پاس ${num(n)} اندازہ باقی ہے۔`,
			other: `آپ کے پاس ${num(n)} اندازے باقی ہیں۔`
		}),
	lastGuess: 'یہ آپ کا آخری اندازہ ہے۔'
};

const higher: Games['higher'] = {
	about:
		'کھیل 2 جگہیں اور 1 اشاریہ دکھاتا ہے، مثلاً آبادی یا جنگلات۔ زیادہ عدد والی جگہ منتخب کریں۔',
	gaps: { easy: 'زیادہ فرق', medium: 'کم فرق', hard: 'بہت کم فرق' },
	figureNote: (name, about) => `${name}۔ ${about}`,
	correct: (more, less) => `درست۔ ${more.name}: ${more.figure}۔ ${less.name}: ${less.figure}۔`,
	notCorrect: (more, less) =>
		`درست نہیں۔ ${more.name}: ${more.figure}۔ ${less.name}: ${less.figure}۔`,
	summaryAll: (places, count, level) =>
		`${places} · تمام ${num(count)} اشاریے · ${levelInLine[level]}`,
	summaryGroup: (places, group, level) => `${places} · اشاریے: ${group} · ${levelInLine[level]}`
};

const whichFigure: Games['whichFigure'] = {
	about:
		'نقشے کے رنگ 1 اشاریہ دکھاتے ہیں، مثلاً بارش یا وسطانی عمر۔ نقشہ اشاریے کا نام نہیں بتاتا۔ 4 ناموں میں سے وہ اشاریہ منتخب کریں۔ ہر نقشہ دنیا یا 1 براعظم دکھاتا ہے۔',
	ask: 'یہ نقشہ کیا دکھاتا ہے؟',
	darker: 'زیادہ گہرا رنگ زیادہ عدد دکھاتا ہے۔',
	correct: (name, about) => `درست۔ نقشہ یہ دکھاتا ہے: ${name}۔ ${about}`,
	notCorrect: (name) => `درست نہیں۔ نقشہ یہ نہیں دکھاتا: ${name}۔`,
	summaryAll: (count) => `تمام ${num(count)} اشاریے · دنیا اور ہر براعظم`,
	summaryGroup: (group) => `اشاریے: ${group} · دنیا اور ہر براعظم`
};

const answerIsTo = {
	north: 'جواب شمال کی طرف ہے۔',
	'north-east': 'جواب شمال مشرق کی طرف ہے۔',
	east: 'جواب مشرق کی طرف ہے۔',
	'south-east': 'جواب جنوب مشرق کی طرف ہے۔',
	south: 'جواب جنوب کی طرف ہے۔',
	'south-west': 'جواب جنوب مغرب کی طرف ہے۔',
	west: 'جواب مغرب کی طرف ہے۔',
	'north-west': 'جواب شمال مغرب کی طرف ہے۔'
};

const hot: Games['hot'] = {
	about: (guesses) =>
		`کھیل 1 جگہ چھپاتا ہے۔ جگہ کا اندازہ لگائیں۔ اگر اندازہ درست نہ ہو تو کھیل جواب سے اس کا فاصلہ اور جواب کی سمت بتاتا ہے۔ نقشے پر اندازے کا رنگ فاصلہ دکھاتا ہے۔ آپ کے پاس ${num(guesses)} اندازے ہیں۔`,
	ask: 'چھپی ہوئی جگہ تلاش کریں۔',
	foundFirst: (name) => `درست۔ جواب ${name} ہے۔ آپ نے اسے پہلی کوشش میں تلاش کر لیا۔`,
	found: (name, guesses) =>
		plural(guesses, {
			one: `درست۔ جواب ${name} ہے۔ آپ نے اسے ${num(guesses)} اندازے میں تلاش کر لیا۔`,
			other: `درست۔ جواب ${name} ہے۔ آپ نے اسے ${num(guesses)} اندازوں میں تلاش کر لیا۔`
		}),
	answerIsTo,
	clueAway: (name, km, direction) =>
		`${name} جواب سے ${num(km)} کلومیٹر دور ہے۔ ${answerIsTo[direction]}`,
	clueNeighbour: (name, direction) => `${name} جواب کا پڑوسی ہے۔ ${answerIsTo[direction]}`,
	guesses: 'آپ کے اندازے',
	tileAway: (km, direction) => `یہ جواب سے ${num(km)} کلومیٹر دور ہے۔ ${answerIsTo[direction]}`,
	tileNeighbour: (direction) => `یہ جواب کا پڑوسی ہے۔ ${answerIsTo[direction]}`,
	keyTitle: 'جواب سے فاصلہ',
	over: (km) => `${num(km)} کلومیٹر سے زیادہ`,
	between: (from, to) => `${num(from)} سے ${num(to)} کلومیٹر`,
	under: (km) => `${num(km)} کلومیٹر سے کم`,
	mapAway: (km) => `${num(km)} کلومیٹر`,
	mapNeighbour: 'جواب کا پڑوسی'
};

const routesInLine = {
	short: 'مختصر راستے',
	medium: 'درمیانے راستے',
	long: 'طویل راستے'
};

const route: Games['route'] = {
	about:
		'کھیل 2 ایسے ممالک دیتا ہے جن کی کوئی مشترکہ سرحد نہیں ہے۔ ان کے درمیان کے ممالک کے نام بتائیں۔ ہر ملک اگلے ملک کا پڑوسی ہونا چاہیے۔ جتنے کم ممالک ہو سکیں، اتنے استعمال کریں۔ ممالک کے نام کسی بھی ترتیب سے بتائے جا سکتے ہیں۔',
	howFar: 'کتنی دور',
	lengths: { short: 'مختصر', medium: 'درمیانہ', long: 'طویل' },
	between: (fewest, most) => `2 سروں کے درمیان ${num(fewest)} سے ${num(most)} ممالک`,
	title: (where, length) => `${where}، ${routesInLine[length]}`,
	summary: (places, length) => `${places} · ${routesInLine[length]}`,
	ends: (from, to) => `${from} سے ${to} تک`,
	instruction: (least) =>
		plural(least, {
			one: `ان کے درمیان کے ممالک کے نام بتائیں۔ ہر ملک اگلے ملک کا پڑوسی ہونا چاہیے۔ سب سے مختصر راستہ ${num(least)} ملک سے گزرتا ہے۔`,
			other: `ان کے درمیان کے ممالک کے نام بتائیں۔ ہر ملک اگلے ملک کا پڑوسی ہونا چاہیے۔ سب سے مختصر راستہ ${num(least)} ممالک سے گزرتا ہے۔`
		}),
	given: 'آپ کے جواب کے ممالک',
	showRoute: 'ایک راستہ دکھائیں',
	joinedShortest: (names) => `درست۔ راستہ یہ ہے: ${list(names)}۔ کوئی راستہ اس سے مختصر نہیں ہے۔`,
	joinedLonger: (names, least) =>
		plural(least, {
			one: `راستہ مکمل ہے: ${list(names)}۔ صرف ${num(least)} ملک ضروری ہے۔`,
			other: `راستہ مکمل ہے: ${list(names)}۔ صرف ${num(least)} ممالک ضروری ہیں۔`
		}),
	connected: (name) => `${name} راستے سے جڑا ہے۔`,
	notConnected: (name) => `${name} ابھی راستے سے جڑا نہیں ہے۔`,
	oneRoute: (names) => `ایک ممکن راستہ: ${list(names)}۔`,
	askedForRoute: 'آپ نے راستہ مانگا۔',
	notNecessary: (names) => `ضروری نہیں: ${list(names)}۔`,
	longer: 'آپ کا راستہ سب سے مختصر راستے سے طویل تھا۔',
	keyTitle: 'راستہ',
	keyNotConnected: 'جڑا نہیں',
	keyConnected: 'جڑا ہوا',
	keyEnds: 'آغاز اور اختتام'
};

const sortByInLine = { area: 'رقبے کی ترتیب سے', population: 'آبادی کی ترتیب سے' };

const sort: Games['sort'] = {
	about: (count) =>
		`کھیل ${num(count)} خاکے دکھاتا ہے۔ ہر خاکہ اپنے فریم کو بھرتا ہے۔ سب سے چھوٹی جگہ سے سب سے بڑی جگہ تک، خاکے ترتیب سے منتخب کریں۔ پھر ترتیب چیک کریں۔`,
	sortBy: 'کس کی ترتیب سے',
	by: {
		area: {
			name: 'رقبہ',
			detail: 'ہر جگہ کا رقبہ',
			ask: 'سب سے کم رقبے سے سب سے زیادہ رقبے تک'
		},
		population: {
			name: 'آبادی',
			detail: 'ہر جگہ کے لوگوں کی تعداد',
			ask: 'سب سے کم لوگوں سے سب سے زیادہ لوگوں تک'
		}
	},
	howManySets: (count) => `${num(count)} جگہوں کے کتنے سیٹ`,
	title: (where, by) => `${where}، ${sortByInLine[by]}`,
	summary: (places, by) => `${places} · ${sortByInLine[by]}`,
	instruction: (count) =>
		`${num(count)} جگہیں ترتیب سے منتخب کریں۔ ہر خاکہ اپنے فریم کو بھرتا ہے۔ خاکے کا سائز جگہ کا سائز نہیں دکھاتا۔`,
	outlineOf: (name) => `${name} کا خاکہ`,
	position: (n) => `نمبر ${num(n)}`,
	choose: 'یہ جگہ منتخب کریں',
	toChoose: (n) =>
		plural(n, {
			one: `${num(n)} اور جگہ منتخب کریں`,
			other: `${num(n)} اور جگہیں منتخب کریں`
		}),
	check: 'ترتیب چیک کریں',
	allCorrect: (count) => `درست۔ تمام ${num(count)} درست ترتیب میں ہیں۔`,
	wrongPositions: (n) =>
		plural(n, {
			one: `درست نہیں۔ ${num(n)} درست نمبر پر نہیں ہے۔`,
			other: `درست نہیں۔ ${num(n)} درست نمبر پر نہیں ہیں۔`
		}),
	correctOrder: 'درست ترتیب',
	rank: (n, name) => `${num(n)}. ${name}`,
	figurePutAt: (figure, n) => `${figure}۔ آپ نے اسے نمبر ${num(n)} پر رکھا۔`,
	places: (names) => list(names),
	missed: (names) => `درست نمبر پر نہیں: ${list(names)}۔`
};

/** The same sentences as `atlas.totals`: keep the two the same. */
const drawn: Games['resized']['drawn'] = {
	people: 'نقشہ ہر جگہ کو اتنا بڑا دکھاتا ہے جتنا لوگوں میں اس کا حصہ ہے۔',
	'city-people':
		'نقشہ ہر جگہ کو اتنا بڑا دکھاتا ہے جتنا شہروں میں رہنے والے لوگوں میں اس کا حصہ ہے۔',
	'forest-area': 'نقشہ ہر جگہ کو اتنا بڑا دکھاتا ہے جتنا جنگلات میں اس کا حصہ ہے۔',
	'farmland-area': 'نقشہ ہر جگہ کو اتنا بڑا دکھاتا ہے جتنا زرعی زمین میں اس کا حصہ ہے۔',
	'protected-area': 'نقشہ ہر جگہ کو اتنا بڑا دکھاتا ہے جتنا محفوظ زمین میں اس کا حصہ ہے۔',
	earnings:
		'نقشہ ہر جگہ کو اتنا بڑا دکھاتا ہے جتنا دنیا میں ایک سال میں بنی ہوئی ہر چیز کی مالیت میں اس کا حصہ ہے۔',
	'co2-total': 'نقشہ ہر جگہ کو اتنا بڑا دکھاتا ہے جتنا خارج ہونے والی CO₂ میں اس کا حصہ ہے۔',
	'fish-catch': 'نقشہ ہر جگہ کو اتنا بڑا دکھاتا ہے جتنا پکڑی اور پالی گئی مچھلی میں اس کا حصہ ہے۔',
	'coffee-crop': 'نقشہ ہر جگہ کو اتنا بڑا دکھاتا ہے جتنا اگائی گئی کافی میں اس کا حصہ ہے۔',
	'cocoa-crop': 'نقشہ ہر جگہ کو اتنا بڑا دکھاتا ہے جتنا اگائے گئے کوکو میں اس کا حصہ ہے۔',
	'rice-crop': 'نقشہ ہر جگہ کو اتنا بڑا دکھاتا ہے جتنا اگائے گئے چاول میں اس کا حصہ ہے۔',
	'wheat-crop': 'نقشہ ہر جگہ کو اتنا بڑا دکھاتا ہے جتنا اگائی گئی گندم میں اس کا حصہ ہے۔',
	'banana-crop': 'نقشہ ہر جگہ کو اتنا بڑا دکھاتا ہے جتنا اگائے گئے کیلوں میں اس کا حصہ ہے۔',
	'sugar-cane-crop': 'نقشہ ہر جگہ کو اتنا بڑا دکھاتا ہے جتنا اگائے گئے گنے میں اس کا حصہ ہے۔',
	'palm-oil-crop': 'نقشہ ہر جگہ کو اتنا بڑا دکھاتا ہے جتنا بنائے گئے پام آئل میں اس کا حصہ ہے۔'
};

const resized: Games['resized'] = {
	about:
		'نقشہ ہر ملک کو اتنا بڑا دکھاتا ہے جتنا کسی کل مقدار میں اس کا حصہ ہے، مثلاً لوگ، جنگلات یا زرعی زمین۔ جس ملک کا حصہ اس کے رقبے کے لحاظ سے بڑا ہے، وہ بڑا رہتا ہے۔ جس ملک کا حصہ چھوٹا ہے، وہ چھوٹا ہو جاتا ہے۔ 4 ناموں میں سے وہ کل مقدار منتخب کریں۔',
	ask: 'اس نقشے پر سائز کیا دکھاتے ہیں؟',
	note: 'نقشہ ہر ملک کو اتنا چھوٹا کرتا ہے کہ اس کا رقبہ کسی کل مقدار میں اس کے حصے کے برابر ہو جائے۔',
	drawn,
	correct: (total) => `درست۔ ${drawn[total]}`,
	correctKept: (total, kept) => `درست۔ ${drawn[total]} ${kept} کا سائز وہی رہتا ہے۔`,
	notCorrect: (name) => `درست نہیں۔ سائز یہ نہیں دکھاتے: ${name}۔`,
	summary: (maps) =>
		plural(maps, {
			one: `${num(maps)} نقشہ · دنیا اور ہر براعظم`,
			other: `${num(maps)} نقشے · دنیا اور ہر براعظم`
		})
};

/** The word after a latitude or a longitude: مشرق and مغرب start with the same letter. */
const side = { N: 'شمال', S: 'جنوب', E: 'مشرق', W: 'مغرب' };

const north: Games['north'] = {
	about:
		'کھیل 2 دارالحکومت اور 1 سمت دکھاتا ہے۔ وہ دارالحکومت منتخب کریں جو اس سمت میں زیادہ آگے ہے۔ آپ کے جواب کے بعد نقشہ دونوں دارالحکومت دکھاتا ہے۔ مشرق اور مغرب کے لیے دونوں دارالحکومت ہمیشہ ایک ہی براعظم میں ہوتے ہیں۔',
	gaps: { easy: 'زیادہ فرق', medium: 'کم فرق', hard: 'چند ڈگری کا فرق' },
	ask: {
		north: 'کون سا دارالحکومت زیادہ شمال میں ہے؟',
		south: 'کون سا دارالحکومت زیادہ جنوب میں ہے؟',
		east: 'کون سا دارالحکومت زیادہ مشرق میں ہے؟',
		west: 'کون سا دارالحکومت زیادہ مغرب میں ہے؟'
	},
	capitalOf: (capital, country) => `${capital}، ${country}`,
	degrees: (value, letter) =>
		`\u200e${num(value, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}° ${side[letter]}`,
	correct: (answer, other) =>
		`درست۔ ${answer.capital} ${answer.degrees} پر ہے۔ ${other.capital} ${other.degrees} پر ہے۔`,
	notCorrect: (answer, other) =>
		`درست نہیں۔ ${answer.capital} ${answer.degrees} پر ہے۔ ${other.capital} ${other.degrees} پر ہے۔`,
	pointLabel: (capital, degrees) => `${capital} ${degrees}`
};

const mystery: Games['mystery'] = {
	about:
		'کھیل ایک ایک سراغ دے کر کسی جگہ کے بارے میں بتاتا ہے۔ سراغ اس کا سائز، اس کے سب سے غیر معمولی اعداد و شمار، اس کا براعظم، اس کے پڑوسی اور پھر اس کا دارالحکومت بتاتے ہیں۔ جتنے کم سراغوں سے ہو سکے، جگہ تلاش کریں۔ اگر اندازہ درست نہ ہو تو اگلا سراغ نظر آتا ہے۔',
	ask: 'یہ کون سی جگہ ہے؟',
	clues: 'سراغ',
	clue: (n) => `سراغ ${num(n)}`,
	hint: (more) =>
		plural(more, {
			one: `اندازہ ٹائپ کریں یا نقشے پر کوئی جگہ منتخب کریں۔ ${num(more)} سراغ باقی ہے۔`,
			other: `اندازہ ٹائپ کریں یا نقشے پر کوئی جگہ منتخب کریں۔ ${num(more)} سراغ باقی ہیں۔`
		}),
	lastClue: 'یہ آخری سراغ تھا۔',
	allFigures: 'اس جگہ کے تمام اعداد و شمار',
	nextClue: 'اگلا سراغ دکھائیں',
	found: (name, clues) =>
		plural(clues, {
			one: `درست۔ جواب ${name} ہے۔ آپ نے ${num(clues)} سراغ استعمال کیا۔`,
			other: `درست۔ جواب ${name} ہے۔ آپ نے ${num(clues)} سراغ استعمال کیے۔`
		}),
	notCorrect: (name) => `درست نہیں۔ جواب ${name} نہیں ہے۔ یہ اگلا سراغ ہے۔`,
	youGuessed: (names) => `آپ نے ${list(names)} کا اندازہ لگایا۔`,
	askedForAnswer: 'آپ نے جواب مانگا۔',

	sizeBoth: (people, area) =>
		`یہاں ${people} لوگ رہتے ہیں۔ اس کی زمین اور جھیلوں کا رقبہ ${area} ہے۔`,
	sizePeople: (people) => `یہاں ${people} لوگ رہتے ہیں۔`,
	sizeArea: (area) => `اس کی زمین اور جھیلوں کا رقبہ ${area} ہے۔`,
	northHalf: 'یہ دنیا کے شمالی آدھے حصے میں ہے۔',
	southHalf: 'یہ دنیا کے جنوبی آدھے حصے میں ہے۔',
	figure: (clue) => {
		const first =
			clue.share === null
				? `${clue.name}: ${clue.figure}۔`
				: `${clue.name}: ${clue.figure}، کل کا ${clue.share}۔`;
		const among = clue.countries
			? plural(clue.of, { one: `${num(clue.of)} ملک میں`, other: `${num(clue.of)} ممالک میں` })
			: plural(clue.of, { one: `${num(clue.of)} جگہ میں`, other: `${num(clue.of)} جگہوں میں` });
		const end = clue.end === 'top' ? 'سب سے زیادہ' : 'سب سے کم';
		const joint = clue.joint ? 'مشترکہ ' : '';
		const position = clue.place === 1 ? '' : `${nth(clue.place)} `;
		return `${first} یہ ${among} ${joint}${position}${end} عدد ہے۔`;
	},
	inContinent: (continent) => `یہ ${continent} میں ہے۔`,
	inContinentNoCoast: (continent) => `یہ ${continent} میں ہے۔ اس کا کوئی ساحل نہیں ہے۔`,
	inContinentIsland: (continent) => `یہ ${continent} میں ہے۔ اس کے چاروں طرف سمندر ہے۔`,
	oneNeighbour: (named) => `اس کا صرف 1 پڑوسی ہے: ${named}۔`,
	oneNeighbourUnnamed: 'اس کا صرف 1 پڑوسی ہے۔',
	neighbours: (count, named) =>
		plural(count, {
			one: `اس کا ${num(count)} پڑوسی ہے: ${named}۔`,
			other: `اس کے ${num(count)} پڑوسی ہیں۔ ان میں سے ایک ${named} ہے۔`
		}),
	neighboursUnnamed: (count) =>
		plural(count, {
			one: `اس کا ${num(count)} پڑوسی ہے۔`,
			other: `اس کے ${num(count)} پڑوسی ہیں۔`
		}),
	noNeighboursNorth: (degrees) =>
		`اس کی کوئی زمینی سرحد نہیں ہے۔ اس کا مرکز خط استوا سے \u200e${num(degrees, { maximumFractionDigits: 0 })}° شمال میں ہے۔`,
	noNeighboursSouth: (degrees) =>
		`اس کی کوئی زمینی سرحد نہیں ہے۔ اس کا مرکز خط استوا سے \u200e${num(degrees, { maximumFractionDigits: 0 })}° جنوب میں ہے۔`,
	capital: (capital) => `اس کا دارالحکومت ${capital} ہے۔`,
	firstLetter: (letter, letters) =>
		plural(letters, {
			one: `اس کا نام “${letter}” سے شروع ہوتا ہے۔ اس کے نام میں ${num(letters)} حرف ہے۔`,
			other: `اس کا نام “${letter}” سے شروع ہوتا ہے۔ اس کے نام میں ${num(letters)} حروف ہیں۔`
		})
};

export const games: Games = {
	common,
	higher,
	whichFigure,
	hot,
	route,
	sort,
	resized,
	north,
	mystery
};
