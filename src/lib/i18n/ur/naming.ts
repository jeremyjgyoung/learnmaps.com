import { num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

/** Feminine kinds of feature: "کون سی جھیل", but "کون سا دریا". */
const which = (kind: string) => (kind.startsWith('جھیل') ? 'کون سی' : 'کون سا');

/** "10 میں سے 1 کا نام بتایا", "10 میں سے 8 کے نام بتائے" */
const namedOf = (n: number, total: number) =>
	`${num(total)} میں سے ${num(n)} ${n === 1 ? 'کا نام بتایا' : 'کے نام بتائے'}`;

const startsWith = (first: string, letters: number, words: number) => {
	const size = plural(letters, {
		one: `${num(letters)} حرف ہے`,
		other: `${num(letters)} حروف ہیں`
	});
	return words > 1
		? `نام “${first}” سے شروع ہوتا ہے۔ اس کے ${num(words)} الفاظ میں کل ${size}۔`
		: `نام “${first}” سے شروع ہوتا ہے۔ اس میں ${size}۔`;
};

const places = (n: number) => plural(n, { one: `${num(n)} جگہ`, other: `${num(n)} جگہیں` });
const features = (n: number) =>
	plural(n, { one: `${num(n)} قدرتی مقام`, other: `${num(n)} قدرتی مقامات` });

const ANY_ORDER =
	'نام کسی بھی ترتیب سے ٹائپ کریں۔ جب آپ کسی جگہ کا نام ٹائپ کریں تو نقشہ اس میں رنگ بھرتا ہے۔';

export const naming: Messages['naming'] = {
	kicker: (game, choices) => `${game} · ${choices.join('، ')}`,
	kickerResults: (game, choices) => `${game} · ${choices.join('، ')} · مکمل`,
	summary: (where, choices) => [where, ...choices].join(' · '),
	changeGame: 'کھیل بدلیں',
	clock: (minutes, seconds) => `${num(minutes)}:${num(seconds, { minimumIntegerDigits: 2 })}`,

	setup: {
		about:
			'نقشہ بھرنے تک ہر جگہ کا نام ٹائپ کریں۔ نقشے پر کوئی جگہ منتخب کریں، پھر اس کا نام ٹائپ کریں۔ نیچے کے انتخاب سے یہ باتیں بدلتی ہیں: جگہوں کی ترتیب، کیا ٹائپ کرنا ہے اور راؤنڈ کب ختم ہوتا ہے۔',
		start: (n) => `شروع کریں: ${places(n)}`,
		noPlaces: 'اس انتخاب میں کوئی جگہ نہیں ہے',

		order: 'جگہوں کی ترتیب',
		orders: {
			pick: {
				name: 'آپ منتخب کریں',
				detail: 'نقشے پر کوئی جگہ منتخب کریں، پھر اس کا نام ٹائپ کریں۔'
			},
			any: {
				name: 'کوئی بھی ترتیب',
				detail: ANY_ORDER
			},
			next: {
				name: 'ایک ایک کر کے',
				detail: 'نقشہ ایک جگہ کو نمایاں کرتا ہے، پھر اگلی جگہ کو۔'
			},
			chain: {
				name: 'پڑوسی',
				detail: 'صرف مکمل جگہوں کے پڑوسی منتخب کیے جا سکتے ہیں۔ جزیرے سب سے آخر میں آتے ہیں۔'
			},
			flag: {
				name: 'پرچم سے',
				detail:
					'کھیل ایک پرچم دکھاتا ہے۔ جب آپ اس کی جگہ کا نام بتائیں تو نقشہ اس جگہ میں رنگ بھرتا ہے۔'
			}
		},

		what: 'کیا ٹائپ کرنا ہے',
		whats: {
			country: { name: 'نام', detail: 'ہر جگہ کا نام ٹائپ کریں۔' },
			capital: { name: 'دارالحکومت', detail: 'ہر جگہ کا دارالحکومت ٹائپ کریں۔' }
		},

		which: 'کتنی جگہیں',
		all: 'تمام',
		allDetail: places,
		missed: 'پچھلے راؤنڈ میں رہ جانے والی',
		missedDetail: (n) =>
			plural(n, {
				one: `یہاں کی ${num(n)} جگہ، جس کا نام آپ نے پچھلے راؤنڈ میں پہلی کوشش میں نہیں بتایا۔`,
				other: `یہاں کی ${num(n)} جگہیں، جن کے نام آپ نے پچھلے راؤنڈ میں پہلی کوشش میں نہیں بتائے۔`
			}),
		missedNone: 'یہاں کوئی رہ جانے والی جگہ نہیں ہے۔',

		typing: 'کیسے ٹائپ کرنا ہے',
		typings: {
			list: {
				name: 'فہرست کے ساتھ',
				detail: 'آپ کے ٹائپ کیے ہوئے حروف سے ملنے والے ناموں کی فہرست میں سے منتخب کریں۔'
			},
			free: {
				name: 'فہرست کے بغیر',
				detail:
					'کوئی فہرست نہیں ہوتی۔ اگر کسی لمبے نام میں 1 یا 2 حروف درست نہ ہوں تو بھی کھیل اسے قبول کرتا ہے۔'
			}
		},

		ends: 'راؤنڈ کب ختم ہوتا ہے',
		endings: {
			none: {
				name: 'کوئی حد نہیں',
				detail: 'نقشہ بھرنے تک کھیلیں، یا جب تک آپ راؤنڈ چھوڑ نہ دیں۔'
			},
			clock: {
				name: 'وقت کی حد کے ساتھ',
				detail: (time, n) =>
					plural(n, {
						one: `اس ${num(n)} جگہ کے لیے آپ کے پاس ${time} کا وقت ہے۔`,
						other: `ان ${num(n)} جگہوں کے لیے آپ کے پاس ${time} کا وقت ہے۔`
					})
			},
			lives: {
				name: (n) => plural(n, { one: `${num(n)} موقع`, other: `${num(n)} مواقع` }),
				detail: (n) =>
					plural(n, {
						one: `راؤنڈ ${num(n)} ایسے نام کے بعد ختم ہوتا ہے جو درست نہ ہو۔`,
						other: `راؤنڈ ${num(n)} ایسے ناموں کے بعد ختم ہوتا ہے جو درست نہ ہوں۔`
					}),
				notWithAnyOrder: (order) => `“${order}” کے ساتھ دستیاب نہیں۔`
			}
		}
	},

	play: {
		quit: 'چھوڑ دیں',

		everyCountry: 'ہر ملک کا نام بتائیں',
		everyPlace: 'ہر جگہ کا نام بتائیں',
		everyCapital: 'ہر دارالحکومت کا نام بتائیں',
		choosePlace: 'کوئی جگہ منتخب کریں، پھر اس کا نام ٹائپ کریں۔',
		whichCountry: 'یہ کون سا ملک ہے؟',
		whichPlace: 'یہ کون سی جگہ ہے؟',
		capitalOf: (place) => `${place} کا دارالحکومت کیا ہے؟`,
		flagCountry: 'یہ کس ملک کا پرچم ہے؟',
		flagPlace: 'یہ کس جگہ کا پرچم ہے؟',
		flagCapital: 'جس جگہ کا یہ پرچم ہے، اس کا دارالحکومت کیا ہے؟',
		flagAlt: 'وہ پرچم جسے پہچاننا ہے',

		anyOrder: ANY_ORDER,
		neighboursOpen: (n) =>
			plural(n, {
				one: `${num(n)} جگہ منتخب کی جا سکتی ہے۔ یہ ایک مکمل جگہ کی پڑوسی ہے۔`,
				other: `${num(n)} جگہیں منتخب کی جا سکتی ہیں۔ یہ مکمل جگہوں کی پڑوسی ہیں۔`
			}),
		placesRemain: (n) =>
			plural(n, {
				one: `${num(n)} جگہ باقی ہے۔`,
				other: `${num(n)} جگہیں باقی ہیں۔ کسی بھی جگہ سے شروع کریں۔`
			}),

		typeCountry: 'ملک کا نام ٹائپ کریں',
		typePlace: 'جگہ کا نام ٹائپ کریں',
		typeCapital: 'دارالحکومت ٹائپ کریں',

		correct: (name) => `درست۔ یہ ${name} ہے۔`,
		correctCapital: (capital, place) => `درست۔ ${place} کا دارالحکومت ${capital} ہے۔`,
		notCorrect: (given) => `درست نہیں۔ جواب ${given} نہیں ہے۔ دوبارہ کوشش کریں۔`,
		notCorrectTyped: (typed) => `درست نہیں۔ جواب “${typed}” نہیں ہے۔ دوبارہ کوشش کریں۔`,
		answerIs: (name) => `یہ ${name} ہے۔`,
		capitalIs: (capital, place) => `${place} کا دارالحکومت ${capital} ہے۔`,
		alreadyDone: (name) => `${name} پہلے ہی مکمل ہے۔`,
		capitalAlreadyDone: (capital, place) => `${place} کا دارالحکومت ${capital} پہلے ہی مکمل ہے۔`,
		notInRound: (typed) => `اس راؤنڈ میں “${typed}” کوئی نام نہیں ہے۔`,

		firstLetter: 'پہلا حرف دکھائیں',
		showAnswer: 'جواب دکھائیں',

		named: namedOf,
		shown: (n) => plural(n, { one: `${num(n)} دکھایا گیا`, other: `${num(n)} دکھائے گئے` }),
		timeLeft: (time) => `${time} باقی`,
		livesLeft: (n) => plural(n, { one: `${num(n)} موقع باقی`, other: `${num(n)} مواقع باقی` })
	},

	hints: {
		shown: startsWith,
		heard: (first, letters, words) => `اشارہ۔ ${startsWith(first, letters, words)}`
	},

	map: {
		capitals: 'دارالحکومت',
		places: 'جگہیں',
		shown: 'دکھایا گیا',
		withHelp: 'مدد سے',
		named: 'نام بتایا',
		chosen: 'منتخب'
	},

	results: {
		titles: {
			perfect: 'بہترین راؤنڈ',
			complete: 'نقشہ مکمل',
			quit: 'راؤنڈ روک دیا گیا',
			time: 'وقت باقی نہیں',
			lives: 'کوئی موقع باقی نہیں'
		},
		heard: {
			perfect: (named, total) => `بہترین راؤنڈ۔ آپ نے ${namedOf(named, total)}۔`,
			complete: (named, total) => `نقشہ مکمل۔ آپ نے ${namedOf(named, total)}۔`,
			quit: (named, total) => `راؤنڈ روک دیا گیا۔ آپ نے ${namedOf(named, total)}۔`,
			time: (named, total) => `وقت باقی نہیں۔ آپ نے ${namedOf(named, total)}۔`,
			lives: (named, total) => `کوئی موقع باقی نہیں۔ آپ نے ${namedOf(named, total)}۔`
		},
		ring: 'نام بتائے',
		firstTry: 'پہلی کوشش میں',
		outOf: (n, total) => `${num(total)} میں سے ${num(n)}`,
		time: 'وقت',
		notNamed: (n) => `جن کے نام نہیں بتائے: ${num(n)}`,
		outlined: (n) =>
			plural(n, {
				one: 'نقشہ اس کا خاکہ دکھاتا ہے۔ اس کا نام دیکھنے کے لیے پوائنٹر خاکے پر رکھیں۔',
				other: 'نقشہ ان کے خاکے دکھاتا ہے۔ نام دیکھنے کے لیے پوائنٹر کسی خاکے پر رکھیں۔'
			}),
		helped: (n) => `اشارے سے، ایسے نام کے بعد جو درست نہ تھا، یا دکھائے گئے: ${num(n)}`,
		capitalAndPlace: (capital, place) => `${capital}، ${place}`,
		playMissed: (n) =>
			plural(n, { one: `رہ جانے والا ${num(n)} کھیلیں`, other: `رہ جانے والے ${num(n)} کھیلیں` }),
		playAgain: 'دوبارہ کھیلیں'
	},

	landAndWater: {
		about:
			'نام دیکھ کر قدرتی مقام کو نقشے پر تلاش کریں، یا نمایاں قدرتی مقام کا نام بتائیں۔ ہر قدرتی مقام کا نام ٹائپ بھی کیا جا سکتا ہے۔ نقشہ اسی قسم کے دوسرے مقامات بھی دکھاتا ہے، اس لیے درست دریا کو اس کے قریب کے دریاؤں میں سے منتخب کرنا ہوتا ہے۔',
		startFeatures: (n) => `شروع کریں: ${features(n)}`,
		startQuestions: (n) =>
			plural(n, { one: `شروع کریں: ${num(n)} سوال`, other: `شروع کریں: ${num(n)} سوالات` }),

		where: 'کہاں',
		everywhere: 'ہر جگہ',
		what: 'کیا',
		everything: 'سب کچھ',
		features,
		noFeatures: 'یہاں کوئی قدرتی مقام نہیں',
		howMany: 'کتنے سوالات',

		mode: 'جواب کیسے دیں',
		modes: {
			find: {
				name: 'تلاش کریں',
				detail: 'کھیل ایک قدرتی مقام کا نام دیتا ہے۔ نقشے پر وہ مقام منتخب کریں۔'
			},
			name: {
				name: 'نام بتائیں',
				detail: 'نقشہ ایک قدرتی مقام کو نمایاں کرتا ہے۔ اس کا نام منتخب کریں۔'
			},
			all: {
				name: 'سب کے نام بتائیں',
				detail:
					'کوئی قدرتی مقام منتخب کریں، پھر اس کا نام ٹائپ کریں۔ جاری رکھیں جب تک ہر قدرتی مقام کا نام نہ آ جائے۔'
			}
		},

		question: (n, total, choices) => `${num(total)} میں سے سوال ${num(n)} · ${choices.join('، ')}`,
		findHeading: (name) => `${name} کہاں ہے؟`,
		findLead: (kind) =>
			`اسے نقشے پر منتخب کریں۔ کی بورڈ پر آگے بڑھنے کے لیے Tab اور منتخب کرنے کے لیے Enter دبائیں۔ یہ ایک ${kind} ہے۔`,
		nameHeading: (kind) => `${which(kind)} ${kind} نمایاں ہے؟`,
		whichKind: (kind) => `یہ ${which(kind)} ${kind} ہے؟`,
		chooseFeature: 'کوئی قدرتی مقام منتخب کریں، پھر اس کا نام ٹائپ کریں۔',
		featuresRemain: (n) =>
			plural(n, {
				one: `${num(n)} قدرتی مقام باقی ہے۔`,
				other: `${num(n)} قدرتی مقامات باقی ہیں۔ کسی بھی قدرتی مقام سے شروع کریں۔`
			}),
		typeName: 'اس کا نام ٹائپ کریں',

		findNotCorrect: (chosen) => `درست نہیں۔ یہ ${chosen} ہے۔ دوبارہ کوشش کریں۔`,
		findShown: (chosen, target) =>
			`درست نہیں۔ یہ ${chosen} ہے۔ نقشہ اب ${target} کو نمایاں کرتا ہے۔`,

		highlighted: (n) =>
			plural(n, { one: 'نقشہ اسے نمایاں کرتا ہے۔', other: 'نقشہ انہیں نمایاں کرتا ہے۔' }),
		highlightedAndNamed: (n) =>
			plural(n, {
				one: 'نقشہ اسے نمایاں کرتا ہے اور اس کا نام دکھاتا ہے۔',
				other: 'نقشہ انہیں نمایاں کرتا ہے اور ان کے نام دکھاتا ہے۔'
			}),

		preparing: 'سائٹ آج کا کھیل تیار کر رہی ہے۔'
	}
};
