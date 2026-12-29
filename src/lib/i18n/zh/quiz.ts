import { COUNTRIES } from '../../data/countries.ts';
import { list, num } from '../format.ts';
import type { Messages } from '../index.ts';
import { seat, seatCalled, seatOf } from './seat.ts';

/** A capital without its note: "耶路撒冷（地位有争议）". */
const bare = (city: string) => city.split('（')[0];

/** "The capital of which country": a city that is the capital of a territory is a 首府. */
const seatOfWhich = (city: string) => {
	const kinds = COUNTRIES.filter((c) => bare(c.capital) === bare(city)).map((c) => c.kind);
	if (!kinds.includes('territory')) return '哪个国家的首都';
	return kinds.includes('country') ? '哪个地方的首都/首府' : '哪个地区的首府';
};

const neighbours = (n: number) => (n === 0 ? '它没有邻居。' : `它有${num(n)}个邻居。`);

/** A score that is read aloud: "8/10" would be heard as a fraction. */
const outOf = (correct: number, total: number) => `${num(total)}题中答对${num(correct)}题`;
const firstTry = (correct: number, total: number) => `共${num(total)}题，一次答对${num(correct)}题`;

const fromWest = (one: string, n: number, total: number) =>
	`从西到东第${num(n)}个${one}，共${num(total)}个`;

export const quiz: Messages['quiz'] = {
	noun: {
		country: '国家',
		territory: '地区',
		place: '地方'
	},

	setup: {
		where: '范围',
		questionType: '题型',
		howToAnswer: '答题方式',
		level: '难度',
		questionCount: '问题数量',
		shapeCount: '形状数量',
		pieceCount: '拼图块数量',
		startQuestions: (count) => `开始：${num(count)}题`,
		startShapes: (count) => `开始：${num(count)}个形状`,
		noShapes: '没有符合这个选择的形状',
		startPieces: (count) => `开始：${num(count)}块拼图块`,
		summary: (where, choice) => `${where} · ${choice}`,
		summaryWithLevel: (where, level, mode) => `${where} · ${level} · ${mode}`
	},

	play: {
		question: (n, total, where) => `第${num(n)}题，共${num(total)}题 · ${where}`,
		whereAndChoice: (where, choice) => `${where}，${choice}`,
		complete: (game, where) => `${game} · ${where} · 完成`,
		quit: '退出',
		changeGame: '更改游戏设置',
		showAnswer: '显示答案',
		preparingToday: '正在准备今日游戏。',
		learnUnits: (many) => `学习${many}`
	},

	find: {
		title: (game, where) => `${game}：${where}`,
		about:
			'在地图上找到每个国家，或者答出高亮的国家。如果你的答案不正确，这个国家会在复习中再次出现。',
		aboutLand: (one, land) =>
			`在${land}地图上找到每个${one}，或者答出高亮的${one}。如果你的答案不正确，这个${one}会在复习中再次出现。`,
		types: {
			find: '在地图上找到',
			name: '答出国家',
			mix: '混合'
		},
		nameUnit: (one) => `答出${one}`,
		findDetail: (example) => `例如“找到${example}”。在地图上选择这个国家。`,
		findDetailLand: (example, one) => `例如“找到${example}”。在地图上选择这个${one}。`,
		nameDetail: '一个国家高亮显示。选择它的名称。',
		nameDetailLand: (one) => `一个${one}高亮显示。选择它的名称。`,
		mixDetail: '两种题型轮流出现。',
		findPlace: (name) => `找到${name}`,
		chooseOnMap: '在地图上选择这个国家。使用键盘时，按 Tab 移动，按 Enter 选择。',
		chooseOnMapLand: (one) => `在地图上选择这个${one}。使用键盘时，按 Tab 移动，按 Enter 选择。`,
		whichHighlighted: '高亮的是哪个国家？',
		whichHighlightedLand: (one) => `高亮的是哪个${one}？`,
		correct: (name, capital) => `正确。这是${name}。${seat(name)}：${capital}。`,
		correctNoCapital: (name) => `正确。这是${name}。`,
		notCorrectName: (name) => `${name}不正确。再试一次。`,
		notCorrect: (chosen) => `不正确。这是${chosen}。`,
		notCorrectShown: (chosen) => `不正确。这是${chosen}。找到闪动的轮廓。`,
		close: (chosen, target) => `很接近。这是${chosen}。${target}是它的邻居。`,
		closeShown: (chosen, target) => `很接近。这是${chosen}。${target}是它的邻居。找到闪动的轮廓。`,
		learnContinent: (continent) => `学习${continent}`,
		changeQuiz: '更改测验设置',
		preparing: '正在准备你的测验。'
	},

	shapes: {
		about:
			'游戏显示一个轮廓，周围没有地图，也不显示它的大小。答出它的名称。然后，地图显示它的位置。',
		aboutLand: (one) =>
			`游戏显示一个${one}的轮廓，周围没有地图，也不显示它的大小。答出它的名称。然后，地图显示它的位置。`,
		modes: {
			type: '输入名称',
			pick: '从4个中选择'
		},
		modeDetails: {
			type: '每次猜测不正确后，你会得到一个提示。',
			pick: '这种方式更简单。4个名称中有1个正确。'
		},
		levels: {
			easy: '简单',
			medium: '中等',
			hard: '困难',
			all: '全部'
		},
		levelDetails: {
			easy: '最大的国家，以及大多数人认识的形状。',
			medium: '中等大小的国家，以及容易认出的形状。',
			hard: '小国家，以及不容易认出的形状。',
			all: '全部形状。'
		},
		allLevels: '全部难度',
		shape: (n, total, where) => `第${num(n)}个形状，共${num(total)}个 · ${where}`,
		whichCountry: '这是哪个国家？',
		whichPlace: '这是哪个地方？',
		whichUnit: (one) => `这是哪个${one}？`,
		lastGuess: '最后一次猜测',
		guessesLeft: (n) => `还可以猜${num(n)}次`,
		wrongGuesses: '不正确的猜测',
		hints: '提示',
		correct: (name, capital) => `正确。这是${name}。${seat(name)}：${capital}。`,
		correctNoCapital: (name) => `正确。这是${name}。`,
		answer: (name, capital) => `答案是${name}。${seat(name)}：${capital}。`,
		answerNoCapital: (name) => `答案是${name}。`,
		notCorrect: (name) => `${name}不正确。`,
		close: (name) => `很接近。${name}不正确。它是答案的邻居。`,
		hintContinent: '大洲',
		hintStatus: '地位',
		hintRegion: '区域',
		hintNeighbours: '邻居',
		hintCapital: '首都/首府',
		noNeighbours: '没有邻居',
		noOtherUnit: (one) => `没有其他${one}`,
		neighbours: (names) => list(names),
		neighboursAndMore: (names, more) => `${names.join('、')}，另有${num(more)}个`
	},

	capitals: {
		about:
			'这个游戏有3种模式：答出一个国家的首都，答出一个首都所属的国家，或者在地图上的首都位置放图钉。如果你的答案不正确，这个首都会在复习中再次出现。',
		aboutLand: (one) =>
			`这个游戏有3种模式：答出一个${one}的${seatOf(one)}，答出一个${seatOf(one)}所属的${one}，或者在地图上的${seatOf(one)}位置放图钉。如果你的答案不正确，这个城市会在复习中再次出现。`,
		// The modes `capital` and `pin` serve the countries and the lands: both words.
		modes: {
			capital: '答出首都',
			country: '答出国家',
			pin: '在首都放图钉'
		},
		modesLand: (one) => ({ capital: `答出${seatOf(one)}`, pin: `在${seatOf(one)}放图钉` }),
		nameUnit: (one) => `答出${one}`,
		capitalDetail: '一个国家高亮显示。选择它的首都。',
		capitalDetailLand: (one) => `一个${one}高亮显示。选择它的${seatOf(one)}。`,
		countryDetail: '问题给出一个首都。选择它所属的国家。',
		countryDetailLand: (one) => `问题给出一个${seatOf(one)}。选择它所属的${one}。`,
		pinDetail: (km) => `在地图上放图钉，离首都不超过${num(km)}千米。`,
		pinDetailLand: (km, one) => `在地图上放图钉，离${seatOf(one)}不超过${num(km)}千米。`,
		whatCapital: (place) => `${place}的${seat(place)}是哪里？`,
		whichCountry: (city) => `${city}是${seatOfWhich(city)}？`,
		whichUnit: (city, one) => `${city}是哪个${one}的${seatCalled(city)}？`,
		whereIs: (city) => `${city}在哪里？`,
		pinHelp: (place, km) =>
			`它是${place}的${seat(place)}。地图用轮廓标出${place}。在地图上选择${seat(place)}的位置。图钉离${seat(place)}不超过${num(km)}千米就正确。这个模式需要鼠标或触摸屏。`,
		correct: (city, place) => `正确。${city}是${place}的${seat(place)}。`,
		notCorrect: (choice) => `${choice}不正确。再试一次。`,
		pinCorrect: (distance, city) => `正确。你的图钉离${city}${distance}。`,
		pinNotCorrect: (distance, city) => `不正确。你的图钉离${city}${distance}。`,
		km: (km) => `${num(km)}千米`,
		shown: (city) => `地图显示${city}的位置。`,
		cityAndPlace: (city, place) => `${city}，${place}`,
		youChose: (names) => `你选择了${list(names)}。`,
		askedForAnswer: '你查看了答案。',
		pinTooFar: '你的图钉离得太远。'
	},

	flags: {
		about:
			'这个游戏有2种模式：根据旗帜答出国家，或者从4面旗帜中选择一个国家的旗帜。其他选项来自这个国家的邻居，所以有些选项看起来很像。如果你的答案不正确，这面旗帜会在复习中再次出现。',
		modes: {
			flag: '答出国家',
			country: '选择旗帜'
		},
		modeDetails: {
			flag: '游戏显示一面旗帜。选择它所属的国家。',
			country: '一个国家高亮显示。选择它的旗帜。'
		},
		whoseFlag: '这是哪里的旗帜？',
		whichFlag: (place) => `哪一面是${place}的旗帜？`,
		flagToName: '要答出的旗帜',
		flagNumber: (n) => `第${num(n)}面旗帜`,
		flagOf: (place) => `${place}的旗帜`,
		correct: (place) => `正确。这是${place}的旗帜。`,
		notCorrectName: (name) => `${name}不正确。再试一次。`,
		notCorrectFlag: (place) => `不正确。这是${place}的旗帜。再试一次。`
	},

	jigsaw: {
		about:
			'拼图板显示一个大洲，还没有国家就位。游戏逐个给出国家，每个都是真实大小。把每个国家拖动到它的位置。游戏不使用太小而无法拖动的国家。',
		aboutLand: (land, many) =>
			`拼图板显示${land}，还没有${many}就位。游戏逐个给出${many}，每个都是地图上的真实大小。把每一个拖动到它的位置。`,
		levels: {
			easy: '简单',
			hard: '困难'
		},
		levelDetails: {
			easy: '拼图板显示边界。',
			hard: '拼图板是一个整体形状，没有边界。'
		},
		piece: (n, total, where) => `第${num(n)}块，共${num(total)}块 · ${where}`,
		whereGoes: (name) => `${name}应该放在哪里？`,
		whereGo: (name) => `${name}应该放在哪里？`,
		how: '把拼图块拖动到它在拼图板上的位置。使用键盘时，按方向键移动拼图块，按 Enter 放下。',
		putForMe: '把拼图块放到它的位置',
		board: '拼图板',
		loosePiece: (name) =>
			`${name}，还没有就位的拼图块。把它拖动到它的位置。使用键盘时，按方向键移动它，按 Enter 放下。`,
		loading: '正在准备拼图板。',
		failed: '拼图板没有加载。请重新加载页面。',
		correct: (name) => `正确。${name}已就位。`,
		notCorrect: '不正确。再试一次。',
		notCorrectOutlined: '不正确。轮廓显示正确位置。',
		positionOf: (name) => `这是${name}的位置。`,
		putForYou: '游戏把拼图块放到了它的位置。',
		notFirstTry: '第一次不正确。',
		towards: {
			north: '正确位置在拼图块的北方。',
			'north-east': '正确位置在拼图块的东北方。',
			east: '正确位置在拼图块的东方。',
			'south-east': '正确位置在拼图块的东南方。',
			south: '正确位置在拼图块的南方。',
			'south-west': '正确位置在拼图块的西南方。',
			west: '正确位置在拼图块的西方。',
			'north-west': '正确位置在拼图块的西北方。'
		}
	},

	map: {
		zoomIn: '放大',
		zoomOut: '缩小',
		reset: '重置',
		loading: '正在绘制地图。',
		failed: '地图没有加载。请重新加载页面。',
		noData: '无数据',
		nameAndFigure: (name, figure) => `${name} · ${figure}`,
		nameAndFigureHeard: (name, figure) => `${name}，${figure}`,
		aUnit: (one) => `一个${one}`,
		aFeature: '一个地理事物',
		outlineToName: (one) => `要答出的${one}的轮廓`,
		outlineLoading: '正在绘制轮廓。',
		outlineFailed: '轮廓没有加载。请重新加载页面。'
	},

	guessBox: {
		typeCountry: '输入国家的名称',
		typeUnit: (one) => `输入${one}的名称`,
		yourGuess: '你的猜测',
		yourAnswer: '你的答案',
		guessLabel: (one) => `你的猜测：${one}的名称`,
		matches: '匹配的名称',
		noMatch: '没有匹配的名称。',
		matchCount: (count) => (count === 0 ? '没有匹配的名称。' : `有${num(count)}个匹配的名称。`)
	},

	spoken: {
		seconds: (s) => `${num(s)}秒`,
		minutes: (min) => `${num(min)}分钟`,
		minutesSeconds: (min, s) => `${num(min)}分${num(s)}秒`,
		timeLeft: (time) => `还剩${time}`,
		secondsLeft: (s) => `还剩${num(s)}秒。`,
		outOf,
		firstTry,
		roundOver: (heading, correct, total) => `${heading}。${firstTry(correct, total)}。`,
		namingOver: (heading, named, total) =>
			`${heading}。共${num(total)}个，你答出了${num(named)}个。`,
		unnamedInRegion: (region, one, n, total) => `${region}：${fromWest(one, n, total)}`,
		unnamed: (one, n, total) => fromWest(one, n, total),
		unnamedInRegionPulses: (region, one, n, total) =>
			`${region}：${fromWest(one, n, total)}。这个${one}的轮廓在闪动。`,
		unnamedPulses: (one, n, total) => `${fromWest(one, n, total)}。这个${one}的轮廓在闪动。`,
		highlightedInRegion: (one, region, count) =>
			`高亮的${one}在这个区域：${region}。${neighbours(count)}`,
		highlighted: (one, count) => `这是高亮的${one}。${neighbours(count)}`,
		namedFeature: (name, kind) => `${name}，${kind}`,
		highlightedFeatureInRegion: (kind, region) => `高亮的${kind}在这个区域：${region}。`,
		highlightedFeature: (kind, n, total) =>
			`从西到东，高亮的${kind}排在第${num(n)}位，共${num(total)}个。`,
		mapChoosePlace: (title, one) => `${title}。选择一个${one}。`,
		mapChooseFeature: (title) => `${title}。选择一个地理事物。`,
		mapChoosePosition: (title) => `${title}。用鼠标或触摸屏选择一个位置。`,
		hint: (label, value) => `提示。${label}：${value}。`,
		hintAndGuesses: (label, value, left) => `提示。${label}：${value}。还可以猜${num(left)}次。`,
		letterHint: (hint) => `提示。${hint}。`,
		guessesLeft: (left) => `还可以猜${num(left)}次。`,
		livesLeft: (left) => `还剩${num(left)}条生命。`,
		sortPieceOut: (name) => `${name}，还没有就位`,
		sortPieceAt: (name, position) => `${name}，第${num(position)}位`,
		boardToday: (count) => `今日排行榜：${num(count)}名玩家。`,
		boardStreaks: (count) => `连续天数排行榜：${num(count)}名玩家。`,
		boardWeek: (game, count) => `${game}，本周：${num(count)}名玩家。`,
		boardAllTime: (game, count) => `${game}，全部时间：${num(count)}名玩家。`,
		rowStreak: (rank, name, streak) => `第${num(rank)}名：${name}。连续天数：${num(streak)}天。`,
		rowStreakMine: (rank, name, streak) =>
			`第${num(rank)}名：${name}（你）。连续天数：${num(streak)}天。`,
		rowScore: (rank, name, correct, total) =>
			`第${num(rank)}名：${name}。得分：${outOf(correct, total)}。`,
		rowScoreMine: (rank, name, correct, total) =>
			`第${num(rank)}名：${name}（你）。得分：${outOf(correct, total)}。`,
		rowTimed: (rank, name, correct, total, time) =>
			`第${num(rank)}名：${name}。得分：${outOf(correct, total)}。用时：${time}。`,
		rowTimedMine: (rank, name, correct, total, time) =>
			`第${num(rank)}名：${name}（你）。得分：${outOf(correct, total)}。用时：${time}。`
	}
};
