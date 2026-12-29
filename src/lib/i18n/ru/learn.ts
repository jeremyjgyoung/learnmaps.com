import { list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

/** A position in an order. It goes with "место": "3-е место". */
const rank = (n: number) => `${num(n)}-е место`;

const upper = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

const CONTINENT: Record<string, { in: string; acc: string; gen: string }> = {
	Африка: { in: 'в Африке', acc: 'Африку', gen: 'Африки' },
	Азия: { in: 'в Азии', acc: 'Азию', gen: 'Азии' },
	Европа: { in: 'в Европе', acc: 'Европу', gen: 'Европы' },
	'Северная Америка': {
		in: 'в Северной Америке',
		acc: 'Северную Америку',
		gen: 'Северной Америки'
	},
	'Южная Америка': { in: 'в Южной Америке', acc: 'Южную Америку', gen: 'Южной Америки' },
	Океания: { in: 'в Океании', acc: 'Океанию', gen: 'Океании' }
};
const within = (continent: string | null) =>
	continent ? (CONTINENT[continent]?.in ?? `(${continent})`) : 'в мире';
const study = (continent: string) => `Изучить ${CONTINENT[continent]?.acc ?? continent}`;

const THE_WORLD = 'Весь мир';
/** The place of a lesson after a colon or a comma: "Африка", but "весь мир". */
const place = (where: string | null) =>
	where === null || where === THE_WORLD ? lower(THE_WORLD) : where;

/** Forms of the nouns of the lands. `any` is "any state" as an object. */
type Noun = { many: string; few: string; genPl: string; datPl: string; any: string };
const NOUN: Record<string, Noun> = {
	штат: {
		many: 'штаты',
		few: 'штата',
		genPl: 'штатов',
		datPl: 'штатам',
		any: 'любой штат'
	},
	'субъект федерации': {
		many: 'субъекты федерации',
		few: 'субъекта федерации',
		genPl: 'субъектов федерации',
		datPl: 'субъектам федерации',
		any: 'любой субъект федерации'
	},
	'провинция или территория': {
		many: 'провинции и территории',
		few: 'провинции и территории',
		genPl: 'провинций и территорий',
		datPl: 'провинциям и территориям',
		any: 'любую провинцию или территорию'
	},
	земля: {
		many: 'земли',
		few: 'земли',
		genPl: 'земель',
		datPl: 'землям',
		any: 'любую землю'
	},
	область: {
		many: 'области',
		few: 'области',
		genPl: 'областей',
		datPl: 'областям',
		any: 'любую область'
	},
	'сообщество или город': {
		many: 'сообщества и города',
		few: 'сообщества и города',
		genPl: 'сообществ и городов',
		datPl: 'сообществам и городам',
		any: 'любое сообщество или любой город'
	},
	префектура: {
		many: 'префектуры',
		few: 'префектуры',
		genPl: 'префектур',
		datPl: 'префектурам',
		any: 'любую префектуру'
	},
	'штат или территория': {
		many: 'штаты и территории',
		few: 'штата и территории',
		genPl: 'штатов и территорий',
		datPl: 'штатам и территориям',
		any: 'любой штат или любую территорию'
	},
	'провинция или район': {
		many: 'провинции и районы',
		few: 'провинции и района',
		genPl: 'провинций и районов',
		datPl: 'провинциям и районам',
		any: 'любую провинцию или любой район'
	}
};
/** The same forms by the plural, for a message that gets only `many`. */
const BY_MANY: Record<string, Noun & { one: string }> = Object.fromEntries(
	Object.entries(NOUN).map(([one, noun]) => [noun.many, { ...noun, one }])
);

/** "50 штатов", "32 субъекта федерации", "21 провинция и территория". */
const units = (n: number, many: string) => {
	const noun = BY_MANY[many];
	if (!noun) return `${num(n)} (${many})`;
	return plural(n, {
		one: `${num(n)} ${noun.one.replace(' или ', ' и ')}`,
		few: `${num(n)} ${noun.few}`,
		many: `${num(n)} ${noun.genPl}`,
		other: `${num(n)} ${noun.few}`
	});
};

const seenOf = (seen: number, total: number) => `просмотрено: ${num(seen)} из ${num(total)}`;

export const learn: Messages['learn'] = {
	common: {
		title: 'Уроки',
		noScores: 'Уроки · без подсчёта результатов',
		back: '‹ Назад',
		next: 'Далее ›',
		finish: 'Завершить ›',
		anotherLesson: 'Другой урок',
		backToLearn: '‹ Уроки',
		lastLesson: 'Ваш последний урок',
		continueWith: (name) => `Продолжить: ${name}`,
		seen: (seen, total) => upper(seenOf(seen, total)),
		seenChoose: (seen, total) =>
			`${upper(seenOf(seen, total))} · выберите название, чтобы перейти к нему`,
		capital: 'Столица',
		neighbours: 'Соседи',
		neighbourList: (names) => list(names),
		more: (name) => `Подробнее: ${name} ›`
	},

	topics: {
		places: {
			name: 'Места',
			about: 'Узнайте положение каждой страны, её столицу и соседей.'
		},
		population: {
			name: 'Население',
			about: 'Узнайте, сколько людей живёт в каждой стране и насколько плотно она населена.'
		},
		size: {
			name: 'Размер',
			about:
				'Узнайте, насколько велика каждая страна и какую часть её суши занимают леса или сельскохозяйственные земли.'
		},
		income: {
			name: 'Производство на человека',
			about:
				'Узнайте стоимость всего, что производит каждая страна, в расчёте на человека. Узнайте также, сколько лет живут и учатся её жители.'
		},
		climate: {
			name: 'Климат',
			about:
				'Узнайте, насколько тепло было в каждой стране за один год и сколько там выпало дождя и снега.'
		}
	},

	theWorld: THE_WORLD,

	standing: {
		highest: (of, continent) => `Самый высокий показатель из ${num(of)} ${within(continent)}`,
		jointHighest: (of, continent) => `Делит ${rank(1)} сверху из ${num(of)} ${within(continent)}`,
		lowest: (of, continent) => `Самый низкий показатель из ${num(of)} ${within(continent)}`,
		nth: (place, of, continent) => `${rank(place)} сверху из ${num(of)} ${within(continent)}`,
		jointNth: (place, of, continent) =>
			`Делит ${rank(place)} сверху из ${num(of)} ${within(continent)}`
	},

	index: {
		heading: 'Что вы хотите изучить?',
		topic: 'Тема',
		oneAtATime: 'Урок показывает страны по одной.',
		inOrder: 'Урок показывает страны по порядку, начиная с самого высокого показателя.',
		whichContinent: 'Какой континент?',
		worldOrContinent: 'Весь мир или континент',
		lands: 'Одна страна подробно',
		landProgress: (tagline, seen, total) => `${tagline} · ${seenOf(seen, total)}`
	},

	lesson: {
		title: (continent) => study(continent),
		at: (continent, n, total) => `${study(continent)} · ${num(n)} из ${num(total)}`,
		done: (continent) => `${study(continent)} · урок пройден`,
		sawAll: (n) =>
			plural(n, {
				one: `Вы просмотрели все ${num(n)} место`,
				few: `Вы просмотрели все ${num(n)} места`,
				many: `Вы просмотрели все ${num(n)} мест`,
				other: `Вы просмотрели все ${num(n)} места`
			}),
		doneAbout: (continent) =>
			`Урок показал каждое место ${within(continent)}: его положение, столицу и соседей. Сыграйте в игру и проверьте, сколько вы запомнили.`,
		status: 'Статус',
		ownName: 'Самоназвание',
		noLandBorders: 'Нет сухопутных границ',
		listLabel: (continent) => `Места ${within(continent)}`,
		quiz: (continent) => `Начать викторину: ${continent}`
	},

	topic: {
		title: (topic, where) => `${topic}: ${place(where)}`,
		kicker: (where, topic) => `${where} · ${topic}`,
		kickerAt: (where, topic, n, total) => `${where} · ${topic} · ${num(n)} из ${num(total)}`,
		kickerDone: (where, topic) => `${where} · ${topic} · урок пройден`,
		sawAll: (n) =>
			plural(n, {
				one: `Вы просмотрели все ${num(n)} страну`,
				few: `Вы просмотрели все ${num(n)} страны`,
				many: `Вы просмотрели все ${num(n)} стран`,
				other: `Вы просмотрели все ${num(n)} страны`
			}),
		sawTop: (n) =>
			plural(n, {
				one: `Вы просмотрели первую ${num(n)} страну`,
				few: `Вы просмотрели первые ${num(n)} страны`,
				many: `Вы просмотрели первые ${num(n)} стран`,
				other: `Вы просмотрели первые ${num(n)} страны`
			}),
		summary: (figure, continent, most) => `${figure} ${within(continent)}. Сначала ${lower(most)}.`,
		regionOrder: (region, most) => `${region} · сначала ${lower(most)}`,
		rankInWorld: (place, of) =>
			plural(of, {
				one: `${rank(place)} среди ${num(of)} страны мира`,
				other: `${rank(place)} среди ${num(of)} стран мира`
			}),
		rankInContinent: (place, of, continent) => `${rank(place)} из ${num(of)} ${within(continent)}`,
		rankInBoth: (place, of, continent, worldPlace, worldOf) =>
			`${rank(place)} из ${num(of)} ${within(continent)} · ${rank(worldPlace)} из ${num(worldOf)} в мире`,
		shareOf: (continent) => `Доля ${continent ? (CONTINENT[continent]?.gen ?? continent) : 'мира'}`,
		listLabel: (topic, continent) => `${topic} ${within(continent)}, по порядку`,
		figuresFor: (year) => `Показатели за ${year} год.`,
		atlasLink: 'Посмотреть все места и источники в Атласе'
	},

	continueCard: {
		kicker: 'Продолжить изучение',
		figure: (topic, continent) => `${topic}: ${place(continent)}`,
		continueFigure: (topic, continent) => `Продолжить: ${topic}, ${place(continent)}`,
		newHere: 'Вы впервые на сайте?',
		learnContinent: 'Изучить континент',
		aboutLesson: 'Урок показывает страны по одной. Результаты не считаются.'
	},

	land: {
		title: (the, count, many) => `${the}: ${units(count, many)}`,
		heading: (the) => the,
		chosen: (name) => `Вы выбрали: ${name}.`,
		seen: (seen, count, many) =>
			`Просмотрено: ${num(seen)} из ${num(count)} ${BY_MANY[many]?.genPl ?? ''}`.trim(),
		intro: (tagline, one) =>
			`${tagline}. Выберите на карте ${NOUN[one]?.any ?? one}. Вы также можете начать урок или сыграть в игру.`,
		learnUnits: (count, many) => `Изучить ${units(count, many)}`,
		lessonWithCapitals: (one) =>
			`Урок показывает ${NOUN[one]?.many ?? one} по очереди: положение, столицу и соседей.`,
		lessonNoCapitals: (one) =>
			`Урок показывает ${NOUN[one]?.many ?? one} по очереди: положение и соседей.`,
		// `label` is "Регион" for every land in Russian (see the glossary).
		byRegion: (many) => `${upper(many)} каждого региона`,
		figures: (many) => `Показатели ${BY_MANY[many]?.genPl ?? many}`,
		chooseFigure: 'Выберите один, чтобы раскрасить карту',
		onTheMap: (unit) => `На карте · ${unit}`,
		plainMap: 'Простая карта',
		games: 'Игры'
	},

	landLesson: {
		backTo: (name) => `‹ ${name}`,
		at: (many, n, total) => `Изучить ${many} · ${num(n)} из ${num(total)}`,
		done: (many) => `Изучить ${many} · урок пройден`,
		sawAll: (n, many) => `Вы просмотрели все ${units(n, many)}`,
		doneAbout: (many) =>
			`Вы прошли урок по ${BY_MANY[many]?.datPl ?? `теме «${many}»`}. Сыграйте в игру и проверьте, сколько вы запомнили.`,
		backToLand: (the) => `Назад: ${the}`,
		largestCity: 'Крупнейший город',
		cityIsCapital: (city) => `${city} — это также столица`,
		type: 'Тип',
		languages: 'Языки',
		joinedIn: (year) => `В ${year} году`,
		// "№" because a position would need the gender of the unit: "17-й штат", "17-я земля".
		joinedInOrder: (year, order, count) =>
			`В ${year} году, №\u00a0${num(order)} из ${num(count)} по порядку`,
		noNeighbour: (one) => `Нет соседних ${NOUN[one]?.genPl ?? 'мест'}`,
		listLabel: (many) => upper(many),
		quizUnits: (many) =>
			BY_MANY[many] ? `Начать викторину по ${BY_MANY[many].datPl}` : `Начать викторину: ${many}`,
		quizCapitals: () => 'Начать викторину по столицам'
	},

	scope: {
		all: (count) => `Все ${num(count)}`,
		every: (one) => `Все ${NOUN[one]?.many ?? one}`,
		count: (n, _one, many) => units(n, many),
		allNamed: (count, many) => `Все ${units(count, many)}`
	},

	map: {
		world: 'Карта мира',
		country: 'страна'
	}
};
