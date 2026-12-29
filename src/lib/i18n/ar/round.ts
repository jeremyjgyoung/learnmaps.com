import { list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';
import { countUnits, fem, the } from './learn.ts';

const outOf = (right: number, total: number) => `${num(right)} من ${num(total)}`;

/** The adjective goes with "إجابات". */
const firstTry = (right: number, total: number) =>
	`${outOf(right, total)} صحيحة من المحاولة الأولى`;

const days = (n: number) =>
	plural(n, {
		zero: 'لا أيام',
		one: 'يوم واحد',
		two: 'يومان',
		few: `${num(n)} أيام`,
		many: `${num(n)} يومًا`,
		other: `${num(n)} يوم`
	});

const streakIs = (n: number) => `سلسلة أيامك: ${days(n)}.`;

const games = (n: number) =>
	plural(n, {
		zero: 'لا ألعاب',
		one: 'لعبة واحدة',
		two: 'لعبتان',
		few: `${num(n)} ألعاب`,
		many: `${num(n)} لعبة`,
		other: `${num(n)} لعبة`
	});

const countries = (n: number) =>
	plural(n, {
		zero: 'لا دول',
		one: 'دولة واحدة',
		two: 'دولتان',
		few: `${num(n)} دول`,
		many: `${num(n)} دولة`,
		other: `${num(n)} دولة`
	});

const questions = (n: number) =>
	plural(n, {
		zero: 'لا أسئلة',
		one: 'سؤال واحد',
		two: 'سؤالان',
		few: `${num(n)} أسئلة`,
		many: `${num(n)} سؤالًا`,
		other: `${num(n)} سؤال`
	});

const counted = {
	place: (n: number) =>
		plural(n, {
			zero: 'لا أماكن',
			one: 'مكان واحد',
			two: 'مكانان',
			few: `${num(n)} أماكن`,
			many: `${num(n)} مكانًا`,
			other: `${num(n)} مكان`
		}),
	capital: (n: number) =>
		plural(n, {
			zero: 'لا عواصم',
			one: 'عاصمة واحدة',
			two: 'عاصمتان',
			few: `${num(n)} عواصم`,
			many: `${num(n)} عاصمة`,
			other: `${num(n)} عاصمة`
		}),
	flag: (n: number) =>
		plural(n, {
			zero: 'لا أعلام',
			one: 'علم واحد',
			two: 'علمان',
			few: `${num(n)} أعلام`,
			many: `${num(n)} علمًا`,
			other: `${num(n)} علم`
		})
};

type Due = readonly { skill: keyof typeof counted; n: number }[];

const dueList = (due: Due) => list(due.map((d) => counted[d.skill](d.n)));

const withOutline = (feedback: string, outline: boolean) =>
	outline ? `${feedback} ابحث عن الشكل النابض.` : feedback;

/** The name of a game in quotes, because some end with "؟". The name of the site has none. */
const gameOrSite = (game: string) => (game ? `«${game}»` : 'Learn Maps');

export const round: Messages['round'] = {
	settingUp: 'يجهّز الموقع جولتك…',

	score: {
		firstTry,
		ring: (value, total) => `${num(value)}/${num(total)}`,
		// The ring has no room for "من المحاولة الأولى".
		ringCaption: 'أول محاولة',
		ringLabel: (value, total, caption) => `${outOf(value, total)} ${caption}`
	},

	play: {
		seeResults: 'عرض النتائج',
		next: 'التالي',
		progress: (answered, total, right) =>
			`الأسئلة التي أجبت عنها: ${outOf(answered, total)}. ${firstTry(right, answered)}.`
	},

	results: {
		complete: 'اكتملت الجولة',
		perfect: 'جولة كاملة الصواب',
		accuracy: 'الدقة',
		percent: (share) => num(share, { style: 'percent', maximumFractionDigits: 0 }),
		time: 'الوقت',
		missed: 'انظر إلى هذه الإجابات مرة أخرى',
		chose: (names) => `اخترت ${list(names)}.`,
		askedForAnswer: 'طلبت عرض الإجابة.',
		notFirstTry: 'غير صحيح من المحاولة الأولى.',
		replayMissed: (n) => `العب مرة أخرى بما لم يكن صحيحًا فقط: ${num(n)}`,
		again: 'العب مرة أخرى'
	},

	setup: {
		games: 'الألعاب',
		change: 'غيّر الجولة',
		kept: 'يحفظ الموقع اختياراتك.',
		where: 'أين',
		everywhere: 'كل مكان',
		places: counted.place,
		whichPlaces: 'أي أماكن',
		countriesOnly: 'الدول فقط',
		countriesOnlyDetail: 'الدول الأعضاء في الأمم المتحدة والدول المراقبة فيها وتايوان وكوسوفو',
		withTerritories: 'مع الأقاليم',
		addsSuchAs: (n, examples) =>
			plural(n, {
				few: `يضيف ${num(n)} أقاليم، منها مثلًا ${list(examples)}.`,
				many: `يضيف ${num(n)} إقليمًا، منها مثلًا ${list(examples)}.`,
				other: `يضيف ${num(n)} إقليم، منها مثلًا ${list(examples)}.`
			}),
		adds: (n, names) =>
			plural(n, {
				one: `يضيف إقليمًا واحدًا: ${list(names)}.`,
				two: `يضيف إقليمين: ${list(names)}.`,
				few: `يضيف ${num(n)} أقاليم: ${list(names)}.`,
				many: `يضيف ${num(n)} إقليمًا: ${list(names)}.`,
				other: `يضيف ${num(n)} إقليم: ${list(names)}.`
			}),
		noTerritories: 'لا توجد أقاليم هنا.',
		length: (n) => num(n),
		all: 'الكل',
		detail: (detail) => `: ${detail}`
	},

	after: {
		playLeaderboardRound: 'العب جولة لوحة الصدارة',
		countsForLeaderboard: 'تُحتسب نتيجتك في لوحة الصدارة.',
		leaderboardRound: 'جولة لوحة الصدارة',
		score: (right, total, time) => `${outOf(right, total)} في ${time}.`,
		sendToFriend: 'أرسل الرابط إلى صديق. يحصل صديقك على الأسئلة نفسها.',
		challengeFriend: 'تحدَّ صديقًا',
		anotherLeaderboardRound: 'العب جولة أخرى من جولات لوحة الصدارة',
		challenge: 'التحدي',
		friendScore: (name, right, total, time) =>
			`${name ? `نتيجة ${name}` : 'نتيجة صديقك'}: ${outOf(right, total)} في ${time}.`,
		yourScore: (right, total, time) => `نتيجتك: ${outOf(right, total)} في ${time}.`,
		youWin: 'فزت.',
		theyWin: 'فاز صديقك هذه المرة.',
		tie: 'تعادل.',
		sendScoreBack: 'أرسل نتيجتك إلى صديقك',
		shareWords: (right, total, game) =>
			`نتيجتي في «${game}» على Learn Maps هي ${outOf(right, total)}. هل يمكنك أن تحقق نتيجة أفضل؟`,
		todayKept: 'نتيجتك اليوم على لوحة الصدارة.',
		bestThisWeek: 'هذه أفضل نتيجة لك هذا الأسبوع.',
		seeLeaderboard: 'عرض لوحة الصدارة',
		firstTryCounts: 'لا تُحتسب إلا محاولتك الأولى اليوم.',
		notBest: 'هذه ليست أفضل نتيجة لك هذا الأسبوع. تبقى نتيجتك السابقة على لوحة الصدارة.',
		notSent: 'لم يتمكن الموقع من إرسال هذه النتيجة إلى لوحة الصدارة.',
		signIn: 'سجّل الدخول لتضع نتائجك على لوحة الصدارة'
	},

	daily: {
		kicker: (day) => `لعبة اليوم · اليوم ${num(day)}`,
		streak: streakIs,
		tomorrow: (game) => `لعبة الغد هي «${game}».`,
		share: 'مشاركة',
		linkCopied: 'نُسخ الرابط. الصقه حيث تريد.',
		resultCopied: 'نُسخت النتيجة.',
		notCopied: 'لا يستطيع هذا المتصفح نسخ النتيجة.',
		done: (right, total, n) => `اكتملت. ${firstTry(right, total)}. ${streakIs(n)}`,
		continueStreak: (about, n) => `${about} تابع سلسلة أيامك: ${days(n)}.`,
		// The first word is Arabic, so that the line runs from right to left where it is pasted.
		result: (o) =>
			[
				`اليوم ${num(o.day)} · ${o.game} · Learn Maps`,
				`${o.squares} ${firstTry(o.right, o.total)}`,
				`سلسلة الأيام: ${days(o.streak)}`
			].join('\n'),
		today: 'اليوم',
		todayDone: 'اليوم · اكتملت'
	},

	share: {
		button: 'مشاركة',
		copied: 'نُسخ الرابط.',
		notCopied: 'لا يستطيع هذا المتصفح نسخ الرابط.',

		cards: {
			site: {
				kicker: (n) => `الأطلس · الدروس · ${games(n)}`,
				title: 'تعرّف على العالم على خريطة',
				line: 'شاهد كل دولة وعلمها وعاصمتها ومؤشراتها. ثم اختبر نفسك.'
			},
			play: {
				kicker: (n) => `اللعب · ${games(n)}`,
				title: 'اختر لعبة',
				line: 'أعلام وعواصم وحدود وأشكال، ولعبة جديدة كل يوم.'
			},
			pages: {
				learn: {
					kicker: 'التعلّم',
					title: 'تعرّف على الدول',
					line: 'تعرّف على قارة واحدة في كل مرة، ودولة واحدة في كل مرة.'
				},
				review: {
					kicker: 'اللعب',
					title: 'المراجعة',
					line: 'تسألك المراجعة مرة أخرى عمّا لم يكن صحيحًا، حتى تعرفه.'
				},
				leaderboard: {
					kicker: 'اللعب',
					title: 'لوحة الصدارة',
					line: 'لعبة اليوم، وأطول سلاسل الأيام، وأفضل جولة في كل لعبة.'
				},
				compare: {
					kicker: 'الأطلس',
					title: 'مؤشران',
					line: 'تمثّل كل نقطة دولة. ويحدد المؤشران موضعها.'
				},
				trueSize: {
					kicker: 'الأطلس',
					title: 'الحجم الحقيقي',
					line: 'اسحب دولة شمالًا أو جنوبًا. وشاهد كم تمدّدها الخريطة.'
				},
				projections: {
					kicker: 'الأطلس',
					title: 'الإسقاطات',
					line: 'أربع طرق لرسم العالم نفسه، وما تمدّده كل طريقة.'
				},
				sources: {
					kicker: 'Learn Maps',
					title: 'المصادر والتراخيص',
					line: 'مصادر الخرائط والمؤشرات.'
				},
				privacy: {
					kicker: 'Learn Maps',
					title: 'الخصوصية',
					line: 'ما يحفظه الموقع، وكيف يمكنك حذفه.'
				},
				terms: {
					kicker: 'Learn Maps',
					title: 'الشروط',
					line: 'شروط استخدام الموقع، بكلمات بسيطة.'
				}
			},
			atlasKicker: (group) => `الأطلس · ${group}`,
			learnKicker: (n) => `التعلّم · ${countries(n)}`,
			learnLine: 'شاهد دولها واحدة تلو الأخرى. ثم اختبر نفسك.',
			quizKicker: (quiz, n) => `${quiz} · ${countries(n)}`,
			quizLine: 'ابحث عن كل دولة على الخريطة، أو سمِّ الدولة المظلّلة.',
			gameKicker: (group) => `اللعب · ${group}`,
			landLearnKicker: (count, many) => `التعلّم · ${countUnits(count, many)}`,
			landLearnTitle: (many, name) => `${the(many)} في ${name}`,
			landLearnLine: (many) => `شاهد ${the(many)} على التوالي.`,
			landLine: (tagline) => `${tagline}.`,
			countryKicker: (continent) => `${continent} · دولة`,
			territoryKicker: (continent) => `${continent} · إقليم`,
			placeLine: (capital) =>
				`${capital ? `العاصمة: ${capital}. ` : ''}علم المكان وجيرانه ومؤشراته على الخريطة.`,
			scoreKicker: (game) => `${game || 'Learn Maps'} · تحدٍّ`,
			scoreTitle: (right, total) => `هل تتجاوز ${outOf(right, total)}؟`,
			scoreTitleAt: (right, total, game) =>
				`هل يمكنك أن تحقق نتيجة أفضل من ${outOf(right, total)} في ${gameOrSite(game)}؟`,
			scoreLine: (name, right, total, time) =>
				`نتيجة ${name || 'صديق'}: ${outOf(right, total)} في ${time}. العب الأسئلة نفسها.`,
			scoreLinePlay: (name, right, total, time) =>
				`نتيجة ${name || 'صديق'}: ${outOf(right, total)} في ${time}. العب الجولة نفسها.`
		}
	},

	review: {
		title: 'المراجعة',
		count: counted,
		link: (due) => `للمراجعة: ${dueList(due)}`,
		dueToday: (due) => `للمراجعة اليوم: ${dueList(due)}`,
		nothingDue: 'لا شيء للمراجعة اليوم',
		loading: 'يبحث الموقع عمّا يسألك عنه مرة أخرى اليوم…',
		how: (gaps) =>
			'ما لا تجيب عنه إجابة صحيحة من المحاولة الأولى في لعبة، تسألك عنه المراجعة مرة أخرى في اليوم التالي. ' +
			`وكلما أجبت عنه إجابة صحيحة من المحاولة الأولى، سألتك عنه مرة أخرى لاحقًا: بعد ${list(gaps.map((g) => num(g)))} يومًا. ` +
			'وبعد ذلك تكون قد عرفته.',
		start: (skill, n, total) =>
			n < total ? `ابدأ: ${num(n)} من ${counted[skill](total)}` : `ابدأ: ${counted[skill](n)}`,
		playGame: 'العب لعبة',
		later: 'أسئلة للمراجعة لاحقًا',
		tomorrow: (n) => `${questions(n)} غدًا`,
		thisWeek: (n) => `${questions(n)} لاحقًا هذا الأسبوع`,
		afterThisWeek: (n) => `${questions(n)} بعد هذا الأسبوع`,
		doneKicker: 'المراجعة · اكتملت',
		backToPlay: 'العودة إلى اللعب',
		progress: (n, total) => `المراجعة · ${outOf(n, total)}`,
		quit: 'خروج',
		find: (name) => `ابحث عن ${name}`,
		findHow: (one) =>
			`اختر ${the(one)} على الخريطة. في لوحة المفاتيح، اضغط Tab للتنقل وEnter للاختيار.`,
		capitalOf: (name) => `ما عاصمة ${name}؟`,
		whoseFlag: 'لمن هذا العلم؟',
		flagAlt: 'العلم المطلوب تسميته',
		whichHighlighted: (one) => `ما ${the(one)} ${fem(one) ? 'المظلّلة' : 'المظلّل'}؟`,

		feedback: {
			capital: (city, name) => `صحيح. ${city} هي عاصمة ${name}.`,
			flag: (name) => `صحيح. هذا علم ${name}.`,
			placeWithCapital: (name, capital) => `صحيح. الإجابة هي ${name}. العاصمة: ${capital}.`,
			place: (name) => `صحيح. الإجابة هي ${name}.`,
			notThat: (name) => `${name} إجابة غير صحيحة. حاول مرة أخرى.`,
			close: (chosen, target, outline) =>
				withOutline(`اقتربت. اخترت ${chosen}، و${target} من جيران هذا المكان.`, outline),
			notCorrect: (chosen, outline) => withOutline(`غير صحيح. اخترت ${chosen}.`, outline)
		}
	},

	playPage: {
		title: 'اللعب',
		games,
		leaderboard: 'لوحة الصدارة',
		heading: 'اختر لعبة',
		again: 'العب مرة أخرى',
		land: (count, many, n) => `${countUnits(count, many)} · ${games(n)}`
	},

	motion: {
		label: 'الحركة',
		levels: { smooth: 'سلسة', slow: 'بطيئة جدًا', off: 'متوقفة' }
	},

	picker: {
		world: 'العالم',
		seen: (seen, total) => `شاهدت ${outOf(seen, total)}`,
		topSeen: (top, seen, total) => `أعلى ${countries(top)} · شاهدت ${outOf(seen, total)}`
	},

	related: {
		heading: 'جرّب ذلك في لعبة'
	}
};
