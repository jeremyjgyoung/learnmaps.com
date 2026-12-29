import { atStart, list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

type Noun = { acc: string; gen: string; genPl: string; which: string; ofWhich: string };

/** The forms of the noun that a message gets as `one`. */
const NOUN: Record<string, Noun> = {
	страна: {
		acc: 'страну',
		gen: 'страны',
		genPl: 'стран',
		which: 'какая страна',
		ofWhich: 'какой страны'
	},
	территория: {
		acc: 'территорию',
		gen: 'территории',
		genPl: 'территорий',
		which: 'какая территория',
		ofWhich: 'какой территории'
	},
	место: {
		acc: 'место',
		gen: 'места',
		genPl: 'мест',
		which: 'какое место',
		ofWhich: 'какого места'
	},
	штат: {
		acc: 'штат',
		gen: 'штата',
		genPl: 'штатов',
		which: 'какой штат',
		ofWhich: 'какого штата'
	},
	'субъект федерации': {
		acc: 'субъект федерации',
		gen: 'субъекта федерации',
		genPl: 'субъектов федерации',
		which: 'какой субъект федерации',
		ofWhich: 'какого субъекта федерации'
	},
	'провинция или территория': {
		acc: 'провинцию или территорию',
		gen: 'провинции или территории',
		genPl: 'провинций и территорий',
		which: 'какая провинция или территория',
		ofWhich: 'какой провинции или территории'
	},
	земля: {
		acc: 'землю',
		gen: 'земли',
		genPl: 'земель',
		which: 'какая земля',
		ofWhich: 'какой земли'
	},
	область: {
		acc: 'область',
		gen: 'области',
		genPl: 'областей',
		which: 'какая область',
		ofWhich: 'какой области'
	},
	'сообщество или город': {
		acc: 'сообщество или город',
		gen: 'сообщества или города',
		genPl: 'сообществ и городов',
		which: 'какое сообщество или какой город',
		ofWhich: 'какого сообщества или города'
	},
	префектура: {
		acc: 'префектуру',
		gen: 'префектуры',
		genPl: 'префектур',
		which: 'какая префектура',
		ofWhich: 'какой префектуры'
	},
	'штат или территория': {
		acc: 'штат или территорию',
		gen: 'штата или территории',
		genPl: 'штатов и территорий',
		which: 'какой штат или какая территория',
		ofWhich: 'какого штата или какой территории'
	},
	'провинция или район': {
		acc: 'провинцию или район',
		gen: 'провинции или района',
		genPl: 'провинций и районов',
		which: 'какая провинция или какой район',
		ofWhich: 'какой провинции или какого района'
	}
};

/** "Each state", in the accusative, by `one`. */
const EVERY: Record<string, string> = {
	штат: 'каждый штат',
	'субъект федерации': 'каждый субъект федерации',
	'провинция или территория': 'каждую провинцию и территорию',
	земля: 'каждую землю',
	область: 'каждую область',
	'сообщество или город': 'каждое сообщество и каждый город',
	префектура: 'каждую префектуру',
	'штат или территория': 'каждый штат и каждую территорию',
	'провинция или район': 'каждую провинцию и каждый район'
};

/** "Highlighted", with its noun in the accusative, by `one`. */
const LIT: Record<string, string> = {
	штат: 'выделенный штат',
	'субъект федерации': 'выделенный субъект федерации',
	'провинция или территория': 'выделенную провинцию или территорию',
	земля: 'выделенную землю',
	область: 'выделенную область',
	'сообщество или город': 'выделенное сообщество или город',
	префектура: 'выделенную префектуру',
	'штат или территория': 'выделенный штат или территорию',
	'провинция или район': 'выделенную провинцию или район'
};

/** "Is highlighted", by `one`. It agrees with the noun next to it. */
const IS_LIT: Record<string, string> = {
	штат: 'выделен',
	'субъект федерации': 'выделен',
	'сообщество или город': 'выделен',
	'провинция или район': 'выделен'
};

/** The genitive plural, by `many`. */
const OF_MANY: Record<string, string> = {
	штаты: 'штатов',
	'субъекты федерации': 'субъектов федерации',
	'провинции и территории': 'провинций и территорий',
	земли: 'земель',
	области: 'областей',
	'сообщества и города': 'сообществ и городов',
	префектуры: 'префектур',
	'штаты и территории': 'штатов и территорий',
	'провинции и районы': 'провинций и районов'
};

const acc = (one: string) => NOUN[one]?.acc ?? one;
const gen = (one: string) => NOUN[one]?.gen ?? one;
const which = (one: string) => NOUN[one]?.which ?? `что за ${one}`;

const CONTINENT: Record<string, string> = {
	Африка: 'Африку',
	Азия: 'Азию',
	Европа: 'Европу',
	'Северная Америка': 'Северную Америку',
	'Южная Америка': 'Южную Америку',
	Океания: 'Океанию'
};

/** The genitive of the name of a land. */
const LAND: Record<string, string> = {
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

const KIND: Record<string, string> = {
	река: 'реку',
	озеро: 'озеро',
	горы: 'горы',
	пустыня: 'пустыню',
	море: 'море',
	океан: 'океан'
};

const neighbours = (n: number) =>
	n === 0
		? 'Соседей нет.'
		: plural(n, {
				one: `Есть ${num(n)} сосед.`,
				few: `Есть ${num(n)} соседа.`,
				many: `Есть ${num(n)} соседей.`,
				other: `Есть ${num(n)} соседа.`
			});

const days = (n: number) =>
	plural(n, {
		one: `${num(n)} день`,
		few: `${num(n)} дня`,
		many: `${num(n)} дней`,
		other: `${num(n)} дня`
	});

const players = (n: number) =>
	plural(n, {
		one: `${num(n)} игрок`,
		few: `${num(n)} игрока`,
		many: `${num(n)} игроков`,
		other: `${num(n)} игрока`
	});

const guessesLeft = (n: number) =>
	plural(n, {
		one: `Осталась ${num(n)} попытка`,
		few: `Осталось ${num(n)} попытки`,
		many: `Осталось ${num(n)} попыток`,
		other: `Осталось ${num(n)} попытки`
	});

const KEYS = 'На клавиатуре нажимайте Tab, чтобы переходить, и Enter, чтобы выбрать.';

export const quiz: Messages['quiz'] = {
	noun: {
		country: 'страна',
		territory: 'территория',
		place: 'место'
	},

	setup: {
		where: 'Где',
		questionType: 'Тип вопроса',
		howToAnswer: 'Как отвечать',
		level: 'Уровень',
		questionCount: 'Количество вопросов',
		shapeCount: 'Количество контуров',
		pieceCount: 'Количество деталей',
		startQuestions: (count) =>
			plural(count, {
				one: `Начать: ${num(count)} вопрос`,
				few: `Начать: ${num(count)} вопроса`,
				many: `Начать: ${num(count)} вопросов`,
				other: `Начать: ${num(count)} вопроса`
			}),
		startShapes: (count) =>
			plural(count, {
				one: `Начать: ${num(count)} контур`,
				few: `Начать: ${num(count)} контура`,
				many: `Начать: ${num(count)} контуров`,
				other: `Начать: ${num(count)} контура`
			}),
		noShapes: 'Для этого выбора нет контуров',
		startPieces: (count) =>
			plural(count, {
				one: `Начать: ${num(count)} деталь`,
				few: `Начать: ${num(count)} детали`,
				many: `Начать: ${num(count)} деталей`,
				other: `Начать: ${num(count)} детали`
			}),
		summary: (where, choice) => `${where} · ${lower(choice)}`,
		summaryWithLevel: (where, level, mode) => `${where} · ${lower(level)} · ${lower(mode)}`
	},

	play: {
		question: (n, total, where) => `Вопрос ${num(n)} из ${num(total)} · ${where}`,
		whereAndChoice: (where, choice) => `${where}, ${lower(choice)}`,
		complete: (game, where) => `${game} · ${where} · раунд окончен`,
		quit: 'Закончить',
		changeGame: 'Изменить игру',
		showAnswer: 'Показать ответ',
		preparingToday: 'Сайт готовит игру дня.',
		// The nouns of the lands have no life, so this form is the same as the plain plural.
		learnUnits: (many) => `Изучить ${many}`
	},

	find: {
		title: (game, where) => `${game}: ${where}`,
		about:
			'Вы находите каждую страну на карте или называете выделенную страну. Если ответ неверный, сайт спросит об этой стране снова в разделе «Повторение».',
		aboutLand: (one, land) =>
			`Вы находите ${EVERY[one] ?? one} на карте ${LAND[land] ?? land} или называете ${LIT[one] ?? one}. Если ответ неверный, сайт спросит об этом снова в разделе «Повторение».`,
		types: {
			find: 'Найти на карте',
			name: 'Назвать страну',
			mix: 'Вперемешку'
		},
		nameUnit: (one) => `Назвать ${acc(one)}`,
		findDetail: (example) => `Пример: «Найдите на карте: ${example}». Выберите страну на карте.`,
		findDetailLand: (example, one) =>
			`Пример: «Найдите на карте: ${example}». Выберите на карте ${acc(one)}.`,
		nameDetail: 'Карта выделяет одну страну. Выберите её название.',
		nameDetailLand: (one) => `Карта выделяет ${acc(one)}. Выберите название.`,
		mixDetail: 'Игра задаёт вопросы двух типов по очереди.',
		findPlace: (name) => `Найдите на карте: ${name}`,
		chooseOnMap: `Выберите страну на карте. ${KEYS}`,
		chooseOnMapLand: (one) => `Выберите на карте ${acc(one)}. ${KEYS}`,
		whichHighlighted: 'Какая страна выделена?',
		whichHighlightedLand: (one) => `${atStart(which(one))} ${IS_LIT[one] ?? 'выделена'}?`,
		correct: (name, capital) => `Верно. Это ${name}. Столица: ${capital}.`,
		correctNoCapital: (name) => `Верно. Это ${name}.`,
		notCorrectName: (name) => `${name} — неверный ответ. Попробуйте ещё раз.`,
		notCorrect: (chosen) => `Неверно. Это ${chosen}.`,
		notCorrectShown: (chosen) => `Неверно. Это ${chosen}. Найдите контур, который пульсирует.`,
		close: (chosen, target) => `Близко. Это ${chosen}. ${atStart(target)} — сосед.`,
		closeShown: (chosen, target) =>
			`Близко. Это ${chosen}. ${atStart(target)} — сосед. Найдите контур, который пульсирует.`,
		learnContinent: (continent) => `Изучить ${CONTINENT[continent] ?? continent}`,
		changeQuiz: 'Изменить викторину',
		preparing: 'Сайт готовит викторину.'
	},

	shapes: {
		about:
			'Игра показывает один контур без карты вокруг. Размер не показан. Назовите это место. Затем карта покажет, где оно находится.',
		aboutLand: (one) =>
			`Игра показывает контур ${gen(one)} без карты вокруг. Размер не показан. Назовите ${acc(one)}. Затем карта покажет, где это.`,
		modes: {
			type: 'Ввести название',
			pick: 'Выбрать из 4'
		},
		modeDetails: {
			type: 'После каждого неверного ответа вы получаете подсказку.',
			pick: 'Так легче. Одно из 4 названий верное.'
		},
		levels: {
			easy: 'Легко',
			medium: 'Средне',
			hard: 'Сложно',
			all: 'Все'
		},
		levelDetails: {
			easy: 'Самые большие страны и контуры, которые знает большинство людей.',
			medium: 'Страны среднего размера и контуры, которые легко узнать.',
			hard: 'Маленькие страны и контуры, которые нелегко узнать.',
			all: 'Все контуры.'
		},
		allLevels: 'все уровни',
		shape: (n, total, where) => `Контур ${num(n)} из ${num(total)} · ${where}`,
		whichCountry: 'Какая это страна?',
		whichPlace: 'Какое это место?',
		whichUnit: (one) => `${atStart(which(one).replace(' ', ' это '))}?`,
		lastGuess: 'Последняя попытка',
		guessesLeft,
		wrongGuesses: 'Неверные ответы',
		hints: 'Подсказки',
		correct: (name, capital) => `Верно. Это ${name}. Столица: ${capital}.`,
		correctNoCapital: (name) => `Верно. Это ${name}.`,
		answer: (name, capital) => `Ответ: ${name}. Столица: ${capital}.`,
		answerNoCapital: (name) => `Ответ: ${name}.`,
		notCorrect: (name) => `${name} — неверный ответ.`,
		close: (name) => `Близко. ${name} — неверный ответ. Это сосед загаданного места.`,
		hintContinent: 'Континент',
		hintStatus: 'Статус',
		hintRegion: 'Регион',
		hintNeighbours: 'Соседи',
		hintCapital: 'Столица',
		noNeighbours: 'Нет соседей',
		noOtherUnit: (one) => `Нет соседних ${NOUN[one]?.genPl ?? one}`,
		neighbours: (names) => list(names),
		neighboursAndMore: (names, more) => `${names.join(', ')} и ещё ${num(more)}`
	},

	capitals: {
		about:
			'В этой игре 3 режима. Вы называете столицу страны, называете страну по её столице или ставите метку на столицу на карте. Если ответ неверный, сайт спросит об этой столице снова в разделе «Повторение».',
		aboutLand: (one) =>
			`В этой игре 3 режима. Вы называете столицу ${gen(one)}, называете ${acc(one)} по столице или ставите метку на столицу на карте. Если ответ неверный, сайт спросит об этой столице снова в разделе «Повторение».`,
		modes: {
			capital: 'Назвать столицу',
			country: 'Назвать страну',
			pin: 'Поставить метку на столицу'
		},
		modesLand: () => ({ capital: 'Назвать столицу', pin: 'Поставить метку на столицу' }),
		nameUnit: (one) => `Назвать ${acc(one)}`,
		capitalDetail: 'Карта выделяет страну. Выберите её столицу.',
		capitalDetailLand: (one) => `Карта выделяет ${acc(one)}. Выберите столицу.`,
		countryDetail: 'Вопрос называет столицу. Выберите её страну.',
		countryDetailLand: (one) => `Вопрос называет столицу. Выберите ${acc(one)}.`,
		pinDetail: (km) => `Поставьте метку на карте не дальше ${num(km)}\u00a0км от столицы.`,
		pinDetailLand: (km) => `Поставьте метку на карте не дальше ${num(km)}\u00a0км от столицы.`,
		whatCapital: (place) => `${atStart(place)}: какая столица?`,
		whichCountry: (city) => `${city} — столица какой страны?`,
		whichUnit: (city, one) => `${city} — столица ${NOUN[one]?.ofWhich ?? one}?`,
		whereIs: (city) => `Где на карте ${city}?`,
		pinHelp: (place, km) =>
			`Это столица. Место на карте: ${place}. Карта показывает контур этого места. Выберите на карте положение столицы. Метка не дальше ${num(km)}\u00a0км от неё — верный ответ. Для этого режима нужна мышь или сенсорный экран.`,
		correct: (city, place) => `Верно. ${atStart(place)}: столица — ${city}.`,
		notCorrect: (choice) => `${choice} — неверный ответ. Попробуйте ещё раз.`,
		pinCorrect: (distance, city) => `Верно. Ваша метка в ${distance} от столицы: ${city}.`,
		pinNotCorrect: (distance, city) => `Неверно. Ваша метка в ${distance} от столицы: ${city}.`,
		km: (km) => `${num(km)}\u00a0км`,
		shown: (city) => `Карта показывает положение столицы: ${city}.`,
		cityAndPlace: (city, place) => `${city}, ${place}`,
		youChose: (names) => `Вы выбрали: ${list(names)}.`,
		askedForAnswer: 'Вы попросили показать ответ.',
		pinTooFar: 'Ваша метка была слишком далеко.'
	},

	flags: {
		about:
			'В этой игре 2 режима. Вы называете страну по флагу или выбираете флаг страны из 4 флагов. Другие варианты — флаги соседних стран, поэтому некоторые из них похожи. Если ответ неверный, сайт спросит об этом флаге снова в разделе «Повторение».',
		modes: {
			flag: 'Назвать страну',
			country: 'Выбрать флаг'
		},
		modeDetails: {
			flag: 'Игра показывает флаг. Выберите его страну.',
			country: 'Карта выделяет страну. Выберите её флаг.'
		},
		whoseFlag: 'Чей это флаг?',
		whichFlag: (place) => `${atStart(place)}: какой флаг?`,
		flagToName: 'Флаг, который нужно назвать',
		flagNumber: (n) => `Флаг ${num(n)}`,
		flagOf: (place) => `Флаг: ${place}`,
		correct: (place) => `Верно. Это флаг: ${place}.`,
		notCorrectName: (name) => `${name} — неверный ответ. Попробуйте ещё раз.`,
		notCorrectFlag: (place) => `Неверно. Это флаг: ${place}. Попробуйте ещё раз.`
	},

	jigsaw: {
		about:
			'Поле показывает континент без стран. Игра даёт вам страны по одной, каждую в настоящем размере. Перетащите каждую страну на своё место. Игра не использует страны, которые слишком малы, чтобы их перетащить.',
		aboutLand: (land, many) =>
			`Поле показывает карту ${LAND[land] ?? land} без ${OF_MANY[many] ?? many}. Игра даёт вам ${many} по очереди, все в настоящем размере на карте. Перетащите каждую деталь на своё место.`,
		levels: {
			easy: 'Легко',
			hard: 'Сложно'
		},
		levelDetails: {
			easy: 'Поле показывает границы.',
			hard: 'Поле — один контур без границ.'
		},
		piece: (n, total, where) => `Деталь ${num(n)} из ${num(total)} · ${where}`,
		whereGoes: (name) => `Где на поле ${name}?`,
		whereGo: (name) => `Где на поле ${name}?`,
		how: 'Перетащите деталь на своё место на поле. На клавиатуре нажимайте клавиши со стрелками, чтобы двигать деталь, и Enter, чтобы отпустить её.',
		putForMe: 'Поставить деталь на место',
		board: 'Поле пазла',
		loosePiece: (name) =>
			`${atStart(name)}: деталь не на месте. Перетащите её на своё место. На клавиатуре нажимайте клавиши со стрелками, чтобы двигать её, и Enter, чтобы отпустить.`,
		loading: 'Сайт готовит поле.',
		failed: 'Поле не загрузилось. Загрузите страницу ещё раз.',
		correct: (name) => `Верно. ${name}: деталь на месте.`,
		notCorrect: 'Неверно. Попробуйте ещё раз.',
		notCorrectOutlined: 'Неверно. Контур показывает верное положение.',
		positionOf: (name) => `Вот место для детали: ${name}.`,
		putForYou: 'Игра поставила деталь на место.',
		notFirstTry: 'С первой попытки неверно.',
		towards: {
			north: 'Верное положение — к северу от детали.',
			'north-east': 'Верное положение — к северо-востоку от детали.',
			east: 'Верное положение — к востоку от детали.',
			'south-east': 'Верное положение — к юго-востоку от детали.',
			south: 'Верное положение — к югу от детали.',
			'south-west': 'Верное положение — к юго-западу от детали.',
			west: 'Верное положение — к западу от детали.',
			'north-west': 'Верное положение — к северо-западу от детали.'
		}
	},

	map: {
		zoomIn: 'Увеличить',
		zoomOut: 'Уменьшить',
		reset: 'Сбросить',
		loading: 'Сайт рисует карту.',
		failed: 'Карта не загрузилась. Загрузите страницу ещё раз.',
		noData: 'Нет данных',
		nameAndFigure: (name, figure) => `${name} · ${figure}`,
		nameAndFigureHeard: (name, figure) => `${name}, ${figure}`,
		aUnit: (one) => atStart(one),
		aFeature: 'Объект',
		outlineToName: (one) => `Контур. Назовите ${acc(one)}`,
		outlineLoading: 'Сайт рисует контур.',
		outlineFailed: 'Контур не загрузился. Загрузите страницу ещё раз.'
	},

	guessBox: {
		typeCountry: 'Введите название страны',
		typeUnit: (one) => `Введите название ${gen(one)}`,
		yourGuess: 'Ваш ответ',
		yourAnswer: 'Ваш ответ',
		guessLabel: (one) => `Ваш ответ: название ${gen(one)}`,
		matches: 'Подходящие названия',
		noMatch: 'Подходящих названий нет.',
		matchCount: (count) =>
			count === 0
				? 'Подходящих названий нет.'
				: plural(count, {
						one: `Подходит ${num(count)} название.`,
						few: `Подходят ${num(count)} названия.`,
						many: `Подходит ${num(count)} названий.`,
						other: `Подходит ${num(count)} названия.`
					})
	},

	spoken: {
		seconds: (s) => `${num(s)}\u00a0с`,
		minutes: (min) => `${num(min)}\u00a0мин`,
		minutesSeconds: (min, s) => `${num(min)}\u00a0мин ${num(s)}\u00a0с`,
		timeLeft: (time) => `Осталось ${time}`,
		secondsLeft: (s) =>
			plural(s, {
				one: `Осталась ${num(s)} секунда.`,
				few: `Осталось ${num(s)} секунды.`,
				many: `Осталось ${num(s)} секунд.`,
				other: `Осталось ${num(s)} секунды.`
			}),
		outOf: (correct, total) => `${num(correct)} из ${num(total)}`,
		firstTry: (correct, total) => `С первой попытки верно: ${num(correct)} из ${num(total)}`,
		roundOver: (heading, correct, total) =>
			`${heading}. С первой попытки верно: ${num(correct)} из ${num(total)}.`,
		namingOver: (heading, named, total) =>
			`${heading}. Вы назвали: ${num(named)} из ${num(total)}.`,
		unnamedInRegion: (region, one, n, total) =>
			`${region}: ${one} ${num(n)} из ${num(total)}, с запада на восток`,
		unnamed: (one, n, total) => `${atStart(one)} ${num(n)} из ${num(total)}, с запада на восток`,
		unnamedInRegionPulses: (region, one, n, total) =>
			`${region}: ${one} ${num(n)} из ${num(total)}, с запада на восток. Этот контур пульсирует.`,
		unnamedPulses: (one, n, total) =>
			`${atStart(one)} ${num(n)} из ${num(total)}, с запада на восток. Этот контур пульсирует.`,
		highlightedInRegion: (one, region, count) =>
			`Карта выделяет ${acc(one)}. Регион: ${region}. ${neighbours(count)}`,
		highlighted: (one, count) => `Карта выделяет ${acc(one)}. ${neighbours(count)}`,
		namedFeature: (name, kind) => `${name}, ${kind}`,
		highlightedFeatureInRegion: (kind, region) =>
			`Карта выделяет ${KIND[kind] ?? kind}. Регион: ${region}.`,
		highlightedFeature: (kind, n, total) =>
			`Карта выделяет ${KIND[kind] ?? kind}. Это номер ${num(n)} из ${num(total)}, с запада на восток.`,
		mapChoosePlace: (title, one) => `${title}. Выберите ${acc(one)}.`,
		mapChooseFeature: (title) => `${title}. Выберите объект.`,
		mapChoosePosition: (title) => `${title}. Выберите положение мышью или на сенсорном экране.`,
		hint: (label, value) => `Подсказка. ${label}: ${value}.`,
		hintAndGuesses: (label, value, left) => `Подсказка. ${label}: ${value}. ${guessesLeft(left)}.`,
		letterHint: (hint) => `Подсказка. ${hint}.`,
		guessesLeft: (left) => `${guessesLeft(left)}.`,
		livesLeft: (left) =>
			plural(left, {
				one: `Осталась ${num(left)} жизнь.`,
				few: `Осталось ${num(left)} жизни.`,
				many: `Осталось ${num(left)} жизней.`,
				other: `Осталось ${num(left)} жизни.`
			}),
		sortPieceOut: (name) => `${atStart(name)}, место не выбрано`,
		sortPieceAt: (name, position) => `${atStart(name)}, ${num(position)}-е место`,
		boardToday: (count) => `Таблица лидеров на сегодня: ${players(count)}.`,
		boardStreaks: (count) => `Таблица серий: ${players(count)}.`,
		boardWeek: (game, count) => `${game}, эта неделя: ${players(count)}.`,
		boardAllTime: (game, count) => `${game}, всё время: ${players(count)}.`,
		rowStreak: (rank, name, streak) => `${num(rank)}-е место: ${name}. Серия: ${days(streak)}.`,
		rowStreakMine: (rank, name, streak) =>
			`${num(rank)}-е место: ${name} (вы). Серия: ${days(streak)}.`,
		rowScore: (rank, name, correct, total) =>
			`${num(rank)}-е место: ${name}. Результат: ${num(correct)} из ${num(total)}.`,
		rowScoreMine: (rank, name, correct, total) =>
			`${num(rank)}-е место: ${name} (вы). Результат: ${num(correct)} из ${num(total)}.`,
		rowTimed: (rank, name, correct, total, time) =>
			`${num(rank)}-е место: ${name}. Результат: ${num(correct)} из ${num(total)}. Время: ${time}.`,
		rowTimedMine: (rank, name, correct, total, time) =>
			`${num(rank)}-е место: ${name} (вы). Результат: ${num(correct)} из ${num(total)}. Время: ${time}.`
	}
};
