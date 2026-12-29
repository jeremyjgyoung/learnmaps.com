import { list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

/** A score, written the same way everywhere: "5 میں سے 3". */
const outOf = (right: number, total: number) => `${num(total)} میں سے ${num(right)}`;

const firstTry = (right: number, total: number) => `${outOf(right, total)} پہلی کوشش میں درست`;

// دن, کھیل, دارالحکومت and پرچم are the same for 1 and for more.
const streakIs = (days: number) => `آپ کا سلسلہ ${num(days)} دن کا ہے۔`;
const games = (n: number) => `${num(n)} کھیل`;
const countries = (n: number) => plural(n, { one: `${num(n)} ملک`, other: `${num(n)} ممالک` });

const counted = {
	place: (n: number) => plural(n, { one: `${num(n)} جگہ`, other: `${num(n)} جگہیں` }),
	capital: (n: number) => `${num(n)} دارالحکومت`,
	flag: (n: number) => `${num(n)} پرچم`
};

/** The plural of the same nouns before a postposition: "23 جگہوں میں سے 10". */
const oblique = { place: 'جگہوں', capital: 'دارالحکومتوں', flag: 'پرچموں' };

type Due = readonly { skill: keyof typeof counted; n: number }[];

const dueList = (due: Due) => list(due.map((d) => counted[d.skill](d.n)));

const withOutline = (feedback: string, outline: boolean) =>
	outline ? `${feedback} وہ خاکہ تلاش کریں جو دھڑکتا ہے۔` : feedback;

/** Where a score is: "کھیل “پرچم” میں", or "Learn Maps پر" when no game is named. */
const inGame = (game: string) => (game ? `کھیل “${game}” میں` : 'Learn Maps پر');

/** Feminine nouns among the values: "کون سی ریاست". */
const fem = (noun: string) => /^(ریاست|وفاقی اکائی|کمیونٹی|جگہ|جھیل)/.test(noun);
const which = (one: string) => (fem(one) ? 'کون سی' : 'کون سا');

export const round: Messages['round'] = {
	settingUp: 'آپ کا راؤنڈ تیار ہو رہا ہے…',

	score: {
		firstTry,
		ring: (value, total) => `${num(value)}/${num(total)}`,
		ringCaption: 'پہلی کوشش',
		ringLabel: (value, total, caption) => `${outOf(value, total)} ${caption}`
	},

	play: {
		seeResults: 'نتائج دیکھیں',
		next: 'اگلا',
		progress: (answered, total, right) =>
			plural(answered, {
				one: `${num(total)} سوالات میں سے ${num(answered)} کا جواب دیا گیا۔`,
				other: `${num(total)} سوالات میں سے ${num(answered)} کے جواب دیے گئے۔`
			}) + ` ${firstTry(right, answered)}۔`
	},

	results: {
		complete: 'راؤنڈ مکمل',
		perfect: 'بہترین راؤنڈ',
		accuracy: 'درستی',
		percent: (share) => num(share, { style: 'percent', maximumFractionDigits: 0 }),
		time: 'وقت',
		missed: 'انہیں دوبارہ دیکھیں',
		chose: (names) => `آپ نے ${list(names)} کو منتخب کیا۔`,
		askedForAnswer: 'آپ نے جواب مانگا۔',
		notFirstTry: 'پہلی کوشش میں درست نہیں۔',
		replayMissed: (n) =>
			plural(n, {
				one: `صرف وہ ${num(n)} سوال دوبارہ کھیلیں جس کا جواب درست نہیں تھا`,
				other: `صرف وہ ${num(n)} سوالات دوبارہ کھیلیں جن کے جواب درست نہیں تھے`
			}),
		again: 'دوبارہ کھیلیں'
	},

	setup: {
		games: 'کھیل',
		change: 'راؤنڈ بدلیں',
		kept: 'سائٹ آپ کے انتخاب محفوظ رکھتی ہے۔',
		where: 'کہاں',
		everywhere: 'ہر جگہ',
		places: counted.place,
		whichPlaces: 'کون سی جگہیں',
		countriesOnly: 'صرف ممالک',
		countriesOnlyDetail: 'اقوام متحدہ کے رکن، اقوام متحدہ کے مبصر، تائیوان اور کوسووو',
		withTerritories: 'علاقوں سمیت',
		addsSuchAs: (n, examples) => `مزید ${num(n)} علاقے، مثلاً ${list(examples)}۔`,
		adds: (n, names) =>
			plural(n, {
				one: `مزید ${num(n)} علاقہ: ${list(names)}۔`,
				other: `مزید ${num(n)} علاقے: ${list(names)}۔`
			}),
		noTerritories: 'یہاں کوئی علاقہ نہیں ہے۔',
		length: (n) => num(n),
		all: 'تمام',
		detail: (detail) => `: ${detail}`
	},

	after: {
		playLeaderboardRound: 'لیڈر بورڈ راؤنڈ کھیلیں',
		countsForLeaderboard: 'آپ کا اسکور لیڈر بورڈ کے لیے شمار ہوتا ہے۔',
		leaderboardRound: 'لیڈر بورڈ راؤنڈ',
		score: (right, total, time) => `${outOf(right, total)}، وقت ${time}۔`,
		sendToFriend: 'یہ لنک کسی دوست کو بھیجیں۔ آپ کے دوست کو یہی سوالات ملتے ہیں۔',
		challengeFriend: 'دوست کو چیلنج کریں',
		anotherLeaderboardRound: 'ایک اور لیڈر بورڈ راؤنڈ کھیلیں',
		challenge: 'چیلنج',
		friendScore: (name, right, total, time) =>
			`${name || 'آپ کے دوست'} کا اسکور ${outOf(right, total)} تھا، وقت ${time}۔`,
		yourScore: (right, total, time) => `آپ کا اسکور ${outOf(right, total)} تھا، وقت ${time}۔`,
		youWin: 'جیت آپ کی ہے۔',
		theyWin: 'اس بار جیت آپ کے دوست کی ہے۔',
		tie: 'مقابلہ برابر رہا۔',
		sendScoreBack: 'اپنا اسکور اپنے دوست کو بھیجیں',
		shareWords: (right, total, game) =>
			`میرا اسکور Learn Maps کے کھیل “${game}” میں ${outOf(right, total)} ہے۔ کیا آپ کا اسکور اس سے بہتر ہو سکتا ہے؟`,
		todayKept: 'آپ کا آج کا اسکور لیڈر بورڈ پر ہے۔',
		bestThisWeek: 'یہ اس ہفتے آپ کا بہترین اسکور ہے۔',
		seeLeaderboard: 'لیڈر بورڈ دیکھیں',
		firstTryCounts: 'صرف آپ کی آج کی پہلی کوشش شمار ہوتی ہے۔',
		notBest: 'یہ اس ہفتے آپ کا بہترین اسکور نہیں ہے۔ آپ کا پہلے والا اسکور لیڈر بورڈ پر رہتا ہے۔',
		notSent: 'سائٹ یہ اسکور لیڈر بورڈ کو نہیں بھیج سکی۔',
		signIn: 'اپنے اسکور لیڈر بورڈ پر لانے کے لیے سائن ان کریں'
	},

	daily: {
		kicker: (day) => `آج کا کھیل · دن ${num(day)}`,
		streak: streakIs,
		tomorrow: (game) => `کل کا کھیل “${game}” ہے۔`,
		share: 'شیئر کریں',
		linkCopied: 'لنک کاپی ہو گیا۔ اسے جہاں چاہیں پیسٹ کریں۔',
		resultCopied: 'نتیجہ کاپی ہو گیا۔',
		notCopied: 'یہ براؤزر نتیجہ کاپی نہیں کر سکتا۔',
		done: (right, total, days) => `مکمل۔ ${firstTry(right, total)}۔ ${streakIs(days)}`,
		continueStreak: (about, days) => `${about} اپنا ${num(days)} دن کا سلسلہ جاری رکھیں۔`,
		result: (o) =>
			[
				// The mark makes the line run from right to left: it starts with a Latin name.
				`\u200fLearn Maps · دن ${num(o.day)} · ${o.game}`,
				`${o.squares} ${firstTry(o.right, o.total)}`,
				`سلسلہ: ${num(o.streak)} دن`
			].join('\n'),
		today: 'آج',
		todayDone: 'آج · مکمل'
	},

	share: {
		button: 'شیئر کریں',
		copied: 'لنک کاپی ہو گیا۔',
		notCopied: 'یہ براؤزر لنک کاپی نہیں کر سکتا۔',

		cards: {
			site: {
				kicker: (n) => `اٹلس · اسباق · ${games(n)}`,
				title: 'نقشے پر دنیا کو جانیں',
				line: 'ہر ملک کا پرچم، دارالحکومت اور اعداد و شمار دیکھیں۔ پھر خود کو آزمائیں۔'
			},
			play: {
				kicker: (n) => `کھیلیں · ${games(n)}`,
				title: 'کھیل منتخب کریں',
				line: 'پرچم، دارالحکومت، سرحدیں اور شکلیں، اور ہر دن ایک نیا کھیل۔'
			},
			pages: {
				learn: {
					kicker: 'سیکھیں',
					title: 'ممالک کو جانیں',
					line: 'ایک وقت میں ایک براعظم اور ایک وقت میں ایک ملک کو جانیں۔'
				},
				review: {
					kicker: 'کھیلیں',
					title: 'دہرائی',
					line: 'جو درست نہیں تھا، دہرائی اسے دوبارہ پوچھتی ہے، جب تک آپ اسے جان نہ لیں۔'
				},
				leaderboard: {
					kicker: 'کھیلیں',
					title: 'لیڈر بورڈ',
					line: 'آج کا کھیل، سب سے لمبے سلسلے اور ہر کھیل کا بہترین راؤنڈ۔'
				},
				compare: {
					kicker: 'اٹلس',
					title: 'دو اشاریے',
					line: 'ہر ملک ایک نقطہ ہے۔ دو اشاریے اس کا مقام بتاتے ہیں۔'
				},
				trueSize: {
					kicker: 'اٹلس',
					title: 'اصل سائز',
					line: 'ملک کو شمال یا جنوب کی طرف گھسیٹیں۔ دیکھیں، نقشہ اسے کتنا پھیلاتا ہے۔'
				},
				projections: {
					kicker: 'اٹلس',
					title: 'پروجیکشن',
					line: 'ایک ہی دنیا کا نقشہ بنانے کے چار طریقے، اور ہر طریقہ کیا پھیلاتا ہے۔'
				},
				sources: {
					kicker: 'Learn Maps',
					title: 'مآخذ اور لائسنس',
					line: 'نقشوں اور اعداد و شمار کے مآخذ۔'
				},
				privacy: {
					kicker: 'Learn Maps',
					title: 'رازداری',
					line: 'سائٹ کیا محفوظ رکھتی ہے، اور آپ اسے کیسے حذف کر سکتے ہیں۔'
				},
				terms: {
					kicker: 'Learn Maps',
					title: 'شرائط',
					line: 'سائٹ کے استعمال کی شرائط، سادہ الفاظ میں۔'
				}
			},
			atlasKicker: (group) => `اٹلس · ${group}`,
			learnKicker: (n) => `سیکھیں · ${countries(n)}`,
			learnLine: 'اس کے ممالک ایک ایک کر کے دیکھیں۔ پھر خود کو آزمائیں۔',
			quizKicker: (quiz, n) => `${quiz} · ${countries(n)}`,
			quizLine: 'نقشے پر ہر ملک تلاش کریں، یا نمایاں ملک کا نام بتائیں۔',
			gameKicker: (group) => `کھیلیں · ${group}`,
			landLearnKicker: (count, many) => `سیکھیں · ${num(count)} ${many}`,
			landLearnTitle: (many, the) => `${the} ${fem(many) ? 'کی' : 'کے'} ${many}`,
			landLearnLine: (many) => `${many} ایک ایک کر کے دیکھیں۔`,
			landLine: (tagline) => `${tagline}۔`,
			countryKicker: (continent) => `${continent} · ملک`,
			territoryKicker: (continent) => `${continent} · علاقہ`,
			placeLine: (capital) =>
				(capital ? `دارالحکومت: ${capital}۔ ` : '') +
				'اس کا پرچم، پڑوسی اور اعداد و شمار نقشے پر ہیں۔',
			scoreKicker: (game) => `${game || 'Learn Maps'} · چیلنج`,
			scoreTitle: (right, total) => `${outOf(right, total)} سے بہتر؟`,
			scoreTitleAt: (right, total, game) =>
				`کیا ${inGame(game)} آپ کا اسکور ${outOf(right, total)} سے بہتر ہو سکتا ہے؟`,
			scoreLine: (name, right, total, time) =>
				`${name || 'ایک دوست'} کا اسکور ${outOf(right, total)}، وقت ${time}۔ یہی سوالات کھیلیں۔`,
			scoreLinePlay: (name, right, total, time) =>
				`${name || 'ایک دوست'} کا اسکور ${outOf(right, total)} تھا، وقت ${time}۔ یہی راؤنڈ کھیلیں۔`
		}
	},

	review: {
		title: 'دہرائی',
		count: counted,
		link: (due) => `دوبارہ دیکھنے کے لیے: ${dueList(due)}`,
		dueToday: (due) => `آج دوبارہ دیکھنے کے لیے: ${dueList(due)}`,
		nothingDue: 'آج دوبارہ دیکھنے کے لیے کچھ نہیں',
		loading: 'آج دوبارہ پوچھنے کے لیے سوالات تلاش ہو رہے ہیں…',
		how: (gaps) =>
			'کھیل میں جس سوال کا جواب پہلی کوشش میں درست نہ ہو، وہ اگلے دن دہرائی میں دوبارہ پوچھا جاتا ہے۔ ' +
			`جب بھی آپ پہلی کوشش میں اس کا درست جواب دیں، وہ بعد میں دوبارہ پوچھا جاتا ہے: ${list(gaps.map((g) => num(g)))} دن بعد۔ ` +
			'اس کے بعد آپ اسے جان لیتے ہیں۔',
		start: (skill, n, total) =>
			n < total
				? `شروع کریں: ${num(total)} ${oblique[skill]} میں سے ${num(n)}`
				: `شروع کریں: ${counted[skill](n)}`,
		playGame: 'کوئی کھیل کھیلیں',
		later: 'بعد میں دوبارہ پوچھے جائیں گے',
		tomorrow: (n) => plural(n, { one: `کل ${num(n)} سوال`, other: `کل ${num(n)} سوالات` }),
		thisWeek: (n) =>
			plural(n, {
				one: `اس ہفتے کے باقی دنوں میں ${num(n)} سوال`,
				other: `اس ہفتے کے باقی دنوں میں ${num(n)} سوالات`
			}),
		afterThisWeek: (n) =>
			plural(n, {
				one: `اس ہفتے کے بعد ${num(n)} سوال`,
				other: `اس ہفتے کے بعد ${num(n)} سوالات`
			}),
		doneKicker: 'دہرائی · مکمل',
		backToPlay: '“کھیلیں” پر واپس جائیں',
		progress: (n, total) => `دہرائی · ${outOf(n, total)}`,
		quit: 'چھوڑ دیں',
		find: (name) => `${name} تلاش کریں`,
		findHow: (one) =>
			`نقشے پر ${one} منتخب کریں۔ کی بورڈ پر، آگے جانے کے لیے Tab اور منتخب کرنے کے لیے Enter دبائیں۔`,
		capitalOf: (name) => `${name} کا دارالحکومت کیا ہے؟`,
		whoseFlag: 'یہ کس کا پرچم ہے؟',
		flagAlt: 'وہ پرچم جسے پہچاننا ہے',
		whichHighlighted: (one) => `${which(one)} ${one} نمایاں ہے؟`,

		feedback: {
			capital: (city, name) => `درست۔ ${name} کا دارالحکومت ${city} ہے۔`,
			flag: (name) => `درست۔ یہ ${name} کا پرچم ہے۔`,
			placeWithCapital: (name, capital) => `درست۔ یہ ${name} ہے۔ دارالحکومت: ${capital}۔`,
			place: (name) => `درست۔ یہ ${name} ہے۔`,
			notThat: (name) => `${name} درست نہیں ہے۔ دوبارہ کوشش کریں۔`,
			close: (chosen, target, outline) =>
				withOutline(`قریب ہی۔ یہ ${chosen} ہے۔ ${target} اس کا پڑوسی ہے۔`, outline),
			notCorrect: (chosen, outline) => withOutline(`درست نہیں۔ یہ ${chosen} ہے۔`, outline)
		}
	},

	playPage: {
		title: 'کھیلیں',
		games,
		leaderboard: 'لیڈر بورڈ',
		heading: 'کھیل منتخب کریں',
		again: 'دوبارہ کھیلیں',
		land: (count, many, n) => `${num(count)} ${many} · ${games(n)}`
	},

	motion: {
		label: 'حرکت',
		levels: { smooth: 'رواں', slow: 'بہت آہستہ', off: 'بند' }
	},

	picker: {
		world: 'دنیا',
		seen: (seen, total) =>
			plural(seen, {
				one: `${outOf(seen, total)} دیکھا گیا`,
				other: `${outOf(seen, total)} دیکھے گئے`
			}),
		topSeen: (top, seen, total) =>
			`سب سے اوپر کے ${num(top)} · ` +
			plural(seen, {
				one: `${outOf(seen, total)} دیکھا گیا`,
				other: `${outOf(seen, total)} دیکھے گئے`
			})
	},

	related: {
		heading: 'اسے کھیل میں آزمائیں'
	}
};
