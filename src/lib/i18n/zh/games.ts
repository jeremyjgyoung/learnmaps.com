import { COUNTRIES } from '../../data/countries.ts';
import { list, num } from '../format.ts';
import type { Messages } from '../index.ts';

type Games = Messages['games'];

/** A capital without its note: "耶路撒冷（地位有争议）". */
const bare = (city: string) => city.split('（')[0];

/** "Capital", from the city: 首都 of a country, 首府 of a territory, both words when it is each. */
const seatAt = (city: string) => {
	const kinds = COUNTRIES.filter((c) => bare(c.capital) === bare(city)).map((c) => c.kind);
	if (!kinds.includes('territory')) return '首都';
	return kinds.includes('country') ? '首都/首府' : '首府';
};

const levelInLine = {
	easy: '简单',
	medium: '中等',
	hard: '困难',
	all: '全部难度'
};

const common: Games['common'] = {
	quit: '退出',
	changeGame: '更改游戏设置',
	preparing: '稍等片刻。正在准备今日游戏。',
	showAnswer: '显示答案',
	answerIs: (name) => `答案是${name}。`,

	howHard: '难度',
	levels: { easy: '简单', medium: '中等', hard: '困难', all: '全部' },
	placesOfLevel: {
		easy: '最大和最知名的国家',
		medium: '中等大小的国家',
		hard: '小国家',
		all: '全部地方'
	},

	whichFigures: '哪些数据',
	allFigures: (count) => `全部${num(count)}项`,
	allFiguresDetail: '全部分组的数据',
	groupExamples: (names) => `例如：${list(names)}`,

	title: (where, level) => `${where}，${levelInLine[level]}`,
	done: (game, title) => `${game} · ${title} · 完成`,
	doneBare: (game) => `${game} · 完成`,

	progress: {
		pair: (n, total, title) => `第${num(n)}对，共${num(total)}对 · ${title}`,
		map: (n, total, where) => `第${num(n)}张地图，共${num(total)}张 · ${where}`,
		place: (n, total, title) => `第${num(n)}个地方，共${num(total)}个 · ${title}`,
		route: (n, total, title) => `第${num(n)}条路线，共${num(total)}条 · ${title}`,
		set: (n, total, title) => `第${num(n)}组，共${num(total)}组 · ${title}`
	},

	start: {
		pairs: (n) => `开始：${num(n)}对`,
		maps: (n) => `开始：${num(n)}张地图`,
		places: (n) => `开始：${num(n)}个地方`,
		routes: (n) => `开始：${num(n)}条路线`,
		sets: (n) => `开始：${num(n)}组`
	},
	noPlaces: '没有符合这些设置的地方',

	howMany: {
		pairs: '多少对',
		maps: '多少张地图',
		places: '多少个地方',
		routes: '多少条路线'
	},

	summary: (places, level) => `${places} · ${levelInLine[level]}`,

	guessesLeft: (n) => `你还可以猜${num(n)}次。`,
	lastGuess: '这是你的最后一次猜测。'
};

const higher: Games['higher'] = {
	about: '游戏显示2个地方和1项数据，例如人口或森林。选择数据更高的地方。',
	gaps: { easy: '相差很大', medium: '相差较小', hard: '非常接近' },
	figureNote: (name, about) => `${name}。${about}`,
	correct: (more, less) => `正确。${more.name}：${more.figure}。${less.name}：${less.figure}。`,
	notCorrect: (more, less) =>
		`不正确。${more.name}：${more.figure}。${less.name}：${less.figure}。`,
	summaryAll: (places, count, level) =>
		`${places} · 全部${num(count)}项数据 · ${levelInLine[level]}`,
	summaryGroup: (places, group, level) => `${places} · 数据：${group} · ${levelInLine[level]}`
};

const whichFigure: Games['whichFigure'] = {
	about:
		'地图的颜色显示1项数据，例如降水或年龄中位数。地图不给出这项数据的名称。从4个名称中选择这项数据。每张地图显示世界或1个大洲。',
	ask: '这张地图显示什么？',
	darker: '颜色越深，数据越高。',
	correct: (name, about) => `正确。地图显示的数据：${name}。${about}`,
	notCorrect: (name) => `不正确。地图显示的数据不是“${name}”。`,
	summaryAll: (count) => `全部${num(count)}项数据 · 世界和各大洲`,
	summaryGroup: (group) => `数据：${group} · 世界和各大洲`
};

const answerIsTo: Games['hot']['answerIsTo'] = {
	north: '答案在北方。',
	'north-east': '答案在东北方。',
	east: '答案在东方。',
	'south-east': '答案在东南方。',
	south: '答案在南方。',
	'south-west': '答案在西南方。',
	west: '答案在西方。',
	'north-west': '答案在西北方。'
};

const hot: Games['hot'] = {
	about: (guesses) =>
		`游戏隐藏1个地方。猜一个地方。如果猜测不正确，游戏会告诉你它离答案有多远，以及答案在哪个方向。在地图上，猜测的颜色显示距离。你可以猜${num(guesses)}次。`,
	ask: '找到隐藏的地方。',
	foundFirst: (name) => `正确。答案是${name}。你第一次就找到了它。`,
	found: (name, guesses) => `正确。答案是${name}。你猜了${num(guesses)}次，找到了它。`,
	answerIsTo,
	clueAway: (name, km, direction) => `${name}离答案${num(km)}千米。${answerIsTo[direction]}`,
	clueNeighbour: (name, direction) => `${name}是答案的邻居。${answerIsTo[direction]}`,
	guesses: '你的猜测',
	tileAway: (km, direction) => `它离答案${num(km)}千米。${answerIsTo[direction]}`,
	tileNeighbour: (direction) => `它是答案的邻居。${answerIsTo[direction]}`,
	keyTitle: '离答案的距离',
	over: (km) => `超过${num(km)}千米`,
	between: (from, to) => `${num(from)}千米至${num(to)}千米`,
	under: (km) => `不到${num(km)}千米`,
	mapAway: (km) => `${num(km)}千米`,
	mapNeighbour: '答案的邻居'
};

const routesInLine = {
	short: '短路线',
	medium: '中等路线',
	long: '长路线'
};

const route: Games['route'] = {
	about:
		'游戏给出2个没有共同边界的国家。答出它们之间的国家。每个国家必须是下一个国家的邻居。使用尽可能少的国家。你可以按任意顺序答出这些国家。',
	howFar: '相隔多远',
	lengths: { short: '短', medium: '中等', long: '长' },
	between: (fewest, most) => `两端之间有${num(fewest)}至${num(most)}个国家`,
	title: (where, length) => `${where}，${routesInLine[length]}`,
	summary: (places, length) => `${places} · ${routesInLine[length]}`,
	ends: (from, to) => `从${from}到${to}`,
	instruction: (least) =>
		`答出它们之间的国家。每个国家必须是下一个国家的邻居。最短的路线经过${num(least)}个国家。`,
	given: '你的答案中的国家',
	showRoute: '显示一条路线',
	joinedShortest: (names) => `正确。路线是${list(names)}。没有更短的路线。`,
	joinedLonger: (names, least) => `路线已完成：${list(names)}。只需要${num(least)}个国家。`,
	connected: (name) => `${name}与路线相连。`,
	notConnected: (name) => `${name}目前没有与路线相连。`,
	oneRoute: (names) => `一条可行的路线：${list(names)}。`,
	askedForRoute: '你查看了一条路线。',
	notNecessary: (names) => `不需要：${list(names)}。`,
	longer: '你的路线比最短的路线长。',
	keyTitle: '路线',
	keyNotConnected: '未相连',
	keyConnected: '已相连',
	keyEnds: '起点和终点'
};

const sortByInLine = { area: '按面积', population: '按人口' };

const position = (n: number) => `第${num(n)}位`;

const sort: Games['sort'] = {
	about: (count) =>
		`游戏显示${num(count)}个轮廓。每个轮廓都填满它的边框。从最小的地方到最大的地方，按顺序选择轮廓。然后检查顺序。`,
	sortBy: '排序依据',
	by: {
		area: {
			name: '面积',
			detail: '每个地方的面积',
			ask: '从面积最小到面积最大'
		},
		population: {
			name: '人口',
			detail: '每个地方的人数',
			ask: '从人口最少到人口最多'
		}
	},
	howManySets: (count) => `多少组（每组${num(count)}个）`,
	title: (where, by) => `${where}，${sortByInLine[by]}`,
	summary: (places, by) => `${places} · ${sortByInLine[by]}`,
	instruction: (count) =>
		`按顺序选择这${num(count)}个地方。每个轮廓都填满它的边框。轮廓的大小不显示地方的大小。`,
	outlineOf: (name) => `${name}的轮廓`,
	position,
	choose: '选择这个地方',
	toChoose: (n) => `再选择${num(n)}个地方`,
	check: '检查顺序',
	allCorrect: (count) => `正确。${num(count)}个地方的顺序全部正确。`,
	wrongPositions: (n) => `不正确。${num(n)}个地方的位置不正确。`,
	correctOrder: '正确的顺序',
	rank: (n, name) => `${num(n)}. ${name}`,
	figurePutAt: (figure, n) => `${figure}。你把它放在${position(n)}。`,
	places: (names) => list(names),
	missed: (names) => `位置不正确：${list(names)}。`
};

/** What the sizes on the map show. `atlas.totals` has the same sentences. */
const drawnBy = (whole: string) => `地图上每个地方的大小，对应它在${whole}中的占比。`;

const drawn: Games['resized']['drawn'] = {
	people: drawnBy('总人口'),
	'city-people': drawnBy('城镇总人口'),
	'forest-area': drawnBy('森林总面积'),
	'farmland-area': drawnBy('农业用地总面积'),
	'protected-area': drawnBy('受保护土地总面积'),
	earnings: drawnBy('全世界一年内生产的全部东西的价值'),
	'co2-total': drawnBy(' CO₂ 总排放量'),
	'fish-catch': drawnBy('捕捞和养殖的水产品总量'),
	'coffee-crop': drawnBy('咖啡总产量'),
	'cocoa-crop': drawnBy('可可总产量'),
	'rice-crop': drawnBy('稻谷总产量'),
	'wheat-crop': drawnBy('小麦总产量'),
	'banana-crop': drawnBy('香蕉总产量'),
	'sugar-cane-crop': drawnBy('甘蔗总产量'),
	'palm-oil-crop': drawnBy('棕榈油总产量')
};

const resized: Games['resized'] = {
	about:
		'地图上每个国家的大小，对应它在一个总量中的占比，例如人口、森林或农业用地。相对于面积，占比较大的国家保持较大，占比较小的国家变小。从4个名称中选择这个总量。',
	ask: '这张地图上的大小显示什么？',
	note: '地图把每个国家缩小，直到它的面积等于它在一个总量中的占比。',
	drawn,
	correct: (total) => `正确。${drawn[total]}`,
	correctKept: (total, kept) => `正确。${drawn[total]}${kept}保持原来的大小。`,
	notCorrect: (name) => `不正确。大小显示的不是“${name}”。`,
	summary: (maps) => `${num(maps)}张地图 · 世界和各大洲`
};

/** The word before a latitude or a longitude. */
const side = { N: '北纬', S: '南纬', E: '东经', W: '西经' };

const north: Games['north'] = {
	about:
		'游戏显示2个首都和1个方向。选择在这个方向上更远的首都。你回答后，地图显示这2个首都。如果方向是东或西，2个首都总是在同一个大洲。',
	gaps: { easy: '相距很远', medium: '相距较近', hard: '相差几度' },
	ask: {
		north: '哪个首都更靠北？',
		south: '哪个首都更靠南？',
		east: '哪个首都更靠东？',
		west: '哪个首都更靠西？'
	},
	capitalOf: (capital, country) => `${capital}，${country}`,
	degrees: (value, letter) =>
		`${side[letter]}${num(value, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}°`,
	correct: (answer, other) =>
		`正确。${answer.capital}位于${answer.degrees}。${other.capital}位于${other.degrees}。`,
	notCorrect: (answer, other) =>
		`不正确。${answer.capital}位于${answer.degrees}。${other.capital}位于${other.degrees}。`,
	pointLabel: (capital, degrees) => `${capital} ${degrees}`
};

const mystery: Games['mystery'] = {
	about:
		'游戏描述一个地方，每次给出1条线索。线索依次给出它的大小、最不寻常的数据、大洲、邻居，最后是首都/首府。用尽可能少的线索找到这个地方。每次猜测不正确后，游戏显示下一条线索。',
	ask: '这是哪个地方？',
	clues: '线索',
	clue: (n) => `线索${num(n)}`,
	hint: (more) => `输入你的猜测，或者在地图上选择一个地方。还有${num(more)}条线索。`,
	lastClue: '这是最后一条线索。',
	allFigures: '这个地方的全部数据',
	nextClue: '显示下一条线索',
	found: (name, clues) => `正确。答案是${name}。你用了${num(clues)}条线索。`,
	notCorrect: (name) => `不正确。答案不是${name}。这是下一条线索。`,
	youGuessed: (names) => `你猜了${list(names)}。`,
	askedForAnswer: '你查看了答案。',

	sizeBoth: (people, area) => `它有${people}人。它的陆地和湖泊面积为${area}。`,
	sizePeople: (people) => `它有${people}人。`,
	sizeArea: (area) => `它的陆地和湖泊面积为${area}。`,
	northHalf: '它在世界的北半部。',
	southHalf: '它在世界的南半部。',
	figure: (clue) => {
		const first =
			clue.share === null
				? `${clue.name}：${clue.figure}。`
				: `${clue.name}：${clue.figure}，占总数的${clue.share}。`;
		const top = clue.end === 'top';
		const among = `${num(clue.of)}个${clue.countries ? '国家' : '地方'}`;
		const nth =
			clue.place === 1 ? (top ? '最高' : '最低') : `第${num(clue.place)}${top ? '高' : '低'}`;
		return `${first}在${among}中${clue.joint ? '并列' : ''}${nth}。`;
	},
	inContinent: (continent) => `它在${continent}。`,
	inContinentNoCoast: (continent) => `它在${continent}。它没有海岸。`,
	inContinentIsland: (continent) => `它在${continent}。它四面都是海。`,
	oneNeighbour: (named) => `它只有1个邻居：${named}。`,
	oneNeighbourUnnamed: '它只有1个邻居。',
	neighbours: (count, named) => `它有${num(count)}个邻居。其中一个是${named}。`,
	neighboursUnnamed: (count) => `它有${num(count)}个邻居。`,
	noNeighboursNorth: (degrees) =>
		`它没有陆地边界。它的中心在赤道以北${num(degrees, { maximumFractionDigits: 0 })}°。`,
	noNeighboursSouth: (degrees) =>
		`它没有陆地边界。它的中心在赤道以南${num(degrees, { maximumFractionDigits: 0 })}°。`,
	capital: (capital) => `它的${seatAt(capital)}是${capital}。`,
	firstLetter: (letter, letters) => `名称的第一个字是“${letter}”，共${num(letters)}个字。`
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
