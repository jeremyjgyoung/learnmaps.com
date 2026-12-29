import { atStart, list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

type Games = Messages['games'];

const CONTINENT: Record<string, string> = {
	Африка: 'в Африке',
	Азия: 'в Азии',
	Европа: 'в Европе',
	'Северная Америка': 'в Северной Америке',
	'Южная Америка': 'в Южной Америке',
	Океания: 'в Океании'
};

/** A level in a line of small text: "Европа, легко". */
const levelInLine = {
	easy: 'легко',
	medium: 'средне',
	hard: 'сложно',
	all: 'все уровни'
};

const common: Games['common'] = {
	quit: 'Закончить',
	changeGame: 'Изменить игру',
	preparing: 'Подождите немного. Сайт готовит игру дня.',
	showAnswer: 'Показать ответ',
	answerIs: (name) => `Ответ: ${name}.`,

	howHard: 'Сложность',
	levels: { easy: 'Легко', medium: 'Средне', hard: 'Сложно', all: 'Все' },
	placesOfLevel: {
		easy: 'Самые большие и известные страны',
		medium: 'Страны среднего размера',
		hard: 'Маленькие страны',
		all: 'Все места'
	},

	whichFigures: 'Какие показатели',
	allFigures: (count) => `Все ${num(count)}`,
	allFiguresDetail: 'Показатели из всех групп',
	groupExamples: (names) => `Например: ${list(names)}`,

	title: (where, level) => `${where}, ${levelInLine[level]}`,
	done: (game, title) => `${game} · ${title} · раунд окончен`,
	doneBare: (game) => `${game} · раунд окончен`,

	progress: {
		pair: (n, total, title) => `Пара ${num(n)} из ${num(total)} · ${title}`,
		map: (n, total, where) => `Карта ${num(n)} из ${num(total)} · ${where}`,
		// "Место 3" reads as a rank.
		place: (n, total, title) => `Вопрос ${num(n)} из ${num(total)} · ${title}`,
		route: (n, total, title) => `Маршрут ${num(n)} из ${num(total)} · ${title}`,
		set: (n, total, title) => `Набор ${num(n)} из ${num(total)} · ${title}`
	},

	start: {
		pairs: (n) =>
			plural(n, {
				one: `Начать: ${num(n)} пара`,
				few: `Начать: ${num(n)} пары`,
				many: `Начать: ${num(n)} пар`,
				other: `Начать: ${num(n)} пары`
			}),
		maps: (n) =>
			plural(n, {
				one: `Начать: ${num(n)} карта`,
				few: `Начать: ${num(n)} карты`,
				many: `Начать: ${num(n)} карт`,
				other: `Начать: ${num(n)} карты`
			}),
		places: (n) =>
			plural(n, {
				one: `Начать: ${num(n)} место`,
				few: `Начать: ${num(n)} места`,
				many: `Начать: ${num(n)} мест`,
				other: `Начать: ${num(n)} места`
			}),
		routes: (n) =>
			plural(n, {
				one: `Начать: ${num(n)} маршрут`,
				few: `Начать: ${num(n)} маршрута`,
				many: `Начать: ${num(n)} маршрутов`,
				other: `Начать: ${num(n)} маршрута`
			}),
		sets: (n) =>
			plural(n, {
				one: `Начать: ${num(n)} набор`,
				few: `Начать: ${num(n)} набора`,
				many: `Начать: ${num(n)} наборов`,
				other: `Начать: ${num(n)} набора`
			})
	},
	noPlaces: 'Для этих настроек нет мест',

	howMany: {
		pairs: 'Сколько пар',
		maps: 'Сколько карт',
		places: 'Сколько мест',
		routes: 'Сколько маршрутов'
	},

	summary: (places, level) => `${places} · ${levelInLine[level]}`,

	guessesLeft: (n) =>
		plural(n, {
			one: `У вас есть ещё ${num(n)} попытка.`,
			few: `У вас есть ещё ${num(n)} попытки.`,
			many: `У вас есть ещё ${num(n)} попыток.`,
			other: `У вас есть ещё ${num(n)} попытки.`
		}),
	lastGuess: 'Это ваша последняя попытка.'
};

const higher: Games['higher'] = {
	about:
		'Игра показывает 2 места и 1 показатель, например население или лес. Выберите место, у которого показатель выше.',
	gaps: { easy: 'Большая разница', medium: 'Разница меньше', hard: 'Очень малая разница' },
	figureNote: (name, about) => `${name}. ${about}`,
	correct: (more, less) => `Верно. ${more.name}: ${more.figure}. ${less.name}: ${less.figure}.`,
	notCorrect: (more, less) =>
		`Неверно. ${more.name}: ${more.figure}. ${less.name}: ${less.figure}.`,
	summaryAll: (places, count, level) =>
		`${places} · все показатели: ${num(count)} · ${levelInLine[level]}`,
	summaryGroup: (places, group, level) => `${places} · показатели: ${group} · ${levelInLine[level]}`
};

const whichFigure: Games['whichFigure'] = {
	about:
		'Цвета карты показывают 1 показатель, например медианный возраст или дождь и снег. Карта не даёт названия показателя. Выберите показатель из 4 названий. Каждая карта показывает весь мир или 1 континент.',
	ask: 'Что показывает эта карта?',
	darker: 'Чем темнее цвет, тем выше показатель.',
	correct: (name, about) => `Верно. Карта показывает «${name}». ${about}`,
	notCorrect: (name) => `Неверно. Карта показывает не «${name}».`,
	summaryAll: (count) => `Все показатели: ${num(count)} · весь мир и каждый континент`,
	summaryGroup: (group) => `Показатели: ${group} · весь мир и каждый континент`
};

const answerIsTo: Games['hot']['answerIsTo'] = {
	north: 'Загаданное место находится к северу.',
	'north-east': 'Загаданное место находится к северо-востоку.',
	east: 'Загаданное место находится к востоку.',
	'south-east': 'Загаданное место находится к юго-востоку.',
	south: 'Загаданное место находится к югу.',
	'south-west': 'Загаданное место находится к юго-западу.',
	west: 'Загаданное место находится к западу.',
	'north-west': 'Загаданное место находится к северо-западу.'
};

const hot: Games['hot'] = {
	about: (guesses) =>
		plural(guesses, {
			one: `Игра загадывает 1 место. Угадайте его. Если ответ неверный, игра показывает расстояние от вашего ответа до загаданного места и направление к нему. Цвет ответа на карте показывает расстояние. У вас есть ${num(guesses)} попытка.`,
			few: `Игра загадывает 1 место. Угадайте его. Если ответ неверный, игра показывает расстояние от вашего ответа до загаданного места и направление к нему. Цвет ответа на карте показывает расстояние. У вас есть ${num(guesses)} попытки.`,
			many: `Игра загадывает 1 место. Угадайте его. Если ответ неверный, игра показывает расстояние от вашего ответа до загаданного места и направление к нему. Цвет ответа на карте показывает расстояние. У вас есть ${num(guesses)} попыток.`,
			other: `Игра загадывает 1 место. Угадайте его. Если ответ неверный, игра показывает расстояние от вашего ответа до загаданного места и направление к нему. Цвет ответа на карте показывает расстояние. У вас есть ${num(guesses)} попытки.`
		}),
	ask: 'Найдите загаданное место.',
	foundFirst: (name) => `Верно. Ответ: ${name}. Вы угадали с первой попытки.`,
	found: (name, guesses) =>
		plural(guesses, {
			one: `Верно. Ответ: ${name}. Вы угадали за ${num(guesses)} попытку.`,
			few: `Верно. Ответ: ${name}. Вы угадали за ${num(guesses)} попытки.`,
			many: `Верно. Ответ: ${name}. Вы угадали за ${num(guesses)} попыток.`,
			other: `Верно. Ответ: ${name}. Вы угадали за ${num(guesses)} попытки.`
		}),
	answerIsTo,
	clueAway: (name, km, direction) =>
		`${name}: ${num(km)}\u00a0км до загаданного места. ${answerIsTo[direction]}`,
	clueNeighbour: (name, direction) => `${name} — сосед загаданного места. ${answerIsTo[direction]}`,
	guesses: 'Ваши ответы',
	tileAway: (km, direction) => `До загаданного места ${num(km)}\u00a0км. ${answerIsTo[direction]}`,
	tileNeighbour: (direction) => `Это сосед загаданного места. ${answerIsTo[direction]}`,
	keyTitle: 'Расстояние до загаданного места',
	over: (km) => `Более ${num(km)}\u00a0км`,
	between: (from, to) => `От ${num(from)} до ${num(to)}\u00a0км`,
	under: (km) => `Менее ${num(km)}\u00a0км`,
	mapAway: (km) => `${num(km)}\u00a0км`,
	mapNeighbour: 'Сосед загаданного места'
};

const routesInLine = {
	short: 'короткие маршруты',
	medium: 'средние маршруты',
	long: 'длинные маршруты'
};

const route: Games['route'] = {
	about:
		'Игра даёт 2 страны, у которых нет общей границы. Назовите страны между ними. Каждая страна должна быть соседом следующей страны. Используйте как можно меньше стран. Называть страны можно в любом порядке.',
	howFar: 'Длина маршрута',
	lengths: { short: 'Короткий', medium: 'Средний', long: 'Длинный' },
	between: (fewest, most) =>
		plural(most, {
			one: `От ${num(fewest)} до ${num(most)} страны между 2 концами`,
			other: `От ${num(fewest)} до ${num(most)} стран между 2 концами`
		}),
	title: (where, length) => `${where}, ${routesInLine[length]}`,
	summary: (places, length) => `${places} · ${routesInLine[length]}`,
	ends: (from, to) => `${from} — ${to}`,
	instruction: (least) =>
		plural(least, {
			one: `Назовите страны между ними. Каждая страна должна быть соседом следующей страны. Самый короткий маршрут проходит через ${num(least)} страну.`,
			few: `Назовите страны между ними. Каждая страна должна быть соседом следующей страны. Самый короткий маршрут проходит через ${num(least)} страны.`,
			many: `Назовите страны между ними. Каждая страна должна быть соседом следующей страны. Самый короткий маршрут проходит через ${num(least)} стран.`,
			other: `Назовите страны между ними. Каждая страна должна быть соседом следующей страны. Самый короткий маршрут проходит через ${num(least)} страны.`
		}),
	given: 'Страны в вашем ответе',
	showRoute: 'Показать маршрут',
	joinedShortest: (names) => `Верно. Маршрут: ${list(names)}. Более короткого маршрута нет.`,
	joinedLonger: (names, least) =>
		plural(least, {
			one: `Маршрут готов: ${list(names)}. Достаточно ${num(least)} страны.`,
			few: `Маршрут готов: ${list(names)}. Достаточно ${num(least)} стран.`,
			many: `Маршрут готов: ${list(names)}. Достаточно ${num(least)} стран.`,
			other: `Маршрут готов: ${list(names)}. Достаточно ${num(least)} страны.`
		}),
	connected: (name) => `${name}: есть связь с маршрутом.`,
	notConnected: (name) => `${name}: сейчас нет связи с маршрутом.`,
	oneRoute: (names) => `Один из возможных маршрутов: ${list(names)}.`,
	askedForRoute: 'Вы попросили показать маршрут.',
	notNecessary: (names) => `Лишние страны: ${list(names)}.`,
	longer: 'Ваш маршрут длиннее самого короткого.',
	keyTitle: 'Маршрут',
	keyNotConnected: 'Нет связи',
	keyConnected: 'Есть связь',
	keyEnds: 'Начало и конец'
};

const sortByInLine = { area: 'по площади', population: 'по населению' };

const sort: Games['sort'] = {
	about: (count) =>
		plural(count, {
			one: `Игра показывает ${num(count)} контур. Каждый контур заполняет свою рамку. Выберите контуры по порядку, от самого маленького места до самого большого. Затем проверьте порядок.`,
			few: `Игра показывает ${num(count)} контура. Каждый контур заполняет свою рамку. Выберите контуры по порядку, от самого маленького места до самого большого. Затем проверьте порядок.`,
			many: `Игра показывает ${num(count)} контуров. Каждый контур заполняет свою рамку. Выберите контуры по порядку, от самого маленького места до самого большого. Затем проверьте порядок.`,
			other: `Игра показывает ${num(count)} контура. Каждый контур заполняет свою рамку. Выберите контуры по порядку, от самого маленького места до самого большого. Затем проверьте порядок.`
		}),
	sortBy: 'Что сравнивать',
	by: {
		area: {
			name: 'Площадь',
			detail: 'Площадь каждого места',
			ask: 'От самой маленькой площади до самой большой'
		},
		population: {
			name: 'Население',
			detail: 'Число людей в каждом месте',
			ask: 'От самого маленького населения до самого большого'
		}
	},
	howManySets: (count) => `Сколько наборов по ${num(count)}`,
	title: (where, by) => `${where}, ${sortByInLine[by]}`,
	summary: (places, by) => `${places} · ${sortByInLine[by]}`,
	instruction: (count) =>
		plural(count, {
			one: `Выберите ${num(count)} место по порядку. Каждый контур заполняет свою рамку. Размер контура не показывает размер места.`,
			few: `Выберите ${num(count)} места по порядку. Каждый контур заполняет свою рамку. Размер контура не показывает размер места.`,
			many: `Выберите ${num(count)} мест по порядку. Каждый контур заполняет свою рамку. Размер контура не показывает размер места.`,
			other: `Выберите ${num(count)} места по порядку. Каждый контур заполняет свою рамку. Размер контура не показывает размер места.`
		}),
	outlineOf: (name) => `Контур: ${name}`,
	position: (n) => `${num(n)}-е место`,
	choose: 'Выбрать это место',
	toChoose: (n) =>
		plural(n, {
			one: `Выберите ещё ${num(n)} место`,
			few: `Выберите ещё ${num(n)} места`,
			many: `Выберите ещё ${num(n)} мест`,
			other: `Выберите ещё ${num(n)} места`
		}),
	check: 'Проверить порядок',
	allCorrect: (count) => `Верно. Все ${num(count)} стоят в верном порядке.`,
	wrongPositions: (n) => `Неверно. Не на своём месте: ${num(n)}.`,
	correctOrder: 'Верный порядок',
	rank: (n, name) => `${num(n)}. ${name}`,
	figurePutAt: (figure, n) => `${figure}. Ваш ответ: ${num(n)}-е место.`,
	places: (names) => list(names),
	missed: (names) => `Не на своём месте: ${list(names)}.`
};

/** What the sizes show. `atlas.totals` has the same sentences: keep the two the same. */
const share = (of: string) => `Размер каждого места на карте соответствует его доле от ${of}.`;

const drawn: Games['resized']['drawn'] = {
	people: share('общего числа людей'),
	'city-people': share('общего числа людей, которые живут в городах'),
	'forest-area': share('общей площади леса'),
	'farmland-area': share('общей площади сельскохозяйственных земель'),
	'protected-area': share('общей площади охраняемой суши'),
	earnings: share('стоимости всего, что производят в мире за год'),
	'co2-total': share('всех выбросов CO₂'),
	'fish-catch': share('всей выловленной и выращенной рыбы'),
	'coffee-crop': share('всего выращенного кофе'),
	'cocoa-crop': share('всего выращенного какао'),
	'rice-crop': share('всего выращенного риса'),
	'wheat-crop': share('всей выращенной пшеницы'),
	'banana-crop': share('всех выращенных бананов'),
	'sugar-cane-crop': share('всего выращенного сахарного тростника'),
	'palm-oil-crop': share('всего произведённого пальмового масла')
};

const resized: Games['resized'] = {
	about:
		'Размер каждой страны на карте соответствует её доле от общего количества, например людей, леса или сельскохозяйственных земель. Страна с большой долей для своей площади остаётся большой. Страна с маленькой долей становится маленькой. Выберите показатель из 4 названий.',
	ask: 'Что показывают размеры на этой карте?',
	note: 'Карта уменьшает каждую страну, пока её площадь не станет равна её доле от общего количества.',
	drawn,
	correct: (total) => `Верно. ${drawn[total]}`,
	correctKept: (total, kept) => `Верно. ${drawn[total]} ${kept} — без изменения размера.`,
	notCorrect: (name) => `Неверно. Размеры показывают не «${name}».`,
	summary: (maps) =>
		plural(maps, {
			one: `${num(maps)} карта · весь мир и каждый континент`,
			few: `${num(maps)} карты · весь мир и каждый континент`,
			many: `${num(maps)} карт · весь мир и каждый континент`,
			other: `${num(maps)} карты · весь мир и каждый континент`
		})
};

const side = { N: 'с.\u00a0ш.', S: 'ю.\u00a0ш.', E: 'в.\u00a0д.', W: 'з.\u00a0д.' };

const north: Games['north'] = {
	about:
		'Игра показывает 2 столицы и 1 направление. Выберите столицу, которая находится дальше в этом направлении. После вашего ответа карта показывает эти 2 столицы. Для востока и запада 2 столицы всегда находятся на одном континенте.',
	gaps: {
		easy: 'Далеко друг от друга',
		medium: 'Ближе',
		hard: 'В нескольких градусах друг от друга'
	},
	ask: {
		north: 'Какая столица севернее?',
		south: 'Какая столица южнее?',
		east: 'Какая столица восточнее?',
		west: 'Какая столица западнее?'
	},
	capitalOf: (capital, country) => `${capital}, ${country}`,
	degrees: (value, letter) =>
		`${num(value, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}°\u00a0${side[letter]}`,
	// The degrees end in a full stop, so they are not at the end of the sentence.
	correct: (answer, other) =>
		`Верно. ${answer.degrees} — ${answer.capital}. ${other.degrees} — ${other.capital}.`,
	notCorrect: (answer, other) =>
		`Неверно. ${answer.degrees} — ${answer.capital}. ${other.degrees} — ${other.capital}.`,
	pointLabel: (capital, degrees) => `${capital} ${degrees}`
};

const mystery: Games['mystery'] = {
	about:
		'Игра описывает место и даёт по 1 подсказке за раз. Подсказки называют размер места, его самые необычные показатели, континент, соседей, а затем столицу. Найдите место с помощью как можно меньшего числа подсказок. После неверного ответа появляется следующая подсказка.',
	ask: 'Какое это место?',
	clues: 'Подсказки',
	clue: (n) => `Подсказка ${num(n)}`,
	hint: (more) =>
		plural(more, {
			one: `Введите ответ или выберите место на карте. Есть ещё ${num(more)} подсказка.`,
			few: `Введите ответ или выберите место на карте. Есть ещё ${num(more)} подсказки.`,
			many: `Введите ответ или выберите место на карте. Есть ещё ${num(more)} подсказок.`,
			other: `Введите ответ или выберите место на карте. Есть ещё ${num(more)} подсказки.`
		}),
	lastClue: 'Это была последняя подсказка.',
	allFigures: 'Все показатели этого места',
	nextClue: 'Показать следующую подсказку',
	found: (name, clues) =>
		plural(clues, {
			one: `Верно. Ответ: ${name}. Вы использовали ${num(clues)} подсказку.`,
			few: `Верно. Ответ: ${name}. Вы использовали ${num(clues)} подсказки.`,
			many: `Верно. Ответ: ${name}. Вы использовали ${num(clues)} подсказок.`,
			other: `Верно. Ответ: ${name}. Вы использовали ${num(clues)} подсказки.`
		}),
	notCorrect: (name) => `Неверно. ${atStart(name)} — не тот ответ. Вот следующая подсказка.`,
	youGuessed: (names) => `Ваши ответы: ${list(names)}.`,
	askedForAnswer: 'Вы попросили показать ответ.',

	sizeBoth: (people, area) => `Население: ${people}. Площадь суши и озёр: ${area}.`,
	sizePeople: (people) => `Население: ${people}.`,
	sizeArea: (area) => `Площадь суши и озёр: ${area}.`,
	northHalf: 'Это место находится в северной половине мира.',
	southHalf: 'Это место находится в южной половине мира.',
	figure: (clue) => {
		const first =
			clue.share === null
				? `${clue.name}: ${clue.figure}.`
				: `${clue.name}: ${clue.figure}, ${clue.share} от общего количества.`;
		const top = clue.end === 'top';
		const among = clue.countries
			? plural(clue.of, { one: `${num(clue.of)} страны`, other: `${num(clue.of)} стран` })
			: plural(clue.of, {
					one: `${num(clue.of)} страны и территории`,
					other: `${num(clue.of)} стран и территорий`
				});
		const rank = `${num(clue.place)}-е место ${top ? 'сверху' : 'снизу'}`;
		if (clue.joint) return `${first} Этот показатель делит ${rank} среди ${among}.`;
		if (clue.place > 1) return `${first} Это ${rank} среди ${among}.`;
		return `${first} Это самый ${top ? 'высокий' : 'низкий'} показатель среди ${among}.`;
	},
	inContinent: (continent) => `Это место находится ${CONTINENT[continent] ?? continent}.`,
	inContinentNoCoast: (continent) =>
		`Это место находится ${CONTINENT[continent] ?? continent}. У него нет побережья.`,
	inContinentIsland: (continent) =>
		`Это место находится ${CONTINENT[continent] ?? continent}. Море окружает его со всех сторон.`,
	oneNeighbour: (named) => `У этого места только 1 сосед: ${named}.`,
	oneNeighbourUnnamed: 'У этого места только 1 сосед.',
	neighbours: (count, named) =>
		plural(count, {
			one: `У этого места ${num(count)} сосед. Один из них: ${named}.`,
			few: `У этого места ${num(count)} соседа. Один из них: ${named}.`,
			many: `У этого места ${num(count)} соседей. Один из них: ${named}.`,
			other: `У этого места ${num(count)} соседа. Один из них: ${named}.`
		}),
	neighboursUnnamed: (count) =>
		plural(count, {
			one: `У этого места ${num(count)} сосед.`,
			few: `У этого места ${num(count)} соседа.`,
			many: `У этого места ${num(count)} соседей.`,
			other: `У этого места ${num(count)} соседа.`
		}),
	noNeighboursNorth: (degrees) =>
		`У этого места нет сухопутных границ. Его середина на ${num(degrees, { maximumFractionDigits: 0 })}° севернее экватора.`,
	noNeighboursSouth: (degrees) =>
		`У этого места нет сухопутных границ. Его середина на ${num(degrees, { maximumFractionDigits: 0 })}° южнее экватора.`,
	capital: (capital) => `Столица этого места: ${capital}.`,
	firstLetter: (letter, letters) =>
		plural(letters, {
			one: `Название начинается с буквы «${letter}». В названии ${num(letters)} буква.`,
			few: `Название начинается с буквы «${letter}». В названии ${num(letters)} буквы.`,
			many: `Название начинается с буквы «${letter}». В названии ${num(letters)} букв.`,
			other: `Название начинается с буквы «${letter}». В названии ${num(letters)} буквы.`
		})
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
