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

/** A year in Bengali digits, with no mark between the thousands. */
const year = (y: number) => num(y, { useGrouping: false });

const WORLD = 'বিশ্ব';

/** The countries a position is counted among: "আফ্রিকার ৫৪টির মধ্যে", "বিশ্বের ১৯৫টির মধ্যে". */
const among = (count: number, continent: string | null) =>
	`${of(continent ?? WORLD)} ${num(count)}টির মধ্যে`;

/** Which item of a lesson shows: "৫৪টির মধ্যে ৩ নম্বর". */
const numberOf = (n: number, total: number) => `${num(total)}টির মধ্যে ${num(n)} নম্বর`;

/** How many items the visitor saw: "৫৪টির মধ্যে ১২টি দেখা হয়েছে". */
const seenOf = (seen: number, total: number) => `${num(total)}টির মধ্যে ${num(seen)}টি দেখা হয়েছে`;

export const learn: Messages['learn'] = {
	common: {
		title: 'শিখুন',
		noScores: 'শিখুন · এখানে কোনো স্কোর নেই',
		back: '‹ আগেরটি',
		next: 'পরেরটি ›',
		finish: 'শেষ করুন ›',
		anotherLesson: 'আরেকটি পাঠ',
		backToLearn: '‹ শিখুন',
		lastLesson: 'আপনার সর্বশেষ পাঠ',
		continueWith: (name) => `চালিয়ে যান: ${name}`,
		seen: seenOf,
		seenChoose: (seen, total) => `${seenOf(seen, total)} · যেটিতে যেতে চান, সেটি বেছে নিন`,
		capital: 'রাজধানী',
		neighbours: 'প্রতিবেশী',
		neighbourList: (names) => list(names),
		more: (name) => `${name} সম্পর্কে আরও ›`
	},

	topics: {
		places: {
			name: 'স্থান',
			about: 'প্রতিটি দেশের অবস্থান, রাজধানী ও প্রতিবেশীদের নাম শিখুন।'
		},
		population: {
			name: 'জনসংখ্যা',
			about: 'প্রতিটি দেশে কত মানুষ থাকে এবং তার জনঘনত্ব কত, তা শিখুন।'
		},
		size: {
			name: 'আকার',
			about: 'প্রতিটি দেশ কত বড় এবং তার ভূমির কত অংশ বনভূমি বা কৃষিজমি, তা শিখুন।'
		},
		income: {
			name: 'মাথাপিছু উৎপাদন',
			about:
				'প্রতিটি দেশ যা কিছু তৈরি করে, মাথাপিছু তার মূল্য কত, তা শিখুন। সেখানকার মানুষ কত বছর বাঁচে এবং কত বছর স্কুলে যায়, তা-ও শিখুন।'
		},
		climate: {
			name: 'জলবায়ু',
			about: 'এক বছরে প্রতিটি দেশ কত গরম ছিল এবং সেখানে কত বৃষ্টি ও তুষার পড়েছে, তা শিখুন।'
		}
	},

	theWorld: WORLD,

	standing: {
		highest: (count, continent) => `${among(count, continent)} সর্বোচ্চ`,
		jointHighest: (count, continent) => `${among(count, continent)} যৌথ সর্বোচ্চ`,
		lowest: (count, continent) => `${among(count, continent)} সর্বনিম্ন`,
		nth: (place, count, continent) => `${among(count, continent)} ${nth(place)} সর্বোচ্চ`,
		jointNth: (place, count, continent) => `${among(count, continent)} যৌথ ${nth(place)} সর্বোচ্চ`
	},

	index: {
		heading: 'আপনি কী শিখতে চান?',
		topic: 'বিষয়',
		oneAtATime: 'পাঠে একবারে একটি দেশ দেখানো হয়।',
		inOrder: 'পাঠে দেশগুলো ক্রমানুসারে দেখানো হয়। সর্বোচ্চ পরিসংখ্যান সবার আগে থাকে।',
		whichContinent: 'কোন মহাদেশ?',
		worldOrContinent: 'বিশ্ব, অথবা একটি মহাদেশ',
		lands: 'একটি দেশ বিস্তারিত',
		landProgress: (tagline, seen, total) => `${tagline} · ${seenOf(seen, total)}`
	},

	lesson: {
		title: (continent) => `${continent} চিনুন`,
		at: (continent, n, total) => `${continent} চিনুন · ${numberOf(n, total)}`,
		done: (continent) => `${continent} চিনুন · শেষ`,
		sawAll: (n) => `আপনি ${num(n)}টি স্থানের সবগুলো দেখেছেন`,
		doneAbout: (continent) =>
			`পাঠে ${of(continent)} প্রতিটি স্থান দেখানো হয়েছে: তার অবস্থান, রাজধানী ও প্রতিবেশী। কতটা মনে আছে, তা দেখতে একটি খেলা খেলুন।`,
		status: 'মর্যাদা',
		ownName: 'নিজস্ব নাম',
		noLandBorders: 'কোনো স্থলসীমান্ত নেই',
		listLabel: (continent) => `${of(continent)} স্থানগুলো`,
		quiz: (continent) => `${continent} নিয়ে কুইজ শুরু করুন`
	},

	topic: {
		title: (topic, where) => `${topic}: ${where}`,
		kicker: (where, topic) => `${where} · ${topic}`,
		kickerAt: (where, topic, n, total) => `${where} · ${topic} · ${numberOf(n, total)}`,
		kickerDone: (where, topic) => `${where} · ${topic} · শেষ`,
		sawAll: (n) => `আপনি ${num(n)}টি দেশের সবগুলো দেখেছেন`,
		sawTop: (n) => `আপনি শীর্ষ ${num(n)}টি দেশ দেখেছেন`,
		summary: (figure, continent, most) => `${figure}: ${continent ?? WORLD}। ${most} আগে।`,
		regionOrder: (region, most) => `${region} · ${most} আগে`,
		rankInWorld: (place, count) => `বিশ্বের ${num(count)}টি দেশের মধ্যে ${nth(place)}`,
		rankInContinent: (place, count, continent) => `${among(count, continent)} ${nth(place)}`,
		rankInBoth: (place, count, continent, worldPlace, worldCount) =>
			`${among(count, continent)} ${nth(place)} · ${among(worldCount, null)} ${nth(worldPlace)}`,
		shareOf: (continent) => `${of(continent ?? WORLD)} মোটের অংশ`,
		listLabel: (topic, continent) => `${topic}: ${continent ?? WORLD}, ক্রমানুসারে`,
		figuresFor: (y) => `পরিসংখ্যানগুলো ${year(y)} সালের।`,
		atlasLink: 'অ্যাটলাসে সব স্থান ও উৎস দেখুন'
	},

	continueCard: {
		kicker: 'শেখা চালিয়ে যান',
		figure: (topic, continent) => `${topic}: ${continent ?? WORLD}`,
		continueFigure: (topic, continent) => `চালিয়ে যান: ${topic}, ${continent ?? WORLD}`,
		newHere: 'আপনি কি এই সাইটে নতুন?',
		learnContinent: 'একটি মহাদেশ চিনুন',
		aboutLesson: 'পাঠে দেশগুলো একটি একটি করে দেখানো হয়। কোনো স্কোর নেই।'
	},

	land: {
		title: (the, count, many) => `${the}: ${num(count)}টি ${many}`,
		heading: (the) => the,
		chosen: (name) => `আপনি ${name} বেছে নিয়েছেন।`,
		seen: (seen, count, many) => `${num(count)}টি ${of(many)} মধ্যে ${num(seen)}টি দেখা হয়েছে`,
		intro: (tagline, one) =>
			`${tagline}। মানচিত্রে যেকোনো ${one} বেছে নিন। আপনি পাঠ শুরু করতে বা একটি খেলা খেলতেও পারেন।`,
		learnUnits: (count, many) => `${num(count)}টি ${many} চিনুন`,
		lessonWithCapitals: (one) =>
			`পাঠে একবারে একটি ${one} দেখানো হয়: তার অবস্থান, রাজধানী ও প্রতিবেশী।`,
		lessonNoCapitals: (one) => `পাঠে একবারে একটি ${one} দেখানো হয়: তার অবস্থান ও প্রতিবেশী।`,
		byRegion: (many, label) => `${label} অনুযায়ী ${many}`,
		figures: (many) => `${of(`${many}গুলো`)} পরিসংখ্যান`,
		chooseFigure: 'মানচিত্র রং করতে একটি বেছে নিন',
		onTheMap: (unit) => `মানচিত্রে · ${unit}`,
		plainMap: 'শুধু মানচিত্র',
		games: 'খেলা'
	},

	landLesson: {
		backTo: (name) => `‹ ${name}`,
		at: (many, n, total) => `${many}গুলো চিনুন · ${numberOf(n, total)}`,
		done: (many) => `${many}গুলো চিনুন · শেষ`,
		sawAll: (n, many) => `আপনি ${num(n)}টি ${of(many)} সবগুলো দেখেছেন`,
		doneAbout: (many) =>
			`আপনি ${of(`${many}গুলো`)} পাঠ শেষ করেছেন। কতটা মনে আছে, তা দেখতে একটি খেলা খেলুন।`,
		backToLand: (the) => `${within(the)} ফিরে যান`,
		largestCity: 'সবচেয়ে বড় শহর',
		cityIsCapital: (city) => `${city}, এটি রাজধানীও`,
		type: 'ধরন',
		languages: 'ভাষা',
		joinedIn: (y) => `${year(y)} সালে`,
		joinedInOrder: (y, order, count) => `${year(y)} সালে, ${num(count)}টির মধ্যে ${nth(order)}`,
		noNeighbour: (one) => `আর কোনো ${one} নেই`,
		listLabel: (many) => `${many}গুলো`,
		quizUnits: (many) => `${many}গুলো নিয়ে কুইজ শুরু করুন`,
		quizCapitals: () => 'রাজধানী নিয়ে কুইজ শুরু করুন'
	},

	scope: {
		all: (count) => `সব ${num(count)}টি`,
		every: (one) => `প্রতিটি ${one}`,
		count: (n, one, many) => `${num(n)}টি ${n === 1 ? one : many}`,
		allNamed: (count, many) => `সব ${num(count)}টি ${many}`
	},

	map: {
		world: 'বিশ্বের মানচিত্র',
		country: 'দেশ'
	}
};
