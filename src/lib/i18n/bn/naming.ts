import { num } from '../format.ts';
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

const startsWith = (first: string, letters: number, words: number) =>
	words > 1
		? `নামটি “${first}” দিয়ে শুরু হয়। এতে ${num(words)}টি শব্দে ${num(letters)}টি অক্ষর আছে।`
		: `নামটি “${first}” দিয়ে শুরু হয়। এতে ${num(letters)}টি অক্ষর আছে।`;

/** "আপনি ১০টির মধ্যে ৮টির নাম বলেছেন।" */
const youNamed = (named: number, total: number) =>
	`আপনি ${num(total)}টির মধ্যে ${num(named)}টির নাম বলেছেন।`;

export const naming: Messages['naming'] = {
	kicker: (game, choices) => `${game} · ${choices.join(', ')}`,
	kickerResults: (game, choices) => `${game} · ${choices.join(', ')} · শেষ`,
	summary: (where, choices) => [where, ...choices].join(' · '),
	changeGame: 'খেলা বদলান',
	clock: (minutes, seconds) => `${num(minutes)}:${num(seconds, { minimumIntegerDigits: 2 })}`,

	setup: {
		about:
			'মানচিত্র ভরে না যাওয়া পর্যন্ত প্রতিটি স্থানের নাম টাইপ করুন। মানচিত্রে একটি স্থান বেছে নিন, তারপর তার নাম টাইপ করুন। নিচের বিকল্পগুলো দিয়ে স্থানগুলোর ক্রম, আপনি কী টাইপ করবেন এবং রাউন্ড কীভাবে শেষ হবে, তা বদলানো যায়।',
		start: (n) => `শুরু করুন: ${num(n)}টি স্থান`,
		noPlaces: 'এই বাছাইয়ে কোনো স্থান নেই',

		order: 'স্থানগুলোর ক্রম',
		orders: {
			pick: {
				name: 'আপনি বেছে নেবেন',
				detail: 'মানচিত্রে একটি স্থান বেছে নিন, তারপর তার নাম টাইপ করুন।'
			},
			any: {
				name: 'যেকোনো ক্রম',
				detail: 'যেকোনো ক্রমে নামগুলো টাইপ করুন। আপনি একটি স্থানের নাম টাইপ করলে মানচিত্রে সেটি রঙিন হয়।'
			},
			next: {
				name: 'একবারে একটি',
				detail: 'মানচিত্রে একটি স্থান চিহ্নিত করা হয়, তারপর পরের স্থানটি।'
			},
			chain: {
				name: 'প্রতিবেশী',
				detail: 'আপনি শুধু সম্পূর্ণ স্থানগুলোর প্রতিবেশীদের বেছে নিতে পারেন। দ্বীপগুলো সবার শেষে।'
			},
			flag: {
				name: 'পতাকা দেখে',
				detail: 'খেলাটি একটি পতাকা দেখায়। আপনি তার স্থানের নাম বললে মানচিত্রে সেটি রঙিন হয়।'
			}
		},

		what: 'কী টাইপ করবেন',
		whats: {
			country: { name: 'নাম', detail: 'প্রতিটি স্থানের নাম টাইপ করুন।' },
			capital: { name: 'রাজধানী', detail: 'প্রতিটি স্থানের রাজধানীর নাম টাইপ করুন।' }
		},

		which: 'কতগুলো',
		all: 'সবগুলো',
		allDetail: (n) => `${num(n)}টি স্থান`,
		missed: 'গত রাউন্ডে বাদ পড়া',
		missedDetail: (n) =>
			`এখানকার ${num(n)}টি স্থান, গত রাউন্ডে প্রথম চেষ্টায় আপনি যেগুলোর নাম বলতে পারেননি।`,
		missedNone: 'এখানে বাদ পড়া কোনো স্থান নেই।',

		typing: 'কীভাবে টাইপ করবেন',
		typings: {
			list: {
				name: 'তালিকাসহ',
				detail: 'আপনার টাইপ করা অক্ষরের সঙ্গে যেসব নাম মেলে, সেগুলোর তালিকা থেকে বেছে নিন।'
			},
			free: {
				name: 'তালিকা ছাড়া',
				detail: 'কোনো তালিকা থাকে না। লম্বা নামে ১ বা ২টি অক্ষর সঠিক না হলেও খেলাটি নামটি গ্রহণ করে।'
			}
		},

		ends: 'রাউন্ড কীভাবে শেষ হবে',
		endings: {
			none: {
				name: 'সীমা নেই',
				detail: 'মানচিত্র ভরে না যাওয়া পর্যন্ত অথবা রাউন্ড ছেড়ে না দেওয়া পর্যন্ত খেলুন।'
			},
			clock: {
				name: 'সময়সীমাসহ',
				detail: (time, n) => `এই ${num(n)}টি স্থানের জন্য আপনার সময় ${time}।`
			},
			lives: {
				name: (n) => `${num(n)}টি জীবন`,
				detail: (n) => `${num(n)}টি নাম সঠিক না হলে রাউন্ড শেষ হয়।`,
				notWithAnyOrder: (order) => `“${order}” বেছে নিলে এটি পাওয়া যায় না।`
			}
		}
	},

	play: {
		quit: 'ছেড়ে দিন',

		everyCountry: 'প্রতিটি দেশের নাম বলুন',
		everyPlace: 'প্রতিটি স্থানের নাম বলুন',
		everyCapital: 'প্রতিটি রাজধানীর নাম বলুন',
		choosePlace: 'একটি স্থান বেছে নিন, তারপর তার নাম টাইপ করুন।',
		whichCountry: 'এটি কোন দেশ?',
		whichPlace: 'এটি কোন স্থান?',
		capitalOf: (place) => `${of(place)} রাজধানী কী?`,
		flagCountry: 'এটি কোন দেশের পতাকা?',
		flagPlace: 'এটি কোন স্থানের পতাকা?',
		flagCapital: 'এই পতাকা যে স্থানের, তার রাজধানী কী?',
		flagAlt: 'যে পতাকাটি চিনতে হবে',

		anyOrder: 'যেকোনো ক্রমে নামগুলো টাইপ করুন। আপনি একটি স্থানের নাম টাইপ করলে মানচিত্রে সেটি রঙিন হয়।',
		neighboursOpen: (n) =>
			n === 1
				? `আপনি ${num(n)}টি স্থান বেছে নিতে পারেন। এটি একটি সম্পূর্ণ স্থানের প্রতিবেশী।`
				: `আপনি ${num(n)}টি স্থান থেকে বেছে নিতে পারেন। এগুলো সম্পূর্ণ স্থানগুলোর প্রতিবেশী।`,
		placesRemain: (n) =>
			n === 1 ? `${num(n)}টি স্থান বাকি।` : `${num(n)}টি স্থান বাকি। যেকোনো স্থান দিয়ে শুরু করুন।`,

		typeCountry: 'দেশের নাম টাইপ করুন',
		typePlace: 'স্থানের নাম টাইপ করুন',
		typeCapital: 'রাজধানীর নাম টাইপ করুন',

		correct: (name) => `সঠিক। এটি ${name}।`,
		correctCapital: (capital, place) => `সঠিক। ${of(place)} রাজধানী ${capital}।`,
		notCorrect: (given) => `${given} সঠিক নয়। আবার চেষ্টা করুন।`,
		notCorrectTyped: (typed) => `“${typed}” সঠিক নয়। আবার চেষ্টা করুন।`,
		answerIs: (name) => `এটি ${name}।`,
		capitalIs: (capital, place) => `${of(place)} রাজধানী ${capital}।`,
		alreadyDone: (name) => `${name} আগেই সম্পূর্ণ হয়েছে।`,
		capitalAlreadyDone: (capital, place) => `${of(place)} রাজধানী ${capital} আগেই সম্পূর্ণ হয়েছে।`,
		notInRound: (typed) => `“${typed}” এই রাউন্ডের কোনো নাম নয়।`,

		firstLetter: 'প্রথম অক্ষর দেখান',
		showAnswer: 'উত্তর দেখান',

		named: (n, total) => `${num(total)}টির মধ্যে ${num(n)}টির নাম বলা হয়েছে`,
		shown: (n) => `${num(n)}টি দেখানো হয়েছে`,
		timeLeft: (time) => `${time} বাকি`,
		livesLeft: (n) => `${num(n)}টি জীবন বাকি`
	},

	hints: {
		shown: startsWith,
		heard: (first, letters, words) => `ইঙ্গিত। ${startsWith(first, letters, words)}`
	},

	map: {
		capitals: 'রাজধানী',
		places: 'স্থান',
		shown: 'দেখানো হয়েছে',
		withHelp: 'সাহায্য নিয়ে',
		named: 'নাম বলা হয়েছে',
		chosen: 'বেছে নেওয়া'
	},

	results: {
		titles: {
			perfect: 'নিখুঁত রাউন্ড',
			complete: 'মানচিত্র সম্পূর্ণ',
			quit: 'রাউন্ড থামানো হয়েছে',
			time: 'আর সময় নেই',
			lives: 'আর কোনো জীবন নেই'
		},
		heard: {
			perfect: (named, total) => `নিখুঁত রাউন্ড। ${youNamed(named, total)}`,
			complete: (named, total) => `মানচিত্র সম্পূর্ণ। ${youNamed(named, total)}`,
			quit: (named, total) => `রাউন্ড থামানো হয়েছে। ${youNamed(named, total)}`,
			time: (named, total) => `আর সময় নেই। ${youNamed(named, total)}`,
			lives: (named, total) => `আর কোনো জীবন নেই। ${youNamed(named, total)}`
		},
		ring: 'নাম বলা হয়েছে',
		firstTry: 'প্রথম চেষ্টায়',
		outOf: (n, total) => `${num(total)}টির মধ্যে ${num(n)}টি`,
		time: 'সময়',
		notNamed: (n) => `নাম বলা হয়নি: ${num(n)}`,
		outlined: (n) =>
			n === 1
				? 'মানচিত্রে এর রূপরেখা দেখানো হয়েছে। নাম দেখতে রূপরেখার ওপর পয়েন্টার রাখুন।'
				: 'মানচিত্রে এগুলোর রূপরেখা দেখানো হয়েছে। নাম দেখতে একটি রূপরেখার ওপর পয়েন্টার রাখুন।',
		helped: (n) => `ইঙ্গিত নিয়ে, সঠিক নয় এমন নামের পরে, অথবা দেখানো হয়েছে: ${num(n)}`,
		capitalAndPlace: (capital, place) => `${capital}, ${place}`,
		playMissed: (n) => `বাদ পড়া ${num(n)}টি খেলুন`,
		playAgain: 'আবার খেলুন'
	},

	landAndWater: {
		about:
			'নাম দেখে মানচিত্রে একটি ভৌগোলিক উপাদান খুঁজুন, অথবা চিহ্নিত উপাদানটির নাম বলুন। আপনি প্রতিটি ভৌগোলিক উপাদানের নাম টাইপও করতে পারেন। মানচিত্রে একই ধরনের অন্য উপাদানও দেখানো হয়, তাই আপনি কাছের নদীগুলোর মধ্য থেকে সঠিক নদীটি বেছে নেবেন।',
		startFeatures: (n) => `শুরু করুন: ${num(n)}টি ভৌগোলিক উপাদান`,
		startQuestions: (n) => `শুরু করুন: ${num(n)}টি প্রশ্ন`,

		where: 'কোথায়',
		everywhere: 'সারা বিশ্ব',
		what: 'কী',
		everything: 'সবকিছু',
		features: (n) => `${num(n)}টি ভৌগোলিক উপাদান`,
		noFeatures: 'এখানে কোনো ভৌগোলিক উপাদান নেই',
		howMany: 'কতগুলো প্রশ্ন',

		mode: 'কীভাবে উত্তর দেবেন',
		modes: {
			find: {
				name: 'খুঁজুন',
				detail: 'খেলাটি একটি ভৌগোলিক উপাদানের নাম দেয়। মানচিত্রে সেটি বেছে নিন।'
			},
			name: {
				name: 'নাম বলুন',
				detail: 'মানচিত্রে একটি ভৌগোলিক উপাদান চিহ্নিত করা হয়। তার নাম বেছে নিন।'
			},
			all: {
				name: 'সব নাম বলুন',
				detail:
					'একটি ভৌগোলিক উপাদান বেছে নিন, তারপর তার নাম টাইপ করুন। প্রতিটির নাম না বসা পর্যন্ত চালিয়ে যান।'
			}
		},

		question: (n, total, choices) =>
			`${num(total)}টির মধ্যে ${num(n)} নম্বর প্রশ্ন · ${choices.join(', ')}`,
		findHeading: (name) => `${name} কোথায়?`,
		findLead: (kind) =>
			`মানচিত্রে এটি বেছে নিন। কিবোর্ডে সরতে Tab চাপুন এবং বেছে নিতে Enter চাপুন। এটি একটি ${kind}।`,
		nameHeading: (kind) => `কোন ${kind} চিহ্নিত?`,
		whichKind: (kind) => `এটি কোন ${kind}?`,
		chooseFeature: 'একটি ভৌগোলিক উপাদান বেছে নিন, তারপর তার নাম টাইপ করুন।',
		featuresRemain: (n) =>
			n === 1
				? `${num(n)}টি ভৌগোলিক উপাদান বাকি।`
				: `${num(n)}টি ভৌগোলিক উপাদান বাকি। যেকোনো একটি দিয়ে শুরু করুন।`,
		typeName: 'এর নাম টাইপ করুন',

		findNotCorrect: (chosen) => `সঠিক নয়। এটি ${chosen}। আবার চেষ্টা করুন।`,
		findShown: (chosen, target) =>
			`সঠিক নয়। এটি ${chosen}। এখন মানচিত্রে ${target} চিহ্নিত করা হয়েছে।`,

		highlighted: (n) =>
			n === 1 ? 'মানচিত্রে এটি চিহ্নিত করা হয়েছে।' : 'মানচিত্রে এগুলো চিহ্নিত করা হয়েছে।',
		highlightedAndNamed: (n) =>
			n === 1
				? 'মানচিত্রে এটি চিহ্নিত করা হয়েছে এবং এর নাম দেখানো হয়েছে।'
				: 'মানচিত্রে এগুলো চিহ্নিত করা হয়েছে এবং এগুলোর নাম দেখানো হয়েছে।',

		preparing: 'সাইটটি আজকের খেলা তৈরি করছে।'
	}
};
