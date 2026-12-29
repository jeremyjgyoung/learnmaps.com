import { list, num } from '../format.ts';
import type { Messages } from '../index.ts';
import { unitSeat } from './atlas.ts';
import { seatCalled, seatOf } from './seat.ts';

/** "非洲", or "全世界" for the whole world. */
const within = (continent: string | null) => continent ?? '全世界';

/** A year with no mark between the thousands: "2011". */
const year = (y: number) => num(y, { useGrouping: false });

/** "第12个，共54个" */
const at = (n: number, total: number) => `第${num(n)}个，共${num(total)}个`;

/** "已看12/54" */
const seen = (n: number, total: number) => `已看${num(n)}/${num(total)}`;

/** A Latin word has a space between it and a Chinese character: "全世界的人均 GDP". */
const before = (text: string) => (/^\p{Script=Latin}/u.test(text) ? ` ${text}` : text);

const playNext = '玩一个游戏，看看你记住了多少。';

export const learn: Messages['learn'] = {
	common: {
		title: '学习',
		noScores: '学习 · 这里不计分',
		back: '‹ 上一个',
		next: '下一个 ›',
		finish: '完成 ›',
		anotherLesson: '另一个课程',
		backToLearn: '‹ 学习',
		lastLesson: '你上次的课程',
		continueWith: (name) => `继续：${name}`,
		seen,
		seenChoose: (n, total) => `${seen(n, total)} · 选择一个，前往查看`,
		// The lesson of a continent also has territories, so the label has both words.
		capital: '首都/首府',
		neighbours: '邻居',
		neighbourList: (names) => list(names),
		more: (name) => `更多关于${before(name)}的内容 ›`
	},

	topics: {
		places: {
			name: '地理位置',
			about: '学习每个国家的位置、首都和邻居。'
		},
		population: {
			name: '人口',
			about: '学习每个国家有多少人，以及人口密度有多高。'
		},
		size: {
			name: '大小',
			about: '学习每个国家有多大，以及森林和农业用地在土地中的占比。'
		},
		income: {
			name: '人均 GDP',
			about: '学习每个国家生产的全部东西的人均价值。也学习人们的寿命和上学的年数。'
		},
		climate: {
			name: '气候',
			about: '学习每个国家在某一年的气温，以及当年的降雨和降雪量。'
		}
	},

	theWorld: '世界',

	standing: {
		highest: (of, continent) => `${within(continent)}${num(of)}个国家中最高`,
		jointHighest: (of, continent) => `${within(continent)}${num(of)}个国家中并列最高`,
		lowest: (of, continent) => `${within(continent)}${num(of)}个国家中最低`,
		nth: (place, of, continent) => `${within(continent)}${num(of)}个国家中第${num(place)}高`,
		jointNth: (place, of, continent) =>
			`${within(continent)}${num(of)}个国家中并列第${num(place)}高`
	},

	index: {
		heading: '你想学习什么？',
		topic: '主题',
		oneAtATime: '课程每次显示一个国家。',
		inOrder: '课程按顺序显示国家，数据最高的在前。',
		whichContinent: '哪个大洲？',
		worldOrContinent: '世界，或者一个大洲',
		lands: '细看一个国家',
		landProgress: (tagline, n, total) => `${tagline} · ${seen(n, total)}`
	},

	lesson: {
		title: (continent) => `学习${continent}`,
		at: (continent, n, total) => `学习${continent} · ${at(n, total)}`,
		done: (continent) => `学习${continent} · 已完成`,
		sawAll: (n) => `你已看完全部${num(n)}个地方`,
		doneAbout: (continent) =>
			`课程显示了${continent}的每个地方：它的位置、首都或首府，以及邻居。${playNext}`,
		status: '政治地位',
		ownName: '自用名称',
		noLandBorders: '没有陆地边界',
		listLabel: (continent) => `${continent}的地方`,
		quiz: (continent) => `开始${continent}测验`
	},

	topic: {
		title: (topic, where) => `${topic}：${where}`,
		kicker: (where, topic) => `${where} · ${topic}`,
		kickerAt: (where, topic, n, total) => `${where} · ${topic} · ${at(n, total)}`,
		kickerDone: (where, topic) => `${where} · ${topic} · 已完成`,
		sawAll: (n) => `你已看完全部${num(n)}个国家`,
		sawTop: (n) => `你已看完前${num(n)}个国家`,
		summary: (figure, continent, most) =>
			`${within(continent)}的${before(figure)}。${most}的在前。`,
		regionOrder: (region, most) => `${region} · ${most}的在前`,
		rankInWorld: (place, of) => `全世界第${num(place)}名，共${num(of)}个国家`,
		rankInContinent: (place, of, continent) => `${continent}第${num(place)}名，共${num(of)}个`,
		rankInBoth: (place, of, continent, worldPlace, worldOf) =>
			`${continent}第${num(place)}名，共${num(of)}个 · 全世界第${num(worldPlace)}名，共${num(worldOf)}个`,
		shareOf: (continent) => `在${within(continent)}的占比`,
		listLabel: (topic, continent) => `${within(continent)}的${before(topic)}，按顺序排列`,
		figuresFor: (y) => `数据的年份是${year(y)}年。`,
		atlasLink: '在地图集中查看所有地方和来源'
	},

	continueCard: {
		kicker: '继续学习',
		figure: (topic, continent) => `${topic}：${continent ?? '世界'}`,
		continueFigure: (topic, continent) => `继续：${topic}，${continent ?? '世界'}`,
		newHere: '你是第一次来本站吗？',
		learnContinent: '学习一个大洲',
		aboutLesson: '课程每次显示一个国家。这里不计分。'
	},

	land: {
		title: (the, count, many) => `${the}：${num(count)}个${many}`,
		heading: (the) => the,
		chosen: (name) => `你选择了${name}。`,
		seen: (n, count, many) => `${seen(n, count)}个${many}`,
		intro: (tagline, one) =>
			`${tagline}。在地图上选择任意一个${one}。你也可以开始课程，或者玩一个游戏。`,
		learnUnits: (count, many) => `学习${num(count)}个${many}`,
		lessonWithCapitals: (one) => `课程每次显示一个${one}：它的位置、${seatOf(one)}和邻居。`,
		lessonNoCapitals: (one) => `课程每次显示一个${one}：它的位置和邻居。`,
		byRegion: (many, label) => `每个${label}的${many}`,
		figures: (many) => `各${many}的数据`,
		chooseFigure: '选择一项，给地图着色',
		onTheMap: (unit) => `地图显示 · ${unit}`,
		plainMap: '普通地图',
		games: '游戏'
	},

	landLesson: {
		backTo: (name) => `‹ ${name}`,
		at: (many, n, total) => `学习各${many} · ${at(n, total)}`,
		done: (many) => `学习各${many} · 已完成`,
		sawAll: (n, many) => `你已看完全部${num(n)}个${many}`,
		doneAbout: (many) => `你已完成关于各${many}的课程。${playNext}`,
		backToLand: (the) => `返回${the}`,
		largestCity: '最大城市',
		cityIsCapital: (city) => `${city}，也是${seatCalled(city)}`,
		type: '类型',
		languages: '语言',
		joinedIn: (y) => `${year(y)}年`,
		joinedInOrder: (y, order, count) => `${year(y)}年，${num(count)}个中的第${num(order)}个`,
		noNeighbour: (one) => `没有其他${one}`,
		listLabel: (many) => `各${many}`,
		quizUnits: (many) => `开始各${many}的测验`,
		quizCapitals: (land) => `开始${unitSeat(land)}测验`
	},

	scope: {
		all: (count) => `全部${num(count)}个`,
		every: (one) => `每个${one}`,
		count: (n, one, many) => `${num(n)}个${many}`,
		allNamed: (count, many) => `全部${num(count)}个${many}`
	},

	map: {
		world: '世界地图',
		country: '国家'
	}
};
