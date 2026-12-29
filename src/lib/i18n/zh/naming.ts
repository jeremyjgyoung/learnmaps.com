import { num } from '../format.ts';
import type { Messages } from '../index.ts';
import { seat } from './seat.ts';

/** "Which river", "which lake": each kind of feature has its own measure word. */
const WHICH: Record<string, string> = {
	河流: '哪条河流',
	湖泊: '哪个湖泊',
	山脉: '哪条山脉',
	沙漠: '哪片沙漠',
	海域: '哪片海域',
	大洋: '哪个大洋'
};
const which = (kind: string) => WHICH[kind] ?? `哪个${kind}`;
/** "A river", with the same measure word. */
const a = (kind: string) => which(kind).replace('哪', '一');

/** The hint for a name. Chinese does not say the number of words. */
const startsWith = (first: string, letters: number) =>
	`名称的第一个字是“${first}”，共${num(letters)}个字。`;

const named = (n: number, total: number) => `共${num(total)}个，你答出了${num(n)}个。`;

export const naming: Messages['naming'] = {
	kicker: (game, choices) => `${game} · ${choices.join('，')}`,
	kickerResults: (game, choices) => `${game} · ${choices.join('，')} · 完成`,
	summary: (where, choices) => [where, ...choices].join(' · '),
	changeGame: '更改游戏设置',
	clock: (minutes, seconds) => `${num(minutes)}:${num(seconds, { minimumIntegerDigits: 2 })}`,

	setup: {
		about:
			'输入每个地方的名称，直到填满地图。在地图上选择一个地方，然后输入它的名称。下面的选项改变地方的顺序、你输入的内容和本局结束的条件。',
		start: (n) => `开始：${num(n)}个地方`,
		noPlaces: '没有符合这个选择的地方',

		order: '地方的顺序',
		orders: {
			pick: {
				name: '由你选择',
				detail: '在地图上选择一个地方，然后输入它的名称。'
			},
			any: {
				name: '任意顺序',
				detail: '按任意顺序输入名称。你输入一个地方的名称后，地图给它上色。'
			},
			next: {
				name: '逐个答出',
				detail: '地图高亮显示一个地方，然后是下一个地方。'
			},
			chain: {
				name: '邻居',
				detail: '你只能选择已完成的地方的邻居。岛屿排在最后。'
			},
			flag: {
				name: '根据旗帜',
				detail: '游戏显示一面旗帜。你答出它所属的地方后，地图给这个地方上色。'
			}
		},

		what: '输入什么',
		whats: {
			country: { name: '名称', detail: '输入每个地方的名称。' },
			capital: { name: '首都/首府', detail: '输入每个地方的首都/首府。' }
		},

		which: '数量',
		all: '全部',
		allDetail: (n) => `${num(n)}个地方`,
		missed: '上一局没有一次答对的',
		missedDetail: (n) => `这里有${num(n)}个地方，你在上一局没有一次答对。`,
		missedNone: '这里没有这样的地方。',

		typing: '输入方式',
		typings: {
			list: {
				name: '有列表',
				detail: '列表显示与你输入的文字匹配的名称。从列表中选择。'
			},
			free: {
				name: '没有列表',
				detail: '没有列表。如果名称较长，有1个或2个字不正确，游戏也接受。'
			}
		},

		ends: '本局结束的条件',
		endings: {
			none: {
				name: '没有限制',
				detail: '一直玩到填满地图，或者玩到你退出本局。'
			},
			clock: {
				name: '限时',
				detail: (time, n) => `这${num(n)}个地方限时${time}。`
			},
			lives: {
				name: (n) => `${num(n)}条生命`,
				detail: (n) => `有${num(n)}个名称不正确后，本局结束。`,
				notWithAnyOrder: (order) => `不能与“${order}”一起使用。`
			}
		}
	},

	play: {
		quit: '退出',

		everyCountry: '答出每个国家',
		everyPlace: '答出每个地方',
		everyCapital: '答出每个首都/首府',
		choosePlace: '选择一个地方，然后输入它的名称。',
		whichCountry: '这是哪个国家？',
		whichPlace: '这是哪个地方？',
		capitalOf: (place) => `${place}的${seat(place)}是哪里？`,
		flagCountry: '这是哪个国家的旗帜？',
		flagPlace: '这是哪个地方的旗帜？',
		flagCapital: '使用这面旗帜的地方，首都/首府是哪里？',
		flagAlt: '要答出的旗帜',

		anyOrder: '按任意顺序输入名称。你输入一个地方的名称后，地图给它上色。',
		neighboursOpen: (n) => `你可以选择${num(n)}个地方。每个都是已完成的地方的邻居。`,
		placesRemain: (n) => (n === 1 ? '还剩1个地方。' : `还剩${num(n)}个地方。从任意一个地方开始。`),

		typeCountry: '输入国家',
		typePlace: '输入地方',
		typeCapital: '输入首都/首府',

		correct: (name) => `正确。这是${name}。`,
		correctCapital: (capital, place) => `正确。${capital}是${place}的${seat(place)}。`,
		notCorrect: (given) => `不正确。答案不是${given}。再试一次。`,
		notCorrectTyped: (typed) => `不正确。答案不是“${typed}”。再试一次。`,
		answerIs: (name) => `这是${name}。`,
		capitalIs: (capital, place) => `${place}的${seat(place)}是${capital}。`,
		alreadyDone: (name) => `${name}已经完成。`,
		capitalAlreadyDone: (capital, place) => `${place}的${seat(place)}${capital}已经完成。`,
		notInRound: (typed) => `“${typed}”不是本局中的名称。`,

		firstLetter: '显示第一个字',
		showAnswer: '显示答案',

		named: (n, total) => `已答出${num(n)}/${num(total)}`,
		shown: (n) => `已显示${num(n)}个`,
		timeLeft: (time) => `还剩${time}`,
		livesLeft: (n) => `还剩${num(n)}条生命`
	},

	hints: {
		shown: startsWith,
		heard: (first, letters) => `提示。${startsWith(first, letters)}`
	},

	map: {
		capitals: '首都/首府',
		places: '地方',
		shown: '已显示',
		withHelp: '在帮助下答出',
		named: '已答出',
		chosen: '已选择'
	},

	results: {
		titles: {
			perfect: '完美一局',
			complete: '地图完成',
			quit: '本局已停止',
			time: '时间用完',
			lives: '生命用完'
		},
		heard: {
			perfect: (n, total) => `完美一局。${named(n, total)}`,
			complete: (n, total) => `地图完成。${named(n, total)}`,
			quit: (n, total) => `本局已停止。${named(n, total)}`,
			time: (n, total) => `时间用完。${named(n, total)}`,
			lives: (n, total) => `生命用完。${named(n, total)}`
		},
		ring: '已答出',
		firstTry: '一次答对',
		outOf: (n, total) => `${num(n)}/${num(total)}`,
		time: '用时',
		notNamed: (n) => `未答出：${num(n)}`,
		outlined: (n) =>
			n === 1
				? '地图显示它的轮廓。把指针放在轮廓上，就能看到它的名称。'
				: '地图显示它们的轮廓。把指针放在一个轮廓上，就能看到它的名称。',
		helped: (n) => `用了提示、有过不正确的名称，或由游戏显示：${num(n)}`,
		capitalAndPlace: (capital, place) => `${capital}，${place}`,
		playMissed: (n) => `玩没有一次答对的${num(n)}个`,
		playAgain: '再玩一局'
	},

	landAndWater: {
		about:
			'根据名称在地图上找到一个地理事物，或者答出高亮的地理事物。你也可以输入每个地理事物的名称。地图还显示同类的其他地理事物，所以你要从附近的河流中选择正确的河流。',
		startFeatures: (n) => `开始：${num(n)}个地理事物`,
		startQuestions: (n) => `开始：${num(n)}题`,

		where: '范围',
		everywhere: '全世界',
		what: '内容',
		everything: '全部',
		features: (n) => `${num(n)}个地理事物`,
		noFeatures: '这里没有地理事物',
		howMany: '问题数量',

		mode: '答题方式',
		modes: {
			find: {
				name: '找到它',
				detail: '游戏给出一个地理事物的名称。在地图上选择这个地理事物。'
			},
			name: {
				name: '答出它',
				detail: '地图高亮显示一个地理事物。选择它的名称。'
			},
			all: {
				name: '全部答出',
				detail: '选择一个地理事物，然后输入它的名称。继续下去，直到每个地理事物都有名称。'
			}
		},

		question: (n, total, choices) => `第${num(n)}题，共${num(total)}题 · ${choices.join('，')}`,
		findHeading: (name) => `${name}在哪里？`,
		findLead: (kind) => `在地图上选择它。使用键盘时，按 Tab 移动，按 Enter 选择。它是${a(kind)}。`,
		nameHeading: (kind) => `高亮的是${which(kind)}？`,
		whichKind: (kind) => `这是${which(kind)}？`,
		chooseFeature: '选择一个地理事物，然后输入它的名称。',
		featuresRemain: (n) =>
			n === 1 ? '还剩1个地理事物。' : `还剩${num(n)}个地理事物。从任意一个开始。`,
		typeName: '输入它的名称',

		findNotCorrect: (chosen) => `不正确。这是${chosen}。再试一次。`,
		findShown: (chosen, target) => `不正确。这是${chosen}。地图现在高亮显示${target}。`,

		highlighted: (n) => (n === 1 ? '地图高亮显示它。' : '地图高亮显示它们。'),
		highlightedAndNamed: (n) =>
			n === 1 ? '地图高亮显示它，并显示它的名称。' : '地图高亮显示它们，并显示它们的名称。',

		preparing: '正在准备今日游戏。'
	}
};
