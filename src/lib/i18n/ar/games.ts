import { list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

type Games = Messages['games'];

const levelInLine = { easy: 'سهل', medium: 'متوسط', hard: 'صعب', all: 'كل المستويات' };

/** A count: the forms for 0, 1, 2, 3 to 10, 11 to 99, 100 and more. */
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

/** These two are the forms after a preposition. */
const ofPlaces = (n: number) =>
	count(n, ['0 مكان', 'مكان واحد', 'مكانين', 'أماكن', 'مكانًا', 'مكان']);
const ofCountries = (n: number) =>
	count(n, ['0 دولة', 'دولة واحدة', 'دولتين', 'دول', 'دولة', 'دولة']);

const common: Games['common'] = {
	quit: 'خروج',
	changeGame: 'غيّر اللعبة',
	preparing: 'انتظر لحظة. يجهّز الموقع لعبة اليوم.',
	showAnswer: 'عرض الإجابة',
	answerIs: (name) => `الإجابة هي ${name}.`,

	howHard: 'درجة الصعوبة',
	levels: { easy: 'سهل', medium: 'متوسط', hard: 'صعب', all: 'الكل' },
	placesOfLevel: {
		easy: 'أكبر الدول وأشهرها',
		medium: 'دول متوسطة الحجم',
		hard: 'دول صغيرة',
		all: 'كل الأماكن'
	},

	whichFigures: 'أي مؤشرات',
	allFigures: (n) => `الكل: ${num(n)}`,
	allFiguresDetail: 'مؤشرات من كل المجموعات',
	groupExamples: (names) => `مثلًا: ${list(names)}`,

	title: (where, level) => `${where}، ${levelInLine[level]}`,
	done: (game, title) => `${game} · ${title} · اكتمل`,
	doneBare: (game) => `${game} · اكتمل`,

	progress: {
		pair: (n, total, title) => `الزوج ${num(n)} من ${num(total)} · ${title}`,
		map: (n, total, where) => `الخريطة ${num(n)} من ${num(total)} · ${where}`,
		place: (n, total, title) => `المكان ${num(n)} من ${num(total)} · ${title}`,
		route: (n, total, title) => `المسار ${num(n)} من ${num(total)} · ${title}`,
		set: (n, total, title) => `المجموعة ${num(n)} من ${num(total)} · ${title}`
	},

	start: {
		pairs: (n) => `ابدأ: ${count(n, ['لا أزواج', 'زوج واحد', 'زوجان', 'أزواج', 'زوجًا', 'زوج'])}`,
		maps: (n) =>
			`ابدأ: ${count(n, ['لا خرائط', 'خريطة واحدة', 'خريطتان', 'خرائط', 'خريطة', 'خريطة'])}`,
		places: (n) =>
			`ابدأ: ${count(n, ['لا أماكن', 'مكان واحد', 'مكانان', 'أماكن', 'مكانًا', 'مكان'])}`,
		routes: (n) =>
			`ابدأ: ${count(n, ['لا مسارات', 'مسار واحد', 'مساران', 'مسارات', 'مسارًا', 'مسار'])}`,
		sets: (n) =>
			`ابدأ: ${count(n, ['لا مجموعات', 'مجموعة واحدة', 'مجموعتان', 'مجموعات', 'مجموعة', 'مجموعة'])}`
	},
	noPlaces: 'لا أماكن لهذه الاختيارات',

	howMany: {
		pairs: 'عدد الأزواج',
		maps: 'عدد الخرائط',
		places: 'عدد الأماكن',
		routes: 'عدد المسارات'
	},

	summary: (places, level) => `${places} · ${levelInLine[level]}`,

	guessesLeft: (n) => `التخمينات المتبقية: ${num(n)}.`,
	lastGuess: 'هذا هو التخمين الأخير.'
};

const higher: Games['higher'] = {
	about:
		'تعرض اللعبة مكانين ومؤشرًا واحدًا، مثل عدد السكان أو الغابات. اختر المكان ذا المؤشر الأعلى.',
	gaps: { easy: 'الفرق كبير', medium: 'الفرق أصغر', hard: 'الفرق صغير جدًا' },
	figureNote: (name, about) => `${name}. ${about}`,
	correct: (more, less) => `صحيح. ${more.name}: ${more.figure}. ${less.name}: ${less.figure}.`,
	notCorrect: (more, less) =>
		`غير صحيح. ${more.name}: ${more.figure}. ${less.name}: ${less.figure}.`,
	summaryAll: (places, n, level) => `${places} · كل المؤشرات الـ${num(n)} · ${levelInLine[level]}`,
	summaryGroup: (places, group, level) => `${places} · المؤشرات: ${group} · ${levelInLine[level]}`
};

const whichFigure: Games['whichFigure'] = {
	about:
		'تعرض ألوان الخريطة مؤشرًا واحدًا، مثل الأمطار أو العمر الوسيط. لا تذكر الخريطة اسم المؤشر. اختر المؤشر من 4 أسماء. تعرض كل خريطة العالم أو قارة واحدة.',
	ask: 'ماذا تعرض هذه الخريطة؟',
	darker: 'اللون الأغمق يعني مؤشرًا أعلى.',
	correct: (name, about) => `صحيح. تعرض الخريطة هذا المؤشر: ${name}. ${about}`,
	notCorrect: (name) => `غير صحيح. لا تعرض الخريطة هذا المؤشر: ${name}.`,
	summaryAll: (n) => `كل المؤشرات الـ${num(n)} · العالم وكل قارة`,
	summaryGroup: (group) => `المؤشرات: ${group} · العالم وكل قارة`
};

const answerIsTo: Games['hot']['answerIsTo'] = {
	north: 'الإجابة إلى الشمال.',
	'north-east': 'الإجابة إلى الشمال الشرقي.',
	east: 'الإجابة إلى الشرق.',
	'south-east': 'الإجابة إلى الجنوب الشرقي.',
	south: 'الإجابة إلى الجنوب.',
	'south-west': 'الإجابة إلى الجنوب الغربي.',
	west: 'الإجابة إلى الغرب.',
	'north-west': 'الإجابة إلى الشمال الغربي.'
};

const hot: Games['hot'] = {
	about: (guesses) =>
		`تخفي اللعبة مكانًا واحدًا. خمّن المكان. إذا كان التخمين غير صحيح، تخبرك اللعبة بالمسافة بينه وبين الإجابة وبالاتجاه إلى الإجابة. ويبيّن لون التخمين على الخريطة هذه المسافة. عدد التخمينات: ${num(guesses)}.`,
	ask: 'ابحث عن المكان المخفي.',
	foundFirst: (name) => `صحيح. الإجابة هي ${name}. وجدتها من المحاولة الأولى.`,
	found: (name, guesses) =>
		`صحيح. الإجابة هي ${name}. وجدتها في ${count(guesses, ['0 تخمين', 'تخمين واحد', 'تخمينين', 'تخمينات', 'تخمينًا', 'تخمين'])}.`,
	answerIsTo,
	clueAway: (name, km, direction) =>
		`${name} على بعد ${num(km)} كم من الإجابة. ${answerIsTo[direction]}`,
	clueNeighbour: (name, direction) => `${name} من جيران الإجابة. ${answerIsTo[direction]}`,
	guesses: 'تخميناتك',
	tileAway: (km, direction) => `على بعد ${num(km)} كم من الإجابة. ${answerIsTo[direction]}`,
	tileNeighbour: (direction) => `من جيران الإجابة. ${answerIsTo[direction]}`,
	keyTitle: 'المسافة إلى الإجابة',
	over: (km) => `أكثر من ${num(km)} كم`,
	between: (from, to) => `من ${num(from)} كم إلى ${num(to)} كم`,
	under: (km) => `أقل من ${num(km)} كم`,
	mapAway: (km) => `${num(km)} كم`,
	mapNeighbour: 'من جيران الإجابة'
};

const routesInLine = { short: 'مسارات قصيرة', medium: 'مسارات متوسطة', long: 'مسارات طويلة' };

const route: Games['route'] = {
	about:
		'تعطيك اللعبة دولتين لا حدود مشتركة بينهما. سمِّ الدول التي تقع بينهما. يجب أن تكون كل دولة من جيران الدولة التالية. استخدم أقل عدد ممكن من الدول. يمكنك أن تسمّي الدول بأي ترتيب.',
	howFar: 'طول المسار',
	lengths: { short: 'قصير', medium: 'متوسط', long: 'طويل' },
	between: (fewest, most) =>
		plural(most, {
			one: 'دولة واحدة بين الطرفين',
			two: 'دولة واحدة أو دولتان بين الطرفين',
			few: `من ${num(fewest)} إلى ${num(most)} دول بين الطرفين`,
			other: `من ${num(fewest)} إلى ${num(most)} دولة بين الطرفين`
		}),
	title: (where, length) => `${where}، ${routesInLine[length]}`,
	summary: (places, length) => `${places} · ${routesInLine[length]}`,
	ends: (from, to) => `من ${from} إلى ${to}`,
	instruction: (least) =>
		`سمِّ الدول التي تقع بينهما. يجب أن تكون كل دولة من جيران الدولة التالية. يمر أقصر مسار عبر ${ofCountries(least)}.`,
	given: 'الدول في إجابتك',
	showRoute: 'عرض مسار',
	joinedShortest: (names) => `صحيح. المسار هو: ${list(names)}. لا يوجد مسار أقصر.`,
	joinedLonger: (names, least) =>
		`اكتمل المسار: ${list(names)}. ${plural(least, {
			one: 'تكفي دولة واحدة.',
			two: 'تكفي دولتان.',
			few: `تكفي ${num(least)} دول.`,
			other: `تكفي ${num(least)} دولة.`
		})}`,
	connected: (name) => `هذه الدولة متصلة بالمسار: ${name}.`,
	notConnected: (name) => `هذه الدولة غير متصلة بالمسار حتى الآن: ${name}.`,
	oneRoute: (names) => `مسار ممكن: ${list(names)}.`,
	askedForRoute: 'طلبت عرض مسار.',
	notNecessary: (names) => `غير ضروري: ${list(names)}.`,
	longer: 'كان مسارك أطول من أقصر مسار.',
	keyTitle: 'المسار',
	keyNotConnected: 'غير متصلة',
	keyConnected: 'متصلة',
	keyEnds: 'البداية والنهاية'
};

const sortByInLine = { area: 'حسب المساحة', population: 'حسب عدد السكان' };

const sort: Games['sort'] = {
	about: (n) =>
		`تعرض اللعبة ${count(n, ['0 شكل', 'شكلًا واحدًا', 'شكلين', 'أشكال', 'شكلًا', 'شكل'])}. يملأ كل شكل إطاره. اختر الأشكال بالترتيب، من أصغر مكان إلى أكبر مكان. ثم تحقق من الترتيب.`,
	sortBy: 'الترتيب حسب',
	by: {
		area: {
			name: 'المساحة',
			detail: 'مساحة كل مكان',
			ask: 'من أصغر مساحة إلى أكبر مساحة'
		},
		population: {
			name: 'عدد السكان',
			detail: 'عدد الناس في كل مكان',
			ask: 'من أقل عدد سكان إلى أكبر عدد سكان'
		}
	},
	howManySets: (n) => `كم مجموعة من ${ofPlaces(n)}`,
	title: (where, by) => `${where}، ${sortByInLine[by]}`,
	summary: (places, by) => `${places} · ${sortByInLine[by]}`,
	instruction: (n) =>
		`اختر الأماكن الـ${num(n)} بالترتيب. يملأ كل شكل إطاره. لا يبيّن حجم الشكل حجم المكان.`,
	outlineOf: (name) => `الشكل الخارجي: ${name}`,
	position: (n) => `المرتبة ${num(n)}`,
	choose: 'اختر هذا المكان',
	toChoose: (n) =>
		plural(n, {
			one: 'اختر مكانًا آخر',
			two: 'اختر مكانين آخرين',
			few: `اختر ${num(n)} أماكن أخرى`,
			many: `اختر ${num(n)} مكانًا آخر`,
			other: `اختر ${num(n)} مكان آخر`
		}),
	check: 'تحقق من الترتيب',
	allCorrect: (n) => `صحيح. الأماكن الـ${num(n)} كلها بالترتيب الصحيح.`,
	wrongPositions: (n) =>
		`غير صحيح. في مرتبة غير صحيحة: ${count(n, ['لا أماكن', 'مكان واحد', 'مكانان', 'أماكن', 'مكانًا', 'مكان'])}.`,
	correctOrder: 'الترتيب الصحيح',
	rank: (n, name) => `${num(n)}. ${name}`,
	figurePutAt: (figure, n) => `${figure}. وضعته في المرتبة ${num(n)}.`,
	places: (names) => list(names),
	missed: (names) => `في مرتبة غير صحيحة: ${list(names)}.`
};

// The same sentences as `atlas.totals`.
const share = (of: string) => `ترسم الخريطة كل مكان بحجم يناسب حصته من ${of}.`;
const drawn: Games['resized']['drawn'] = {
	people: share('السكان'),
	'city-people': share('السكان الذين يعيشون في المدن'),
	'forest-area': share('الغابات'),
	'farmland-area': share('الأراضي الزراعية'),
	'protected-area': share('الأراضي المحمية'),
	earnings: share('قيمة كل ما يُنتَج في العالم في سنة'),
	'co2-total': share('انبعاثات CO₂'),
	'fish-catch': share('الأسماك التي تُصاد وتُربّى'),
	'coffee-crop': share('البن المزروع'),
	'cocoa-crop': share('الكاكاو المزروع'),
	'rice-crop': share('الأرز المزروع'),
	'wheat-crop': share('القمح المزروع'),
	'banana-crop': share('الموز المزروع'),
	'sugar-cane-crop': share('قصب السكر المزروع'),
	'palm-oil-crop': share('زيت النخيل المُنتَج')
};

const resized: Games['resized'] = {
	about:
		'ترسم الخريطة كل دولة بحجم يناسب حصتها من إجمالي واحد، مثل السكان أو الغابات أو الأراضي الزراعية. الدولة التي حصتها كبيرة بالنسبة إلى مساحتها تبقى كبيرة. والدولة التي حصتها صغيرة تصبح صغيرة. اختر الإجمالي من 4 أسماء.',
	ask: 'ماذا تبيّن الأحجام على هذه الخريطة؟',
	note: 'تصغّر الخريطة كل دولة حتى تساوي مساحتها حصتها من الإجمالي.',
	drawn,
	correct: (total) => `صحيح. ${drawn[total]}`,
	correctKept: (total, kept) => `صحيح. ${drawn[total]} يبقى حجم ${kept} كما هو.`,
	notCorrect: (name) => `غير صحيح. لا تبيّن الأحجام هذا الإجمالي: ${name}.`,
	summary: (maps) =>
		`${count(maps, ['لا خرائط', 'خريطة واحدة', 'خريطتان', 'خرائط', 'خريطة', 'خريطة'])} · العالم وكل قارة`
};

const side = { N: 'ش', S: 'ج', E: 'ق', W: 'غ' };

const north: Games['north'] = {
	about:
		'تعرض اللعبة عاصمتين واتجاهًا واحدًا. اختر العاصمة الأبعد في هذا الاتجاه. بعد إجابتك، تعرض الخريطة العاصمتين. في اتجاهي الشرق والغرب، تكون العاصمتان دائمًا في القارة نفسها.',
	gaps: { easy: 'المسافة كبيرة', medium: 'المسافة أصغر', hard: 'المسافة بضع درجات' },
	ask: {
		north: 'ما العاصمة الأبعد شمالًا؟',
		south: 'ما العاصمة الأبعد جنوبًا؟',
		east: 'ما العاصمة الأبعد شرقًا؟',
		west: 'ما العاصمة الأبعد غربًا؟'
	},
	capitalOf: (capital, country) => `${capital}، ${country}`,
	degrees: (value, letter) =>
		`${num(value, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}° ${side[letter]}`,
	correct: (answer, other) =>
		`صحيح. ${answer.capital}: ${answer.degrees}. ${other.capital}: ${other.degrees}.`,
	notCorrect: (answer, other) =>
		`غير صحيح. ${answer.capital}: ${answer.degrees}. ${other.capital}: ${other.degrees}.`,
	pointLabel: (capital, degrees) => `${capital} ${degrees}`
};

const NTH = ['', '', 'ثاني', 'ثالث', 'رابع', 'خامس', 'سادس', 'سابع', 'ثامن', 'تاسع', 'عاشر'];

const mystery: Games['mystery'] = {
	about:
		'تصف اللعبة مكانًا بدليل واحد في كل مرة. تعطيك الأدلة حجم المكان، ثم أغرب مؤشراته، ثم قارته، ثم جيرانه، ثم عاصمته. ابحث عن المكان بأقل عدد ممكن من الأدلة. كل تخمين غير صحيح يعرض الدليل التالي.',
	ask: 'ما هذا المكان؟',
	clues: 'الأدلة',
	clue: (n) => `الدليل ${num(n)}`,
	hint: (more) => `اكتب تخمينًا أو اختر مكانًا على الخريطة. الأدلة المتبقية: ${num(more)}.`,
	lastClue: 'كان هذا هو الدليل الأخير.',
	allFigures: 'كل مؤشرات هذا المكان',
	nextClue: 'عرض الدليل التالي',
	found: (name, clues) =>
		`صحيح. الإجابة هي ${name}. استخدمت ${count(clues, ['0 دليل', 'دليلًا واحدًا', 'دليلين', 'أدلة', 'دليلًا', 'دليل'])}.`,
	notCorrect: (name) => `غير صحيح. الإجابة ليست ${name}. إليك الدليل التالي.`,
	youGuessed: (names) => `تخميناتك: ${list(names)}.`,
	askedForAnswer: 'طلبت عرض الإجابة.',

	sizeBoth: (people, area) => `عدد السكان: ${people} نسمة. مساحة اليابسة والبحيرات: ${area}.`,
	sizePeople: (people) => `عدد السكان: ${people} نسمة.`,
	sizeArea: (area) => `مساحة اليابسة والبحيرات: ${area}.`,
	northHalf: 'يقع هذا المكان في النصف الشمالي من العالم.',
	southHalf: 'يقع هذا المكان في النصف الجنوبي من العالم.',
	figure: (clue) => {
		const first =
			clue.share === null
				? `${clue.name}: ${clue.figure}.`
				: `${clue.name}: ${clue.figure}، أي ${clue.share} من الإجمالي.`;
		const top = clue.end === 'top';
		const nth = NTH[clue.place];
		const rank =
			nth === undefined
				? `هذه هي المرتبة ${num(clue.place)} من ${top ? 'الأعلى' : 'الأدنى'}`
				: `هذا ${nth ? `${nth} ` : ''}${top ? 'أعلى' : 'أدنى'} مؤشر`;
		const among = clue.countries ? ofCountries(clue.of) : ofPlaces(clue.of);
		return `${first} ${rank} بين ${among}${clue.joint ? '، بالتساوي مع غيره' : ''}.`;
	},
	inContinent: (continent) => `يقع هذا المكان في ${continent}.`,
	inContinentNoCoast: (continent) => `يقع هذا المكان في ${continent}. ليس له ساحل.`,
	inContinentIsland: (continent) => `يقع هذا المكان في ${continent}. يحيط به البحر من كل الجهات.`,
	oneNeighbour: (named) => `لهذا المكان جار واحد فقط: ${named}.`,
	oneNeighbourUnnamed: 'لهذا المكان جار واحد فقط.',
	neighbours: (n, named) => `عدد جيران هذا المكان: ${num(n)}. أحد الجيران: ${named}.`,
	neighboursUnnamed: (n) => `عدد جيران هذا المكان: ${num(n)}.`,
	noNeighboursNorth: (degrees) =>
		`ليس لهذا المكان حدود برية. يقع وسطه على ${num(degrees, { maximumFractionDigits: 0 })}° شمال خط الاستواء.`,
	noNeighboursSouth: (degrees) =>
		`ليس لهذا المكان حدود برية. يقع وسطه على ${num(degrees, { maximumFractionDigits: 0 })}° جنوب خط الاستواء.`,
	capital: (capital) => `عاصمة هذا المكان: ${capital}.`,
	firstLetter: (letter, letters) =>
		`يبدأ اسم المكان بـ«${letter}». في الاسم ${count(letters, ['0 حرف', 'حرف واحد', 'حرفان', 'أحرف', 'حرفًا', 'حرف'])}.`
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
