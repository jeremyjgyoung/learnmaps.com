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

/** "under X": ২.৫%-এর কম, ১ কোটির কম. A unit sign takes a hyphen, as a number does. */
const under = (limit: string) => (limit.endsWith('°সে') ? `${limit}-এর কম` : `${of(limit)} কম`);

/** A year in Bengali digits, with no mark between the thousands. */
const year = (y: number) => num(y, { useGrouping: false });

const tenths = (n: number) => num(n, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** "৬০° উত্তর", "৩০° দক্ষিণ" */
const parallel = (degrees: number) =>
	`${num(Math.abs(degrees))}° ${degrees > 0 ? 'উত্তর' : 'দক্ষিণ'}`;

/** Where the country is on the Mercator map: "নিরক্ষরেখায়", "৬০° উত্তর অক্ষাংশে". */
const at = (lat: number | null) => (lat === null ? 'নিরক্ষরেখায়' : `${parallel(lat)} অক্ষাংশে`);

/** How large the Mercator map draws the country, as the end of a sentence. */
const drawnAt = (times: number | null) =>
	times === null
		? 'মানচিত্র এটিকে প্রকৃত আকারে আঁকে।'
		: `মানচিত্র এটিকে প্রকৃত আকারের ${tenths(times)} গুণ আঁকে।`;

/** What the map of a total says. `whole` is the total, as "of" it: "মোট মানুষের". */
const drawn = (whole: string) =>
	`${whole} মধ্যে প্রতিটি স্থানের অংশ যত বড়, মানচিত্রে স্থানটি তত বড় আঁকা হয়।`;

const altogether = (whole: string) => `তালিকার সব স্থানের মোট: ${whole}।`;

const half = (more: boolean) => (more ? 'মোটের অর্ধেকের বেশি' : 'মোটের অর্ধেক');

export const atlas: Messages['atlas'] = {
	common: {
		atlas: 'অ্যাটলাস',
		inAtlas: (page) => `${page} — অ্যাটলাস`,
		countries: 'দেশ',
		riversAndMountains: 'নদী ও পর্বত',
		world: 'বিশ্ব',
		country: 'দেশ',
		territory: 'ভূখণ্ড',
		noData: 'তথ্য নেই',
		clear: 'বেছে নেওয়া স্থানটি সরান',
		selected: (name) => `আপনি ${name} বেছে নিয়েছেন।`,
		sources: 'উৎস ও লাইসেন্স',
		twoFigures: 'দুটি পরিসংখ্যান',
		trueSize: 'প্রকৃত আকার',
		projections: 'অভিক্ষেপ',
		test: (game) => `নিজেকে যাচাই করুন: ${game}`,
		mapWait: 'মানচিত্র আসছে। অপেক্ষা করুন।',
		mapFailed: 'মানচিত্র লোড হয়নি। পৃষ্ঠাটি আবার লোড করুন।'
	},

	loading: {
		figures: 'পরিসংখ্যান আসছে। অপেক্ষা করুন।',
		figuresFailed: 'পরিসংখ্যান লোড হয়নি। পৃষ্ঠাটি আবার লোড করুন।',
		description: 'বিবরণ আসছে। অপেক্ষা করুন।',
		descriptionFailed: 'বিবরণ লোড হয়নি। পৃষ্ঠাটি আবার লোড করুন।',
		capitals: 'রাজধানীগুলো আসছে। অপেক্ষা করুন।',
		capitalsFailed: 'রাজধানীগুলো লোড হয়নি। পৃষ্ঠাটি আবার লোড করুন।',
		water: 'নদী ও সাগরগুলো আসছে। অপেক্ষা করুন।',
		waterFailed: 'নদী ও সাগরগুলো লোড হয়নি। পৃষ্ঠাটি আবার লোড করুন।'
	},

	numbers: {
		ordinal: (n) => nth(n),
		percent: (n) => `${n}%`,
		under: (figure) => under(figure),
		inYear: (figure, y) => `${year(y)} সালে ${figure}`,
		withUnit: (figure, unit) => `${figure} ${unit}`,
		ofTotal: (share) => `মোটের ${share}`,
		yearLabel: (y) => year(y),
		yearsLabel: (from, to) => `${year(from)}–${year(to)}`,
		coords: (lat, lon) =>
			`${tenths(Math.abs(lat))}° ${lat >= 0 ? 'উ.' : 'দ.'} ${tenths(Math.abs(lon))}° ${lon >= 0 ? 'পূ.' : 'প.'}`,
		latitude: (degrees) => parallel(degrees),

		keyUnder: (limit) => under(limit),
		keyRange: (from, to) => `${from} থেকে ${to}`,
		keyOver: (limit) => `${limit} বা তার বেশি`,

		rank: (place, count, joint, among) => {
			const group =
				among === 'countries'
					? `${num(count)}টি দেশের`
					: among === 'places'
						? `${num(count)}টি স্থানের`
						: `${num(count)}টির`;
			return `${group} মধ্যে ${joint ? 'যৌথ ' : ''}${nth(place)}`;
		},
		standout: (end, place, joint) =>
			[joint ? 'যৌথ' : '', place === 1 ? '' : nth(place), end === 'top' ? 'সর্বোচ্চ' : 'সর্বনিম্ন']
				.filter(Boolean)
				.join(' '),
		standoutInWorld: (standout, count) => `${num(count)}টির মধ্যে ${standout}`,
		standoutInContinent: (standout, count, continent) =>
			`${of(continent)} ${num(count)}টির মধ্যে ${standout}`,
		standoutInRegion: (standout, count, region) =>
			`${of(region)} ${num(count)}টির মধ্যে ${standout}`,
		standoutInLand: (standout, count, land) => `${of(land)} ${num(count)}টির মধ্যে ${standout}`,

		middle: (figure) => `মাঝের পরিসংখ্যান: ${figure}।`,
		middleHalves: (figure) => `মাঝের পরিসংখ্যান: ${figure}। অর্ধেক স্থান এর ওপরে আর অর্ধেক এর নিচে।`,

		onlyHolder: (name, whole) => `তালিকায় শুধু ${name} আছে। এর মোট: ${whole}।`,
		holderOne: (name, more, whole) => `শুধু ${of(name)} অংশই ${half(more)}। ${altogether(whole)}`,
		holdersFew: (names, more, whole) =>
			`${of(list(names))} অংশ একসঙ্গে ${half(more)}। ${altogether(whole)}`,
		holdersMany: (count, more, whole) =>
			`শীর্ষ ${num(count)}টি স্থানের অংশ একসঙ্গে ${half(more)}। ${altogether(whole)}`,

		missing: (names) => `${of(list(names))} কোনো পরিসংখ্যান নেই।`,
		noCrop: (count, among) => {
			const noun = among === 'countries' ? 'দেশ' : 'স্থান';
			return count === 1
				? `অন্য ${noun}টির নথিভুক্ত কোনো উৎপাদন নেই। মানচিত্রে সেটি রং করা হয় না।`
				: `অন্য ${num(count)}টি ${of(noun)} নথিভুক্ত কোনো উৎপাদন নেই। মানচিত্রে সেগুলো রং করা হয় না।`;
		},

		yearsOne: (y) => `পরিসংখ্যানগুলো ${year(y)} সালের।`,
		yearsSpan: (from, to) => `পরিসংখ্যানগুলো ${year(from)} থেকে ${year(to)} সালের।`,
		yearsMostLast: (from, to) =>
			`পরিসংখ্যানগুলো ${year(from)} থেকে ${year(to)} সালের। বেশির ভাগ ${year(to)} সালের।`,
		yearsMostFrom: (from, to, most) =>
			`পরিসংখ্যানগুলো ${year(from)} থেকে ${year(to)} সালের। বেশির ভাগ ${year(most)} সালের বা তার পরের।`,
		cardYear: (y) =>
			`বেশির ভাগ পরিসংখ্যান ${year(y)} সালের। অন্য বছরের পরিসংখ্যানের সঙ্গে তার সাল দেখানো হয়।`,
		cardYears: (from, to) =>
			`বেশির ভাগ পরিসংখ্যান ${year(from)} থেকে ${year(to)} সালের। অন্য বছরের পরিসংখ্যানের সঙ্গে তার সাল দেখানো হয়।`
	},

	compass: {
		north: 'উত্তর',
		northEast: 'উত্তর-পূর্ব',
		east: 'পূর্ব',
		southEast: 'দক্ষিণ-পূর্ব',
		south: 'দক্ষিণ',
		southWest: 'দক্ষিণ-পশ্চিম',
		west: 'পশ্চিম',
		northWest: 'উত্তর-পশ্চিম'
	},

	home: {
		title: 'বিশ্ব ঘুরে দেখুন',
		seen: (seen, total) => `${num(total)}টি দেশ ও ভূখণ্ডের মধ্যে ${num(seen)}টি দেখা হয়েছে`,
		heading: 'একটি দেশ বেছে নিন এবং তার সম্পর্কে জানুন',
		intro:
			'এটি শেখার জন্য বিশ্বের একটি মানচিত্র। এতে প্রতিটি মহাদেশের জন্য একটি পাঠ, খেলা এবং পরিসংখ্যানের একটি অ্যাটলাস আছে।',
		find: 'খুঁজুন',
		startHere: 'অথবা এখান থেকে শুরু করুন',
		waterCount: (find, oceans) => `খোঁজার জন্য ${num(find)}টি · ${num(oceans)}টি মহাসাগর`,
		waterHint: 'নাম দেখতে মানচিত্রে একটি নদী, হ্রদ, পর্বতমালা, মরুভূমি বা সাগর বেছে নিন।',
		theOceans: 'মহাসাগর'
	},

	find: {
		placeholder: 'দেশের নাম টাইপ করুন',
		show: 'তালিকা দেখান',
		hide: 'তালিকা লুকান',
		list: 'স্থান',
		none: 'এই নামের কোনো স্থান নেই'
	},

	card: {
		share: (name) => `${name} শেয়ার করুন`,
		capital: 'রাজধানী',
		continent: 'মহাদেশ',
		coast: 'উপকূল',
		landlocked: 'নেই। এটি স্থলবেষ্টিত।',
		status: 'মর্যাদা',
		ownName: 'নিজস্ব নাম',
		about: (name) => `${name} সম্পর্কে`,
		suppliedBy: (source) => `${source} পরিসংখ্যানগুলো সরবরাহ করে।`,
		rankOne: '১ম মানে সর্বোচ্চ।',
		line: 'প্রতিটি পরিসংখ্যানের নিচের রেখা সর্বনিম্ন ও সর্বোচ্চ পরিসংখ্যানের মধ্যে তার অবস্থান দেখায়।',
		neighbours: (count) => `${num(count)}টি প্রতিবেশীর সঙ্গে সীমান্ত`,
		noNeighbours: 'কোনো স্থলসীমান্ত নেই',
		learn: (continent) => `${continent} চিনুন`,
		quiz: (continent) => `${continent} নিয়ে কুইজ শুরু করুন`,
		notInLesson:
			'এই স্থানটি কোনো পাঠে নেই। এর একটি প্রতিবেশী বেছে নিন, অথবা বিশ্বের মানচিত্রে ফিরে যান।',

		standsOut: 'যেসব দিকে আলাদা',
		allFigures: 'এর সব পরিসংখ্যান',
		chooseOne: 'মানচিত্রে দেখতে একটি বেছে নিন',
		similar: 'যেসব স্থানের মিল সবচেয়ে বেশি',
		byRank: 'র‍্যাঙ্ক অনুযায়ী, যেসব পরিসংখ্যান দুটি স্থানেরই আছে'
	},

	unit: {
		all: (many) => `সব ${many}`,
		kind: (kind) => kind,
		capital: () => 'রাজধানী',
		capitalAndCity: 'রাজধানী ও সবচেয়ে বড় শহর',
		city: 'সবচেয়ে বড় শহর',
		joined: (order, count) => `${num(count)}টির মধ্যে ${nth(order)}`,
		languages: 'অন্যান্য ভাষা',
		peak: 'সর্বোচ্চ বিন্দু',
		height: (peak, metres) => `${peak}, ${metres} মি`,
		figuresFrom: (who) => `পরিসংখ্যানের উৎস: ${who}।`,
		rankOne: (count, many) => `${num(count)}টি ${of(many)} মধ্যে ১ম মানে সর্বোচ্চ।`,
		plainMap: 'শুধু মানচিত্র',
		learn: (many) => `এখান থেকে ${many}গুলো চিনুন`,
		quiz: (many) => `${many}গুলো নিয়ে কুইজ শুরু করুন`
	},

	showing: {
		label: 'মানচিত্র দেখায়',
		menu: 'মানচিত্র যা দেখায়',
		places: 'স্থান',
		tools: 'টুল'
	},

	legend: {
		scale: 'হালকা রং মানে কম। গাঢ় রং মানে বেশি।',
		less: 'কম',
		more: 'বেশি',
		notStarted: 'শুরু হয়নি',
		seen: 'দেখা',
		known: 'জানা',
		selected: 'বেছে নেওয়া'
	},

	figure: {
		share: 'এই মানচিত্র শেয়ার করুন',
		anchor: (name) =>
			`আয়তনের তুলনায় ${of(name)} পরিসংখ্যান সবচেয়ে বেশি। এর আকার একই থাকে, আর অন্য স্থানগুলো ছোট হয়ে যায়।`,
		allFigures: 'এর সব পরিসংখ্যান',
		where: 'কোথায়',
		withTerritories: 'ভূখণ্ডসহ',
		inOrder: (count, territories, continent, unit) => {
			const places = `${num(count)}টি ${territories ? 'স্থান' : 'দেশ'} ক্রমানুসারে · ${unit}`;
			return continent === null ? places : `${of(continent)} ${places}`;
		},
		first: (end) => `${end} আগে`,
		ranges: 'প্রতিটি পরিসরে কতটি আছে',
		holders: 'যেসব স্থানে সবচেয়ে বেশি',
		have: (count, total) => `মানচিত্রের ${num(total)}টি স্থানের মধ্যে ${num(count)}টির পরিসংখ্যান আছে।`,
		compare: 'অন্য পরিসংখ্যানের সঙ্গে তুলনা করুন',
		source: 'উৎস',
		allSources: 'সব উৎস ও লাইসেন্স'
	},

	totals: {
		people: {
			name: 'মানুষ',
			resize: 'মানুষ অনুযায়ী আকার বদলান',
			drawn: drawn('মোট মানুষের')
		},
		'city-people': {
			name: 'শহরের মানুষ',
			resize: 'শহরের মানুষ অনুযায়ী আকার বদলান',
			drawn: drawn('শহরে থাকা মোট মানুষের')
		},
		'forest-area': {
			name: 'বনভূমি',
			resize: 'বনভূমি অনুযায়ী আকার বদলান',
			drawn: drawn('মোট বনভূমির')
		},
		'farmland-area': {
			name: 'কৃষিজমি',
			resize: 'কৃষিজমি অনুযায়ী আকার বদলান',
			drawn: drawn('মোট কৃষিজমির')
		},
		'protected-area': {
			name: 'সংরক্ষিত ভূমি',
			resize: 'সংরক্ষিত ভূমি অনুযায়ী আকার বদলান',
			drawn: drawn('মোট সংরক্ষিত ভূমির')
		},
		earnings: {
			name: 'মোট উৎপাদন',
			resize: 'মোট উৎপাদন অনুযায়ী আকার বদলান',
			drawn: drawn('বিশ্বে এক বছরে যা কিছু তৈরি হয়, তার মোট মূল্যের')
		},
		'co2-total': {
			name: 'নির্গত CO₂',
			resize: 'নির্গত CO₂ অনুযায়ী আকার বদলান',
			drawn: drawn('মোট নির্গত CO₂-এর')
		},
		'fish-catch': {
			name: 'মাছ ও সামুদ্রিক খাবার',
			resize: 'মাছ ও সামুদ্রিক খাবার অনুযায়ী আকার বদলান',
			drawn: drawn('ধরা ও চাষ করা মোট মাছের')
		},
		'coffee-crop': {
			name: 'কফি',
			resize: 'কফি অনুযায়ী আকার বদলান',
			drawn: drawn('ফলানো মোট কফির')
		},
		'cocoa-crop': {
			name: 'কোকো',
			resize: 'কোকো অনুযায়ী আকার বদলান',
			drawn: drawn('ফলানো মোট কোকোর')
		},
		'rice-crop': {
			name: 'ধান',
			resize: 'ধান অনুযায়ী আকার বদলান',
			drawn: drawn('ফলানো মোট ধানের')
		},
		'wheat-crop': {
			name: 'গম',
			resize: 'গম অনুযায়ী আকার বদলান',
			drawn: drawn('ফলানো মোট গমের')
		},
		'banana-crop': {
			name: 'কলা',
			resize: 'কলা অনুযায়ী আকার বদলান',
			drawn: drawn('ফলানো মোট কলার')
		},
		'sugar-cane-crop': {
			name: 'আখ',
			resize: 'আখ অনুযায়ী আকার বদলান',
			drawn: drawn('ফলানো মোট আখের')
		},
		'palm-oil-crop': {
			name: 'পাম তেল',
			resize: 'পাম তেল অনুযায়ী আকার বদলান',
			drawn: drawn('তৈরি করা মোট পাম তেলের')
		}
	},

	compare: {
		heading: 'দুটি পরিসংখ্যানের তুলনা করুন',
		intro:
			'প্রতিটি দেশ একটি বিন্দু। বাঁ থেকে ডানের জন্য একটি এবং নিচ থেকে ওপরের জন্য একটি পরিসংখ্যান বেছে নিন। তারপর দেখুন, যেসব দেশে একটি বেশি, সেখানে অন্যটিও বেশি কি না।',
		up: 'নিচ থেকে ওপরে',
		across: 'বাঁ থেকে ডানে',
		swap: 'পরিসংখ্যান দুটি অদলবদল করুন',
		chart: (up, across, pattern) => `দুটি পরিসংখ্যানের তুলনা: ${up} ও ${across}। ${pattern}`,
		highlight: 'একটি মহাদেশ চিহ্নিত করুন',
		shows: (count, continent) =>
			continent === null
				? `${num(count)}টি দেশ যা দেখায়`
				: `${of(continent)} ${num(count)}টি দেশ যা দেখায়`,
		caution: 'এটি একটি প্রবণতা, কারণ নয়। অন্য কিছু দুটি পরিসংখ্যানই বদলে দিতে পারে।',

		tooFew: 'দুটি পরিসংখ্যানই আছে, এমন স্থান খুব কম। তাই কোনো প্রবণতা দেখা যায় না।',
		same: 'এই সব স্থানে একটি পরিসংখ্যান একই। তাই কোনো প্রবণতা নেই।',
		little: 'একটি বেশি হলে অন্যটি সম্পর্কে তেমন কিছু বোঝা যায় না।',
		more: (often) =>
			often === 3
				? 'যেসব স্থানে একটি বেশি, সেখানে অন্যটিও প্রায় সব সময় বেশি।'
				: often === 2
					? 'যেসব স্থানে একটি বেশি, সেখানে অন্যটিও সাধারণত বেশি।'
					: 'যেসব স্থানে একটি বেশি, সেখানে অন্যটিও অর্ধেকের বেশি ক্ষেত্রে বেশি।',
		less: (often) =>
			often === 3
				? 'যেসব স্থানে একটি বেশি, সেখানে অন্যটি প্রায় সব সময় কম।'
				: often === 2
					? 'যেসব স্থানে একটি বেশি, সেখানে অন্যটি সাধারণত কম।'
					: 'যেসব স্থানে একটি বেশি, সেখানে অন্যটি অর্ধেকের বেশি ক্ষেত্রে কম।',

		linesBoth: (times) =>
			`দুই দিকেই প্রতিটি রেখার মান আগের রেখার ${times === 100 ? 'একশ' : 'দশ'} গুণ।`,
		linesAcross: (times) =>
			`বাঁ থেকে ডানে প্রতিটি রেখার মান আগের রেখার ${times === 100 ? 'একশ' : 'দশ'} গুণ।`,
		linesUp: (times) =>
			`নিচ থেকে ওপরে প্রতিটি রেখার মান আগের রেখার ${times === 100 ? 'একশ' : 'দশ'} গুণ।`,
		hidden: (count) =>
			`${num(count)}টি দেশ দেখানো হয়নি, কারণ ${count === 1 ? 'তার' : 'সেগুলোর'} একটি পরিসংখ্যান শূন্য।`,
		sentences: (sentences) => sentences.join(' ')
	},

	trueSize: {
		heading: 'এর প্রকৃত আকার কত?',
		intro:
			'এই মানচিত্রে মার্কেটর অভিক্ষেপ ব্যবহার করা হয়েছে। এই অভিক্ষেপ ছোট এলাকার আকৃতি সঠিক রাখে। কিন্তু ভূমি নিরক্ষরেখা থেকে যত দূরে, অভিক্ষেপটি তাকে তত বেশি প্রসারিত করে। ৬০° অক্ষাংশে এটি ভূমিকে প্রকৃত আকারের ৪ গুণ আঁকে। একটি দেশ বেছে নিন। তারপর সেটি উত্তরে বা দক্ষিণে টেনে নিন এবং দেখুন, তার আকার কীভাবে বদলায়।',
		area: (area) => `এর প্রকৃত আয়তন ${area}। নতুন অবস্থানে তা বদলায় না।`,
		atHome: (lat, times) => `নিজের প্রকৃত অবস্থানে, ${at(lat)}, ${drawnAt(times)}`,
		moved: (lat, times) => `${at(lat)} ${drawnAt(times)}`,
		note: 'এই মাপ দেশটির মাঝখানের জন্য। মানচিত্র তার দূরের প্রান্তগুলো আরও বেশি প্রসারিত করে।',
		toEquator: 'নিরক্ষরেখায় সরান',
		back: 'আগের অবস্থানে ফেরান',
		orChoose: 'অথবা মানচিত্রে একটি দেশ বেছে নিন।',
		map: 'মার্কেটর অভিক্ষেপে বিশ্বের মানচিত্র। একটি দেশ বেছে নিন।',
		piece: (name) => `${name}। এটি অন্য অক্ষাংশে টেনে নিন, অথবা এটি সরাতে কিবোর্ডের তীরচিহ্ন চাপুন।`,
		equator: 'নিরক্ষরেখা'
	},

	projections: {
		heading: 'সমতল মানচিত্রে গোল পৃথিবী',
		intro:
			'কোনো অংশ প্রসারিত না করে গোল পৃথিবীকে সমতল করা যায় না। প্রতিটি অভিক্ষেপ কিছু জিনিস সঠিক রাখে এবং অন্য কিছু জিনিস বদলে দেয়। প্রতিটি অভিক্ষেপ বেছে নিন এবং ভূমি কীভাবে সরে, তা দেখুন।',
		group: 'অভিক্ষেপ',
		keeps: 'সঠিক রাখে:',
		stretches: 'প্রসারিত করে:',
		circles: 'সমান আকারের বৃত্ত',
		circlesNote:
			'প্রতিটি বৃত্ত সমান আয়তনের ভূমি ঢেকে রাখে। মানচিত্র যেখানে ভূমি প্রসারিত করে, সেখানে বৃত্তগুলো বড় হয় বা গোল আকৃতি হারায়।',
		globe: 'গ্লোবে পৃথিবী। গ্লোবটি ঘোরাতে টেনে নিন অথবা কিবোর্ডের তীরচিহ্ন চাপুন।',
		flat: 'সমতল মানচিত্রে বিশ্ব',
		kinds: {
			mercator: {
				name: 'মার্কেটর',
				short: 'জাহাজ চালানোর জন্য',
				keeps:
					'এটি কোণ সঠিক রাখে। তাই ছোট এলাকার আকৃতি একই থাকে, আর কম্পাসের একটি দিক ধরে চলা পথ একটি সরলরেখা হয়।',
				stretches:
					'এটি নিরক্ষরেখা থেকে দূরের ভূমি প্রসারিত করে, আর মেরুর কাছের ভূমি আরও বেশি প্রসারিত করে। এটি মেরু দেখাতে পারে না। গ্রিনল্যান্ডকে আফ্রিকার সমান বড় দেখায়, কিন্তু আফ্রিকা ১৪ গুণ বড়।'
			},
			'equal-earth': {
				name: 'ইকুয়াল আর্থ',
				short: 'সব আয়তন সঠিক',
				keeps: 'এটি প্রতিটি স্থানের আয়তন সঠিক রাখে। তাই মানচিত্রের সব অংশে আকারের তুলনা করা যায়।',
				stretches: 'এটি আকৃতি বদলে দেয়। মানচিত্রের প্রান্তের কাছে আকৃতিগুলো বেশি চ্যাপ্টা হয় এবং হেলে যায়।'
			},
			'natural-earth': {
				name: 'ন্যাচারাল আর্থ',
				short: 'এই সাইটের মানচিত্র',
				keeps:
					'এটি কোনো কিছুই পুরোপুরি সঠিক রাখে না। এটি প্রতিটি জিনিস অল্প করে বদলায়, যাতে পুরো বিশ্ব প্রায় সঠিক দেখায়।',
				stretches:
					'এটি আয়তন ও আকৃতি প্রসারিত করে, তবে শুধু অল্প পরিমাণে। মেরুর কাছে এটি সেগুলো আরও বেশি প্রসারিত করে।'
			},
			globe: {
				name: 'গ্লোব',
				short: 'কিছুই প্রসারিত করে না',
				keeps: 'এটি সবকিছু সঠিক রাখে: আয়তন, আকৃতি, দূরত্ব ও দিক। আসল গ্লোবও তা-ই করে।',
				stretches:
					'এটি কিছুই প্রসারিত করে না। কিন্তু এটি একবারে শুধু অর্ধেক বিশ্ব দেখায়, আর প্রান্তগুলো পাশ থেকে দেখা যায়। গ্লোবটি ঘোরাতে টেনে নিন।'
			}
		}
	}
};
