import { list, num } from '../format.ts';
import type { Messages } from '../index.ts';

// Bengali only. An ending joins a name, and the last letter of the name decides its form.
const last = (name: string) =>
	name
		.normalize('NFC')
		.replace(/\u0981$/, '')
		.slice(-1);
const VOWELS = 'অআইঈউঊঋএঐওঔ\u09be\u09bf\u09c0\u09c1\u09c2\u09c3\u09c7\u09c8\u09cb\u09cc';
const isConsonant = (c: string) => /[ক-হ]/.test(c) || c === '\u09bc';

/** "of X": ভারতের, কানাডার, হাওয়াইয়ের, হংকংয়ের, Learn Maps-এর. */
const of = (name: string) => {
	const c = last(name);
	if ('ইঈউঊং'.includes(c) || name.endsWith('াও')) return `${name}য়ের`;
	if (VOWELS.includes(c)) return `${name}র`;
	return isConsonant(c) ? `${name}ের` : `${name}-এর`;
};

/** A position in an order: ১ম, ২য়, ৩য়, ৪র্থ, ৫ম, ৬ষ্ঠ, ৭ম, ১১তম. */
const nth = (n: number) =>
	num(n) + (['ম', 'য়', 'য়', 'র্থ', 'ম', 'ষ্ঠ', 'ম', 'ম', 'ম', 'ম'][n - 1] ?? 'তম');

/** "১০টির মধ্যে ৮টি" */
const outOf = (n: number, total: number) => `${num(total)}টির মধ্যে ${num(n)}টি`;

const firstTry = (correct: number, total: number) => `${outOf(correct, total)} প্রথম চেষ্টায় সঠিক`;

/** "পশ্চিম থেকে পূর্বে ১৬টির মধ্যে ৩য়" */
const fromWest = (n: number, total: number) => `পশ্চিম থেকে পূর্বে ${num(total)}টির মধ্যে ${nth(n)}`;

const neighbours = (n: number) =>
	n === 0 ? 'এর কোনো প্রতিবেশী নেই।' : `এর ${num(n)}টি প্রতিবেশী আছে।`;

const pulses = (one: string) => `এই ${of(one)} রূপরেখা স্পন্দিত হচ্ছে।`;

const FIND_OUTLINE = 'যে রূপরেখা স্পন্দিত হচ্ছে, সেটি খুঁজুন।';
const KEYS = 'কিবোর্ডে সরতে Tab চাপুন এবং বেছে নিতে Enter চাপুন।';

const players = (n: number) => `${num(n)} জন খেলোয়াড়`;

export const quiz: Messages['quiz'] = {
	noun: {
		country: 'দেশ',
		territory: 'ভূখণ্ড',
		place: 'স্থান'
	},

	setup: {
		where: 'কোথায়',
		questionType: 'প্রশ্নের ধরন',
		howToAnswer: 'কীভাবে উত্তর দেবেন',
		level: 'স্তর',
		questionCount: 'প্রশ্নের সংখ্যা',
		shapeCount: 'আকৃতির সংখ্যা',
		pieceCount: 'টুকরোর সংখ্যা',
		startQuestions: (count) => `শুরু করুন: ${num(count)}টি প্রশ্ন`,
		startShapes: (count) => `শুরু করুন: ${num(count)}টি আকৃতি`,
		noShapes: 'এই বাছাইয়ে কোনো আকৃতি নেই',
		startPieces: (count) => `শুরু করুন: ${num(count)}টি টুকরো`,
		summary: (where, choice) => `${where} · ${choice}`,
		summaryWithLevel: (where, level, mode) => `${where} · ${level} · ${mode}`
	},

	play: {
		question: (n, total, where) => `${num(total)}টির মধ্যে ${num(n)} নম্বর প্রশ্ন · ${where}`,
		whereAndChoice: (where, choice) => `${where}, ${choice}`,
		complete: (game, where) => `${game} · ${where} · শেষ`,
		quit: 'ছেড়ে দিন',
		changeGame: 'খেলা বদলান',
		showAnswer: 'উত্তর দেখান',
		preparingToday: 'সাইটটি আজকের খেলা তৈরি করছে।',
		learnUnits: (many) => `${many}গুলো চিনুন`
	},

	find: {
		title: (game, where) => `${game}: ${where}`,
		about:
			'আপনি মানচিত্রে প্রতিটি দেশ খুঁজবেন, অথবা চিহ্নিত দেশটির নাম বলবেন। আপনার উত্তর সঠিক না হলে, পুনরালোচনায় দেশটি আবার জিজ্ঞাসা করা হয়।',
		aboutLand: (one, land) =>
			`আপনি ${of(land)} মানচিত্রে প্রতিটি ${one} খুঁজবেন, অথবা চিহ্নিত ${one}টির নাম বলবেন। আপনার উত্তর সঠিক না হলে, পুনরালোচনায় ${one}টি আবার জিজ্ঞাসা করা হয়।`,
		types: {
			find: 'মানচিত্রে খুঁজুন',
			name: 'দেশটির নাম বলুন',
			mix: 'মিশ্র'
		},
		nameUnit: (one) => `${one}টির নাম বলুন`,
		findDetail: (example) => `যেমন: “${example} খুঁজুন”। মানচিত্রে দেশটি বেছে নিন।`,
		findDetailLand: (example, one) => `যেমন: “${example} খুঁজুন”। মানচিত্রে ${one}টি বেছে নিন।`,
		nameDetail: 'একটি দেশ চিহ্নিত থাকে। তার নাম বেছে নিন।',
		nameDetailLand: (one) => `একটি ${one} চিহ্নিত থাকে। তার নাম বেছে নিন।`,
		mixDetail: 'খেলাটি পালা করে দুই ধরনের প্রশ্ন করে।',
		findPlace: (name) => `${name} খুঁজুন`,
		chooseOnMap: `মানচিত্রে দেশটি বেছে নিন। ${KEYS}`,
		chooseOnMapLand: (one) => `মানচিত্রে ${one}টি বেছে নিন। ${KEYS}`,
		whichHighlighted: 'কোন দেশ চিহ্নিত?',
		whichHighlightedLand: (one) => `কোন ${one} চিহ্নিত?`,
		correct: (name, capital) => `সঠিক। এটি ${name}। রাজধানী: ${capital}।`,
		correctNoCapital: (name) => `সঠিক। এটি ${name}।`,
		notCorrectName: (name) => `${name} সঠিক নয়। আবার চেষ্টা করুন।`,
		notCorrect: (chosen) => `সঠিক নয়। এটি ${chosen}।`,
		notCorrectShown: (chosen) => `সঠিক নয়। এটি ${chosen}। ${FIND_OUTLINE}`,
		close: (chosen, target) => `কাছাকাছি। এটি ${chosen}, ${of(target)} প্রতিবেশী।`,
		closeShown: (chosen, target) =>
			`কাছাকাছি। এটি ${chosen}, ${of(target)} প্রতিবেশী। ${FIND_OUTLINE}`,
		learnContinent: (continent) => `${continent} চিনুন`,
		changeQuiz: 'কুইজ বদলান',
		preparing: 'সাইটটি আপনার কুইজ তৈরি করছে।'
	},

	shapes: {
		about:
			'এই খেলায় একটি রূপরেখা দেখানো হয়। তার চারপাশে কোনো মানচিত্র থাকে না। এটি কত বড়, তা দেখানো হয় না। এর নাম বলুন। তারপর এটি কোথায়, মানচিত্রে তা দেখানো হয়।',
		aboutLand: (one) =>
			`এই খেলায় একটি ${of(one)} রূপরেখা দেখানো হয়। তার চারপাশে কোনো মানচিত্র থাকে না। এটি কত বড়, তা দেখানো হয় না। এর নাম বলুন। তারপর এটি কোথায়, মানচিত্রে তা দেখানো হয়।`,
		modes: {
			type: 'নাম টাইপ করুন',
			pick: '৪টি থেকে বেছে নিন'
		},
		modeDetails: {
			type: 'প্রতিবার অনুমান সঠিক না হলে আপনি একটি ইঙ্গিত পাবেন।',
			pick: 'এটি আরও সহজ। ৪টি নামের মধ্যে ১টি সঠিক।'
		},
		levels: {
			easy: 'সহজ',
			medium: 'মাঝারি',
			hard: 'কঠিন',
			all: 'সব'
		},
		levelDetails: {
			easy: 'সবচেয়ে বড় দেশগুলো এবং যেসব আকৃতি বেশির ভাগ মানুষ চেনে।',
			medium: 'মাঝারি আকারের দেশ এবং যেসব আকৃতি সহজে চেনা যায়।',
			hard: 'ছোট দেশ এবং যেসব আকৃতি সহজে চেনা যায় না।',
			all: 'সব আকৃতি।'
		},
		allLevels: 'সব স্তর',
		shape: (n, total, where) => `${num(total)}টির মধ্যে ${num(n)} নম্বর আকৃতি · ${where}`,
		whichCountry: 'এটি কোন দেশ?',
		whichPlace: 'এটি কোন স্থান?',
		whichUnit: (one) => `এটি কোন ${one}?`,
		lastGuess: 'শেষ অনুমান',
		guessesLeft: (n) => `${num(n)}টি অনুমান বাকি`,
		wrongGuesses: 'যেসব অনুমান সঠিক নয়',
		hints: 'ইঙ্গিত',
		correct: (name, capital) => `সঠিক। এটি ${name}। রাজধানী: ${capital}।`,
		correctNoCapital: (name) => `সঠিক। এটি ${name}।`,
		answer: (name, capital) => `সঠিক উত্তর: ${name}। রাজধানী: ${capital}।`,
		answerNoCapital: (name) => `সঠিক উত্তর: ${name}।`,
		notCorrect: (name) => `${name} সঠিক নয়।`,
		close: (name) => `কাছাকাছি। ${name} সঠিক নয়। এটি সঠিক স্থানটির প্রতিবেশী।`,
		hintContinent: 'মহাদেশ',
		hintStatus: 'মর্যাদা',
		hintRegion: 'অঞ্চল',
		hintNeighbours: 'প্রতিবেশী',
		hintCapital: 'রাজধানী',
		noNeighbours: 'কোনো প্রতিবেশী নেই',
		noOtherUnit: (one) => `আর কোনো ${one} নেই`,
		neighbours: (names) => list(names),
		neighboursAndMore: (names, more) => `${names.join(', ')} এবং আরও ${num(more)}টি`
	},

	capitals: {
		about:
			'এই খেলার ৩টি মোড আছে। আপনি একটি দেশের রাজধানীর নাম বলবেন, রাজধানীটি কোন দেশের তা বলবেন, অথবা মানচিত্রে রাজধানীর ওপর পিন বসাবেন। আপনার উত্তর সঠিক না হলে, পুনরালোচনায় রাজধানীটি আবার জিজ্ঞাসা করা হয়।',
		aboutLand: (one) =>
			`এই খেলার ৩টি মোড আছে। আপনি একটি ${of(one)} রাজধানীর নাম বলবেন, রাজধানীটি কোন ${of(one)} তা বলবেন, অথবা মানচিত্রে রাজধানীর ওপর পিন বসাবেন। আপনার উত্তর সঠিক না হলে, পুনরালোচনায় রাজধানীটি আবার জিজ্ঞাসা করা হয়।`,
		modes: {
			capital: 'রাজধানীর নাম বলুন',
			country: 'দেশটির নাম বলুন',
			pin: 'রাজধানীতে পিন বসান'
		},
		modesLand: () => ({ capital: 'রাজধানীর নাম বলুন', pin: 'রাজধানীতে পিন বসান' }),
		nameUnit: (one) => `${one}টির নাম বলুন`,
		capitalDetail: 'একটি দেশ চিহ্নিত থাকে। তার রাজধানী বেছে নিন।',
		capitalDetailLand: (one) => `একটি ${one} চিহ্নিত থাকে। তার রাজধানী বেছে নিন।`,
		countryDetail: 'প্রশ্নে একটি রাজধানী দেওয়া থাকে। সেটি কোন দেশের, তা বেছে নিন।',
		countryDetailLand: (one) => `প্রশ্নে একটি রাজধানী দেওয়া থাকে। সেটি কোন ${of(one)}, তা বেছে নিন।`,
		pinDetail: (km) => `মানচিত্রে রাজধানীর ${num(km)} কিমির মধ্যে পিন বসান।`,
		pinDetailLand: (km) => `মানচিত্রে রাজধানীর ${num(km)} কিমির মধ্যে পিন বসান।`,
		whatCapital: (place) => `${of(place)} রাজধানী কী?`,
		whichCountry: (city) => `${city} কোন দেশের রাজধানী?`,
		whichUnit: (city, one) => `${city} কোন ${of(one)} রাজধানী?`,
		whereIs: (city) => `${city} কোথায়?`,
		pinHelp: (place, km) =>
			`এটি ${of(place)} রাজধানী। মানচিত্রে ${of(place)} রূপরেখা দেখানো হয়েছে। মানচিত্রে রাজধানীর অবস্থান বেছে নিন। ${num(km)} কিমির মধ্যে পিন বসালে তা সঠিক। এই মোডে মাউস বা টাচস্ক্রিন লাগে।`,
		correct: (city, place) => `সঠিক। ${of(place)} রাজধানী ${city}।`,
		notCorrect: (choice) => `${choice} সঠিক নয়। আবার চেষ্টা করুন।`,
		pinCorrect: (distance, city) => `সঠিক। আপনার পিন ${city} থেকে ${distance} দূরে।`,
		pinNotCorrect: (distance, city) => `সঠিক নয়। আপনার পিন ${city} থেকে ${distance} দূরে।`,
		km: (km) => `${num(km)} কিমি`,
		shown: (city) => `মানচিত্রে রাজধানীর অবস্থান দেখানো হয়েছে: ${city}।`,
		cityAndPlace: (city, place) => `${city}, ${place}`,
		youChose: (names) => `আপনি ${list(names)} বেছে নিয়েছেন।`,
		askedForAnswer: 'আপনি উত্তর দেখতে চেয়েছেন।',
		pinTooFar: 'আপনার পিন অনেক দূরে ছিল।'
	},

	flags: {
		about:
			'এই খেলার ২টি মোড আছে। আপনি পতাকা দেখে দেশের নাম বলবেন, অথবা ৪টি পতাকা থেকে একটি দেশের পতাকা বেছে নেবেন। বাকি বিকল্পগুলো দেশটির প্রতিবেশীদের থেকে আসে, তাই কিছু বিকল্প দেখতে প্রায় একই রকম। আপনার উত্তর সঠিক না হলে, পুনরালোচনায় পতাকাটি আবার জিজ্ঞাসা করা হয়।',
		modes: {
			flag: 'দেশটির নাম বলুন',
			country: 'পতাকা বেছে নিন'
		},
		modeDetails: {
			flag: 'খেলাটি একটি পতাকা দেখায়। সেটি কোন দেশের, তা বেছে নিন।',
			country: 'একটি দেশ চিহ্নিত থাকে। তার পতাকা বেছে নিন।'
		},
		whoseFlag: 'এটি কার পতাকা?',
		whichFlag: (place) => `কোনটি ${of(place)} পতাকা?`,
		flagToName: 'যে পতাকাটি চিনতে হবে',
		flagNumber: (n) => `পতাকা ${num(n)}`,
		flagOf: (place) => `${of(place)} পতাকা`,
		correct: (place) => `সঠিক। এটি ${of(place)} পতাকা।`,
		notCorrectName: (name) => `${name} সঠিক নয়। আবার চেষ্টা করুন।`,
		notCorrectFlag: (place) => `সঠিক নয়। এটি ${of(place)} পতাকা। আবার চেষ্টা করুন।`
	},

	jigsaw: {
		about:
			'বোর্ডে একটি মহাদেশ দেখানো হয়, কিন্তু দেশগুলো নিজের অবস্থানে থাকে না। খেলাটি আপনাকে একটি একটি করে দেশ দেয়, প্রতিটি তার প্রকৃত আকারে। প্রতিটি দেশকে তার অবস্থানে টেনে নিন। যেসব দেশ টেনে নেওয়ার পক্ষে খুব ছোট, খেলাটি সেগুলো ব্যবহার করে না।',
		aboutLand: (land, many) =>
			`বোর্ডে ${land} দেখানো হয়, কিন্তু ${many}গুলো নিজের অবস্থানে থাকে না। খেলাটি আপনাকে ${many}গুলো একটি একটি করে দেয়, প্রতিটি মানচিত্রে তার প্রকৃত আকারে। প্রতিটিকে তার অবস্থানে টেনে নিন।`,
		levels: {
			easy: 'সহজ',
			hard: 'কঠিন'
		},
		levelDetails: {
			easy: 'বোর্ডে সীমান্ত দেখানো হয়।',
			hard: 'বোর্ডটি একটিমাত্র আকৃতি, কোনো সীমান্ত নেই।'
		},
		piece: (n, total, where) => `${num(total)}টির মধ্যে ${num(n)} নম্বর টুকরো · ${where}`,
		whereGoes: (name) => `${of(name)} অবস্থান কোথায়?`,
		whereGo: (name) => `${of(name)} অবস্থান কোথায়?`,
		how: 'টুকরোটি বোর্ডে তার অবস্থানে টেনে নিন। কিবোর্ডে টুকরোটি সরাতে তীরচিহ্ন চাপুন এবং ছাড়তে Enter চাপুন।',
		putForMe: 'টুকরোটি তার অবস্থানে বসান',
		board: 'জিগসের বোর্ড',
		loosePiece: (name) =>
			`${name}, এই টুকরো নিজের অবস্থানে নেই। এটি তার অবস্থানে টেনে নিন। কিবোর্ডে এটি সরাতে তীরচিহ্ন চাপুন এবং ছাড়তে Enter চাপুন।`,
		loading: 'সাইটটি বোর্ড তৈরি করছে।',
		failed: 'বোর্ডটি লোড হয়নি। পৃষ্ঠাটি আবার লোড করুন।',
		correct: (name) => `সঠিক। ${name} নিজের অবস্থানে আছে।`,
		notCorrect: 'সঠিক নয়। আবার চেষ্টা করুন।',
		notCorrectOutlined: 'সঠিক নয়। রূপরেখাটি সঠিক অবস্থান দেখায়।',
		positionOf: (name) => `এটি ${of(name)} অবস্থান।`,
		putForYou: 'খেলাটি টুকরোটিকে তার অবস্থানে বসিয়েছে।',
		notFirstTry: 'প্রথম চেষ্টায় সঠিক হয়নি।',
		towards: {
			north: 'সঠিক অবস্থানটি টুকরোটির উত্তর দিকে।',
			'north-east': 'সঠিক অবস্থানটি টুকরোটির উত্তর-পূর্ব দিকে।',
			east: 'সঠিক অবস্থানটি টুকরোটির পূর্ব দিকে।',
			'south-east': 'সঠিক অবস্থানটি টুকরোটির দক্ষিণ-পূর্ব দিকে।',
			south: 'সঠিক অবস্থানটি টুকরোটির দক্ষিণ দিকে।',
			'south-west': 'সঠিক অবস্থানটি টুকরোটির দক্ষিণ-পশ্চিম দিকে।',
			west: 'সঠিক অবস্থানটি টুকরোটির পশ্চিম দিকে।',
			'north-west': 'সঠিক অবস্থানটি টুকরোটির উত্তর-পশ্চিম দিকে।'
		}
	},

	map: {
		zoomIn: 'বড় করুন',
		zoomOut: 'ছোট করুন',
		reset: 'রিসেট করুন',
		loading: 'সাইটটি মানচিত্র আঁকছে।',
		failed: 'মানচিত্র লোড হয়নি। পৃষ্ঠাটি আবার লোড করুন।',
		noData: 'তথ্য নেই',
		nameAndFigure: (name, figure) => `${name} · ${figure}`,
		nameAndFigureHeard: (name, figure) => `${name}, ${figure}`,
		aUnit: (one) => `একটি ${one}`,
		aFeature: 'একটি ভৌগোলিক উপাদান',
		outlineToName: (one) => `যে ${of(one)} নাম বলতে হবে, তার রূপরেখা`,
		outlineLoading: 'সাইটটি রূপরেখা আঁকছে।',
		outlineFailed: 'রূপরেখাটি লোড হয়নি। পৃষ্ঠাটি আবার লোড করুন।'
	},

	guessBox: {
		typeCountry: 'একটি দেশের নাম টাইপ করুন',
		typeUnit: (one) => `একটি ${of(one)} নাম টাইপ করুন`,
		yourGuess: 'আপনার অনুমান',
		yourAnswer: 'আপনার উত্তর',
		guessLabel: (one) => `আপনার অনুমান: একটি ${of(one)} নাম`,
		matches: 'যেসব নাম মেলে',
		noMatch: 'কোনো নাম মেলে না।',
		matchCount: (count) => (count === 0 ? 'কোনো নাম মেলে না।' : `${num(count)}টি নাম মেলে।`)
	},

	spoken: {
		seconds: (s) => `${num(s)} সেকেন্ড`,
		minutes: (min) => `${num(min)} মিনিট`,
		minutesSeconds: (min, s) => `${num(min)} মিনিট ${num(s)} সেকেন্ড`,
		timeLeft: (time) => `${time} বাকি`,
		secondsLeft: (s) => `${num(s)} সেকেন্ড বাকি।`,
		outOf,
		firstTry,
		roundOver: (heading, correct, total) => `${heading}। ${firstTry(correct, total)}।`,
		namingOver: (heading, named, total) =>
			`${heading}। আপনি ${num(total)}টির মধ্যে ${num(named)}টির নাম বলেছেন।`,
		unnamedInRegion: (region, one, n, total) => `${region}: ${one}, ${fromWest(n, total)}`,
		unnamed: (one, n, total) => `${one}, ${fromWest(n, total)}`,
		unnamedInRegionPulses: (region, one, n, total) =>
			`${region}: ${one}, ${fromWest(n, total)}। ${pulses(one)}`,
		unnamedPulses: (one, n, total) => `${one}, ${fromWest(n, total)}। ${pulses(one)}`,
		highlightedInRegion: (one, region, count) =>
			`চিহ্নিত ${one}টি এই অঞ্চলে আছে: ${region}। ${neighbours(count)}`,
		highlighted: (one, count) => `এটি চিহ্নিত ${one}। ${neighbours(count)}`,
		namedFeature: (name, kind) => `${name}, ${kind}`,
		highlightedFeatureInRegion: (kind, region) => `চিহ্নিত ${kind}টি এই অঞ্চলে আছে: ${region}।`,
		highlightedFeature: (kind, n, total) => `চিহ্নিত ${kind}টি ${fromWest(n, total)}।`,
		mapChoosePlace: (title, one) => `${title}। একটি ${one} বেছে নিন।`,
		mapChooseFeature: (title) => `${title}। একটি ভৌগোলিক উপাদান বেছে নিন।`,
		mapChoosePosition: (title) => `${title}। মাউস বা টাচস্ক্রিন দিয়ে একটি অবস্থান বেছে নিন।`,
		hint: (label, value) => `ইঙ্গিত। ${label}: ${value}।`,
		hintAndGuesses: (label, value, left) => `ইঙ্গিত। ${label}: ${value}। ${num(left)}টি অনুমান বাকি।`,
		letterHint: (hint) => `ইঙ্গিত। ${hint}।`,
		guessesLeft: (left) => `${num(left)}টি অনুমান বাকি।`,
		livesLeft: (left) => `${num(left)}টি জীবন বাকি।`,
		sortPieceOut: (name) => `${name}, এখনো কোনো অবস্থানে নেই`,
		sortPieceAt: (name, position) => `${name}, ${num(position)} নম্বর অবস্থানে`,
		boardToday: (count) => `আজকের লিডারবোর্ড: ${players(count)}।`,
		boardStreaks: (count) => `ধারার লিডারবোর্ড: ${players(count)}।`,
		boardWeek: (game, count) => `${game}, এই সপ্তাহ: ${players(count)}।`,
		boardAllTime: (game, count) => `${game}, সর্বকাল: ${players(count)}।`,
		rowStreak: (rank, name, streak) => `র‍্যাঙ্ক ${num(rank)}: ${name}। ধারা: ${num(streak)} দিন।`,
		rowStreakMine: (rank, name, streak) =>
			`র‍্যাঙ্ক ${num(rank)}: ${name} (আপনি)। ধারা: ${num(streak)} দিন।`,
		rowScore: (rank, name, correct, total) =>
			`র‍্যাঙ্ক ${num(rank)}: ${name}। স্কোর: ${outOf(correct, total)}।`,
		rowScoreMine: (rank, name, correct, total) =>
			`র‍্যাঙ্ক ${num(rank)}: ${name} (আপনি)। স্কোর: ${outOf(correct, total)}।`,
		rowTimed: (rank, name, correct, total, time) =>
			`র‍্যাঙ্ক ${num(rank)}: ${name}। স্কোর: ${outOf(correct, total)}। সময়: ${time}।`,
		rowTimedMine: (rank, name, correct, total, time) =>
			`র‍্যাঙ্ক ${num(rank)}: ${name} (আপনি)। স্কোর: ${outOf(correct, total)}। সময়: ${time}।`
	}
};
