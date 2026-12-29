import { list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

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

/** Feminine nouns among the values: "کون سی ریاست". */
const fem = (noun: string) => /^(ریاست|وفاقی اکائی|کمیونٹی|جگہ|جھیل)/.test(noun);
const which = (one: string) => (fem(one) ? 'کون سی' : 'کون سا');

/** The end of what a screen reader is told about a highlighted place. */
const neighbours = (n: number) =>
	n === 0
		? 'اس کا کوئی پڑوسی نہیں ہے۔'
		: plural(n, { one: `اس کا ${num(n)} پڑوسی ہے۔`, other: `اس کے ${num(n)} پڑوسی ہیں۔` });

/** "10 میں سے 1 کا نام بتایا", "10 میں سے 8 کے نام بتائے" */
const namedOf = (n: number, total: number) =>
	`${num(total)} میں سے ${num(n)} ${n === 1 ? 'کا نام بتایا' : 'کے نام بتائے'}`;

const guesses = (n: number) =>
	plural(n, { one: `${num(n)} اندازہ باقی`, other: `${num(n)} اندازے باقی` });

export const quiz: Messages['quiz'] = {
	noun: {
		country: 'ملک',
		territory: 'علاقہ',
		place: 'جگہ'
	},

	setup: {
		where: 'کہاں',
		questionType: 'سوال کی قسم',
		howToAnswer: 'جواب کیسے دیں',
		level: 'سطح',
		questionCount: 'سوالات کی تعداد',
		shapeCount: 'شکلوں کی تعداد',
		pieceCount: 'ٹکڑوں کی تعداد',
		startQuestions: (count) =>
			plural(count, {
				one: `شروع کریں: ${num(count)} سوال`,
				other: `شروع کریں: ${num(count)} سوالات`
			}),
		startShapes: (count) =>
			plural(count, {
				one: `شروع کریں: ${num(count)} شکل`,
				other: `شروع کریں: ${num(count)} شکلیں`
			}),
		noShapes: 'اس انتخاب میں کوئی شکل نہیں ہے',
		startPieces: (count) =>
			plural(count, {
				one: `شروع کریں: ${num(count)} ٹکڑا`,
				other: `شروع کریں: ${num(count)} ٹکڑے`
			}),
		summary: (where, choice) => `${where} · ${choice}`,
		summaryWithLevel: (where, level, mode) => `${where} · ${level} · ${mode}`
	},

	play: {
		question: (n, total, where) => `${num(total)} میں سے سوال ${num(n)} · ${where}`,
		whereAndChoice: (where, choice) => `${where}، ${choice}`,
		complete: (game, where) => `${game} · ${where} · مکمل`,
		quit: 'چھوڑ دیں',
		changeGame: 'کھیل بدلیں',
		showAnswer: 'جواب دکھائیں',
		preparingToday: 'سائٹ آج کا کھیل تیار کر رہی ہے۔',
		learnUnits: (many) => `${ofMany(many)} کو جانیں`
	},

	find: {
		title: (game, where) => `${game}: ${where}`,
		about:
			'ہر ملک کو نقشے پر تلاش کریں، یا نمایاں ملک کا نام بتائیں۔ اگر آپ کا جواب درست نہ ہو تو اس ملک کا سوال دہرائی میں دوبارہ آتا ہے۔',
		aboutLand: (one, land) =>
			`${land} کے نقشے پر ہر ${one} تلاش کریں، یا نمایاں ${ofOne(one)} کا نام بتائیں۔ اگر آپ کا جواب درست نہ ہو تو اس ${ofOne(one)} کا سوال دہرائی میں دوبارہ آتا ہے۔`,
		types: {
			find: 'نقشے پر تلاش کریں',
			name: 'ملک کا نام بتائیں',
			mix: 'ملا جلا'
		},
		nameUnit: (one) => `${ofOne(one)} کا نام بتائیں`,
		findDetail: (example) => `مثلاً “${example} تلاش کریں”۔ نقشے پر وہ ملک منتخب کریں۔`,
		findDetailLand: (example, one) => `مثلاً “${example} تلاش کریں”۔ نقشے پر وہ ${one} منتخب کریں۔`,
		nameDetail: 'ایک ملک نمایاں ہے۔ اس کا نام منتخب کریں۔',
		nameDetailLand: (one) => `ایک ${one} نمایاں ہے۔ اس کا نام منتخب کریں۔`,
		mixDetail: 'کھیل دونوں قسم کے سوالات باری باری پوچھتا ہے۔',
		findPlace: (name) => `${name} تلاش کریں`,
		chooseOnMap:
			'نقشے پر وہ ملک منتخب کریں۔ کی بورڈ پر آگے بڑھنے کے لیے Tab اور منتخب کرنے کے لیے Enter دبائیں۔',
		chooseOnMapLand: (one) =>
			`نقشے پر وہ ${one} منتخب کریں۔ کی بورڈ پر آگے بڑھنے کے لیے Tab اور منتخب کرنے کے لیے Enter دبائیں۔`,
		whichHighlighted: 'کون سا ملک نمایاں ہے؟',
		whichHighlightedLand: (one) => `${which(one)} ${one} نمایاں ہے؟`,
		correct: (name, capital) => `درست۔ یہ ${name} ہے۔ دارالحکومت: ${capital}۔`,
		correctNoCapital: (name) => `درست۔ یہ ${name} ہے۔`,
		notCorrectName: (name) => `${name} درست نہیں ہے۔ دوبارہ کوشش کریں۔`,
		notCorrect: (chosen) => `درست نہیں۔ یہ ${chosen} ہے۔`,
		notCorrectShown: (chosen) => `درست نہیں۔ یہ ${chosen} ہے۔ وہ خاکہ تلاش کریں جو دھڑکتا ہے۔`,
		close: (chosen, target) => `قریب ہی۔ یہ ${chosen} ہے۔ ${target} اس کا پڑوسی ہے۔`,
		closeShown: (chosen, target) =>
			`قریب ہی۔ یہ ${chosen} ہے۔ ${target} اس کا پڑوسی ہے۔ وہ خاکہ تلاش کریں جو دھڑکتا ہے۔`,
		learnContinent: (continent) => `${continent} کو جانیں`,
		changeQuiz: 'کوئز بدلیں',
		preparing: 'سائٹ آپ کا کوئز تیار کر رہی ہے۔'
	},

	shapes: {
		about:
			'کھیل ایک خاکہ دکھاتا ہے جس کے ارد گرد کوئی نقشہ نہیں ہوتا۔ کوئی چیز اس کا سائز نہیں دکھاتی۔ اس کا نام بتائیں۔ پھر نقشہ دکھاتا ہے کہ وہ کہاں ہے۔',
		aboutLand: (one) =>
			`کھیل ایک ${ofOne(one)} کا خاکہ دکھاتا ہے جس کے ارد گرد کوئی نقشہ نہیں ہوتا۔ کوئی چیز اس کا سائز نہیں دکھاتی۔ اس کا نام بتائیں۔ پھر نقشہ دکھاتا ہے کہ وہ کہاں ہے۔`,
		modes: {
			type: 'نام ٹائپ کریں',
			pick: '4 میں سے منتخب کریں'
		},
		modeDetails: {
			type: 'ہر اس اندازے کے بعد جو درست نہ ہو، آپ کو ایک اشارہ ملتا ہے۔',
			pick: 'یہ زیادہ آسان ہے۔ 4 میں سے ایک نام درست ہے۔'
		},
		levels: {
			easy: 'آسان',
			medium: 'درمیانہ',
			hard: 'مشکل',
			all: 'تمام'
		},
		levelDetails: {
			easy: 'سب سے بڑے ممالک اور وہ شکلیں جنہیں زیادہ تر لوگ جانتے ہیں۔',
			medium: 'درمیانے سائز کے ممالک اور وہ شکلیں جنہیں پہچاننا آسان ہے۔',
			hard: 'چھوٹے ممالک اور وہ شکلیں جنہیں پہچاننا آسان نہیں ہے۔',
			all: 'تمام شکلیں۔'
		},
		allLevels: 'تمام سطحیں',
		shape: (n, total, where) => `${num(total)} میں سے شکل ${num(n)} · ${where}`,
		whichCountry: 'یہ کون سا ملک ہے؟',
		whichPlace: 'یہ کون سی جگہ ہے؟',
		whichUnit: (one) => `یہ ${which(one)} ${one} ہے؟`,
		lastGuess: 'آخری اندازہ',
		guessesLeft: guesses,
		wrongGuesses: 'وہ اندازے جو درست نہیں تھے',
		hints: 'اشارے',
		correct: (name, capital) => `درست۔ یہ ${name} ہے۔ دارالحکومت: ${capital}۔`,
		correctNoCapital: (name) => `درست۔ یہ ${name} ہے۔`,
		answer: (name, capital) => `جواب ${name} ہے۔ دارالحکومت: ${capital}۔`,
		answerNoCapital: (name) => `جواب ${name} ہے۔`,
		notCorrect: (name) => `${name} درست نہیں ہے۔`,
		close: (name) => `قریب ہی۔ ${name} درست نہیں ہے۔ یہ جواب کا پڑوسی ہے۔`,
		hintContinent: 'براعظم',
		hintStatus: 'حیثیت',
		hintRegion: 'خطہ',
		hintNeighbours: 'پڑوسی',
		hintCapital: 'دارالحکومت',
		noNeighbours: 'کوئی پڑوسی نہیں',
		noOtherUnit: (one) => `${fem(one) ? 'کوئی دوسری' : 'کوئی دوسرا'} ${one} نہیں`,
		neighbours: (names) => list(names),
		neighboursAndMore: (names, more) => `${names.join('، ')} اور ${num(more)} مزید`
	},

	capitals: {
		about:
			'اس کھیل کے 3 طریقے ہیں۔ ملک کے دارالحکومت کا نام بتائیں، یا بتائیں کہ دارالحکومت کس ملک کا ہے، یا نقشے پر دارالحکومت پر پن لگائیں۔ اگر آپ کا جواب درست نہ ہو تو اس دارالحکومت کا سوال دہرائی میں دوبارہ آتا ہے۔',
		aboutLand: (one) =>
			`اس کھیل کے 3 طریقے ہیں۔ ${ofOne(one)} کے دارالحکومت کا نام بتائیں، یا بتائیں کہ دارالحکومت کس ${ofOne(one)} کا ہے، یا نقشے پر دارالحکومت پر پن لگائیں۔ اگر آپ کا جواب درست نہ ہو تو اس دارالحکومت کا سوال دہرائی میں دوبارہ آتا ہے۔`,
		modes: {
			capital: 'دارالحکومت کا نام بتائیں',
			country: 'ملک کا نام بتائیں',
			pin: 'دارالحکومت پر پن لگائیں'
		},
		modesLand: () => ({ capital: 'دارالحکومت کا نام بتائیں', pin: 'دارالحکومت پر پن لگائیں' }),
		nameUnit: (one) => `${ofOne(one)} کا نام بتائیں`,
		capitalDetail: 'ایک ملک نمایاں ہے۔ اس کا دارالحکومت منتخب کریں۔',
		capitalDetailLand: (one) => `ایک ${one} نمایاں ہے۔ اس کا دارالحکومت منتخب کریں۔`,
		countryDetail: 'سوال میں ایک دارالحکومت دیا جاتا ہے۔ اس کا ملک منتخب کریں۔',
		countryDetailLand: (one) =>
			`سوال میں ایک دارالحکومت دیا جاتا ہے۔ ${fem(one) ? 'اس کی' : 'اس کا'} ${one} منتخب کریں۔`,
		pinDetail: (km) => `نقشے پر دارالحکومت سے ${num(km)} کلومیٹر کے اندر پن لگائیں۔`,
		pinDetailLand: (km) => `نقشے پر دارالحکومت سے ${num(km)} کلومیٹر کے اندر پن لگائیں۔`,
		whatCapital: (place) => `${place} کا دارالحکومت کیا ہے؟`,
		whichCountry: (city) => `${city} کس ملک کا دارالحکومت ہے؟`,
		whichUnit: (city, one) => `${city} کس ${ofOne(one)} کا دارالحکومت ہے؟`,
		whereIs: (city) => `${city} کہاں ہے؟`,
		pinHelp: (place, km) =>
			`یہ ${place} کا دارالحکومت ہے۔ نقشہ ${place} کا خاکہ دکھاتا ہے۔ نقشے پر دارالحکومت کا مقام منتخب کریں۔ ${num(km)} کلومیٹر کے اندر لگی ہوئی پن درست ہے۔ اس طریقے کے لیے ماؤس یا ٹچ اسکرین ضروری ہے۔`,
		correct: (city, place) => `درست۔ ${place} کا دارالحکومت ${city} ہے۔`,
		notCorrect: (choice) => `${choice} درست نہیں ہے۔ دوبارہ کوشش کریں۔`,
		pinCorrect: (distance, city) => `درست۔ آپ کی پن ${city} سے ${distance} دور ہے۔`,
		pinNotCorrect: (distance, city) => `درست نہیں۔ آپ کی پن ${city} سے ${distance} دور ہے۔`,
		km: (km) => `${num(km)} کلومیٹر`,
		shown: (city) => `نقشہ ${city} کا مقام دکھاتا ہے۔`,
		cityAndPlace: (city, place) => `${city}، ${place}`,
		youChose: (names) => `آپ نے ${list(names)} کو منتخب کیا۔`,
		askedForAnswer: 'آپ نے جواب مانگا۔',
		pinTooFar: 'آپ کی پن بہت دور تھی۔'
	},

	flags: {
		about:
			'اس کھیل کے 2 طریقے ہیں۔ پرچم کے ملک کا نام بتائیں، یا 4 پرچموں میں سے ملک کا پرچم منتخب کریں۔ باقی انتخاب اس ملک کے پڑوسیوں میں سے ہوتے ہیں، اس لیے کچھ انتخاب ملتے جلتے نظر آتے ہیں۔ اگر آپ کا جواب درست نہ ہو تو اس پرچم کا سوال دہرائی میں دوبارہ آتا ہے۔',
		modes: {
			flag: 'ملک کا نام بتائیں',
			country: 'پرچم منتخب کریں'
		},
		modeDetails: {
			flag: 'کھیل ایک پرچم دکھاتا ہے۔ اس کا ملک منتخب کریں۔',
			country: 'ایک ملک نمایاں ہے۔ اس کا پرچم منتخب کریں۔'
		},
		whoseFlag: 'یہ کس کا پرچم ہے؟',
		whichFlag: (place) => `${place} کا پرچم کون سا ہے؟`,
		flagToName: 'وہ پرچم جسے پہچاننا ہے',
		flagNumber: (n) => `پرچم ${num(n)}`,
		flagOf: (place) => `${place} کا پرچم`,
		correct: (place) => `درست۔ یہ ${place} کا پرچم ہے۔`,
		notCorrectName: (name) => `${name} درست نہیں ہے۔ دوبارہ کوشش کریں۔`,
		notCorrectFlag: (place) => `درست نہیں۔ یہ ${place} کا پرچم ہے۔ دوبارہ کوشش کریں۔`
	},

	jigsaw: {
		about:
			'بورڈ ایک براعظم دکھاتا ہے، مگر کوئی ملک اپنے مقام پر نہیں ہے۔ کھیل آپ کو ممالک ایک ایک کر کے دیتا ہے، ہر ایک اپنے اصل سائز میں۔ ہر ملک کو گھسیٹ کر اس کے مقام پر رکھیں۔ جو ممالک گھسیٹنے کے لیے بہت چھوٹے ہیں، کھیل انہیں استعمال نہیں کرتا۔',
		aboutLand: (land, many) =>
			`بورڈ ${land} کا نقشہ دکھاتا ہے، مگر ${many} اپنے مقام پر نہیں ہیں۔ کھیل آپ کو ${many} ایک ایک کر کے دیتا ہے، ہر ایک نقشے پر اپنے اصل سائز میں۔ ہر ایک کو گھسیٹ کر اس کے مقام پر رکھیں۔`,
		levels: {
			easy: 'آسان',
			hard: 'مشکل'
		},
		levelDetails: {
			easy: 'بورڈ سرحدیں دکھاتا ہے۔',
			hard: 'بورڈ ایک ہی شکل ہے جس میں سرحدیں نہیں ہیں۔'
		},
		piece: (n, total, where) => `${num(total)} میں سے ٹکڑا ${num(n)} · ${where}`,
		whereGoes: (name) => `${name} کا مقام کہاں ہے؟`,
		whereGo: (name) => `${name} کا مقام کہاں ہے؟`,
		how: 'ٹکڑے کو گھسیٹ کر بورڈ پر اس کے مقام پر رکھیں۔ کی بورڈ پر ٹکڑا ہلانے کے لیے تیر والے بٹن اور اسے چھوڑنے کے لیے Enter دبائیں۔',
		putForMe: 'ٹکڑا اس کے مقام پر رکھیں',
		board: 'جگسا کا بورڈ',
		loosePiece: (name) =>
			`${name}، ایک ٹکڑا جو اپنے مقام پر نہیں ہے۔ اسے گھسیٹ کر اس کے مقام پر رکھیں۔ کی بورڈ پر اسے ہلانے کے لیے تیر والے بٹن اور چھوڑنے کے لیے Enter دبائیں۔`,
		loading: 'سائٹ بورڈ تیار کر رہی ہے۔',
		failed: 'بورڈ لوڈ نہیں ہوا۔ صفحہ دوبارہ لوڈ کریں۔',
		correct: (name) => `درست۔ ${name} اپنے مقام پر ہے۔`,
		notCorrect: 'درست نہیں۔ دوبارہ کوشش کریں۔',
		notCorrectOutlined: 'درست نہیں۔ خاکہ درست مقام دکھاتا ہے۔',
		positionOf: (name) => `یہ ${name} کا مقام ہے۔`,
		putForYou: 'کھیل نے ٹکڑا اس کے مقام پر رکھا۔',
		notFirstTry: 'پہلی کوشش میں درست نہیں۔',
		towards: {
			north: 'درست مقام ٹکڑے کے شمال میں ہے۔',
			'north-east': 'درست مقام ٹکڑے کے شمال مشرق میں ہے۔',
			east: 'درست مقام ٹکڑے کے مشرق میں ہے۔',
			'south-east': 'درست مقام ٹکڑے کے جنوب مشرق میں ہے۔',
			south: 'درست مقام ٹکڑے کے جنوب میں ہے۔',
			'south-west': 'درست مقام ٹکڑے کے جنوب مغرب میں ہے۔',
			west: 'درست مقام ٹکڑے کے مغرب میں ہے۔',
			'north-west': 'درست مقام ٹکڑے کے شمال مغرب میں ہے۔'
		}
	},

	map: {
		zoomIn: 'بڑا کریں',
		zoomOut: 'چھوٹا کریں',
		reset: 'ری سیٹ کریں',
		loading: 'سائٹ نقشہ بنا رہی ہے۔',
		failed: 'نقشہ لوڈ نہیں ہوا۔ صفحہ دوبارہ لوڈ کریں۔',
		noData: 'کوئی ڈیٹا نہیں',
		nameAndFigure: (name, figure) => `${name} · ${figure}`,
		nameAndFigureHeard: (name, figure) => `${name}، ${figure}`,
		aUnit: (one) => `ایک ${one}`,
		aFeature: 'ایک قدرتی مقام',
		outlineToName: (one) => `اس ${ofOne(one)} کا خاکہ جس کا نام بتانا ہے`,
		outlineLoading: 'سائٹ خاکہ بنا رہی ہے۔',
		outlineFailed: 'خاکہ لوڈ نہیں ہوا۔ صفحہ دوبارہ لوڈ کریں۔'
	},

	guessBox: {
		typeCountry: 'ملک کا نام ٹائپ کریں',
		typeUnit: (one) => `${ofOne(one)} کا نام ٹائپ کریں`,
		yourGuess: 'آپ کا اندازہ',
		yourAnswer: 'آپ کا جواب',
		guessLabel: (one) => `آپ کا اندازہ: ${ofOne(one)} کا نام`,
		matches: 'ملنے والے نام',
		noMatch: 'کوئی نام نہیں ملتا۔',
		matchCount: (count) =>
			count === 0
				? 'کوئی نام نہیں ملتا۔'
				: plural(count, {
						one: `${num(count)} نام ملتا ہے۔`,
						other: `${num(count)} نام ملتے ہیں۔`
					})
	},

	spoken: {
		seconds: (s) => `${num(s)} سیکنڈ`,
		minutes: (min) => `${num(min)} منٹ`,
		minutesSeconds: (min, s) => `${num(min)} منٹ ${num(s)} سیکنڈ`,
		timeLeft: (time) => `${time} باقی`,
		secondsLeft: (s) => `${num(s)} سیکنڈ باقی۔`,
		outOf: (correct, total) => `${num(total)} میں سے ${num(correct)}`,
		firstTry: (correct, total) => `${num(total)} میں سے ${num(correct)} پہلی کوشش میں درست`,
		roundOver: (heading, correct, total) =>
			`${heading}۔ ${num(total)} میں سے ${num(correct)} پہلی کوشش میں درست۔`,
		namingOver: (heading, named, total) => `${heading}۔ آپ نے ${namedOf(named, total)}۔`,
		unnamedInRegion: (region, one, n, total) =>
			`${region}: ${one} نمبر ${num(n)}، کل ${num(total)}، مغرب سے مشرق کی طرف`,
		unnamed: (one, n, total) => `${one} نمبر ${num(n)}، کل ${num(total)}، مغرب سے مشرق کی طرف`,
		unnamedInRegionPulses: (region, one, n, total) =>
			`${region}: ${one} نمبر ${num(n)}، کل ${num(total)}، مغرب سے مشرق کی طرف۔ اس ${ofOne(one)} کا خاکہ دھڑکتا ہے۔`,
		unnamedPulses: (one, n, total) =>
			`${one} نمبر ${num(n)}، کل ${num(total)}، مغرب سے مشرق کی طرف۔ اس ${ofOne(one)} کا خاکہ دھڑکتا ہے۔`,
		highlightedInRegion: (one, region, count) =>
			`نمایاں ${one} اس خطے میں ہے: ${region}۔ ${neighbours(count)}`,
		highlighted: (one, count) => `یہ نمایاں ${one} ہے۔ ${neighbours(count)}`,
		namedFeature: (name, kind) => `${name}، ${kind}`,
		highlightedFeatureInRegion: (kind, region) => `نمایاں ${kind} اس خطے میں ہے: ${region}۔`,
		highlightedFeature: (kind, n, total) =>
			`مغرب سے مشرق کی طرف، نمایاں ${kind} ${num(total)} میں سے نمبر ${num(n)} ہے۔`,
		mapChoosePlace: (title, one) => `${title}۔ ایک ${one} منتخب کریں۔`,
		mapChooseFeature: (title) => `${title}۔ ایک قدرتی مقام منتخب کریں۔`,
		mapChoosePosition: (title) => `${title}۔ ماؤس یا ٹچ اسکرین سے ایک مقام منتخب کریں۔`,
		hint: (label, value) => `اشارہ۔ ${label}: ${value}۔`,
		hintAndGuesses: (label, value, left) => `اشارہ۔ ${label}: ${value}۔ ${guesses(left)}۔`,
		letterHint: (hint) => `اشارہ۔ ${hint}۔`,
		guessesLeft: (left) => `${guesses(left)}۔`,
		livesLeft: (left) =>
			plural(left, { one: `${num(left)} موقع باقی۔`, other: `${num(left)} مواقع باقی۔` }),
		sortPieceOut: (name) => `${name}، ابھی ترتیب میں نہیں`,
		sortPieceAt: (name, position) => `${name}، ترتیب میں نمبر ${num(position)}`,
		boardToday: (count) => `آج کا لیڈر بورڈ: ${num(count)} کھلاڑی۔`,
		boardStreaks: (count) => `سلسلوں کا لیڈر بورڈ: ${num(count)} کھلاڑی۔`,
		boardWeek: (game, count) => `${game}، اس ہفتے: ${num(count)} کھلاڑی۔`,
		boardAllTime: (game, count) => `${game}، اب تک: ${num(count)} کھلاڑی۔`,
		rowStreak: (rank, name, streak) => `درجہ ${num(rank)}: ${name}۔ سلسلہ: ${num(streak)} دن۔`,
		rowStreakMine: (rank, name, streak) =>
			`درجہ ${num(rank)}: ${name} (آپ)۔ سلسلہ: ${num(streak)} دن۔`,
		rowScore: (rank, name, correct, total) =>
			`درجہ ${num(rank)}: ${name}۔ اسکور: ${num(total)} میں سے ${num(correct)}۔`,
		rowScoreMine: (rank, name, correct, total) =>
			`درجہ ${num(rank)}: ${name} (آپ)۔ اسکور: ${num(total)} میں سے ${num(correct)}۔`,
		rowTimed: (rank, name, correct, total, time) =>
			`درجہ ${num(rank)}: ${name}۔ اسکور: ${num(total)} میں سے ${num(correct)}۔ وقت: ${time}۔`,
		rowTimedMine: (rank, name, correct, total, time) =>
			`درجہ ${num(rank)}: ${name} (آپ)۔ اسکور: ${num(total)} میں سے ${num(correct)}۔ وقت: ${time}۔`
	}
};
