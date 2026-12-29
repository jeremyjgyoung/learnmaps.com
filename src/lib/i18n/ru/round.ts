import { atStart, list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

const outOf = (right: number, total: number) => `${num(right)} из ${num(total)}`;

const firstTry = (right: number, total: number) => `С первой попытки верно: ${outOf(right, total)}`;

/** The three forms a Russian noun has after a whole number: 1 день, 3 дня, 5 дней. */
type Three = readonly [one: string, few: string, many: string];
const count = (n: number, [one, few, many]: Three) =>
	plural(n, {
		one: `${num(n)} ${one}`,
		few: `${num(n)} ${few}`,
		many: `${num(n)} ${many}`,
		other: `${num(n)} ${few}`
	});

const days = (n: number) => count(n, ['день', 'дня', 'дней']);
const games = (n: number) => count(n, ['игра', 'игры', 'игр']);
const countries = (n: number) => count(n, ['страна', 'страны', 'стран']);

const streakIs = (n: number) => `Ваша серия: ${days(n)}.`;

const counted = {
	place: (n: number) => count(n, ['место', 'места', 'мест']),
	capital: (n: number) => count(n, ['столица', 'столицы', 'столиц']),
	flag: (n: number) => count(n, ['флаг', 'флага', 'флагов'])
};

/** After "из": "10 из 21 места", "10 из 14 мест". */
const OF = {
	place: { one: 'места', other: 'мест' },
	capital: { one: 'столицы', other: 'столиц' },
	flag: { one: 'флага', other: 'флагов' }
} as const;

type Due = readonly { skill: keyof typeof counted; n: number }[];

const dueList = (due: Due) => list(due.map((d) => counted[d.skill](d.n)));

const withOutline = (feedback: string, outline: boolean) =>
	outline ? `${feedback} Найдите контур, который пульсирует.` : feedback;

/** What a place is: a country, or a part of a land. `acc` is the object of "choose". */
const NOUN: Record<string, { acc: string; which: string; lit: string }> = {
	страна: { acc: 'страну', which: 'какая страна', lit: 'выделена' },
	территория: { acc: 'территорию', which: 'какая территория', lit: 'выделена' },
	место: { acc: 'место', which: 'какое место', lit: 'выделено' },
	штат: { acc: 'штат', which: 'какой штат', lit: 'выделен' },
	'субъект федерации': {
		acc: 'субъект федерации',
		which: 'какой субъект федерации',
		lit: 'выделен'
	},
	'провинция или территория': {
		acc: 'провинцию или территорию',
		which: 'какая провинция или территория',
		lit: 'выделена'
	},
	земля: { acc: 'землю', which: 'какая земля', lit: 'выделена' },
	область: { acc: 'область', which: 'какая область', lit: 'выделена' },
	'сообщество или город': {
		acc: 'сообщество или город',
		which: 'какое сообщество или какой город',
		lit: 'выделен'
	},
	префектура: { acc: 'префектуру', which: 'какая префектура', lit: 'выделена' },
	'штат или территория': {
		acc: 'штат или территорию',
		which: 'какой штат или какая территория',
		lit: 'выделена'
	},
	'провинция или район': {
		acc: 'провинцию или район',
		which: 'какая провинция или какой район',
		lit: 'выделен'
	}
};

/** The parts of a land, by `many`. */
const UNITS: Record<string, Three> = {
	штаты: ['штат', 'штата', 'штатов'],
	'субъекты федерации': ['субъект федерации', 'субъекта федерации', 'субъектов федерации'],
	'провинции и территории': [
		'провинция и территория',
		'провинции и территории',
		'провинций и территорий'
	],
	земли: ['земля', 'земли', 'земель'],
	области: ['область', 'области', 'областей'],
	'сообщества и города': ['сообщество и город', 'сообщества и города', 'сообществ и городов'],
	префектуры: ['префектура', 'префектуры', 'префектур'],
	'штаты и территории': ['штат и территория', 'штата и территории', 'штатов и территорий'],
	'провинции и районы': ['провинция и район', 'провинции и района', 'провинций и районов']
};
const units = (n: number, many: string) =>
	UNITS[many] ? count(n, UNITS[many]) : `${num(n)} (${many})`;

/** "The states of Mexico": the name of the land in the genitive. */
const LAND: Record<string, string> = {
	США: 'США',
	Мексика: 'Мексики',
	Канада: 'Канады',
	Бразилия: 'Бразилии',
	Германия: 'Германии',
	Италия: 'Италии',
	Испания: 'Испании',
	Япония: 'Японии',
	Индия: 'Индии',
	Китай: 'Китая'
};

export const round: Messages['round'] = {
	settingUp: 'Раунд готовится…',

	score: {
		firstTry,
		ring: (value, total) => `${num(value)}/${num(total)}`,
		ringCaption: '1-я попытка',
		ringLabel: (value, total, caption) => `${caption}: ${outOf(value, total)}`
	},

	play: {
		seeResults: 'Посмотреть результаты',
		next: 'Далее',
		progress: (answered, total, right) =>
			`Вопросы с ответом: ${outOf(answered, total)}. ${firstTry(right, answered)}.`
	},

	results: {
		complete: 'Раунд окончен',
		perfect: 'Идеальный раунд',
		accuracy: 'Точность',
		// The "percent" style puts a space before the sign.
		percent: (share) => `${num(Math.round(share * 100))}%`,
		time: 'Время',
		missed: 'Посмотрите ещё раз',
		chose: (names) => `Вы выбрали: ${list(names)}.`,
		askedForAnswer: 'Вы попросили показать ответ.',
		notFirstTry: 'С первой попытки неверно.',
		replayMissed: (n) =>
			`Сыграть ещё раз: только ${count(n, ['неверный ответ', 'неверных ответа', 'неверных ответов'])}`,
		again: 'Сыграть ещё раз'
	},

	setup: {
		games: 'Игры',
		change: 'Изменить раунд',
		kept: 'Сайт сохраняет ваш выбор.',
		where: 'Где',
		everywhere: 'Везде',
		places: counted.place,
		whichPlaces: 'Какие места',
		countriesOnly: 'Только страны',
		countriesOnlyDetail: 'Члены ООН, наблюдатели при ООН, Тайвань и Косово',
		withTerritories: 'С территориями',
		addsSuchAs: (n, examples) =>
			`Добавляет ${count(n, ['территорию', 'территории', 'территорий'])}, например: ${list(examples)}.`,
		adds: (n, names) =>
			`Добавляет ${count(n, ['территорию', 'территории', 'территорий'])}: ${list(names)}.`,
		noTerritories: 'Здесь нет территорий.',
		length: (n) => num(n),
		all: 'Все',
		detail: (detail) => `: ${detail}`
	},

	after: {
		playLeaderboardRound: 'Сыграть зачётный раунд',
		countsForLeaderboard: 'Ваш результат идёт в таблицу лидеров.',
		leaderboardRound: 'Зачётный раунд',
		score: (right, total, time) => `${outOf(right, total)} за ${time}.`,
		sendToFriend: 'Отправьте ссылку другу. Друг получит те же вопросы.',
		challengeFriend: 'Бросить вызов другу',
		anotherLeaderboardRound: 'Сыграть ещё один зачётный раунд',
		challenge: 'Вызов',
		friendScore: (name, right, total, time) =>
			name
				? `${name}: результат ${outOf(right, total)} за ${time}.`
				: `Результат друга: ${outOf(right, total)} за ${time}.`,
		yourScore: (right, total, time) => `Ваш результат: ${outOf(right, total)} за ${time}.`,
		youWin: 'Вы победили.',
		theyWin: 'На этот раз победа за вашим другом.',
		tie: 'Ничья.',
		sendScoreBack: 'Отправить свой результат другу',
		shareWords: (right, total, game) =>
			`Мой результат в игре «${game}» на Learn Maps: ${outOf(right, total)}. Сможете показать результат лучше?`,
		todayKept: 'Ваш результат за сегодня — в таблице лидеров.',
		bestThisWeek: 'Это ваш лучший результат за эту неделю.',
		seeLeaderboard: 'Посмотреть таблицу лидеров',
		firstTryCounts: 'Засчитывается только ваша первая попытка за сегодня.',
		notBest:
			'Это не лучший ваш результат за эту неделю. В таблице лидеров остаётся прежний результат.',
		notSent: 'Сайт не смог отправить этот результат в таблицу лидеров.',
		signIn: 'Войти, чтобы результаты попадали в таблицу лидеров'
	},

	daily: {
		kicker: (day) => `Игра дня · день ${num(day)}`,
		streak: streakIs,
		tomorrow: (game) => `Игра на завтра: «${game}».`,
		share: 'Поделиться',
		linkCopied: 'Ссылка скопирована. Вставьте её куда хотите.',
		resultCopied: 'Результат скопирован.',
		notCopied: 'Этот браузер не может скопировать результат.',
		done: (right, total, n) => `Готово. ${firstTry(right, total)}. ${streakIs(n)}`,
		continueStreak: (about, n) => `${about} Продолжите свою серию: ${days(n)}.`,
		result: (o) =>
			[
				`Learn Maps · день ${num(o.day)} · ${o.game}`,
				`${o.squares} ${firstTry(o.right, o.total)}`,
				`Серия: ${days(o.streak)}`
			].join('\n'),
		today: 'Сегодня',
		todayDone: 'Сегодня · готово'
	},

	share: {
		button: 'Поделиться',
		copied: 'Ссылка скопирована.',
		notCopied: 'Этот браузер не может скопировать ссылку.',

		cards: {
			site: {
				kicker: (n) => `Атлас · уроки · ${games(n)}`,
				title: 'Изучите мир на карте',
				line: 'Страны, их флаги, столицы и показатели. Потом проверьте себя.'
			},
			play: {
				kicker: (n) => `Игры: ${num(n)}`,
				title: 'Выберите игру',
				line: 'Флаги, столицы, границы и контуры, и новая игра каждый день.'
			},
			pages: {
				learn: {
					kicker: 'Уроки',
					title: 'Изучите страны',
					line: 'Изучайте континенты по одному и страны по одной.'
				},
				review: {
					kicker: 'Игры',
					title: 'Повторение',
					line: 'Снова спрашивает то, что было неверно, пока вы это не запомните.'
				},
				leaderboard: {
					kicker: 'Игры',
					title: 'Таблица лидеров',
					line: 'Игра дня, самые длинные серии и лучший раунд каждой игры.'
				},
				compare: {
					kicker: 'Атлас',
					title: 'Два показателя',
					line: 'Каждая страна — это точка. Её положение дают два показателя.'
				},
				trueSize: {
					kicker: 'Атлас',
					title: 'Настоящий размер',
					line: 'Перетащите страну на север или юг. Как карта её растянет?'
				},
				projections: {
					kicker: 'Атлас',
					title: 'Проекции',
					line: 'Четыре способа нарисовать один мир и что растягивает каждый.'
				},
				sources: {
					kicker: 'Learn Maps',
					title: 'Источники и лицензии',
					line: 'Источники карт и показателей.'
				},
				privacy: {
					kicker: 'Learn Maps',
					title: 'Конфиденциальность',
					line: 'Что хранит сайт и как это удалить.'
				},
				terms: {
					kicker: 'Learn Maps',
					title: 'Условия',
					line: 'Условия использования сайта простыми словами.'
				}
			},
			atlasKicker: (group) => `Атлас · ${group}`,
			learnKicker: (n) => `Уроки · ${countries(n)}`,
			learnLine: 'Посмотрите страны по одной. Потом проверьте себя.',
			quizKicker: (quiz, n) => `${quiz} · ${countries(n)}`,
			quizLine: 'Найдите каждую страну на карте или назовите выделенную.',
			gameKicker: (group) => `Игры · ${group}`,
			landLearnKicker: (n, many) => `Уроки · ${units(n, many)}`,
			landLearnTitle: (many, the) =>
				LAND[the] ? `${atStart(many)} ${LAND[the]}` : `${the}: ${many}`,
			landLearnLine: (many) => `Посмотрите ${many} по очереди.`,
			landLine: (tagline) => `${tagline}.`,
			countryKicker: (continent) => `${continent} · страна`,
			territoryKicker: (continent) => `${continent} · территория`,
			placeLine: (capital) =>
				capital
					? `Столица: ${capital}. На карте — флаг, соседи и показатели.`
					: 'На карте — флаг, соседи и показатели.',
			scoreKicker: (game) => `${game || 'Learn Maps'} · вызов`,
			scoreTitle: (right, total) => `Лучше, чем ${outOf(right, total)}?`,
			scoreTitleAt: (right, total, game) =>
				`Сможете показать результат лучше, чем ${outOf(right, total)}, ${game ? `в игре «${game}»` : 'на Learn Maps'}?`,
			scoreLine: (name, right, total, time) =>
				`${name || 'Результат друга'}: ${outOf(right, total)} за ${time}. Ответьте на те же вопросы.`,
			scoreLinePlay: (name, right, total, time) =>
				name
					? `${name}: результат ${outOf(right, total)} за ${time}. Сыграйте тот же раунд.`
					: `Результат друга: ${outOf(right, total)} за ${time}. Сыграйте тот же раунд.`
		}
	},

	review: {
		title: 'Повторение',
		count: counted,
		link: (due) => `Повторить: ${dueList(due)}`,
		dueToday: (due) => `Повторить сегодня: ${dueList(due)}`,
		nothingDue: 'Сегодня повторять нечего',
		loading: 'Идёт поиск вопросов на сегодня…',
		how: (gaps) =>
			'Если в игре вы не ответили верно с первой попытки, раздел «Повторение» спросит об этом снова на следующий день. ' +
			`Каждый раз, когда вы отвечаете верно с первой попытки, он спросит об этом снова позже: через ${list(gaps.map((g) => num(g)))} дней. ` +
			'После этого сайт считает, что вы это знаете.',
		start: (skill, n, total) =>
			n < total
				? `Начать: ${num(n)} из ${num(total)} ${plural(total, OF[skill])}`
				: `Начать: ${counted[skill](n)}`,
		playGame: 'Сыграть в игру',
		later: 'Повторить позже',
		tomorrow: (n) => `${count(n, ['вопрос', 'вопроса', 'вопросов'])} завтра`,
		thisWeek: (n) => `${count(n, ['вопрос', 'вопроса', 'вопросов'])} позже на этой неделе`,
		afterThisWeek: (n) => `${count(n, ['вопрос', 'вопроса', 'вопросов'])} после этой недели`,
		doneKicker: 'Повторение · готово',
		backToPlay: 'Назад к играм',
		progress: (n, total) => `Повторение · ${outOf(n, total)}`,
		quit: 'Закончить',
		find: (name) => `Найдите на карте: ${name}`,
		findHow: (one) =>
			`Выберите на карте ${NOUN[one]?.acc ?? one}. На клавиатуре нажимайте Tab, чтобы переходить, и Enter, чтобы выбрать.`,
		capitalOf: (name) => `${atStart(name)}: какая столица?`,
		whoseFlag: 'Чей это флаг?',
		flagAlt: 'Флаг, который нужно назвать',
		whichHighlighted: (one) =>
			NOUN[one] ? `${atStart(NOUN[one].which)} ${NOUN[one].lit}?` : 'Какое место выделено?',

		feedback: {
			capital: (city, name) => `Верно. ${atStart(name)}: столица — ${city}.`,
			flag: (name) => `Верно. Это флаг: ${name}.`,
			placeWithCapital: (name, capital) => `Верно. Это ${name}. Столица: ${capital}.`,
			place: (name) => `Верно. Это ${name}.`,
			notThat: (name) => `${name} — неверный ответ. Попробуйте ещё раз.`,
			close: (chosen, target, outline) =>
				withOutline(`Близко. Это ${chosen}. ${atStart(target)} — сосед.`, outline),
			notCorrect: (chosen, outline) => withOutline(`Неверно. Это ${chosen}.`, outline)
		}
	},

	playPage: {
		title: 'Игры',
		games,
		leaderboard: 'Таблица лидеров',
		heading: 'Выберите игру',
		again: 'Сыграть ещё раз',
		land: (n, many, gameCount) => `${units(n, many)} · ${games(gameCount)}`
	},

	motion: {
		label: 'Движение',
		levels: { smooth: 'Плавное', slow: 'Очень медленное', off: 'Выключено' }
	},

	picker: {
		world: 'Весь мир',
		seen: (seen, total) => `Просмотрено: ${outOf(seen, total)}`,
		topSeen: (top, seen, total) => `Первые ${num(top)} · просмотрено: ${outOf(seen, total)}`
	},

	related: {
		heading: 'Попробуйте это в игре'
	}
};
