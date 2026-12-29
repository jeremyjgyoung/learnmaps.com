import { list, num } from '../format.ts';
import type { Messages } from '../index.ts';

type Games = Messages['games'];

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

/** "in X": ভারতে, কানাডায়, পেরুতে, হংকংয়ে, Learn Maps-এ. */
const within = (name: string) => {
	const c = last(name);
	if ('আ\u09be'.includes(c)) return `${name}য়`;
	if (c === 'ং') return `${name}য়ে`;
	if (VOWELS.includes(c)) return `${name}তে`;
	return isConsonant(c) ? `${name}ে` : `${name}-এ`;
};

/** A position in an order: ১ম, ২য়, ৩য়, ৪র্থ, ৫ম, ৬ষ্ঠ, ৭ম, ১১তম. */
const nth = (n: number) =>
	num(n) + (['ম', 'য়', 'য়', 'র্থ', 'ম', 'ষ্ঠ', 'ম', 'ম', 'ম', 'ম'][n - 1] ?? 'তম');

/** A level in a line of small text: "ইউরোপ, সহজ". */
const levelInLine = {
	easy: 'সহজ',
	medium: 'মাঝারি',
	hard: 'কঠিন',
	all: 'সব স্তর'
};

const common: Games['common'] = {
	quit: 'ছেড়ে দিন',
	changeGame: 'খেলা বদলান',
	preparing: 'একটু অপেক্ষা করুন। সাইটটি আজকের খেলা তৈরি করছে।',
	showAnswer: 'উত্তর দেখান',
	answerIs: (name) => `সঠিক উত্তর: ${name}।`,

	howHard: 'কতটা কঠিন',
	levels: { easy: 'সহজ', medium: 'মাঝারি', hard: 'কঠিন', all: 'সব' },
	placesOfLevel: {
		easy: 'সবচেয়ে বড় ও সবচেয়ে পরিচিত দেশ',
		medium: 'মাঝারি আকারের দেশ',
		hard: 'ছোট দেশ',
		all: 'সব স্থান'
	},

	whichFigures: 'কোন পরিসংখ্যান',
	allFigures: (count) => `সব ${num(count)}টি`,
	allFiguresDetail: 'সব দলের পরিসংখ্যান',
	groupExamples: (names) => `যেমন: ${list(names)}`,

	title: (where, level) => `${where}, ${levelInLine[level]}`,
	done: (game, title) => `${game} · ${title} · শেষ`,
	doneBare: (game) => `${game} · শেষ`,

	progress: {
		pair: (n, total, title) => `${num(total)}টির মধ্যে ${num(n)} নম্বর জোড়া · ${title}`,
		map: (n, total, where) => `${num(total)}টির মধ্যে ${num(n)} নম্বর মানচিত্র · ${where}`,
		place: (n, total, title) => `${num(total)}টির মধ্যে ${num(n)} নম্বর স্থান · ${title}`,
		route: (n, total, title) => `${num(total)}টির মধ্যে ${num(n)} নম্বর পথ · ${title}`,
		set: (n, total, title) => `${num(total)}টির মধ্যে ${num(n)} নম্বর সেট · ${title}`
	},

	start: {
		pairs: (n) => `শুরু করুন: ${num(n)}টি জোড়া`,
		maps: (n) => `শুরু করুন: ${num(n)}টি মানচিত্র`,
		places: (n) => `শুরু করুন: ${num(n)}টি স্থান`,
		routes: (n) => `শুরু করুন: ${num(n)}টি পথ`,
		sets: (n) => `শুরু করুন: ${num(n)}টি সেট`
	},
	noPlaces: 'এই বাছাইয়ে কোনো স্থান নেই',

	howMany: {
		pairs: 'কতগুলো জোড়া',
		maps: 'কতগুলো মানচিত্র',
		places: 'কতগুলো স্থান',
		routes: 'কতগুলো পথ'
	},

	summary: (places, level) => `${places} · ${levelInLine[level]}`,

	guessesLeft: (n) => `আপনার আরও ${num(n)}টি অনুমান বাকি।`,
	lastGuess: 'এটি আপনার শেষ অনুমান।'
};

const higher: Games['higher'] = {
	about:
		'এই খেলায় ২টি স্থান ও ১টি পরিসংখ্যান দেখানো হয়, যেমন জনসংখ্যা বা বনভূমি। যে স্থানের পরিসংখ্যান বেশি, সেটি বেছে নিন।',
	gaps: { easy: 'ব্যবধান বেশি', medium: 'ব্যবধান কম', hard: 'ব্যবধান খুব কম' },
	figureNote: (name, about) => `${name}। ${about}`,
	correct: (more, less) => `সঠিক। ${more.name}: ${more.figure}। ${less.name}: ${less.figure}।`,
	notCorrect: (more, less) =>
		`সঠিক নয়। ${more.name}: ${more.figure}। ${less.name}: ${less.figure}।`,
	summaryAll: (places, count, level) =>
		`${places} · সব ${num(count)}টি পরিসংখ্যান · ${levelInLine[level]}`,
	summaryGroup: (places, group, level) => `${places} · পরিসংখ্যান: ${group} · ${levelInLine[level]}`
};

const whichFigure: Games['whichFigure'] = {
	about:
		'মানচিত্রের রং ১টি পরিসংখ্যান দেখায়, যেমন বৃষ্টি বা মধ্যমা বয়স। মানচিত্রে পরিসংখ্যানটির নাম দেওয়া থাকে না। ৪টি নাম থেকে পরিসংখ্যানটি বেছে নিন। প্রতিটি মানচিত্রে বিশ্ব অথবা ১টি মহাদেশ দেখানো হয়।',
	ask: 'এই মানচিত্র কী দেখায়?',
	darker: 'রং বেশি গাঢ় হলে পরিসংখ্যান বেশি।',
	correct: (name, about) => `সঠিক। মানচিত্রটি এটি দেখায়: ${name}। ${about}`,
	notCorrect: (name) => `সঠিক নয়। মানচিত্রটি এটি দেখায় না: ${name}।`,
	summaryAll: (count) => `সব ${num(count)}টি পরিসংখ্যান · বিশ্ব ও প্রতিটি মহাদেশ`,
	summaryGroup: (group) => `পরিসংখ্যান: ${group} · বিশ্ব ও প্রতিটি মহাদেশ`
};

// উত্তর is both "answer" and "north": in this game the answer is "লুকানো স্থান".
const answerIsTo = {
	north: 'লুকানো স্থানটি উত্তর দিকে।',
	'north-east': 'লুকানো স্থানটি উত্তর-পূর্ব দিকে।',
	east: 'লুকানো স্থানটি পূর্ব দিকে।',
	'south-east': 'লুকানো স্থানটি দক্ষিণ-পূর্ব দিকে।',
	south: 'লুকানো স্থানটি দক্ষিণ দিকে।',
	'south-west': 'লুকানো স্থানটি দক্ষিণ-পশ্চিম দিকে।',
	west: 'লুকানো স্থানটি পশ্চিম দিকে।',
	'north-west': 'লুকানো স্থানটি উত্তর-পশ্চিম দিকে।'
};

const hot: Games['hot'] = {
	about: (guesses) =>
		`এই খেলায় ১টি স্থান লুকানো থাকে। একটি স্থান অনুমান করুন। অনুমান সঠিক না হলে খেলাটি জানায়, সেটি লুকানো স্থান থেকে কত দূরে এবং লুকানো স্থানটি কোন দিকে। মানচিত্রে অনুমানের রং দূরত্ব দেখায়। আপনি ${num(guesses)}টি অনুমান করতে পারেন।`,
	ask: 'লুকানো স্থানটি খুঁজুন।',
	foundFirst: (name) => `সঠিক। লুকানো স্থান: ${name}। আপনি প্রথম চেষ্টায় এটি খুঁজে পেয়েছেন।`,
	found: (name, guesses) =>
		`সঠিক। লুকানো স্থান: ${name}। আপনি ${num(guesses)}টি অনুমানে এটি খুঁজে পেয়েছেন।`,
	answerIsTo,
	clueAway: (name, km, direction) =>
		`${name} লুকানো স্থান থেকে ${num(km)} কিমি দূরে। ${answerIsTo[direction]}`,
	clueNeighbour: (name, direction) => `${name} লুকানো স্থানের প্রতিবেশী। ${answerIsTo[direction]}`,
	guesses: 'আপনার অনুমানগুলো',
	tileAway: (km, direction) => `এটি লুকানো স্থান থেকে ${num(km)} কিমি দূরে। ${answerIsTo[direction]}`,
	tileNeighbour: (direction) => `এটি লুকানো স্থানের প্রতিবেশী। ${answerIsTo[direction]}`,
	keyTitle: 'লুকানো স্থান থেকে দূরত্ব',
	over: (km) => `${num(km)} কিমির বেশি`,
	between: (from, to) => `${num(from)} থেকে ${num(to)} কিমি`,
	under: (km) => `${num(km)} কিমির কম`,
	mapAway: (km) => `${num(km)} কিমি`,
	mapNeighbour: 'লুকানো স্থানের প্রতিবেশী'
};

const routesInLine = {
	short: 'ছোট পথ',
	medium: 'মাঝারি পথ',
	long: 'লম্বা পথ'
};

const route: Games['route'] = {
	about:
		'এই খেলায় ২টি দেশ দেওয়া হয়, যাদের মধ্যে কোনো সীমান্ত নেই। তাদের মাঝের দেশগুলোর নাম বলুন। প্রতিটি দেশকে পরের দেশের প্রতিবেশী হতে হবে। যত কম দেশ দিয়ে সম্ভব, পথটি সম্পূর্ণ করুন। দেশগুলোর নাম যেকোনো ক্রমে বলা যায়।',
	howFar: 'কত দূরে',
	lengths: { short: 'ছোট', medium: 'মাঝারি', long: 'লম্বা' },
	between: (fewest, most) => `২ প্রান্তের মাঝে ${num(fewest)} থেকে ${num(most)}টি দেশ`,
	title: (where, length) => `${where}, ${routesInLine[length]}`,
	summary: (places, length) => `${places} · ${routesInLine[length]}`,
	ends: (from, to) => `${from} থেকে ${to}`,
	instruction: (least) =>
		`তাদের মাঝের দেশগুলোর নাম বলুন। প্রতিটি দেশকে পরের দেশের প্রতিবেশী হতে হবে। সবচেয়ে ছোট পথটি ${num(least)}টি দেশের মধ্য দিয়ে যায়।`,
	given: 'আপনার উত্তরের দেশগুলো',
	showRoute: 'একটি পথ দেখান',
	joinedShortest: (names) => `সঠিক। পথটি হলো: ${list(names)}। এর চেয়ে ছোট কোনো পথ নেই।`,
	joinedLonger: (names, least) => `পথটি সম্পূর্ণ: ${list(names)}। শুধু ${num(least)}টি দেশ দরকার।`,
	connected: (name) => `${name} পথের সঙ্গে যুক্ত।`,
	notConnected: (name) => `${name} এখন পথের সঙ্গে যুক্ত নয়।`,
	oneRoute: (names) => `একটি সম্ভাব্য পথ: ${list(names)}।`,
	askedForRoute: 'আপনি একটি পথ দেখতে চেয়েছেন।',
	notNecessary: (names) => `দরকার নেই: ${list(names)}।`,
	longer: 'আপনার পথ সবচেয়ে ছোট পথের চেয়ে লম্বা ছিল।',
	keyTitle: 'পথ',
	keyNotConnected: 'যুক্ত নয়',
	keyConnected: 'যুক্ত',
	keyEnds: 'শুরু ও শেষ'
};

const sortByInLine = { area: 'আয়তন অনুসারে', population: 'জনসংখ্যা অনুসারে' };

const sort: Games['sort'] = {
	about: (count) =>
		`এই খেলায় ${num(count)}টি রূপরেখা দেখানো হয়। প্রতিটি রূপরেখা তার ফ্রেম জুড়ে থাকে। সবচেয়ে ছোট স্থান থেকে সবচেয়ে বড় স্থান পর্যন্ত রূপরেখাগুলো ক্রমানুসারে বেছে নিন। তারপর ক্রমটি যাচাই করুন।`,
	sortBy: 'কী অনুসারে সাজাবেন',
	by: {
		area: {
			name: 'আয়তন',
			detail: 'প্রতিটি স্থানের আয়তন',
			ask: 'সবচেয়ে কম আয়তন থেকে সবচেয়ে বেশি আয়তন'
		},
		population: {
			name: 'জনসংখ্যা',
			detail: 'প্রতিটি স্থানে মানুষের সংখ্যা',
			ask: 'সবচেয়ে কম মানুষ থেকে সবচেয়ে বেশি মানুষ'
		}
	},
	howManySets: (count) => `${num(count)}টি স্থানের কতগুলো সেট`,
	title: (where, by) => `${where}, ${sortByInLine[by]}`,
	summary: (places, by) => `${places} · ${sortByInLine[by]}`,
	instruction: (count) =>
		`${num(count)}টি স্থান ক্রমানুসারে বেছে নিন। প্রতিটি রূপরেখা তার ফ্রেম জুড়ে থাকে। রূপরেখার আকার স্থানটির আকার দেখায় না।`,
	outlineOf: (name) => `${of(name)} রূপরেখা`,
	position: nth,
	choose: 'এই স্থানটি বেছে নিন',
	toChoose: (n) => `আরও ${num(n)}টি স্থান বেছে নিন`,
	check: 'ক্রম যাচাই করুন',
	allCorrect: (count) => `সঠিক। ${num(count)}টির সবগুলো সঠিক ক্রমে আছে।`,
	wrongPositions: (n) => `সঠিক নয়। ${num(n)}টি সঠিক অবস্থানে নেই।`,
	correctOrder: 'সঠিক ক্রম',
	rank: (n, name) => `${num(n)}. ${name}`,
	figurePutAt: (figure, n) => `${figure}। আপনি এটি ${num(n)} নম্বর অবস্থানে রেখেছেন।`,
	places: (names) => list(names),
	missed: (names) => `সঠিক অবস্থানে নেই: ${list(names)}।`
};

/** What the map of a total says. `whole` is the total, as "of" it. The same as `atlas.totals`. */
const share = (whole: string) =>
	`${whole} মধ্যে প্রতিটি স্থানের অংশ যত বড়, মানচিত্রে স্থানটি তত বড় আঁকা হয়।`;

const drawn: Games['resized']['drawn'] = {
	people: share('মোট মানুষের'),
	'city-people': share('শহরে থাকা মোট মানুষের'),
	'forest-area': share('মোট বনভূমির'),
	'farmland-area': share('মোট কৃষিজমির'),
	'protected-area': share('মোট সংরক্ষিত ভূমির'),
	earnings: share('বিশ্বে এক বছরে যা কিছু তৈরি হয়, তার মোট মূল্যের'),
	'co2-total': share('মোট নির্গত CO₂-এর'),
	'fish-catch': share('ধরা ও চাষ করা মোট মাছের'),
	'coffee-crop': share('ফলানো মোট কফির'),
	'cocoa-crop': share('ফলানো মোট কোকোর'),
	'rice-crop': share('ফলানো মোট ধানের'),
	'wheat-crop': share('ফলানো মোট গমের'),
	'banana-crop': share('ফলানো মোট কলার'),
	'sugar-cane-crop': share('ফলানো মোট আখের'),
	'palm-oil-crop': share('তৈরি করা মোট পাম তেলের')
};

const resized: Games['resized'] = {
	about:
		'একটি মোট পরিমাণের মধ্যে প্রতিটি দেশের অংশ যত বড়, মানচিত্রে দেশটি তত বড় আঁকা হয়। মোট পরিমাণটি হতে পারে মানুষ, বনভূমি বা কৃষিজমি। আয়তনের তুলনায় যে দেশের অংশ বড়, সেটি বড় থাকে। যে দেশের অংশ ছোট, সেটি ছোট হয়ে যায়। ৪টি নাম থেকে মোট পরিমাণটি বেছে নিন।',
	ask: 'এই মানচিত্রে আকারগুলো কী দেখায়?',
	note: 'মানচিত্রে প্রতিটি দেশকে ছোট করা হয়, যতক্ষণ না তার আয়তন একটি মোট পরিমাণে তার অংশের সমান হয়।',
	drawn,
	correct: (total) => `সঠিক। ${drawn[total]}`,
	correctKept: (total, kept) => `সঠিক। ${drawn[total]} ${of(kept)} আকার একই থাকে।`,
	notCorrect: (name) => `সঠিক নয়। আকারগুলো এটি দেখায় না: ${name}।`,
	summary: (maps) => `${num(maps)}টি মানচিত্র · বিশ্ব ও প্রতিটি মহাদেশ`
};

/** A latitude or a longitude stands in a sentence too, so it has the whole word. */
const side = { N: 'উত্তর', S: 'দক্ষিণ', E: 'পূর্ব', W: 'পশ্চিম' };

const north: Games['north'] = {
	about:
		'এই খেলায় ২টি রাজধানী ও ১টি দিক দেখানো হয়। যে রাজধানী সেই দিকে আরও দূরে, সেটি বেছে নিন। আপনি বেছে নেওয়ার পর মানচিত্রে ২টি রাজধানী দেখানো হয়। পূর্ব ও পশ্চিমের জন্য ২টি রাজধানী সব সময় একই মহাদেশে থাকে।',
	gaps: { easy: 'ব্যবধান বেশি', medium: 'ব্যবধান কম', hard: 'ব্যবধান কয়েক ডিগ্রি' },
	ask: {
		north: 'কোন রাজধানী আরও উত্তরে?',
		south: 'কোন রাজধানী আরও দক্ষিণে?',
		east: 'কোন রাজধানী আরও পূর্বে?',
		west: 'কোন রাজধানী আরও পশ্চিমে?'
	},
	capitalOf: (capital, country) => `${capital}, ${country}`,
	degrees: (value, letter) =>
		`${num(value, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}° ${side[letter]}`,
	correct: (answer, other) =>
		`সঠিক। ${answer.capital}: ${answer.degrees}। ${other.capital}: ${other.degrees}।`,
	notCorrect: (answer, other) =>
		`সঠিক নয়। ${answer.capital}: ${answer.degrees}। ${other.capital}: ${other.degrees}।`,
	pointLabel: (capital, degrees) => `${capital} ${degrees}`
};

const mystery: Games['mystery'] = {
	about:
		'এই খেলায় একবারে ১টি সূত্র দিয়ে একটি স্থানের বর্ণনা দেওয়া হয়। সূত্রগুলো জানায় স্থানটির আকার, তার সবচেয়ে অস্বাভাবিক পরিসংখ্যান, তার মহাদেশ, তার প্রতিবেশী এবং তারপর তার রাজধানী। যত কম সূত্রে সম্ভব, স্থানটি খুঁজুন। অনুমান সঠিক না হলে পরের সূত্রটি দেখানো হয়।',
	ask: 'এটি কোন স্থান?',
	clues: 'সূত্র',
	clue: (n) => `সূত্র ${num(n)}`,
	hint: (more) =>
		`একটি অনুমান টাইপ করুন অথবা মানচিত্রে একটি স্থান বেছে নিন। আরও ${num(more)}টি সূত্র আছে।`,
	lastClue: 'এটিই ছিল শেষ সূত্র।',
	allFigures: 'এই স্থানের সব পরিসংখ্যান',
	nextClue: 'পরের সূত্র দেখান',
	found: (name, clues) => `সঠিক। স্থানটি হলো ${name}। আপনি ${num(clues)}টি সূত্র ব্যবহার করেছেন।`,
	notCorrect: (name) => `${name} সঠিক নয়। এই হলো পরের সূত্র।`,
	youGuessed: (names) => `আপনি ${list(names)} অনুমান করেছেন।`,
	askedForAnswer: 'আপনি উত্তর দেখতে চেয়েছেন।',

	sizeBoth: (people, area) => `এর জনসংখ্যা ${people}। ভূমি ও হ্রদ মিলিয়ে এর আয়তন ${area}।`,
	sizePeople: (people) => `এর জনসংখ্যা ${people}।`,
	sizeArea: (area) => `ভূমি ও হ্রদ মিলিয়ে এর আয়তন ${area}।`,
	northHalf: 'এটি বিশ্বের উত্তর অর্ধেকে।',
	southHalf: 'এটি বিশ্বের দক্ষিণ অর্ধেকে।',
	figure: (clue) => {
		const first =
			clue.share === null
				? `${clue.name}: ${clue.figure}।`
				: `${clue.name}: ${clue.figure}, মোটের ${clue.share}।`;
		const joint = clue.joint ? 'যৌথ ' : '';
		const position = clue.place === 1 ? '' : `${nth(clue.place)} `;
		const end = clue.end === 'top' ? 'সর্বোচ্চ' : 'সর্বনিম্ন';
		const among = `${num(clue.of)}টি ${clue.countries ? 'দেশের' : 'স্থানের'} মধ্যে`;
		return `${first} ${among} এটি ${joint}${position}${end}।`;
	},
	inContinent: (continent) => `এটি ${within(continent)}।`,
	inContinentNoCoast: (continent) => `এটি ${within(continent)}। এর কোনো উপকূল নেই।`,
	inContinentIsland: (continent) => `এটি ${within(continent)}। এর চারদিকে সমুদ্র।`,
	oneNeighbour: (named) => `এর শুধু ১টি প্রতিবেশী আছে: ${named}।`,
	oneNeighbourUnnamed: 'এর শুধু ১টি প্রতিবেশী আছে।',
	neighbours: (count, named) => `এর ${num(count)}টি প্রতিবেশী আছে। তাদের একটি হলো ${named}।`,
	neighboursUnnamed: (count) => `এর ${num(count)}টি প্রতিবেশী আছে।`,
	noNeighboursNorth: (degrees) =>
		`এর কোনো স্থলসীমান্ত নেই। এর কেন্দ্র নিরক্ষরেখার ${num(degrees, { maximumFractionDigits: 0 })}° উত্তরে।`,
	noNeighboursSouth: (degrees) =>
		`এর কোনো স্থলসীমান্ত নেই। এর কেন্দ্র নিরক্ষরেখার ${num(degrees, { maximumFractionDigits: 0 })}° দক্ষিণে।`,
	capital: (capital) => `এর রাজধানী ${capital}।`,
	firstLetter: (letter, letters) =>
		`এর নাম “${letter}” দিয়ে শুরু হয়। এর নামে ${num(letters)}টি অক্ষর আছে।`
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
