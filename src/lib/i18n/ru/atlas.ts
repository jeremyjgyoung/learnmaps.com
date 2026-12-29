import { atStart, list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

/** A position in an order. It goes with "место": "3-е". */
const nth = (n: number) => `${num(n)}-е`;

/** A year has no space between the thousands: "2011". */
const year = (y: number) => num(y, { useGrouping: false });

const tenths = (n: number) => num(n, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

const parallel = (degrees: number) =>
	`${num(Math.abs(degrees))}°\u00a0${degrees > 0 ? 'с.' : 'ю.'}\u00a0ш.`;

/** "в 1,8 раза больше настоящего размера". A decimal fraction always takes "раза". */
const larger = (times: number) => `в ${tenths(times)} раза больше настоящего размера`;

const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
const upper = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const CONTINENT: Record<string, { in: string; acc: string }> = {
	Африка: { in: 'в Африке', acc: 'Африку' },
	Азия: { in: 'в Азии', acc: 'Азию' },
	Европа: { in: 'в Европе', acc: 'Европу' },
	'Северная Америка': { in: 'в Северной Америке', acc: 'Северную Америку' },
	'Южная Америка': { in: 'в Южной Америке', acc: 'Южную Америку' },
	Океания: { in: 'в Океании', acc: 'Океанию' }
};
const inContinent = (continent: string) => CONTINENT[continent]?.in ?? `(${continent})`;

const LAND: Record<string, string> = {
	США: 'в США',
	Мексика: 'в Мексике',
	Канада: 'в Канаде',
	Бразилия: 'в Бразилии',
	Германия: 'в Германии',
	Италия: 'в Италии',
	Испания: 'в Испании',
	Япония: 'в Японии',
	Индия: 'в Индии',
	Китай: 'в Китае'
};

/** Forms of the nouns of the lands, by `many`. */
const UNITS: Record<string, { gen: string; genPl: string; datPl: string }> = {
	штаты: { gen: 'штата', genPl: 'штатов', datPl: 'штатам' },
	'субъекты федерации': {
		gen: 'субъекта федерации',
		genPl: 'субъектов федерации',
		datPl: 'субъектам федерации'
	},
	'провинции и территории': {
		gen: 'провинции и территории',
		genPl: 'провинций и территорий',
		datPl: 'провинциям и территориям'
	},
	земли: { gen: 'земли', genPl: 'земель', datPl: 'землям' },
	области: { gen: 'области', genPl: 'областей', datPl: 'областям' },
	'сообщества и города': {
		gen: 'сообщества и города',
		genPl: 'сообществ и городов',
		datPl: 'сообществам и городам'
	},
	префектуры: { gen: 'префектуры', genPl: 'префектур', datPl: 'префектурам' },
	'штаты и территории': {
		gen: 'штата и территории',
		genPl: 'штатов и территорий',
		datPl: 'штатам и территориям'
	},
	'провинции и районы': {
		gen: 'провинции и района',
		genPl: 'провинций и районов',
		datPl: 'провинциям и районам'
	}
};

/** Explains the map when each place has the size of its share. `of` follows "доле от". */
const drawn = (of: string) => `Размер каждого места на карте соответствует его доле от ${of}.`;

export const atlas: Messages['atlas'] = {
	common: {
		atlas: 'Атлас',
		inAtlas: (page) => `${page} — Атлас`,
		countries: 'Страны',
		riversAndMountains: 'Реки и горы',
		world: 'Мир',
		country: 'Страна',
		territory: 'Территория',
		noData: 'Нет данных',
		clear: 'Снять выбор',
		selected: (name) => `Вы выбрали: ${name}.`,
		sources: 'Источники и лицензии',
		twoFigures: 'Два показателя',
		trueSize: 'Настоящий размер',
		projections: 'Проекции',
		test: (game) => `Проверить себя: ${game}`,
		mapWait: 'Подождите: карта загружается.',
		mapFailed: 'Карта не загрузилась. Загрузите страницу ещё раз.'
	},

	loading: {
		figures: 'Подождите: показатели загружаются.',
		figuresFailed: 'Показатели не загрузились. Загрузите страницу ещё раз.',
		description: 'Подождите: описание загружается.',
		descriptionFailed: 'Описание не загрузилось. Загрузите страницу ещё раз.',
		capitals: 'Подождите: столицы загружаются.',
		capitalsFailed: 'Столицы не загрузились. Загрузите страницу ещё раз.',
		water: 'Подождите: реки и моря загружаются.',
		waterFailed: 'Реки и моря не загрузились. Загрузите страницу ещё раз.'
	},

	numbers: {
		ordinal: (n) => nth(n),
		percent: (n) => `${n}%`,
		under: (figure) => `менее ${figure}`,
		inYear: (figure, y) => `${figure} в ${year(y)} году`,
		withUnit: (figure, unit) => `${figure}\u00a0${unit}`,
		ofTotal: (share) => `${share} от общего количества`,
		yearLabel: (y) => year(y),
		yearsLabel: (from, to) => `${year(from)}–${year(to)}`,
		coords: (lat, lon) =>
			`${tenths(Math.abs(lat))}°\u00a0${lat >= 0 ? 'с.' : 'ю.'}\u00a0ш. ${tenths(Math.abs(lon))}°\u00a0${lon >= 0 ? 'в.' : 'з.'}\u00a0д.`,
		latitude: (degrees) => parallel(degrees),

		keyUnder: (limit) => `Менее ${limit}`,
		keyRange: (from, to) => `От ${from} до ${to}`,
		keyOver: (limit) => `${limit} и более`,

		rank: (place, of, joint, among) => {
			const count =
				among === 'countries'
					? plural(of, { one: `среди ${num(of)} страны`, other: `среди ${num(of)} стран` })
					: among === 'places'
						? plural(of, {
								one: `среди ${num(of)} страны и территории`,
								other: `среди ${num(of)} стран и территорий`
							})
						: `из ${num(of)}`;
			return `${joint ? 'делит ' : ''}${nth(place)} место ${count}`;
		},
		standout: (end, place, joint) => {
			const side = end === 'top' ? 'сверху' : 'снизу';
			if (joint) return `делит ${nth(place)} место ${side}`;
			if (place === 1) return `самый ${end === 'top' ? 'высокий' : 'низкий'} показатель`;
			return `${nth(place)} место ${side}`;
		},
		standoutInWorld: (standout, of) => `${standout} из ${num(of)}`,
		standoutInContinent: (standout, of, continent) =>
			`${standout} из ${num(of)} ${inContinent(continent)}`,
		// The name of a region cannot change its case, so it goes after a colon.
		standoutInRegion: (standout, of, region) => `${standout} из ${num(of)} (регион: ${region})`,
		standoutInLand: (standout, of, land) =>
			`${standout} из ${num(of)} ${LAND[land] ?? `(${land})`}`,

		middle: (figure) => `Показатель в середине списка: ${figure}.`,
		middleHalves: (figure) =>
			`Показатель в середине списка: ${figure}. У половины мест показатель выше, у половины — ниже.`,

		onlyHolder: (name, whole) => `${name} — единственное место в списке. Показатель: ${whole}.`,
		holderOne: (name, more, whole) =>
			`${name} — место, на которое приходится ${more ? 'больше половины' : 'половина'} общего количества. Всего у всех мест в списке: ${whole}.`,
		holdersFew: (names, more, whole) =>
			`${list(names)} — на эти места вместе приходится ${more ? 'больше половины' : 'половина'} общего количества. Всего у всех мест в списке: ${whole}.`,
		holdersMany: (count, more, whole) =>
			`На места с 1-го по ${num(count)}-е вместе приходится ${more ? 'больше половины' : 'половина'} общего количества. Всего у всех мест в списке: ${whole}.`,

		missing: (names) => `Нет данных: ${list(names)}.`,
		noCrop: (count, among) => {
			if (count === 1) {
				return among === 'countries'
					? 'По оставшейся стране учтённого производства нет. Карта её не закрашивает.'
					: 'По оставшемуся месту учтённого производства нет. Карта его не закрашивает.';
			}
			return `По остальным ${among === 'countries' ? 'странам' : 'местам'} (${num(count)}) учтённого производства нет. Карта их не закрашивает.`;
		},

		yearsOne: (y) => `Показатели за ${year(y)} год.`,
		yearsSpan: (from, to) => `Показатели за ${year(from)}–${year(to)} годы.`,
		yearsMostLast: (from, to) =>
			`Показатели за ${year(from)}–${year(to)} годы. Большинство — за ${year(to)} год.`,
		yearsMostFrom: (from, to, most) =>
			`Показатели за ${year(from)}–${year(to)} годы. Большинство — за ${year(most)} год или позже.`,
		cardYear: (y) =>
			`Большинство показателей — за ${year(y)} год. Если показатель за другой год, этот год указан.`,
		cardYears: (from, to) =>
			`Большинство показателей — за ${year(from)}–${year(to)} годы. Если показатель за другой год, этот год указан.`
	},

	compass: {
		north: 'север',
		northEast: 'северо-восток',
		east: 'восток',
		southEast: 'юго-восток',
		south: 'юг',
		southWest: 'юго-запад',
		west: 'запад',
		northWest: 'северо-запад'
	},

	home: {
		title: 'Исследуйте мир',
		seen: (seen, total) => `Просмотрено стран и территорий: ${num(seen)} из ${num(total)}`,
		heading: 'Выберите страну, чтобы узнать о ней',
		intro:
			'Это карта мира для учёбы. На сайте есть урок о каждом континенте, игры и атлас показателей.',
		find: 'Найти',
		startHere: 'Или начните здесь',
		waterCount: (find, oceans) => {
			const toFind = plural(find, {
				one: `Найдите ${num(find)} объект`,
				few: `Найдите ${num(find)} объекта`,
				many: `Найдите ${num(find)} объектов`,
				other: `Найдите ${num(find)} объекта`
			});
			const count = plural(oceans, {
				one: `${num(oceans)} океан`,
				few: `${num(oceans)} океана`,
				many: `${num(oceans)} океанов`,
				other: `${num(oceans)} океана`
			});
			return `${toFind} · ${count}`;
		},
		waterHint: 'Выберите на карте реку, озеро, горы, пустыню или море, чтобы увидеть название.',
		theOceans: 'Океаны'
	},

	find: {
		placeholder: 'Введите название страны',
		show: 'Показать список',
		hide: 'Скрыть список',
		list: 'Места',
		none: 'Такого места нет'
	},

	card: {
		share: (name) => `Поделиться: ${name}`,
		capital: 'Столица',
		continent: 'Континент',
		coast: 'Побережье',
		landlocked: 'Нет. Выхода к морю нет.',
		status: 'Статус',
		ownName: 'Самоназвание',
		about: (name) => `${atStart(name)}: описание`,
		suppliedBy: (source) => `Показатели предоставляет ${source}.`,
		rankOne: '1-е место — самый высокий показатель.',
		line: 'Линия под каждым показателем показывает его положение между самым низким и самым высоким показателем.',
		neighbours: (count) => `Соседи: ${num(count)}`,
		noNeighbours: 'Нет сухопутных границ',
		learn: (continent) => `Изучить ${CONTINENT[continent]?.acc ?? continent}`,
		quiz: (continent) => `Начать викторину: ${continent}`,
		notInLesson:
			'Этого места нет в уроках. Выберите одного из его соседей или вернитесь к карте мира.',

		standsOut: 'Чем отличается',
		allFigures: 'Все показатели',
		chooseOne: 'Выберите один, чтобы увидеть на карте',
		similar: 'Самые похожие места',
		byRank: 'По месту в списках показателей, которые есть у обоих'
	},

	unit: {
		all: (many) => `Все ${many}`,
		kind: (kind) => upper(kind),
		capital: () => 'Столица',
		capitalAndCity: 'Столица и крупнейший город',
		city: 'Крупнейший город',
		// "№" because a position would need the gender of the unit: "17-й штат", "17-я земля".
		joined: (order, count) => `№\u00a0${num(order)} из ${num(count)} по порядку`,
		languages: 'Другие языки',
		peak: 'Самая высокая точка',
		height: (peak, metres) => `${peak}, ${metres}\u00a0м`,
		figuresFrom: (who) => `Источник показателей: ${who}.`,
		rankOne: (count, many) =>
			`1-е место — самый высокий показатель среди ${num(count)} ${plural(count, {
				one: UNITS[many]?.gen ?? many,
				other: UNITS[many]?.genPl ?? many
			})}.`,
		plainMap: 'Простая карта',
		learn: (many) => `Изучить ${many} с этого места`,
		quiz: (many) =>
			UNITS[many] ? `Начать викторину по ${UNITS[many].datPl}` : `Начать викторину: ${many}`
	},

	showing: {
		label: 'Карта показывает',
		menu: 'Что показывает карта',
		places: 'Места',
		tools: 'Инструменты'
	},

	legend: {
		scale: 'Более светлый цвет показывает меньше. Более тёмный цвет показывает больше.',
		less: 'Меньше',
		more: 'Больше',
		notStarted: 'Не начато',
		seen: 'Просмотрено',
		known: 'Изучено',
		selected: 'Выбрано'
	},

	figure: {
		share: 'Поделиться этой картой',
		anchor: (name) =>
			`${name}: больше всего для своей площади. Размер этого места не меняется, а остальные места становятся меньше.`,
		allFigures: 'Все показатели',
		where: 'Где',
		withTerritories: 'С территориями',
		inOrder: (count, territories, continent, unit) => {
			const n = num(count);
			const places = territories
				? plural(count, {
						one: `${n} страна и территория`,
						few: `${n} страны и территории`,
						many: `${n} стран и территорий`,
						other: `${n} страны и территории`
					})
				: plural(count, {
						one: `${n} страна`,
						few: `${n} страны`,
						many: `${n} стран`,
						other: `${n} страны`
					});
			const where = continent === null ? '' : ` ${inContinent(continent)}`;
			return `${places}${where} по порядку · ${unit}`;
		},
		first: (end) => `Сначала ${lower(end)}`,
		ranges: 'Сколько мест в каждом диапазоне',
		holders: 'Места, где больше всего',
		have: (count, total) => `Места на карте с этим показателем: ${num(count)} из ${num(total)}.`,
		compare: 'Сравнить с другим показателем',
		source: 'Источник',
		allSources: 'Все источники и лицензии'
	},

	totals: {
		people: {
			name: 'Люди',
			resize: 'Изменить размер по числу людей',
			drawn: drawn('общего числа людей')
		},
		'city-people': {
			name: 'Люди в городах',
			resize: 'Изменить размер по числу людей в городах',
			drawn: drawn('общего числа людей, которые живут в городах')
		},
		'forest-area': {
			name: 'Лес',
			resize: 'Изменить размер по площади леса',
			drawn: drawn('общей площади леса')
		},
		'farmland-area': {
			name: 'Сельскохозяйственные земли',
			resize: 'Изменить размер по сельскохозяйственным землям',
			drawn: drawn('общей площади сельскохозяйственных земель')
		},
		'protected-area': {
			name: 'Охраняемая суша',
			resize: 'Изменить размер по охраняемой суше',
			drawn: drawn('общей площади охраняемой суши')
		},
		earnings: {
			name: 'Общее производство',
			resize: 'Изменить размер по общему производству',
			drawn: drawn('стоимости всего, что производят в мире за год')
		},
		'co2-total': {
			name: 'Выбросы CO₂',
			resize: 'Изменить размер по выбросам CO₂',
			drawn: drawn('всех выбросов CO₂')
		},
		'fish-catch': {
			name: 'Рыба и морепродукты',
			resize: 'Изменить размер по рыбе и морепродуктам',
			drawn: drawn('всей выловленной и выращенной рыбы')
		},
		'coffee-crop': {
			name: 'Кофе',
			resize: 'Изменить размер по урожаю кофе',
			drawn: drawn('всего выращенного кофе')
		},
		'cocoa-crop': {
			name: 'Какао',
			resize: 'Изменить размер по урожаю какао',
			drawn: drawn('всего выращенного какао')
		},
		'rice-crop': {
			name: 'Рис',
			resize: 'Изменить размер по урожаю риса',
			drawn: drawn('всего выращенного риса')
		},
		'wheat-crop': {
			name: 'Пшеница',
			resize: 'Изменить размер по урожаю пшеницы',
			drawn: drawn('всей выращенной пшеницы')
		},
		'banana-crop': {
			name: 'Бананы',
			resize: 'Изменить размер по урожаю бананов',
			drawn: drawn('всех выращенных бананов')
		},
		'sugar-cane-crop': {
			name: 'Сахарный тростник',
			resize: 'Изменить размер по урожаю тростника',
			drawn: drawn('всего выращенного сахарного тростника')
		},
		'palm-oil-crop': {
			name: 'Пальмовое масло',
			resize: 'Изменить размер по пальмовому маслу',
			drawn: drawn('всего произведённого пальмового масла')
		}
	},

	compare: {
		heading: 'Сравните два показателя',
		intro:
			'Каждая страна — это точка. Выберите показатель для направления слева направо и показатель для направления снизу вверх. Потом посмотрите, выше ли один показатель у тех стран, у которых выше другой.',
		up: 'Снизу вверх',
		across: 'Слева направо',
		swap: 'Поменять показатели местами',
		chart: (up, across, pattern) => `Сравнение показателей «${up}» и «${across}». ${pattern}`,
		highlight: 'Выделить континент',
		shows: (count, continent) => {
			const n = num(count);
			const where = continent === null ? '' : ` ${inContinent(continent)}`;
			return plural(count, {
				one: `Что показывает ${n} страна${where}`,
				few: `Что показывают ${n} страны${where}`,
				many: `Что показывают ${n} стран${where}`,
				other: `Что показывают ${n} страны${where}`
			});
		},
		caution: 'Это закономерность, а не причина. Что-то другое может менять оба показателя.',

		tooFew: 'Оба показателя есть у слишком малого числа мест. Закономерность не видна.',
		same: 'Один из показателей одинаковый у всех этих мест, поэтому закономерности нет.',
		little: 'Если один показатель выше, это мало говорит о другом.',
		more: (often) =>
			often === 3
				? 'Там, где выше один показатель, почти всегда выше и другой.'
				: often === 2
					? 'Там, где выше один показатель, обычно выше и другой.'
					: 'Там, где выше один показатель, другой чаще выше, чем ниже.',
		less: (often) =>
			often === 3
				? 'Там, где выше один показатель, другой почти всегда ниже.'
				: often === 2
					? 'Там, где выше один показатель, другой обычно ниже.'
					: 'Там, где выше один показатель, другой чаще ниже, чем выше.',

		linesBoth: (times) =>
			`В обоих направлениях каждая линия в ${num(times)} раз больше предыдущей.`,
		linesAcross: (times) => `Слева направо каждая линия в ${num(times)} раз больше предыдущей.`,
		linesUp: (times) => `Снизу вверх каждая линия в ${num(times)} раз больше предыдущей.`,
		hidden: (count) =>
			`Не показано стран: ${num(count)}, потому что один из показателей равен нулю.`,
		sentences: (sentences) => sentences.join(' ')
	},

	trueSize: {
		heading: 'Какой у страны настоящий размер?',
		intro:
			'Эта карта сделана в проекции Меркатора. Проекция сохраняет форму небольших участков. Но чем дальше суша от экватора, тем сильнее проекция её растягивает. На широте 60° она рисует сушу в 4 раза больше настоящего размера. Выберите страну. Потом перетащите её на север или на юг и посмотрите, как меняется её размер.',
		area: (area) => `Настоящая площадь: ${area}. Новое положение её не меняет.`,
		atHome: (lat, times) =>
			`В настоящем положении, на ${lat === null ? 'экваторе' : parallel(lat)}, карта рисует страну ${times === null ? 'в настоящем размере' : larger(times)}.`,
		moved: (lat, times) =>
			`На ${lat === null ? 'экваторе' : parallel(lat)} карта рисует страну ${times === null ? 'в настоящем размере' : larger(times)}.`,
		note: 'Измерение сделано для середины страны. Дальние края карта растягивает сильнее.',
		toEquator: 'Переместить на экватор',
		back: 'Вернуть на место',
		orChoose: 'Или выберите страну на карте.',
		map: 'Карта мира в проекции Меркатора. Выберите страну.',
		piece: (name) =>
			`${atStart(name)}. Перетащите страну на другую широту или нажимайте клавиши со стрелками, чтобы переместить её.`,
		equator: 'Экватор'
	},

	projections: {
		heading: 'Круглый мир на плоской карте',
		intro:
			'Круглый мир нельзя сделать плоским, если не растянуть какую-то его часть. Каждая проекция сохраняет одно и меняет другое. Выберите каждую проекцию и посмотрите, как движется суша.',
		group: 'Проекция',
		keeps: 'Сохраняет:',
		stretches: 'Растягивает:',
		circles: 'Круги одинакового размера',
		circlesNote:
			'Каждый круг занимает на земле одинаковую площадь. Там, где карта растягивает сушу, круги становятся больше или теряют круглую форму.',
		globe:
			'Мир на глобусе. Перетащите глобус или нажимайте клавиши со стрелками, чтобы повернуть его.',
		flat: 'Мир на плоской карте',
		kinds: {
			mercator: {
				name: 'Меркатор',
				short: 'Чтобы вести корабль',
				keeps:
					'Она сохраняет углы. Поэтому небольшие участки сохраняют форму, а путь по одному направлению компаса — это прямая линия.',
				stretches:
					'Она растягивает сушу, которая далеко от экватора, и сильнее растягивает её у полюсов. Она не может показать полюса. Гренландия кажется такой же большой, как Африка, но Африка в 14 раз больше.'
			},
			'equal-earth': {
				name: 'Equal Earth',
				short: 'Все площади верные',
				keeps:
					'Она сохраняет площадь каждого места. Поэтому можно сравнивать размеры во всех частях карты.',
				stretches: 'Она меняет форму. У краёв карты контуры более плоские и наклонные.'
			},
			'natural-earth': {
				name: 'Natural Earth',
				short: 'Карта этого сайта',
				keeps:
					'Она ничего не сохраняет полностью. Она всё меняет понемногу, чтобы весь мир выглядел почти верно.',
				stretches:
					'Она растягивает площади и меняет форму, но только немного. У полюсов она растягивает их сильнее.'
			},
			globe: {
				name: 'Глобус',
				short: 'Ничего не растягивает',
				keeps:
					'Он сохраняет всё: площади, форму, расстояния и направления. Настоящий глобус делает то же самое.',
				stretches:
					'Он ничего не растягивает. Но он показывает только половину мира за один раз, а края видны сбоку. Перетащите глобус, чтобы повернуть его.'
			}
		}
	}
};
