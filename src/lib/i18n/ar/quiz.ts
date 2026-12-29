import { list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';
import { fem, the } from './learn.ts';

/** The noun as the object of a verb. The feminine nouns do not change. */
const OBJECT: Record<string, string> = {
	إقليم: 'إقليمًا',
	'كيان اتحادي': 'كيانًا اتحاديًا',
	'مقاطعة أو إقليم': 'مقاطعة أو إقليمًا',
	'ولاية أو إقليم': 'ولاية أو إقليمًا'
};
const object = (one: string) => OBJECT[one] ?? one;

/** An adjective after the noun agrees with the last noun: "المقاطعة أو الإقليم المظلّل". */
const shaded = (one: string) => `${the(one)} ${fem(one) ? 'المظلّلة' : 'المظلّل'}`;
/** "This" agrees with the first noun: "هذه المقاطعة أو الإقليم". */
const thisOne = (one: string) => `${/^(\S+ة|صحراء)( |$)/.test(one) ? 'هذه' : 'هذا'} ${the(one)}`;

/** A count as a label or a subject: the forms for 0, 1, 2, 3 to 10, 11 to 99, 100 and more. */
type Counted = readonly [string, string, string, string, string, string];
const count = (n: number, [zero, one, two, few, many, other]: Counted) =>
	plural(n, {
		zero,
		one,
		two,
		few: `${num(n)} ${few}`,
		many: `${num(n)} ${many}`,
		other: `${num(n)} ${other}`
	});

const seconds = (n: number) =>
	count(n, ['0 ثانية', 'ثانية واحدة', 'ثانيتان', 'ثوانٍ', 'ثانية', 'ثانية']);
const minutes = (n: number) =>
	count(n, ['0 دقيقة', 'دقيقة واحدة', 'دقيقتان', 'دقائق', 'دقيقة', 'دقيقة']);
const days = (n: number) => count(n, ['لا أيام', 'يوم واحد', 'يومان', 'أيام', 'يومًا', 'يوم']);
const players = (n: number) =>
	count(n, ['لا لاعبين', 'لاعب واحد', 'لاعبان', 'لاعبين', 'لاعبًا', 'لاعب']);

const neighbours = (n: number) => (n === 0 ? 'لا جيران.' : `عدد الجيران: ${num(n)}.`);

export const quiz: Messages['quiz'] = {
	noun: {
		country: 'دولة',
		territory: 'إقليم',
		place: 'مكان'
	},

	setup: {
		where: 'أين',
		questionType: 'نوع السؤال',
		howToAnswer: 'طريقة الإجابة',
		level: 'المستوى',
		questionCount: 'عدد الأسئلة',
		shapeCount: 'عدد الأشكال',
		pieceCount: 'عدد القطع',
		startQuestions: (n) =>
			`ابدأ: ${count(n, ['لا أسئلة', 'سؤال واحد', 'سؤالان', 'أسئلة', 'سؤالًا', 'سؤال'])}`,
		startShapes: (n) =>
			`ابدأ: ${count(n, ['لا أشكال', 'شكل واحد', 'شكلان', 'أشكال', 'شكلًا', 'شكل'])}`,
		noShapes: 'لا أشكال لهذا الاختيار',
		startPieces: (n) =>
			`ابدأ: ${count(n, ['لا قطع', 'قطعة واحدة', 'قطعتان', 'قطع', 'قطعة', 'قطعة'])}`,
		summary: (where, choice) => `${where} · ${choice}`,
		summaryWithLevel: (where, level, mode) => `${where} · ${level} · ${mode}`
	},

	play: {
		question: (n, total, where) => `السؤال ${num(n)} من ${num(total)} · ${where}`,
		whereAndChoice: (where, choice) => `${where}، ${choice}`,
		complete: (game, where) => `${game} · ${where} · اكتمل`,
		quit: 'خروج',
		changeGame: 'غيّر اللعبة',
		showAnswer: 'عرض الإجابة',
		preparingToday: 'يجهّز الموقع لعبة اليوم.',
		learnUnits: (many) => `تعرّف على ${the(many)}`
	},

	find: {
		title: (game, where) => `${game}: ${where}`,
		about:
			'ابحث عن كل دولة على الخريطة، أو سمِّ الدولة المظلّلة. إذا كانت إجابتك غير صحيحة، يتكرر السؤال عن الدولة في المراجعة.',
		aboutLand: (one, land) =>
			`ابحث عن كل ${one} على خريطة ${land}، أو سمِّ ${shaded(one)}. إذا كانت إجابتك غير صحيحة، يتكرر السؤال عن ${the(one)} في المراجعة.`,
		types: {
			find: 'ابحث على الخريطة',
			name: 'سمِّ الدولة',
			mix: 'مزيج'
		},
		nameUnit: (one) => `سمِّ ${the(one)}`,
		findDetail: (example) => `مثال: «ابحث عن ${example}». اختر الدولة على الخريطة.`,
		findDetailLand: (example, one) => `مثال: «ابحث عن ${example}». اختر ${the(one)} على الخريطة.`,
		nameDetail: 'تظلّل الخريطة دولة واحدة. اختر اسمها.',
		nameDetailLand: (one) => `تظلّل الخريطة ${object(one)}. اختر الاسم.`,
		mixDetail: 'تطرح اللعبة نوعي الأسئلة بالتناوب.',
		findPlace: (name) => `ابحث عن ${name}`,
		chooseOnMap: 'اختر الدولة على الخريطة. في لوحة المفاتيح، اضغط Tab للتنقل وEnter للاختيار.',
		chooseOnMapLand: (one) =>
			`اختر ${the(one)} على الخريطة. في لوحة المفاتيح، اضغط Tab للتنقل وEnter للاختيار.`,
		whichHighlighted: 'ما الدولة المظلّلة؟',
		whichHighlightedLand: (one) => `ما ${shaded(one)}؟`,
		correct: (name, capital) => `صحيح. الإجابة هي ${name}. العاصمة: ${capital}.`,
		correctNoCapital: (name) => `صحيح. الإجابة هي ${name}.`,
		notCorrectName: (name) => `${name} إجابة غير صحيحة. حاول مرة أخرى.`,
		notCorrect: (chosen) => `غير صحيح. اخترت ${chosen}.`,
		notCorrectShown: (chosen) => `غير صحيح. اخترت ${chosen}. ابحث عن الشكل النابض.`,
		close: (chosen, target) => `اقتربت. اخترت ${chosen}، و${target} من جيران هذا المكان.`,
		closeShown: (chosen, target) =>
			`اقتربت. اخترت ${chosen}، و${target} من جيران هذا المكان. ابحث عن الشكل النابض.`,
		learnContinent: (continent) => `تعرّف على ${continent}`,
		changeQuiz: 'غيّر الاختبار',
		preparing: 'يجهّز الموقع اختبارك.'
	},

	shapes: {
		about:
			'تعرض اللعبة شكلًا خارجيًا واحدًا بلا خريطة حوله. لا شيء يبيّن حجمه. سمِّه. ثم تبيّن الخريطة موضعه.',
		aboutLand: (one) =>
			`تعرض اللعبة شكل ${one} بلا خريطة حوله. لا شيء يبيّن حجمه. سمِّ ${the(one)}. ثم تبيّن الخريطة الموضع.`,
		modes: {
			type: 'اكتب الاسم',
			pick: 'اختر من 4'
		},
		modeDetails: {
			type: 'تحصل على تلميح بعد كل تخمين غير صحيح.',
			pick: 'هذا أسهل. اسم واحد من 4 أسماء صحيح.'
		},
		levels: {
			easy: 'سهل',
			medium: 'متوسط',
			hard: 'صعب',
			all: 'الكل'
		},
		levelDetails: {
			easy: 'أكبر الدول، والأشكال التي يعرفها معظم الناس.',
			medium: 'دول متوسطة الحجم، وأشكال يسهل التعرف عليها.',
			hard: 'دول صغيرة، وأشكال لا يسهل التعرف عليها.',
			all: 'كل الأشكال.'
		},
		allLevels: 'كل المستويات',
		shape: (n, total, where) => `الشكل ${num(n)} من ${num(total)} · ${where}`,
		whichCountry: 'ما هذه الدولة؟',
		whichPlace: 'ما هذا المكان؟',
		whichUnit: (one) => `ما ${thisOne(one)}؟`,
		lastGuess: 'التخمين الأخير',
		guessesLeft: (n) => `التخمينات المتبقية: ${num(n)}`,
		wrongGuesses: 'التخمينات غير الصحيحة',
		hints: 'التلميحات',
		correct: (name, capital) => `صحيح. الإجابة هي ${name}. العاصمة: ${capital}.`,
		correctNoCapital: (name) => `صحيح. الإجابة هي ${name}.`,
		answer: (name, capital) => `الإجابة هي ${name}. العاصمة: ${capital}.`,
		answerNoCapital: (name) => `الإجابة هي ${name}.`,
		notCorrect: (name) => `${name} إجابة غير صحيحة.`,
		close: (name) => `اقتربت. ${name} إجابة غير صحيحة. هذا المكان من جيران الإجابة.`,
		hintContinent: 'القارة',
		hintStatus: 'الوضع',
		hintRegion: 'المنطقة',
		hintNeighbours: 'الجيران',
		hintCapital: 'العاصمة',
		noNeighbours: 'لا جيران',
		noOtherUnit: (one) => `لا ${one} ${fem(one) ? 'أخرى' : 'آخر'}`,
		neighbours: (names) => list(names),
		neighboursAndMore: (names, more) =>
			`${names.join(' و')} و${plural(more, {
				one: 'جار آخر',
				two: 'جاران آخران',
				few: `${num(more)} جيران آخرين`,
				many: `${num(more)} جارًا آخر`,
				other: `${num(more)} جار آخر`
			})}`
	},

	capitals: {
		about:
			'في هذه اللعبة 3 طرق: سمِّ عاصمة دولة، أو سمِّ الدولة من عاصمتها، أو ضع دبوسًا على عاصمة على الخريطة. إذا كانت إجابتك غير صحيحة، يتكرر السؤال عن العاصمة في المراجعة.',
		aboutLand: (one) =>
			`في هذه اللعبة 3 طرق: سمِّ عاصمة ${one}، أو سمِّ ${the(one)} من اسم العاصمة، أو ضع دبوسًا على عاصمة على الخريطة. إذا كانت إجابتك غير صحيحة، يتكرر السؤال عن العاصمة في المراجعة.`,
		modes: {
			capital: 'سمِّ العاصمة',
			country: 'سمِّ الدولة',
			pin: 'ضع دبوسًا على العاصمة'
		},
		modesLand: () => ({ capital: 'سمِّ العاصمة', pin: 'ضع دبوسًا على العاصمة' }),
		nameUnit: (one) => `سمِّ ${the(one)}`,
		capitalDetail: 'تظلّل الخريطة دولة. اختر عاصمتها.',
		capitalDetailLand: (one) => `تظلّل الخريطة ${object(one)}. اختر العاصمة.`,
		countryDetail: 'يعطيك السؤال عاصمة. اختر دولتها.',
		countryDetailLand: (one) => `يعطيك السؤال عاصمة. اختر ${the(one)}.`,
		pinDetail: (km) => `ضع على الخريطة دبوسًا لا يبعد عن العاصمة أكثر من ${num(km)} كم.`,
		pinDetailLand: (km) => `ضع على الخريطة دبوسًا لا يبعد عن العاصمة أكثر من ${num(km)} كم.`,
		whatCapital: (place) => `ما عاصمة ${place}؟`,
		whichCountry: (city) => `${city} عاصمة أي دولة؟`,
		whichUnit: (city, one) => `${city} عاصمة أي ${one}؟`,
		whereIs: (city) => `أين ${city}؟`,
		pinHelp: (place, km) =>
			`هي عاصمة ${place}. ترسم الخريطة خطًا حول ${place}. اختر موضع العاصمة على الخريطة. الدبوس صحيح إذا لم يبعد عن العاصمة أكثر من ${num(km)} كم. تحتاج هذه الطريقة إلى فأرة أو شاشة لمس.`,
		correct: (city, place) => `صحيح. ${city} هي عاصمة ${place}.`,
		notCorrect: (choice) => `${choice} إجابة غير صحيحة. حاول مرة أخرى.`,
		pinCorrect: (distance, city) => `صحيح. يبعد دبوسك ${distance} عن ${city}.`,
		pinNotCorrect: (distance, city) => `غير صحيح. يبعد دبوسك ${distance} عن ${city}.`,
		km: (km) => `${num(km)} كم`,
		shown: (city) => `تبيّن الخريطة موضع ${city}.`,
		cityAndPlace: (city, place) => `${city}، ${place}`,
		youChose: (names) => `اخترت ${list(names)}.`,
		askedForAnswer: 'طلبت عرض الإجابة.',
		pinTooFar: 'كان دبوسك بعيدًا جدًا.'
	},

	flags: {
		about:
			'في هذه اللعبة طريقتان: سمِّ دولة العلم، أو اختر علم الدولة من 4 أعلام. الاختيارات الأخرى من جيران الدولة، ولذلك تتشابه بعض الاختيارات. إذا كانت إجابتك غير صحيحة، يتكرر السؤال عن العلم في المراجعة.',
		modes: {
			flag: 'سمِّ الدولة',
			country: 'اختر العلم'
		},
		modeDetails: {
			flag: 'تعرض اللعبة علمًا. اختر دولته.',
			country: 'تظلّل الخريطة دولة. اختر علمها.'
		},
		whoseFlag: 'لمن هذا العلم؟',
		whichFlag: (place) => `ما علم ${place}؟`,
		flagToName: 'العلم المطلوب تسميته',
		flagNumber: (n) => `العلم ${num(n)}`,
		flagOf: (place) => `علم ${place}`,
		correct: (place) => `صحيح. هذا علم ${place}.`,
		notCorrectName: (name) => `${name} إجابة غير صحيحة. حاول مرة أخرى.`,
		notCorrectFlag: (place) => `غير صحيح. هذا علم ${place}. حاول مرة أخرى.`
	},

	jigsaw: {
		about:
			'تعرض اللوحة قارة بلا دول في مواضعها. تعطيك اللعبة الدول واحدة تلو الأخرى، وكل دولة بحجمها الحقيقي. اسحب كل دولة إلى موضعها. لا تستخدم اللعبة الدول التي لا يمكن سحبها لصغرها.',
		aboutLand: (land, many) =>
			`تعرض اللوحة ${land} بلا ${many} في مواضعها. تعطيك اللعبة ${the(many)} قطعة بعد قطعة، وكل قطعة بحجمها الحقيقي على الخريطة. اسحب كل قطعة إلى موضعها.`,
		levels: {
			easy: 'سهل',
			hard: 'صعب'
		},
		levelDetails: {
			easy: 'تعرض اللوحة الحدود.',
			hard: 'اللوحة شكل واحد بلا حدود.'
		},
		piece: (n, total, where) => `القطعة ${num(n)} من ${num(total)} · ${where}`,
		whereGoes: (name) => `أين موضع ${name}؟`,
		whereGo: (name) => `أين موضع ${name}؟`,
		how: 'اسحب القطعة إلى موضعها على اللوحة. في لوحة المفاتيح، اضغط مفاتيح الأسهم لتحريك القطعة وEnter لإفلاتها.',
		putForMe: 'وضع القطعة في موضعها',
		board: 'لوحة الأحجية',
		loosePiece: (name) =>
			`${name}، قطعة ليست في موضعها. اسحبها إلى موضعها. في لوحة المفاتيح، اضغط مفاتيح الأسهم لتحريكها وEnter لإفلاتها.`,
		loading: 'يجهّز الموقع اللوحة.',
		failed: 'لم تُحمَّل اللوحة. حمّل الصفحة مرة أخرى.',
		correct: (name) => `صحيح. قطعة ${name} في موضعها.`,
		notCorrect: 'غير صحيح. حاول مرة أخرى.',
		notCorrectOutlined: 'غير صحيح. يبيّن الشكل الخارجي الموضع الصحيح.',
		positionOf: (name) => `هذا موضع ${name}.`,
		putForYou: 'وضعت اللعبة القطعة في موضعها.',
		notFirstTry: 'غير صحيح من المحاولة الأولى.',
		towards: {
			north: 'الموضع الصحيح شمال القطعة.',
			'north-east': 'الموضع الصحيح شمال شرق القطعة.',
			east: 'الموضع الصحيح شرق القطعة.',
			'south-east': 'الموضع الصحيح جنوب شرق القطعة.',
			south: 'الموضع الصحيح جنوب القطعة.',
			'south-west': 'الموضع الصحيح جنوب غرب القطعة.',
			west: 'الموضع الصحيح غرب القطعة.',
			'north-west': 'الموضع الصحيح شمال غرب القطعة.'
		}
	},

	map: {
		zoomIn: 'تكبير',
		zoomOut: 'تصغير',
		reset: 'إعادة الضبط',
		loading: 'يرسم الموقع الخريطة.',
		failed: 'لم تُحمَّل الخريطة. حمّل الصفحة مرة أخرى.',
		noData: 'لا توجد بيانات',
		nameAndFigure: (name, figure) => `${name} · ${figure}`,
		nameAndFigureHeard: (name, figure) => `${name}، ${figure}`,
		aUnit: (one) => one,
		aFeature: 'معلم طبيعي',
		outlineToName: (one) => `شكل خارجي. المطلوب اسم ${the(one)}`,
		outlineLoading: 'يرسم الموقع الشكل الخارجي.',
		outlineFailed: 'لم يُحمَّل الشكل الخارجي. حمّل الصفحة مرة أخرى.'
	},

	guessBox: {
		typeCountry: 'اكتب اسم دولة',
		typeUnit: (one) => `اكتب اسم ${one}`,
		yourGuess: 'تخمينك',
		yourAnswer: 'إجابتك',
		guessLabel: (one) => `تخمينك: اسم ${one}`,
		matches: 'الأسماء المطابقة',
		noMatch: 'لا يوجد اسم مطابق.',
		matchCount: (n) =>
			plural(n, {
				zero: 'لا يوجد اسم مطابق.',
				one: 'اسم واحد مطابق.',
				two: 'اسمان مطابقان.',
				few: `${num(n)} أسماء مطابقة.`,
				many: `${num(n)} اسمًا مطابقًا.`,
				other: `${num(n)} اسم مطابق.`
			})
	},

	spoken: {
		seconds,
		minutes,
		minutesSeconds: (min, s) => `${minutes(min)} و${seconds(s)}`,
		timeLeft: (time) => `الوقت المتبقي: ${time}`,
		secondsLeft: (s) => `الوقت المتبقي: ${seconds(s)}.`,
		outOf: (correct, total) => `${num(correct)} من ${num(total)}`,
		firstTry: (correct, total) => `${num(correct)} من ${num(total)} صحيحة من المحاولة الأولى`,
		roundOver: (heading, correct, total) =>
			`${heading}. ${num(correct)} من ${num(total)} صحيحة من المحاولة الأولى.`,
		namingOver: (heading, named, total) => `${heading}. سمّيت ${num(named)} من ${num(total)}.`,
		unnamedInRegion: (region, one, n, total) =>
			`${region}: ${the(one)} ${num(n)} من ${num(total)}، من الغرب إلى الشرق`,
		unnamed: (one, n, total) => `${the(one)} ${num(n)} من ${num(total)}، من الغرب إلى الشرق`,
		unnamedInRegionPulses: (region, one, n, total) =>
			`${region}: ${the(one)} ${num(n)} من ${num(total)}، من الغرب إلى الشرق. هذا هو الشكل النابض.`,
		unnamedPulses: (one, n, total) =>
			`${the(one)} ${num(n)} من ${num(total)}، من الغرب إلى الشرق. هذا هو الشكل النابض.`,
		highlightedInRegion: (one, region, n) =>
			`${shaded(one)} في هذه المنطقة: ${region}. ${neighbours(n)}`,
		highlighted: (one, n) => `هنا ${shaded(one)}. ${neighbours(n)}`,
		namedFeature: (name, kind) => `${name}، ${kind}`,
		highlightedFeatureInRegion: (kind, region) => `${shaded(kind)} في هذه المنطقة: ${region}.`,
		highlightedFeature: (kind, n, total) =>
			`${shaded(kind)} في المرتبة ${num(n)} من ${num(total)}، من الغرب إلى الشرق.`,
		mapChoosePlace: (title, one) => `${title}. اختر ${the(one)}.`,
		mapChooseFeature: (title) => `${title}. اختر المعلم الطبيعي.`,
		mapChoosePosition: (title) => `${title}. اختر الموضع بالفأرة أو بشاشة اللمس.`,
		hint: (label, value) => `تلميح. ${label}: ${value}.`,
		hintAndGuesses: (label, value, left) =>
			`تلميح. ${label}: ${value}. التخمينات المتبقية: ${num(left)}.`,
		letterHint: (hint) => `تلميح. ${hint}.`,
		guessesLeft: (left) => `التخمينات المتبقية: ${num(left)}.`,
		livesLeft: (left) => `الفرص المتبقية: ${num(left)}.`,
		sortPieceOut: (name) => `${name}، بلا مرتبة`,
		sortPieceAt: (name, position) => `${name}، المرتبة ${num(position)}`,
		boardToday: (n) => `لوحة الصدارة اليوم: ${players(n)}.`,
		boardStreaks: (n) => `لوحة سلاسل الأيام: ${players(n)}.`,
		boardWeek: (game, n) => `${game}، هذا الأسبوع: ${players(n)}.`,
		boardAllTime: (game, n) => `${game}، كل الأوقات: ${players(n)}.`,
		rowStreak: (rank, name, streak) =>
			`المرتبة ${num(rank)}: ${name}. سلسلة الأيام: ${days(streak)}.`,
		rowStreakMine: (rank, name, streak) =>
			`المرتبة ${num(rank)}: ${name} (أنت). سلسلة الأيام: ${days(streak)}.`,
		rowScore: (rank, name, correct, total) =>
			`المرتبة ${num(rank)}: ${name}. النتيجة: ${num(correct)} من ${num(total)}.`,
		rowScoreMine: (rank, name, correct, total) =>
			`المرتبة ${num(rank)}: ${name} (أنت). النتيجة: ${num(correct)} من ${num(total)}.`,
		rowTimed: (rank, name, correct, total, time) =>
			`المرتبة ${num(rank)}: ${name}. النتيجة: ${num(correct)} من ${num(total)}. الوقت: ${time}.`,
		rowTimedMine: (rank, name, correct, total, time) =>
			`المرتبة ${num(rank)}: ${name} (أنت). النتيجة: ${num(correct)} من ${num(total)}. الوقت: ${time}.`
	}
};
