import { atStart, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

/** The 6 kinds of feature. Горы is a plural. */
const KIND: Record<string, { which: string; lit: string }> = {
	река: { which: 'Какая река', lit: 'выделена' },
	озеро: { which: 'Какое озеро', lit: 'выделено' },
	горы: { which: 'Какие горы', lit: 'выделены' },
	пустыня: { which: 'Какая пустыня', lit: 'выделена' },
	море: { which: 'Какое море', lit: 'выделено' },
	океан: { which: 'Какой океан', lit: 'выделен' }
};

const startsWith = (first: string, letters: number, words: number) => {
	const size = plural(letters, {
		one: `${num(letters)} буква`,
		few: `${num(letters)} буквы`,
		many: `${num(letters)} букв`,
		other: `${num(letters)} буквы`
	});
	const inWords = plural(words, {
		one: `${num(words)} слово`,
		few: `${num(words)} слова`,
		many: `${num(words)} слов`,
		other: `${num(words)} слова`
	});
	return words > 1
		? `Название начинается с буквы «${first}». В нём ${size} и ${inWords}.`
		: `Название начинается с буквы «${first}». В нём ${size}.`;
};

const features = (n: number) =>
	plural(n, {
		one: `${num(n)} объект`,
		few: `${num(n)} объекта`,
		many: `${num(n)} объектов`,
		other: `${num(n)} объекта`
	});

const places = (n: number) =>
	plural(n, {
		one: `${num(n)} место`,
		few: `${num(n)} места`,
		many: `${num(n)} мест`,
		other: `${num(n)} места`
	});

export const naming: Messages['naming'] = {
	kicker: (game, choices) => `${game} · ${choices.join(', ')}`,
	kickerResults: (game, choices) => `${game} · ${choices.join(', ')} · раунд окончен`,
	summary: (where, choices) => [where, ...choices.map(lower)].join(' · '),
	changeGame: 'Изменить игру',
	clock: (minutes, seconds) => `${num(minutes)}:${num(seconds, { minimumIntegerDigits: 2 })}`,

	setup: {
		about:
			'Вводите названия мест, пока карта не заполнится. Выберите место на карте, затем введите его название. Варианты ниже меняют порядок мест, то, что вы вводите, и то, чем заканчивается раунд.',
		start: (n) => `Начать: ${places(n)}`,
		noPlaces: 'Для этого выбора нет мест',

		order: 'Порядок мест',
		orders: {
			pick: {
				name: 'Выбираете вы',
				detail: 'Выберите место на карте, затем введите его название.'
			},
			any: {
				name: 'Любой порядок',
				detail:
					'Вводите названия в любом порядке. Карта закрашивает каждое место, когда вы вводите его название.'
			},
			next: {
				name: 'По одному',
				detail: 'Карта выделяет одно место, затем следующее.'
			},
			chain: {
				name: 'Соседи',
				detail: 'Можно выбирать только соседей заполненных мест. Острова идут последними.'
			},
			flag: {
				name: 'По флагу',
				detail:
					'Игра показывает флаг. Когда вы называете место с этим флагом, карта закрашивает его.'
			}
		},

		what: 'Что вводить',
		whats: {
			country: { name: 'Названия', detail: 'Введите название каждого места.' },
			capital: { name: 'Столицы', detail: 'Введите столицу каждого места.' }
		},

		which: 'Сколько мест',
		all: 'Все',
		allDetail: places,
		missed: 'Пропущенные в прошлом раунде',
		missedDetail: (n) =>
			plural(n, {
				one: `Здесь ${num(n)} место, которое вы не назвали с первой попытки в прошлом раунде.`,
				few: `Здесь ${num(n)} места, которые вы не назвали с первой попытки в прошлом раунде.`,
				many: `Здесь ${num(n)} мест, которые вы не назвали с первой попытки в прошлом раунде.`,
				other: `Здесь ${num(n)} места, которые вы не назвали с первой попытки в прошлом раунде.`
			}),
		missedNone: 'Здесь нет пропущенных мест.',

		typing: 'Как вводить',
		typings: {
			list: {
				name: 'Со списком',
				detail: 'Выбирайте из списка названий, которые подходят к введённым буквам.'
			},
			free: {
				name: 'Без списка',
				detail: 'Списка нет. Игра принимает длинное название с 1 или 2 неверными буквами.'
			}
		},

		ends: 'Чем заканчивается раунд',
		endings: {
			none: {
				name: 'Без ограничений',
				detail: 'Играйте, пока карта не заполнится или пока вы не закончите раунд.'
			},
			clock: {
				name: 'На время',
				detail: (time, n) => `У вас есть ${time} на ${places(n)}.`
			},
			lives: {
				name: (n) =>
					plural(n, {
						one: `${num(n)} жизнь`,
						few: `${num(n)} жизни`,
						many: `${num(n)} жизней`,
						other: `${num(n)} жизни`
					}),
				detail: (n) =>
					plural(n, {
						one: `Раунд заканчивается после ${num(n)} неверного названия.`,
						other: `Раунд заканчивается после ${num(n)} неверных названий.`
					}),
				notWithAnyOrder: (order) => `Недоступно с вариантом «${order}».`
			}
		}
	},

	play: {
		quit: 'Закончить',

		everyCountry: 'Назовите каждую страну',
		everyPlace: 'Назовите каждое место',
		everyCapital: 'Назовите каждую столицу',
		choosePlace: 'Выберите место, затем введите его название.',
		whichCountry: 'Какая это страна?',
		whichPlace: 'Какое это место?',
		capitalOf: (place) => `${atStart(place)}: какая столица?`,
		flagCountry: 'У какой страны этот флаг?',
		flagPlace: 'У какого места этот флаг?',
		flagCapital: 'Какая столица у места с этим флагом?',
		flagAlt: 'Флаг, который нужно назвать',

		anyOrder:
			'Вводите названия в любом порядке. Карта закрашивает каждое место, когда вы вводите его название.',
		// 21 takes the same form of the noun as 1, but there are many of them.
		neighboursOpen: (n) =>
			n === 1
				? 'Можно выбрать 1 место. Это сосед заполненного места.'
				: `Можно выбрать ${places(n)}. Это соседи заполненных мест.`,
		placesRemain: (n) =>
			n === 1 ? 'Осталось 1 место.' : `Осталось ${places(n)}. Начните с любого места.`,

		typeCountry: 'Введите страну',
		typePlace: 'Введите место',
		typeCapital: 'Введите столицу',

		correct: (name) => `Верно. Это ${name}.`,
		correctCapital: (capital, place) => `Верно. ${atStart(place)}: столица — ${capital}.`,
		notCorrect: (given) => `Неверно. ${given} — не тот ответ. Попробуйте ещё раз.`,
		notCorrectTyped: (typed) => `Неверно. «${typed}» — не тот ответ. Попробуйте ещё раз.`,
		answerIs: (name) => `Это ${name}.`,
		capitalIs: (capital, place) => `${atStart(place)}: столица — ${capital}.`,
		alreadyDone: (name) => `${atStart(name)}: название уже есть на карте.`,
		capitalAlreadyDone: (capital, place) =>
			`${atStart(place)}: столица — ${capital}. Она уже есть на карте.`,
		notInRound: (typed) => `В этом раунде нет названия «${typed}».`,

		firstLetter: 'Показать первую букву',
		showAnswer: 'Показать ответ',

		named: (n, total) => `названо: ${num(n)} из ${num(total)}`,
		shown: (n) => `показано: ${num(n)}`,
		timeLeft: (time) => `осталось ${time}`,
		livesLeft: (n) =>
			plural(n, {
				one: `осталась ${num(n)} жизнь`,
				few: `осталось ${num(n)} жизни`,
				many: `осталось ${num(n)} жизней`,
				other: `осталось ${num(n)} жизни`
			})
	},

	hints: {
		shown: startsWith,
		heard: (first, letters, words) => `Подсказка. ${startsWith(first, letters, words)}`
	},

	map: {
		capitals: 'Столицы',
		places: 'Места',
		shown: 'Показано',
		withHelp: 'Не сразу',
		named: 'Названо',
		chosen: 'Выбрано'
	},

	results: {
		titles: {
			perfect: 'Идеальный раунд',
			complete: 'Карта заполнена',
			quit: 'Раунд остановлен',
			time: 'Время вышло',
			lives: 'Жизней не осталось'
		},
		heard: {
			perfect: (named, total) => `Идеальный раунд. Вы назвали: ${num(named)} из ${num(total)}.`,
			complete: (named, total) => `Карта заполнена. Вы назвали: ${num(named)} из ${num(total)}.`,
			quit: (named, total) => `Раунд остановлен. Вы назвали: ${num(named)} из ${num(total)}.`,
			time: (named, total) => `Время вышло. Вы назвали: ${num(named)} из ${num(total)}.`,
			lives: (named, total) => `Жизней не осталось. Вы назвали: ${num(named)} из ${num(total)}.`
		},
		ring: 'названо',
		firstTry: 'С первой попытки',
		outOf: (n, total) => `${num(n)} из ${num(total)}`,
		time: 'Время',
		notNamed: (n) => `Не названо: ${num(n)}`,
		outlined: (n) =>
			n === 1
				? 'Карта показывает контур этого места. Наведите указатель на контур, чтобы увидеть название.'
				: 'Карта показывает контуры этих мест. Наведите указатель на контур, чтобы увидеть название.',
		helped: (n) => `С подсказкой, после неверного названия или показано: ${num(n)}`,
		capitalAndPlace: (capital, place) => `${capital}, ${place}`,
		playMissed: (n) => `Сыграть с пропущенными: ${num(n)}`,
		playAgain: 'Сыграть ещё раз'
	},

	landAndWater: {
		about:
			'Найдите объект на карте по названию или назовите выделенный объект. Можно также ввести название каждого объекта. Карта показывает и другие объекты того же вида, поэтому вы выбираете верную реку среди рек рядом с ней.',
		startFeatures: (n) => `Начать: ${features(n)}`,
		startQuestions: (n) =>
			plural(n, {
				one: `Начать: ${num(n)} вопрос`,
				few: `Начать: ${num(n)} вопроса`,
				many: `Начать: ${num(n)} вопросов`,
				other: `Начать: ${num(n)} вопроса`
			}),

		where: 'Где',
		everywhere: 'Везде',
		what: 'Что',
		everything: 'Всё',
		features,
		noFeatures: 'Здесь нет объектов',
		howMany: 'Сколько вопросов',

		mode: 'Как отвечать',
		modes: {
			find: {
				name: 'Найти',
				detail: 'Игра даёт название объекта. Выберите объект на карте.'
			},
			name: {
				name: 'Назвать',
				detail: 'Карта выделяет объект. Выберите его название.'
			},
			all: {
				// The name of the game "name-them-all".
				name: 'Назовите всё',
				detail:
					'Выберите объект, затем введите его название. Продолжайте, пока у каждого объекта не будет названия.'
			}
		},

		question: (n, total, choices) => `Вопрос ${num(n)} из ${num(total)} · ${choices.join(', ')}`,
		findHeading: (name) => `Где на карте ${name}?`,
		findLead: (kind) =>
			`Выберите ответ на карте. На клавиатуре нажимайте Tab, чтобы переходить, и Enter, чтобы выбрать. Это ${kind}.`,
		nameHeading: (kind) =>
			KIND[kind] ? `${KIND[kind].which} ${KIND[kind].lit}?` : `Что выделено: ${kind}?`,
		whichKind: (kind) => (KIND[kind] ? `${KIND[kind].which.replace(' ', ' это ')}?` : 'Что это?'),
		chooseFeature: 'Выберите объект, затем введите его название.',
		featuresRemain: (n) =>
			n === 1
				? 'Остался 1 объект.'
				: plural(n, {
						one: `Остался ${num(n)} объект. Начните с любого объекта.`,
						few: `Осталось ${num(n)} объекта. Начните с любого объекта.`,
						many: `Осталось ${num(n)} объектов. Начните с любого объекта.`,
						other: `Осталось ${num(n)} объекта. Начните с любого объекта.`
					}),
		typeName: 'Введите название',

		findNotCorrect: (chosen) => `Неверно. Это ${chosen}. Попробуйте ещё раз.`,
		findShown: (chosen, target) =>
			`Неверно. Это ${chosen}. Теперь карта выделяет верный ответ: ${target}.`,

		highlighted: (n) => (n === 1 ? 'Карта выделяет этот объект.' : 'Карта выделяет эти объекты.'),
		highlightedAndNamed: (n) =>
			n === 1
				? 'Карта выделяет этот объект и показывает его название.'
				: 'Карта выделяет эти объекты и показывает их названия.',

		preparing: 'Сайт готовит игру дня.'
	}
};
