import { list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

/** A score, written the same way everywhere: "5 में से 3". */
const outOf = (right: number, total: number) => `${num(total)} में से ${num(right)}`;

const firstTry = (right: number, total: number) => `${outOf(right, total)} पहली कोशिश में सही`;

/** A score and a time as part of a sentence: "5 में से 4 है, समय 0:52". */
const scoreIs = (right: number, total: number, time: string) =>
	`स्कोर ${outOf(right, total)} है, समय ${time}।`;

// खेल, देश, स्थान and दिन are the same for 1 and for more.
const streakIs = (days: number) => `आपका सिलसिला ${num(days)} दिन का है।`;
const games = (n: number) => `${num(n)} खेल`;
const countries = (n: number) => `${num(n)} देश`;

const counted = {
	place: (n: number) => `${num(n)} स्थान`,
	capital: (n: number) => plural(n, { one: `${num(n)} राजधानी`, other: `${num(n)} राजधानियाँ` }),
	flag: (n: number) => plural(n, { one: `${num(n)} झंडा`, other: `${num(n)} झंडे` })
};

/** The plural of the same nouns before a postposition: "23 स्थानों में से 10". */
const oblique = { place: 'स्थानों', capital: 'राजधानियों', flag: 'झंडों' };

type Due = readonly { skill: keyof typeof counted; n: number }[];

const dueList = (due: Due) => list(due.map((d) => counted[d.skill](d.n)));

/** "54 में से 1 देखा", "54 में से 12 देखे" */
const saw = (n: number) => (n === 1 ? 'देखा' : 'देखे');

const withOutline = (feedback: string, outline: boolean) =>
	outline ? `${feedback} वह रूपरेखा खोजें जो छोटी-बड़ी हो रही है।` : feedback;

/** Feminine nouns among the values: "कौन-सी संघीय इकाई". */
const fem = (noun: string) => /इकाई|इकाइयाँ|नदी|झील|पर्वतमाला/.test(noun);
const which = (one: string) => (fem(one) ? 'कौन-सी' : 'कौन-सा');

export const round: Messages['round'] = {
	settingUp: 'आपका राउंड तैयार हो रहा है…',

	score: {
		firstTry,
		ring: (value, total) => `${num(value)}/${num(total)}`,
		ringCaption: 'पहली कोशिश',
		ringLabel: (value, total, caption) => `${outOf(value, total)} ${caption}`
	},

	play: {
		seeResults: 'नतीजे देखें',
		next: 'आगे',
		progress: (answered, total, right) =>
			`${num(total)} सवालों में से ${num(answered)} ${answered === 1 ? 'का जवाब दिया गया' : 'के जवाब दिए गए'}। ${firstTry(right, answered)}।`
	},

	results: {
		complete: 'राउंड पूरा',
		perfect: 'शानदार राउंड',
		accuracy: 'सटीकता',
		percent: (share) => num(share, { style: 'percent', maximumFractionDigits: 0 }),
		time: 'समय',
		missed: 'इन्हें फिर से देखें',
		chose: (names) => `आपने ${list(names)} को चुना।`,
		askedForAnswer: 'आपने जवाब माँगा।',
		notFirstTry: 'पहली कोशिश में सही नहीं।',
		replayMissed: (n) =>
			plural(n, {
				one: `केवल वह ${num(n)} सवाल फिर से खेलें जो सही नहीं था`,
				other: `केवल वे ${num(n)} सवाल फिर से खेलें जो सही नहीं थे`
			}),
		again: 'फिर से खेलें'
	},

	setup: {
		games: 'खेल',
		change: 'राउंड बदलें',
		kept: 'साइट आपकी पसंद सेव करती है।',
		where: 'कहाँ',
		everywhere: 'हर जगह',
		places: counted.place,
		whichPlaces: 'कौन-से स्थान',
		countriesOnly: 'केवल देश',
		countriesOnlyDetail: 'संयुक्त राष्ट्र के सदस्य, संयुक्त राष्ट्र के पर्यवेक्षक, ताइवान और कोसोवो',
		withTerritories: 'क्षेत्रों सहित',
		addsSuchAs: (n, examples) =>
			plural(n, {
				one: `${num(n)} क्षेत्र जुड़ता है, उदाहरण के लिए ${list(examples)}।`,
				other: `${num(n)} क्षेत्र जुड़ते हैं, उदाहरण के लिए ${list(examples)}।`
			}),
		adds: (n, names) =>
			plural(n, {
				one: `${num(n)} क्षेत्र जुड़ता है: ${list(names)}।`,
				other: `${num(n)} क्षेत्र जुड़ते हैं: ${list(names)}।`
			}),
		noTerritories: 'यहाँ कोई क्षेत्र नहीं है।',
		length: (n) => num(n),
		all: 'सभी',
		detail: (detail) => `: ${detail}`
	},

	after: {
		playLeaderboardRound: 'लीडरबोर्ड राउंड खेलें',
		countsForLeaderboard: 'आपका स्कोर लीडरबोर्ड के लिए गिना जाता है।',
		leaderboardRound: 'लीडरबोर्ड राउंड',
		score: (right, total, time) => `${outOf(right, total)}, समय ${time}।`,
		sendToFriend: 'लिंक किसी दोस्त को भेजें। आपके दोस्त को वही सवाल मिलेंगे।',
		challengeFriend: 'दोस्त को चुनौती दें',
		anotherLeaderboardRound: 'एक और लीडरबोर्ड राउंड खेलें',
		challenge: 'चुनौती',
		friendScore: (name, right, total, time) =>
			`${name || 'आपके दोस्त'} का ${scoreIs(right, total, time)}`,
		yourScore: (right, total, time) => `आपका ${scoreIs(right, total, time)}`,
		youWin: 'जीत आपकी है।',
		theyWin: 'जीत आपके दोस्त की है।',
		tie: 'मुकाबला बराबर।',
		sendScoreBack: 'अपना स्कोर दोस्त को भेजें',
		shareWords: (right, total, game) =>
			`Learn Maps पर “${game}” में मेरा स्कोर ${outOf(right, total)} है। क्या आपका स्कोर इससे बेहतर होगा?`,
		todayKept: 'आज का आपका स्कोर लीडरबोर्ड पर है।',
		bestThisWeek: 'यह इस हफ़्ते का आपका सबसे अच्छा स्कोर है।',
		seeLeaderboard: 'लीडरबोर्ड देखें',
		firstTryCounts: 'आज आपकी केवल पहली कोशिश गिनी जाती है।',
		notBest: 'यह इस हफ़्ते का आपका सबसे अच्छा स्कोर नहीं है। आपका पहले का स्कोर लीडरबोर्ड पर रहता है।',
		notSent: 'साइट यह स्कोर लीडरबोर्ड पर नहीं भेज सकी।',
		signIn: 'अपने स्कोर लीडरबोर्ड पर लाने के लिए साइन इन करें'
	},

	daily: {
		kicker: (day) => `आज का खेल · दिन ${num(day)}`,
		streak: streakIs,
		tomorrow: (game) => `कल का खेल “${game}” है।`,
		share: 'शेयर करें',
		linkCopied: 'लिंक कॉपी हो गया। इसे जहाँ चाहें वहाँ पेस्ट करें।',
		resultCopied: 'नतीजा कॉपी हो गया।',
		notCopied: 'यह ब्राउज़र नतीजा कॉपी नहीं कर सकता।',
		done: (right, total, days) => `पूरा। ${firstTry(right, total)}। ${streakIs(days)}`,
		continueStreak: (about, days) => `${about} अपना ${num(days)} दिन का सिलसिला जारी रखें।`,
		result: (o) =>
			[
				`Learn Maps · दिन ${num(o.day)} · ${o.game}`,
				`${o.squares} ${firstTry(o.right, o.total)}`,
				`सिलसिला: ${num(o.streak)} दिन`
			].join('\n'),
		today: 'आज',
		todayDone: 'आज · पूरा'
	},

	share: {
		button: 'शेयर करें',
		copied: 'लिंक कॉपी हो गया।',
		notCopied: 'यह ब्राउज़र लिंक कॉपी नहीं कर सकता।',

		cards: {
			site: {
				kicker: (n) => `एटलस · पाठ · ${games(n)}`,
				title: 'नक्शे पर दुनिया सीखें',
				line: 'हर देश, उसका झंडा, राजधानी और आँकड़े देखें। फिर खुद को परखें।'
			},
			play: {
				kicker: (n) => `खेलें · ${games(n)}`,
				title: 'कोई खेल चुनें',
				line: 'झंडे, राजधानियाँ, सीमाएँ और आकृतियाँ, और हर दिन एक नया खेल।'
			},
			pages: {
				learn: {
					kicker: 'सीखें',
					title: 'देश सीखें',
					line: 'एक बार में एक महाद्वीप सीखें, और एक बार में एक देश।'
				},
				review: {
					kicker: 'खेलें',
					title: 'दोहराव',
					line: 'जो सही नहीं था, दोहराव उसे फिर से पूछता है, जब तक वह याद न हो जाए।'
				},
				leaderboard: {
					kicker: 'खेलें',
					title: 'लीडरबोर्ड',
					line: 'आज का खेल, सबसे लंबे सिलसिले और हर खेल का सबसे अच्छा राउंड।'
				},
				compare: {
					kicker: 'एटलस',
					title: 'दो आँकड़े',
					line: 'हर देश एक बिंदु है। दो आँकड़े उसकी जगह तय करते हैं।'
				},
				trueSize: {
					kicker: 'एटलस',
					title: 'असली आकार',
					line: 'किसी देश को उत्तर या दक्षिण की ओर खींचें। देखें, नक्शा उसे कितना फैलाता है।'
				},
				projections: {
					kicker: 'एटलस',
					title: 'प्रक्षेप',
					line: 'एक ही दुनिया को दिखाने के चार तरीके, और हर तरीका क्या फैलाता है।'
				},
				sources: {
					kicker: 'Learn Maps',
					title: 'स्रोत और लाइसेंस',
					line: 'नक्शों और आँकड़ों के स्रोत।'
				},
				privacy: {
					kicker: 'Learn Maps',
					title: 'निजता',
					line: 'साइट क्या सेव करती है, और आप उसे कैसे मिटा सकते हैं।'
				},
				terms: {
					kicker: 'Learn Maps',
					title: 'शर्तें',
					line: 'साइट के इस्तेमाल की शर्तें, आसान शब्दों में।'
				}
			},
			atlasKicker: (group) => `एटलस · ${group}`,
			learnKicker: (n) => `सीखें · ${countries(n)}`,
			learnLine: 'इसके देश एक-एक करके देखें। फिर खुद को परखें।',
			quizKicker: (quiz, n) => `${quiz} · ${countries(n)}`,
			quizLine: 'हर देश को नक्शे पर खोजें, या चिह्नित देश का नाम बताएँ।',
			gameKicker: (group) => `खेलें · ${group}`,
			landLearnKicker: (count, many) => `सीखें · ${num(count)} ${many}`,
			landLearnTitle: (many, the) => `${the} ${fem(many) ? 'की' : 'के'} ${many}`,
			landLearnLine: (many) => `${many} एक-एक करके देखें।`,
			landLine: (tagline) => `${tagline}।`,
			countryKicker: (continent) => `${continent} · देश`,
			territoryKicker: (continent) => `${continent} · क्षेत्र`,
			placeLine: (capital) =>
				capital
					? `राजधानी: ${capital}। इसका झंडा, पड़ोसी और आँकड़े नक्शे पर हैं।`
					: 'इसका झंडा, पड़ोसी और आँकड़े नक्शे पर हैं।',
			scoreKicker: (game) => `${game || 'Learn Maps'} · चुनौती`,
			scoreTitle: (right, total) => `${outOf(right, total)} से बेहतर?`,
			scoreTitleAt: (right, total, game) =>
				game
					? `क्या “${game}” में आपका स्कोर ${outOf(right, total)} से बेहतर होगा?`
					: `क्या Learn Maps पर आपका स्कोर ${outOf(right, total)} से बेहतर होगा?`,
			scoreLine: (name, right, total, time) =>
				`${name || 'एक दोस्त'} का ${scoreIs(right, total, time)} वही सवाल खेलें।`,
			scoreLinePlay: (name, right, total, time) =>
				`${name || 'एक दोस्त'} का ${scoreIs(right, total, time)} वही राउंड खेलें।`
		}
	},

	review: {
		title: 'दोहराव',
		count: counted,
		link: (due) => `फिर से देखने के लिए ${dueList(due)}`,
		dueToday: (due) => `आज फिर से देखने के लिए ${dueList(due)}`,
		nothingDue: 'आज फिर से देखने के लिए कुछ नहीं',
		loading: 'आज फिर से पूछने के लिए सवाल खोजे जा रहे हैं…',
		how: (gaps) =>
			'खेल में जिस सवाल का जवाब पहली कोशिश में सही नहीं होता, वह अगले दिन दोहराव में फिर से पूछा जाता है। ' +
			`जब भी उसका जवाब पहली कोशिश में सही होता है, वह और देर से फिर पूछा जाता है: ${list(gaps.map((g) => num(g)))} दिन बाद। ` +
			'उसके बाद वह आपको याद है।',
		start: (skill, n, total) =>
			n < total
				? `शुरू करें: ${num(total)} ${oblique[skill]} में से ${num(n)}`
				: `शुरू करें: ${counted[skill](n)}`,
		playGame: 'कोई खेल खेलें',
		later: 'बाद में फिर से पूछे जाएँगे',
		tomorrow: (n) => `कल ${num(n)} सवाल`,
		thisWeek: (n) => `इस हफ़्ते बाद में ${num(n)} सवाल`,
		afterThisWeek: (n) => `इस हफ़्ते के बाद ${num(n)} सवाल`,
		doneKicker: 'दोहराव · पूरा',
		backToPlay: '“खेलें” पर वापस जाएँ',
		progress: (n, total) => `दोहराव · ${outOf(n, total)}`,
		quit: 'छोड़ें',
		find: (name) => `${name} खोजें`,
		findHow: (one) => `नक्शे पर ${one} चुनें। कीबोर्ड पर आगे बढ़ने के लिए Tab और चुनने के लिए Enter दबाएँ।`,
		capitalOf: (name) => `${name} की राजधानी क्या है?`,
		whoseFlag: 'यह किसका झंडा है?',
		flagAlt: 'वह झंडा जिसे पहचानना है',
		whichHighlighted: (one) => `${which(one)} ${one} चिह्नित है?`,

		feedback: {
			capital: (city, name) => `सही। ${name} की राजधानी ${city} है।`,
			flag: (name) => `सही। यह ${name} का झंडा है।`,
			placeWithCapital: (name, capital) => `सही। यह ${name} है। राजधानी: ${capital}।`,
			place: (name) => `सही। यह ${name} है।`,
			notThat: (name) => `${name} सही नहीं है। फिर से कोशिश करें।`,
			close: (chosen, target, outline) =>
				withOutline(`पास ही। यह ${chosen} है। ${target} इसका पड़ोसी है।`, outline),
			notCorrect: (chosen, outline) => withOutline(`सही नहीं। यह ${chosen} है।`, outline)
		}
	},

	playPage: {
		title: 'खेलें',
		games,
		leaderboard: 'लीडरबोर्ड',
		heading: 'कोई खेल चुनें',
		again: 'फिर से खेलें',
		land: (count, many, n) => `${num(count)} ${many} · ${games(n)}`
	},

	motion: {
		label: 'गति',
		levels: { smooth: 'सहज', slow: 'बहुत धीमी', off: 'बंद' }
	},

	picker: {
		world: 'दुनिया',
		seen: (seen, total) => `${outOf(seen, total)} ${saw(seen)}`,
		topSeen: (top, seen, total) => `सबसे ऊपर के ${num(top)} · ${outOf(seen, total)} ${saw(seen)}`
	},

	related: {
		heading: 'इसे खेल में आज़माएँ'
	}
};
