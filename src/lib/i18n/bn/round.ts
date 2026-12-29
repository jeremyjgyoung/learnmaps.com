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

/** A score, written the same way everywhere: "৫টির মধ্যে ৩টি". */
const outOf = (right: number, total: number) => `${num(total)}টির মধ্যে ${num(right)}টি`;

/** "৫টির মধ্যে ৩টি প্রথম চেষ্টায় সঠিক" */
const firstTry = (right: number, total: number) => `${outOf(right, total)} প্রথম চেষ্টায় সঠিক`;

/** A score and a time, after the word "score": "৫টির মধ্যে ৪টি, সময় ০:৫২". */
const scoreIn = (right: number, total: number, time: string) =>
	`${outOf(right, total)}, সময় ${time}`;

const streakIs = (days: number) => `আপনার ধারা ${num(days)} দিনের।`;

const games = (n: number) => `${num(n)}টি খেলা`;

const countries = (n: number) => `${num(n)}টি দেশ`;

/** The noun for what Review asks about. */
const nouns = { place: 'স্থান', capital: 'রাজধানী', flag: 'পতাকা' };

const counted = {
	place: (n: number) => `${num(n)}টি ${nouns.place}`,
	capital: (n: number) => `${num(n)}টি ${nouns.capital}`,
	flag: (n: number) => `${num(n)}টি ${nouns.flag}`
};

type Due = readonly { skill: keyof typeof counted; n: number }[];

const dueList = (due: Due) => list(due.map((d) => counted[d.skill](d.n)));

const withOutline = (feedback: string, outline: boolean) =>
	outline ? `${feedback} যে রূপরেখা স্পন্দিত হচ্ছে, সেটি খুঁজুন।` : feedback;

export const round: Messages['round'] = {
	settingUp: 'আপনার রাউন্ড তৈরি হচ্ছে…',

	score: {
		firstTry,
		ring: (value, total) => `${num(value)}/${num(total)}`,
		ringCaption: 'প্রথম চেষ্টা',
		// The caption comes first: it is right there for every word another page gives.
		ringLabel: (value, total, caption) => `${caption}: ${outOf(value, total)}`
	},

	play: {
		seeResults: 'ফলাফল দেখুন',
		next: 'পরেরটি',
		progress: (answered, total, right) =>
			`${num(total)}টি প্রশ্নের মধ্যে ${num(answered)}টির উত্তর দেওয়া হয়েছে। ${firstTry(right, answered)}।`
	},

	results: {
		complete: 'রাউন্ড শেষ',
		perfect: 'নিখুঁত রাউন্ড',
		accuracy: 'নির্ভুলতা',
		percent: (share) => num(share, { style: 'percent', maximumFractionDigits: 0 }),
		time: 'সময়',
		missed: 'এগুলো আবার দেখুন',
		chose: (names) => `আপনি ${list(names)} বেছে নিয়েছেন।`,
		askedForAnswer: 'আপনি উত্তর দেখতে চেয়েছেন।',
		notFirstTry: 'প্রথম চেষ্টায় সঠিক হয়নি।',
		replayMissed: (n) => `যে ${num(n)}টি সঠিক হয়নি, শুধু ${n === 1 ? 'সেটি' : 'সেগুলো'} আবার খেলুন`,
		again: 'আবার খেলুন'
	},

	setup: {
		games: 'খেলা',
		change: 'রাউন্ড বদলান',
		kept: 'সাইটটি আপনার পছন্দ মনে রাখে।',
		where: 'কোথায়',
		everywhere: 'সারা বিশ্ব',
		places: counted.place,
		whichPlaces: 'কোন স্থানগুলো',
		countriesOnly: 'শুধু দেশ',
		countriesOnlyDetail: 'জাতিসংঘের সদস্য, জাতিসংঘের পর্যবেক্ষক, তাইওয়ান ও কসোভো',
		withTerritories: 'ভূখণ্ডসহ',
		addsSuchAs: (n, examples) => `${num(n)}টি ভূখণ্ড যোগ হয়, যেমন ${list(examples)}।`,
		adds: (n, names) => `${num(n)}টি ভূখণ্ড যোগ হয়: ${list(names)}।`,
		noTerritories: 'এখানে কোনো ভূখণ্ড নেই।',
		length: (n) => num(n),
		all: 'সব',
		detail: (detail) => `: ${detail}`
	},

	after: {
		playLeaderboardRound: 'লিডারবোর্ড রাউন্ড খেলুন',
		countsForLeaderboard: 'আপনার স্কোর লিডারবোর্ডের জন্য ধরা হয়।',
		leaderboardRound: 'লিডারবোর্ড রাউন্ড',
		score: (right, total, time) => `${scoreIn(right, total, time)}।`,
		sendToFriend: 'লিংকটি একজন বন্ধুকে পাঠান। আপনার বন্ধু একই প্রশ্ন পাবেন।',
		challengeFriend: 'বন্ধুকে চ্যালেঞ্জ করুন',
		anotherLeaderboardRound: 'আরেকটি লিডারবোর্ড রাউন্ড খেলুন',
		challenge: 'চ্যালেঞ্জ',
		friendScore: (name, right, total, time) =>
			`${name ? of(name) : 'আপনার বন্ধুর'} স্কোর ${scoreIn(right, total, time)}।`,
		yourScore: (right, total, time) => `আপনার স্কোর ${scoreIn(right, total, time)}।`,
		youWin: 'আপনি জিতেছেন।',
		theyWin: 'এবার আপনার বন্ধু জিতেছেন।',
		tie: 'সমান সমান।',
		sendScoreBack: 'বন্ধুকে আপনার স্কোর পাঠান',
		shareWords: (right, total, game) =>
			`Learn Maps-এ “${game}” খেলায় আমার স্কোর ${outOf(right, total)}। আপনি কি এর চেয়ে ভালো স্কোর করতে পারবেন?`,
		todayKept: 'আপনার আজকের স্কোর লিডারবোর্ডে আছে।',
		bestThisWeek: 'এটি এই সপ্তাহে আপনার সেরা স্কোর।',
		seeLeaderboard: 'লিডারবোর্ড দেখুন',
		firstTryCounts: 'শুধু আপনার আজকের প্রথম চেষ্টা ধরা হয়।',
		notBest: 'এটি এই সপ্তাহে আপনার সেরা স্কোর নয়। আপনার আগের স্কোর লিডারবোর্ডে থাকছে।',
		notSent: 'সাইটটি এই স্কোর লিডারবোর্ডে পাঠাতে পারেনি।',
		signIn: 'লিডারবোর্ডে আপনার স্কোর রাখতে সাইন ইন করুন'
	},

	daily: {
		kicker: (day) => `আজকের খেলা · দিন ${num(day)}`,
		streak: streakIs,
		tomorrow: (game) => `আগামীকালের খেলা “${game}”।`,
		share: 'শেয়ার করুন',
		linkCopied: 'লিংক কপি হয়েছে। যেখানে চান, সেখানে পেস্ট করুন।',
		resultCopied: 'ফলাফল কপি হয়েছে।',
		notCopied: 'এই ব্রাউজার ফলাফল কপি করতে পারে না।',
		done: (right, total, days) => `শেষ। ${firstTry(right, total)}। ${streakIs(days)}`,
		continueStreak: (about, days) => `${about} আপনার ${num(days)} দিনের ধারা চালিয়ে যান।`,
		result: (o) =>
			[
				`Learn Maps · দিন ${num(o.day)} · ${o.game}`,
				`${o.squares} ${firstTry(o.right, o.total)}`,
				`খেলার ধারা: ${num(o.streak)} দিন`
			].join('\n'),
		today: 'আজ',
		todayDone: 'আজ · শেষ'
	},

	share: {
		button: 'শেয়ার করুন',
		copied: 'লিংক কপি হয়েছে।',
		notCopied: 'এই ব্রাউজার লিংক কপি করতে পারে না।',

		cards: {
			site: {
				kicker: (n) => `অ্যাটলাস · পাঠ · ${games(n)}`,
				title: 'মানচিত্রে বিশ্ব চিনুন',
				line: 'প্রতিটি দেশের পতাকা, রাজধানী ও পরিসংখ্যান দেখুন। নিজেকে যাচাই করুন।'
			},
			play: {
				kicker: (n) => `খেলুন · ${games(n)}`,
				title: 'একটি খেলা বেছে নিন',
				line: 'পতাকা, রাজধানী, সীমান্ত ও আকৃতি, আর প্রতিদিন একটি নতুন খেলা।'
			},
			pages: {
				learn: {
					kicker: 'শিখুন',
					title: 'দেশগুলো চিনুন',
					line: 'একবারে একটি মহাদেশ এবং একবারে একটি দেশ চিনুন।'
				},
				review: {
					kicker: 'খেলুন',
					title: 'পুনরালোচনা',
					line: 'যা সঠিক হয়নি, তা না শেখা পর্যন্ত এখানে আবার জিজ্ঞাসা করা হয়।'
				},
				leaderboard: {
					kicker: 'খেলুন',
					title: 'লিডারবোর্ড',
					line: 'আজকের খেলা, সবচেয়ে লম্বা ধারা ও প্রতিটি খেলার সেরা রাউন্ড।'
				},
				compare: {
					kicker: 'অ্যাটলাস',
					title: 'দুটি পরিসংখ্যান',
					line: 'প্রতিটি দেশ একটি বিন্দু। দুটি পরিসংখ্যান তার অবস্থান ঠিক করে।'
				},
				trueSize: {
					kicker: 'অ্যাটলাস',
					title: 'প্রকৃত আকার',
					line: 'একটি দেশ উত্তরে বা দক্ষিণে টেনে নিন। মানচিত্র কত প্রসারিত করে, দেখুন।'
				},
				projections: {
					kicker: 'অ্যাটলাস',
					title: 'অভিক্ষেপ',
					line: 'একই বিশ্ব আঁকার চারটি উপায়, আর কোনটি কী প্রসারিত করে।'
				},
				sources: {
					kicker: 'Learn Maps',
					title: 'উৎস ও লাইসেন্স',
					line: 'মানচিত্র ও পরিসংখ্যানের উৎস।'
				},
				privacy: {
					kicker: 'Learn Maps',
					title: 'গোপনীয়তা',
					line: 'সাইটটি কী রাখে এবং আপনি কীভাবে তা মুছতে পারেন।'
				},
				terms: {
					kicker: 'Learn Maps',
					title: 'শর্তাবলি',
					line: 'সাইটটি ব্যবহারের শর্তাবলি, সহজ ভাষায়।'
				}
			},
			atlasKicker: (group) => `অ্যাটলাস · ${group}`,
			learnKicker: (n) => `শিখুন · ${countries(n)}`,
			learnLine: 'এর দেশগুলো একটি একটি করে দেখুন। তারপর নিজেকে যাচাই করুন।',
			quizKicker: (quiz, n) => `${quiz} · ${countries(n)}`,
			quizLine: 'মানচিত্রে প্রতিটি দেশ খুঁজুন, অথবা চিহ্নিত দেশটির নাম বলুন।',
			gameKicker: (group) => `খেলুন · ${group}`,
			landLearnKicker: (count, many) => `শিখুন · ${num(count)}টি ${many}`,
			landLearnTitle: (many, the) => `${of(the)} ${many}গুলো`,
			landLearnLine: (many) => `${many}গুলো একটি একটি করে দেখুন।`,
			landLine: (tagline) => `${tagline}।`,
			countryKicker: (continent) => `${continent} · দেশ`,
			territoryKicker: (continent) => `${continent} · ভূখণ্ড`,
			placeLine: (capital) =>
				capital
					? `রাজধানী: ${capital}। মানচিত্রে এর পতাকা, প্রতিবেশী ও পরিসংখ্যান আছে।`
					: 'মানচিত্রে এর পতাকা, প্রতিবেশী ও পরিসংখ্যান আছে।',
			scoreKicker: (game) => `${game || 'Learn Maps'} · চ্যালেঞ্জ`,
			// The short form of a score, because the picture has one line for it.
			scoreTitle: (right, total) => `${num(right)}/${num(total)} ছাড়াতে পারবেন?`,
			scoreTitleAt: (right, total, game) =>
				`আপনি কি ${game ? `“${game}” খেলায়` : 'Learn Maps-এ'} ${outOf(right, total)}র চেয়ে ভালো স্কোর করতে পারবেন?`,
			scoreLine: (name, right, total, time) =>
				`${name ? of(name) : 'এক বন্ধুর'} স্কোর ${scoreIn(right, total, time)}। একই প্রশ্নে খেলুন।`,
			scoreLinePlay: (name, right, total, time) =>
				`${name ? of(name) : 'এক বন্ধুর'} স্কোর ${scoreIn(right, total, time)}। একই রাউন্ড খেলুন।`
		}
	},

	review: {
		title: 'পুনরালোচনা',
		count: counted,
		link: (due) => `${dueList(due)} আবার দেখুন`,
		dueToday: (due) => `আজ ${dueList(due)} আবার দেখুন`,
		nothingDue: 'আজ আবার দেখার কিছু নেই',
		loading: 'আজ আবার কী জিজ্ঞাসা করা হবে, তা খোঁজা হচ্ছে…',
		how: (gaps) =>
			'খেলায় যে প্রশ্নের উত্তর প্রথম চেষ্টায় সঠিক হয় না, পুনরালোচনায় তা পরের দিন আবার জিজ্ঞাসা করা হয়। ' +
			`প্রতিবার প্রথম চেষ্টায় সঠিক উত্তর দিলে প্রশ্নটি আরও পরে আসে: ${list(gaps.map((g) => num(g)))} দিন পরে। ` +
			'এরপর সেটি আপনার জানা হয়ে যায়।',
		start: (skill, n, total) =>
			n < total
				? `শুরু করুন: ${num(total)}টি ${of(nouns[skill])} মধ্যে ${num(n)}টি`
				: `শুরু করুন: ${counted[skill](n)}`,
		playGame: 'একটি খেলা খেলুন',
		later: 'পরে আবার জিজ্ঞাসা করা হবে',
		tomorrow: (n) => `আগামীকাল ${num(n)}টি প্রশ্ন`,
		thisWeek: (n) => `এই সপ্তাহে আরও পরে ${num(n)}টি প্রশ্ন`,
		afterThisWeek: (n) => `এই সপ্তাহের পরে ${num(n)}টি প্রশ্ন`,
		doneKicker: 'পুনরালোচনা · শেষ',
		backToPlay: '“খেলুন” পৃষ্ঠায় ফিরে যান',
		progress: (n, total) => `পুনরালোচনা · ${num(total)}টির মধ্যে ${num(n)} নম্বর`,
		quit: 'ছেড়ে দিন',
		find: (name) => `${name} খুঁজুন`,
		findHow: (one) => `মানচিত্রে ${one}টি বেছে নিন। কিবোর্ডে সরতে Tab চাপুন এবং বেছে নিতে Enter চাপুন।`,
		capitalOf: (name) => `${of(name)} রাজধানী কী?`,
		whoseFlag: 'এটি কার পতাকা?',
		flagAlt: 'যে পতাকাটি চিনতে হবে',
		whichHighlighted: (one) => `কোন ${one} চিহ্নিত?`,

		feedback: {
			capital: (city, name) => `সঠিক। ${of(name)} রাজধানী ${city}।`,
			flag: (name) => `সঠিক। এটি ${of(name)} পতাকা।`,
			placeWithCapital: (name, capital) => `সঠিক। এটি ${name}। রাজধানী: ${capital}।`,
			place: (name) => `সঠিক। এটি ${name}।`,
			notThat: (name) => `${name} সঠিক নয়। আবার চেষ্টা করুন।`,
			close: (chosen, target, outline) =>
				withOutline(`কাছাকাছি। এটি ${chosen}, ${of(target)} প্রতিবেশী।`, outline),
			notCorrect: (chosen, outline) => withOutline(`সঠিক নয়। এটি ${chosen}।`, outline)
		}
	},

	playPage: {
		title: 'খেলুন',
		games,
		leaderboard: 'লিডারবোর্ড',
		heading: 'একটি খেলা বেছে নিন',
		again: 'আবার খেলুন',
		land: (count, many, n) => `${num(count)}টি ${many} · ${games(n)}`
	},

	motion: {
		label: 'নড়াচড়া',
		levels: { smooth: 'মসৃণ', slow: 'খুব ধীর', off: 'বন্ধ' }
	},

	picker: {
		world: 'বিশ্ব',
		seen: (seen, total) => `${outOf(seen, total)} দেখা হয়েছে`,
		topSeen: (top, seen, total) => `শীর্ষ ${num(top)}টি · ${outOf(seen, total)} দেখা হয়েছে`
	},

	related: {
		heading: 'একটি খেলায় চেষ্টা করুন'
	}
};
