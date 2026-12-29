import { list, num } from '../format.ts';
import type { Messages } from '../index.ts';
import { seat } from './seat.ts';

/** A Latin word has a space between it and a Chinese character: "Anna 的得分". */
const after = (text: string) => (/\p{Script=Latin}$/u.test(text) ? `${text} ` : text);

/** A score, written the same way everywhere: "3/5". */
const outOf = (right: number, total: number) => `${num(right)}/${num(total)}`;

/** "一次答对3/5" */
const firstTry = (right: number, total: number) => `一次答对${outOf(right, total)}`;

/** The score and the time of one player. `who` is "你", "你的好友" or a name. */
const scoreOf = (who: string, right: number, total: number, time: string) =>
	`${after(who)}的得分是${outOf(right, total)}，用时${time}。`;

const streakIs = (days: number) => `你已连续玩了${num(days)}天。`;

const games = (n: number) => `${num(n)}个游戏`;

const countries = (n: number) => `${num(n)}个国家`;

// Review asks about countries, territories and the parts of a land: 首都 and 首府.
const counted = {
	place: (n: number) => `${num(n)}个地方`,
	capital: (n: number) => `${num(n)}个首都/首府`,
	flag: (n: number) => `${num(n)}面旗帜`
};

/** The measure word of each kind, for a count with no noun after it. */
const MEASURE = { place: '个', capital: '个', flag: '面' };

type Due = readonly { skill: keyof typeof counted; n: number }[];

/** "3个地方和2面旗帜" */
const dueList = (due: Due) => list(due.map((d) => counted[d.skill](d.n)));

/** Added to the feedback when the map starts to show where the answer is. */
const withOutline = (feedback: string, outline: boolean) =>
	outline ? `${feedback}找到闪动的轮廓。` : feedback;

export const round: Messages['round'] = {
	settingUp: '正在准备你的这一局……',

	score: {
		firstTry,
		ring: outOf,
		ringCaption: '一次答对',
		ringLabel: (value, total, caption) => `共${num(total)}个，${caption}${num(value)}个`
	},

	play: {
		seeResults: '查看结果',
		next: '下一题',
		progress: (answered, total, right) =>
			`共${num(total)}题，已回答${num(answered)}题，一次答对${num(right)}题。`
	},

	results: {
		complete: '本局完成',
		perfect: '完美一局',
		accuracy: '正确率',
		percent: (share) => num(share, { style: 'percent', maximumFractionDigits: 0 }),
		time: '用时',
		missed: '再看看这些',
		chose: (names) => `你选择了${list(names)}。`,
		askedForAnswer: '你查看了答案。',
		notFirstTry: '第一次不正确。',
		replayMissed: (n) => `只用不正确的${num(n)}题再玩一局`,
		again: '再玩一局'
	},

	setup: {
		games: '游戏',
		change: '更改本局设置',
		kept: '本站会保存你的选择。',
		where: '范围',
		everywhere: '全世界',
		places: counted.place,
		whichPlaces: '哪些地方',
		countriesOnly: '仅国家',
		countriesOnlyDetail: '联合国会员国、联合国观察员国、台湾和科索沃',
		withTerritories: '包括地区',
		addsSuchAs: (n, examples) => `增加${num(n)}个地区，例如${list(examples)}。`,
		adds: (n, names) => `增加${num(n)}个地区：${list(names)}。`,
		noTerritories: '这个范围内没有地区。',
		length: (n) => num(n),
		all: '全部',
		detail: (detail) => `：${detail}`
	},

	after: {
		playLeaderboardRound: '玩排行榜局',
		countsForLeaderboard: '你的得分计入排行榜。',
		leaderboardRound: '排行榜局',
		score: (right, total, time) => `得分${outOf(right, total)}，用时${time}。`,
		sendToFriend: '把链接发送给好友。好友会得到相同的问题。',
		challengeFriend: '挑战好友',
		anotherLeaderboardRound: '再玩一次排行榜局',
		challenge: '挑战',
		friendScore: (name, right, total, time) => scoreOf(name || '你的好友', right, total, time),
		yourScore: (right, total, time) => scoreOf('你', right, total, time),
		youWin: '你赢了。',
		theyWin: '这次对方赢了。',
		tie: '平局。',
		sendScoreBack: '把你的得分发送给好友',
		shareWords: (right, total, game) =>
			`我在 Learn Maps 的“${game}”中得分${outOf(right, total)}。你的得分能更高吗？`,
		todayKept: '你今天的得分已在排行榜上。',
		bestThisWeek: '这是你本周的最高得分。',
		seeLeaderboard: '查看排行榜',
		firstTryCounts: '只计今天第一次的成绩。',
		notBest: '这不是你本周的最高得分。你之前的得分保留在排行榜上。',
		notSent: '本站无法把这个得分发送到排行榜。',
		signIn: '登录，把你的得分放到排行榜上'
	},

	daily: {
		kicker: (day) => `今日游戏 · 第${num(day)}天`,
		streak: streakIs,
		tomorrow: (game) => `明日游戏是“${game}”。`,
		share: '分享',
		linkCopied: '链接已复制。你可以把它粘贴到需要的地方。',
		resultCopied: '结果已复制。',
		notCopied: '这个浏览器无法复制结果。',
		done: (right, total, days) => `已完成。${firstTry(right, total)}。${streakIs(days)}`,
		continueStreak: (about, days) => `${about}${streakIs(days)}今天继续。`,
		result: (o) =>
			[
				`Learn Maps · 第${num(o.day)}天 · ${o.game}`,
				`${o.squares} ${firstTry(o.right, o.total)}`,
				`连续天数：${num(o.streak)}天`
			].join('\n'),
		today: '今日',
		todayDone: '今日 · 已完成'
	},

	share: {
		button: '分享',
		copied: '链接已复制。',
		notCopied: '这个浏览器无法复制链接。',

		cards: {
			site: {
				kicker: (n) => `地图集 · 课程 · ${games(n)}`,
				title: '在地图上学习世界',
				line: '查看每个国家的旗帜、首都和数据，然后测试自己。'
			},
			play: {
				kicker: (n) => `游戏 · ${games(n)}`,
				title: '选择一个游戏',
				line: '旗帜、首都、边界和形状，每天还有一个新游戏。'
			},
			pages: {
				learn: {
					kicker: '学习',
					title: '学习各个国家',
					line: '每次学习一个大洲，每次学习一个国家。'
				},
				review: {
					kicker: '游戏',
					title: '复习',
					line: '复习会再次提问不正确的内容，直到你掌握。'
				},
				leaderboard: {
					kicker: '游戏',
					title: '排行榜',
					line: '今日游戏、最长的连续天数和每个游戏的最佳一局。'
				},
				compare: {
					kicker: '地图集',
					title: '两项数据',
					line: '每个国家是一个点。两项数据决定它的位置。'
				},
				trueSize: {
					kicker: '地图集',
					title: '真实大小',
					line: '把国家向北或向南拖动，看看地图把它拉伸了多少。'
				},
				projections: {
					kicker: '地图集',
					title: '投影',
					line: '画同一个世界的4种方法，以及每种方法拉伸的内容。'
				},
				sources: {
					kicker: 'Learn Maps',
					title: '来源与许可',
					line: '地图和数据的来源。'
				},
				privacy: {
					kicker: 'Learn Maps',
					title: '隐私',
					line: '本站保存的内容，以及你怎样删除它。'
				},
				terms: {
					kicker: 'Learn Maps',
					title: '条款',
					line: '使用本站的条款，用简单的语言写成。'
				}
			},
			atlasKicker: (group) => `地图集 · ${group}`,
			learnKicker: (n) => `学习 · ${countries(n)}`,
			learnLine: '每次查看一个国家，然后测试自己。',
			quizKicker: (quiz, n) => `${quiz} · ${countries(n)}`,
			quizLine: '在地图上找到每个国家，或者答出高亮的国家。',
			gameKicker: (group) => `游戏 · ${group}`,
			landLearnKicker: (count, many) => `学习 · ${num(count)}个${many}`,
			landLearnTitle: (many, the) => `${the}各${many}`,
			landLearnLine: (many) => `逐个查看各${many}。`,
			landLine: (tagline) => `${tagline}。`,
			countryKicker: (continent) => `${continent} · 国家`,
			territoryKicker: (continent) => `${continent} · 地区`,
			placeLine: (capital) =>
				capital
					? `首都/首府：${capital}。它的旗帜、邻居和数据都在地图上。`
					: '它的旗帜、邻居和数据都在地图上。',
			scoreKicker: (game) => `${game || 'Learn Maps'} · 挑战`,
			scoreTitle: (right, total) => `你能超过${outOf(right, total)}吗？`,
			scoreTitleAt: (right, total, game) =>
				`你在${game ? `“${game}”` : ' Learn Maps '}中的得分能超过${outOf(right, total)}吗？`,
			scoreLine: (name, right, total, time) =>
				`${scoreOf(name || '一位好友', right, total, time)}玩相同的问题。`,
			scoreLinePlay: (name, right, total, time) =>
				`${scoreOf(name || '一位好友', right, total, time)}玩相同的一局。`
		}
	},

	review: {
		title: '复习',
		count: counted,
		link: (due) => `再看${dueList(due)}`,
		dueToday: (due) => `今天再看${dueList(due)}`,
		nothingDue: '今天没有需要再看的内容',
		loading: '正在查找今天要再次提问的内容……',
		how: (gaps) =>
			'如果你在游戏中第一次没有答对，第二天会在复习中再次提问。' +
			`你每次在复习中一次答对，都会隔更长时间再次提问：${list(gaps.map((g) => num(g)))}天后。` +
			'在这之后，你就掌握了。',
		start: (skill, n, total) =>
			n < total
				? `开始：${counted[skill](total)}中的${num(n)}${MEASURE[skill]}`
				: `开始：${counted[skill](n)}`,
		playGame: '玩一个游戏',
		later: '以后再次提问',
		tomorrow: (n) => `明天${num(n)}题`,
		thisWeek: (n) => `本周晚些时候${num(n)}题`,
		afterThisWeek: (n) => `本周之后${num(n)}题`,
		doneKicker: '复习 · 已完成',
		backToPlay: '返回“游戏”',
		progress: (n, total) => `复习 · 第${num(n)}题，共${num(total)}题`,
		quit: '退出',
		find: (name) => `找到${name}`,
		findHow: (one) => `在地图上选择这个${one}。使用键盘时，按 Tab 移动，按 Enter 选择。`,
		capitalOf: (name) => `${name}的${seat(name)}是哪里？`,
		whoseFlag: '这是哪里的旗帜？',
		flagAlt: '要答出的旗帜',
		whichHighlighted: (one) => `高亮的是哪个${one}？`,

		feedback: {
			capital: (city, name) => `正确。${city}是${name}的${seat(name)}。`,
			flag: (name) => `正确。这是${name}的旗帜。`,
			placeWithCapital: (name, capital) => `正确。这是${name}。${seat(name)}：${capital}。`,
			place: (name) => `正确。这是${name}。`,
			notThat: (name) => `${name}不正确。再试一次。`,
			close: (chosen, target, outline) =>
				withOutline(`很接近。这是${chosen}。${target}是它的邻居。`, outline),
			notCorrect: (chosen, outline) => withOutline(`不正确。这是${chosen}。`, outline)
		}
	},

	playPage: {
		title: '游戏',
		games,
		leaderboard: '排行榜',
		heading: '选择一个游戏',
		again: '再玩一局',
		land: (count, many, n) => `${num(count)}个${many} · ${games(n)}`
	},

	motion: {
		label: '动态效果',
		levels: { smooth: '流畅', slow: '很慢', off: '关闭' }
	},

	picker: {
		world: '世界',
		seen: (seen, total) => `已看${outOf(seen, total)}`,
		topSeen: (top, seen, total) => `前${num(top)}个 · 已看${outOf(seen, total)}`
	},

	related: {
		heading: '在游戏中试一试'
	}
};
