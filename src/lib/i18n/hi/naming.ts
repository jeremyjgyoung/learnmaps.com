import { num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

/** Feminine kinds of feature: "कौन-सी नदी", but "कौन-सा सागर". */
const which = (kind: string) => (/नदी|झील|पर्वतमाला/.test(kind) ? 'कौन-सी' : 'कौन-सा');

/** "10 में से 1 का नाम बताया", "10 में से 8 के नाम बताए" */
const namedOf = (n: number, total: number) =>
	`${num(total)} में से ${num(n)} ${n === 1 ? 'का नाम बताया' : 'के नाम बताए'}`;

const startsWith = (first: string, letters: number, words: number) => {
	const size = plural(letters, {
		one: `${num(letters)} अक्षर है`,
		other: `${num(letters)} अक्षर हैं`
	});
	return words > 1
		? `नाम “${first}” से शुरू होता है। इसके ${num(words)} शब्दों में कुल ${size}।`
		: `नाम “${first}” से शुरू होता है। इसमें ${size}।`;
};

export const naming: Messages['naming'] = {
	kicker: (game, choices) => `${game} · ${choices.join(', ')}`,
	kickerResults: (game, choices) => `${game} · ${choices.join(', ')} · पूरा`,
	summary: (where, choices) => [where, ...choices].join(' · '),
	changeGame: 'खेल बदलें',
	clock: (minutes, seconds) => `${num(minutes)}:${num(seconds, { minimumIntegerDigits: 2 })}`,

	setup: {
		about:
			'हर स्थान का नाम टाइप करें, जब तक नक्शा भर न जाए। नक्शे पर कोई स्थान चुनें, फिर उसका नाम टाइप करें। नीचे के विकल्पों से ये बातें बदलती हैं: स्थानों का क्रम, क्या टाइप करना है और राउंड कब खत्म होता है।',
		start: (n) => `शुरू करें: ${num(n)} स्थान`,
		noPlaces: 'इस विकल्प में कोई स्थान नहीं है',

		order: 'स्थानों का क्रम',
		orders: {
			pick: {
				name: 'आप चुनें',
				detail: 'नक्शे पर कोई स्थान चुनें, फिर उसका नाम टाइप करें।'
			},
			any: {
				name: 'किसी भी क्रम में',
				detail: 'नाम किसी भी क्रम में टाइप करें। नाम टाइप होते ही नक्शा उस स्थान में रंग भरता है।'
			},
			next: {
				name: 'एक-एक करके',
				detail: 'नक्शा एक स्थान को चिह्नित करता है, फिर अगले स्थान को।'
			},
			chain: {
				name: 'पड़ोसी',
				detail: 'केवल वे स्थान चुने जा सकते हैं जो पूरे हो चुके स्थानों के पड़ोसी हैं। द्वीप सबसे आखिर में आते हैं।'
			},
			flag: {
				name: 'झंडे से',
				detail: 'खेल एक झंडा दिखाता है। उसके स्थान का नाम बताने पर नक्शा उस स्थान में रंग भरता है।'
			}
		},

		what: 'क्या टाइप करना है',
		whats: {
			country: { name: 'नाम', detail: 'हर स्थान का नाम टाइप करें।' },
			capital: { name: 'राजधानियाँ', detail: 'हर स्थान की राजधानी टाइप करें।' }
		},

		which: 'कितने',
		all: 'सभी',
		allDetail: (n) => `${num(n)} स्थान`,
		missed: 'पिछले राउंड में छूटे हुए',
		missedDetail: (n) =>
			plural(n, {
				one: `यहाँ का ${num(n)} स्थान, जिसका नाम आपने पिछले राउंड में पहली कोशिश में नहीं बताया।`,
				other: `यहाँ के ${num(n)} स्थान, जिनके नाम आपने पिछले राउंड में पहली कोशिश में नहीं बताए।`
			}),
		missedNone: 'यहाँ कोई छूटा हुआ स्थान नहीं है।',

		typing: 'कैसे टाइप करना है',
		typings: {
			list: {
				name: 'सूची के साथ',
				detail: 'टाइप किए गए अक्षरों से मेल खाने वाले नामों की सूची में से चुनें।'
			},
			free: {
				name: 'सूची के बिना',
				detail: 'कोई सूची नहीं होती। अगर लंबे नाम में 1 या 2 अक्षर सही नहीं हैं, तो भी खेल उसे मान लेता है।'
			}
		},

		ends: 'राउंड कब खत्म होता है',
		endings: {
			none: {
				name: 'कोई सीमा नहीं',
				detail: 'तब तक खेलें, जब तक नक्शा भर न जाए या आप राउंड छोड़ न दें।'
			},
			clock: {
				name: 'समय सीमा के साथ',
				detail: (time, n) =>
					plural(n, {
						one: `इस ${num(n)} स्थान के लिए आपके पास ${time} का समय है।`,
						other: `इन ${num(n)} स्थानों के लिए आपके पास ${time} का समय है।`
					})
			},
			lives: {
				name: (n) => `${num(n)} जीवन`,
				detail: (n) =>
					plural(n, {
						one: `राउंड ऐसे ${num(n)} नाम के बाद खत्म होता है, जो सही नहीं है।`,
						other: `राउंड ऐसे ${num(n)} नामों के बाद खत्म होता है, जो सही नहीं हैं।`
					}),
				notWithAnyOrder: (order) => `“${order}” के साथ उपलब्ध नहीं।`
			}
		}
	},

	play: {
		quit: 'छोड़ें',

		everyCountry: 'हर देश का नाम बताएँ',
		everyPlace: 'हर स्थान का नाम बताएँ',
		everyCapital: 'हर राजधानी का नाम बताएँ',
		choosePlace: 'कोई स्थान चुनें, फिर उसका नाम टाइप करें।',
		whichCountry: 'यह कौन-सा देश है?',
		whichPlace: 'यह कौन-सा स्थान है?',
		capitalOf: (place) => `${place} की राजधानी क्या है?`,
		flagCountry: 'यह किस देश का झंडा है?',
		flagPlace: 'यह किस स्थान का झंडा है?',
		flagCapital: 'जिस स्थान का यह झंडा है, उसकी राजधानी क्या है?',
		flagAlt: 'वह झंडा जिसे पहचानना है',

		anyOrder: 'नाम किसी भी क्रम में टाइप करें। नाम टाइप होते ही नक्शा उस स्थान में रंग भरता है।',
		neighboursOpen: (n) =>
			plural(n, {
				one: `${num(n)} स्थान चुना जा सकता है। यह एक पूरे हो चुके स्थान का पड़ोसी है।`,
				other: `${num(n)} स्थान चुने जा सकते हैं। ये पूरे हो चुके स्थानों के पड़ोसी हैं।`
			}),
		placesRemain: (n) =>
			plural(n, {
				one: `${num(n)} स्थान बाकी है।`,
				other: `${num(n)} स्थान बाकी हैं। किसी भी स्थान से शुरू करें।`
			}),

		typeCountry: 'देश का नाम टाइप करें',
		typePlace: 'स्थान का नाम टाइप करें',
		typeCapital: 'राजधानी टाइप करें',

		correct: (name) => `सही। यह ${name} है।`,
		correctCapital: (capital, place) => `सही। ${place} की राजधानी ${capital} है।`,
		notCorrect: (given) => `सही नहीं। जवाब ${given} नहीं है। फिर से कोशिश करें।`,
		notCorrectTyped: (typed) => `सही नहीं। जवाब “${typed}” नहीं है। फिर से कोशिश करें।`,
		answerIs: (name) => `यह ${name} है।`,
		capitalIs: (capital, place) => `${place} की राजधानी ${capital} है।`,
		// "पूरा" would have to agree with the name of a river or a sea.
		alreadyDone: (name) => `${name} का नाम नक्शे पर पहले से है।`,
		capitalAlreadyDone: (capital, place) => `${place} की राजधानी ${capital} का नाम नक्शे पर पहले से है।`,
		notInRound: (typed) => `इस राउंड में “${typed}” नाम नहीं है।`,

		firstLetter: 'पहला अक्षर दिखाएँ',
		showAnswer: 'जवाब दिखाएँ',

		named: namedOf,
		shown: (n) => plural(n, { one: `${num(n)} दिखाया गया`, other: `${num(n)} दिखाए गए` }),
		timeLeft: (time) => `${time} बाकी`,
		livesLeft: (n) => `${num(n)} जीवन बाकी`
	},

	hints: {
		shown: startsWith,
		heard: (first, letters, words) => `संकेत। ${startsWith(first, letters, words)}`
	},

	map: {
		capitals: 'राजधानियाँ',
		places: 'स्थान',
		shown: 'दिखाया गया',
		withHelp: 'मदद से',
		named: 'नाम बताया',
		chosen: 'चुना हुआ'
	},

	results: {
		titles: {
			perfect: 'शानदार राउंड',
			complete: 'नक्शा पूरा',
			quit: 'राउंड रोका गया',
			time: 'समय खत्म',
			lives: 'कोई जीवन बाकी नहीं'
		},
		heard: {
			perfect: (named, total) => `शानदार राउंड। आपने ${namedOf(named, total)}।`,
			complete: (named, total) => `नक्शा पूरा। आपने ${namedOf(named, total)}।`,
			quit: (named, total) => `राउंड रोका गया। आपने ${namedOf(named, total)}।`,
			time: (named, total) => `समय खत्म। आपने ${namedOf(named, total)}।`,
			lives: (named, total) => `कोई जीवन बाकी नहीं। आपने ${namedOf(named, total)}।`
		},
		ring: 'नाम बताए',
		firstTry: 'पहली कोशिश में',
		outOf: (n, total) => `${num(total)} में से ${num(n)}`,
		time: 'समय',
		notNamed: (n) => `जिनके नाम नहीं बताए: ${num(n)}`,
		outlined: (n) =>
			plural(n, {
				one: 'नक्शा इसकी रूपरेखा दिखाता है। इसका नाम देखने के लिए पॉइंटर को रूपरेखा पर रखें।',
				other: 'नक्शा इनकी रूपरेखाएँ दिखाता है। नाम देखने के लिए पॉइंटर को किसी रूपरेखा पर रखें।'
			}),
		helped: (n) => `संकेत से, सही न होने वाले नाम के बाद, या दिखाए गए: ${num(n)}`,
		capitalAndPlace: (capital, place) => `${capital}, ${place}`,
		playMissed: (n) => plural(n, { one: `छूटा हुआ ${num(n)} खेलें`, other: `छूटे हुए ${num(n)} खेलें` }),
		playAgain: 'फिर से खेलें'
	},

	landAndWater: {
		about:
			'नाम पढ़कर नक्शे पर भू-आकृति खोजें, या चिह्नित भू-आकृति का नाम बताएँ। हर भू-आकृति का नाम टाइप भी किया जा सकता है। नक्शा उसी प्रकार की दूसरी भू-आकृतियाँ भी दिखाता है। इसलिए सही नदी को उसके पास की नदियों में से चुनना होता है।',
		startFeatures: (n) =>
			plural(n, {
				one: `शुरू करें: ${num(n)} भू-आकृति`,
				other: `शुरू करें: ${num(n)} भू-आकृतियाँ`
			}),
		startQuestions: (n) => `शुरू करें: ${num(n)} सवाल`,

		where: 'कहाँ',
		everywhere: 'हर जगह',
		what: 'क्या',
		everything: 'सब कुछ',
		features: (n) => plural(n, { one: `${num(n)} भू-आकृति`, other: `${num(n)} भू-आकृतियाँ` }),
		noFeatures: 'यहाँ कोई भू-आकृति नहीं',
		howMany: 'कितने सवाल',

		mode: 'जवाब कैसे दें',
		modes: {
			find: {
				name: 'खोजें',
				detail: 'खेल एक भू-आकृति का नाम देता है। नक्शे पर वह भू-आकृति चुनें।'
			},
			name: {
				name: 'नाम बताएँ',
				detail: 'नक्शा एक भू-आकृति को चिह्नित करता है। उसका नाम चुनें।'
			},
			all: {
				name: 'सबके नाम बताएँ',
				detail:
					'कोई भू-आकृति चुनें, फिर उसका नाम टाइप करें। तब तक जारी रखें, जब तक हर भू-आकृति का नाम न आ जाए।'
			}
		},

		question: (n, total, choices) => `${num(total)} में से सवाल ${num(n)} · ${choices.join(', ')}`,
		findHeading: (name) => `${name} कहाँ है?`,
		findLead: (kind) =>
			`इसे नक्शे पर चुनें। कीबोर्ड पर आगे बढ़ने के लिए Tab और चुनने के लिए Enter दबाएँ। यह एक ${kind} है।`,
		nameHeading: (kind) => `${which(kind)} ${kind} चिह्नित है?`,
		whichKind: (kind) => `यह ${which(kind)} ${kind} है?`,
		chooseFeature: 'कोई भू-आकृति चुनें, फिर उसका नाम टाइप करें।',
		featuresRemain: (n) =>
			plural(n, {
				one: `${num(n)} भू-आकृति बाकी है।`,
				other: `${num(n)} भू-आकृतियाँ बाकी हैं। किसी भी भू-आकृति से शुरू करें।`
			}),
		typeName: 'इसका नाम टाइप करें',

		findNotCorrect: (chosen) => `सही नहीं। यह ${chosen} है। फिर से कोशिश करें।`,
		findShown: (chosen, target) => `सही नहीं। यह ${chosen} है। नक्शा अब ${target} को चिह्नित करता है।`,

		highlighted: (n) =>
			plural(n, {
				one: 'नक्शा इसे चिह्नित करता है।',
				other: 'नक्शा इन्हें चिह्नित करता है।'
			}),
		highlightedAndNamed: (n) =>
			plural(n, {
				one: 'नक्शा इसे चिह्नित करता है और इसका नाम दिखाता है।',
				other: 'नक्शा इन्हें चिह्नित करता है और इनके नाम दिखाता है।'
			}),

		preparing: 'साइट आज का खेल तैयार कर रही है।'
	}
};
