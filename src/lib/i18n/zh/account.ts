import { COUNTRIES } from '../../data/countries.ts';
import { num } from '../format.ts';
import type { Messages } from '../index.ts';

/** A capital without its note: "耶路撒冷（地位有争议）". */
const bare = (city: string) => city.split('（')[0];

/** "Capital", from the city: 首都 of a country, 首府 of a territory, both words when it is each. */
const seatAt = (city: string) => {
	const kinds = COUNTRIES.filter((c) => bare(c.capital) === bare(city)).map((c) => c.kind);
	if (!kinds.includes('territory')) return '首都';
	return kinds.includes('country') ? '首都/首府' : '首府';
};

/** A Latin word has a space between it and a Chinese character: "Anna 的得分". */
const after = (text: string) => (/\p{Script=Latin}$/u.test(text) ? `${text} ` : text);

export const account: Messages['account'] = {
	common: {
		profile: '个人资料',
		signIn: '登录',
		signOut: '退出登录',
		leaderboard: '排行榜',
		notNow: '暂时不要',
		number: (n) => num(n)
	},

	button: {
		label: (name) => `个人资料：${name}`
	},

	page: {
		kicker: '账号',
		offTitle: '账号功能还不能使用',
		offText: '本站还没有设置账号功能。本站像以前一样，把你的进度保存在这个浏览器中。',
		backToMap: '返回地图',
		checking: '正在检查登录状态……',
		noConnection: '没有连接',
		unreachable: '本站无法连接到你的账号。你的进度安全地保存在这个浏览器中。',
		tryAgain: '再试一次',
		signedInAs: (email) => `已登录：${email}`,
		saveFailed: '本站这次没能保存你的进度。它会自动再试一次。',
		savedAt: (time) => `本站已在${time}把你的进度保存到你的账号。`,
		saving: '正在把你的进度保存到你的账号……',
		onBoard: '显示在排行榜上',
		onBoardYes: '排行榜显示你的名字、头像和得分。',
		onBoardNo: '已关闭。其他人看不到你的名字和得分。',
		save: '保存',
		saved: '已保存。',
		seeLeaderboard: '查看排行榜',
		deleteTitle: '删除你的账号',
		deleteText:
			'这会删除你的登录信息、个人资料、全部得分和账号中的进度副本。你无法撤销这个操作。这个浏览器中的进度会留在这个浏览器中。',
		deleteAsk: '你要永久删除全部内容吗？',
		deleteYes: '是，删除',
		deleteNo: '保留',
		deleteButton: '删除账号……',
		free: '免费 · 可选',
		saveTitle: '保存你的进度',
		saveText:
			'登录后，你可以在所有设备上保留学到的内容。如果你愿意，也可以把得分放到排行榜上。本站的任何部分都不需要账号。',
		places: '地方',
		inReview: '复习中',
		streak: '连续天数',
		holds: '这是这个浏览器中现在的进度。你登录后，它会进入你的账号。',
		signInFailed: '登录没有完成。再试一次。',
		withGoogle: '使用 Google 账号继续',
		keeps: '你登录后，本站保存你的 Google 名字、电子邮件地址、头像和进度。',
		whatIsKept: '本站保存什么，以及如何删除',
		terms: '条款'
	},

	profile: {
		nameLabel: '排行榜上的名字',
		nameNote: '使用名字（不带姓）或昵称。其他人会看到它。',
		name: {
			short: (n) => `至少使用${num(n)}个字符。`,
			long: (n) => `最多使用${num(n)}个字符。`,
			letters: '只使用文字、数字和空格。',
			empty: '至少使用1个文字或1个数字。',
			rude: '选择另一个名字。'
		},
		picture: '头像',
		animal: '动物',
		photo: '照片',
		fromGoogle: '来自 Google',
		learntMeans: '对于一个地方，如果你的正确答案不少于不正确的答案，你就学会了这个地方。'
	},

	join: {
		kicker: '已登录 · 你的进度已保存',
		title: '加入排行榜？',
		text: '如果你加入，排行榜会显示你的今日游戏得分、连续天数和最好的排行榜局。排行榜用这个名字和这个头像显示这些内容。它不显示关于你的其他内容。',
		yes: '加入排行榜',
		change: { before: '你可以随时在', link: '个人资料', after: '中更改。' }
	},

	animals: {
		yours: (n, total) => `你的动物 · ${num(n)}/${num(total)}`,
		locked: (n) => `未解锁 · 还可以解锁${num(n)}个`,
		titled: (animal, home) => `${animal}，${home}`,
		from: (animal, home) => `${animal}，来自${home}`,
		lockedLabel: (animal) => `${animal}，未解锁`,
		heading: (animal, home) => `${animal} · ${home}。`,
		how: {
			start: '一开始就已解锁',
			learn: (home) => `学会${home}`,
			play: {
				places: '完成一个关于地理位置的游戏',
				looks: '完成一个关于形状或旗帜的游戏',
				capitals: '完成一个关于首都的游戏',
				figures: '完成一个关于数据的游戏',
				lands: '完成一个关于某个国家各部分的游戏'
			},
			daily: '玩今日游戏',
			streak: (n) => `连续${num(n)}天玩今日游戏`,
			perfect: (n) => `在不少于${num(n)}题的一局中，全部一次答对`,
			review: '完成一局复习',
			night: '在夜里完成一局',
			december: '在12月完成一局',
			known: (n) => `学会${num(n)}个地方`
		},
		why: {
			start: '它一开始就已解锁。',
			learn: (home) => `你学会了${home}。`,
			play: {
				places: '你完成了一个关于地理位置的游戏。',
				looks: '你完成了一个关于形状或旗帜的游戏。',
				capitals: '你完成了一个关于首都的游戏。',
				figures: '你完成了一个关于数据的游戏。',
				lands: '你完成了一个关于某个国家各部分的游戏。'
			},
			daily: '你玩了今日游戏。',
			streak: (n) => `你已连续${num(n)}天玩今日游戏。`,
			perfect: '你在一局中全部一次答对。',
			review: '你完成了一局复习。',
			night: '你在夜里完成了一局。',
			december: '你在12月完成了一局。',
			known: (n) => `你学会了${num(n)}个地方。`
		},
		unlocked: '动物已解锁',
		unlockedMore: (n) => `动物已解锁 · 还有${num(n)}个可以查看`,
		use: (animal) => `把${animal}用作你的头像`,
		next: '下一个动物',
		continue: '继续',
		signInToUse: {
			before: '',
			link: '登录',
			after: '后，你可以把它用作排行榜上的头像。'
		},
		seeAll: '查看你的全部动物'
	},

	leaderboard: {
		title: '排行榜',
		kicker: '游戏 · 排行榜',
		shareTitle: 'Learn Maps 排行榜',
		share: '分享',
		off: '本站还没有排行榜。本站把你的得分和连续天数保存在这个浏览器中。',
		chooseGame: '选择一个游戏',
		whichBoard: '哪个榜单',
		tabs: { today: '今日', streaks: '连续天数', game: '游戏' },
		dayGame: (day, game) => `第${num(day)}天 · ${game}。`,
		sameRound: '所有玩家玩同一局。只计第一次的成绩。',
		playToday: '玩今日游戏',
		streaksNote: '连续天数是一名玩家连续玩今日游戏的天数。这个榜单只显示现在还在继续的连续天数。',
		game: '游戏',
		whichScores: '哪些得分',
		thisWeek: '本周',
		allTime: '全部时间',
		playRound: '玩排行榜局',
		loading: '正在加载榜单……',
		failed: '本站无法加载榜单。检查你的连接。然后再试一次。',
		empty: '这个榜单上还没有人。成为第一个。',
		rank: (n) => num(n),
		you: (name) => `${name}（你）`,
		score: (correct, total) => `${num(correct)}/${num(total)}`,
		days: (n) => `${num(n)}天`,
		players: (n) => `这个榜单上有${num(n)}名玩家。`,
		signInNote: {
			before: '',
			link: '登录',
			after: '后，你可以保存进度，并把得分放到这里。'
		},
		notOn: '你不在排行榜上，所以其他人看不到你的得分。',
		joinIt: '加入排行榜',
		rules: '先按一次答对的题数排序，再按用时排序。每名玩家的浏览器发送该玩家的得分。'
	},

	policy: {
		contact: '联系方式：',
		mayUpdate: '我们可以更新本页面。顶部的日期是最新版本的日期。'
	},

	privacy: {
		title: '隐私',
		intro: (date) =>
			`本页面说明 Learn Maps 收集什么、我们如何使用它，以及如何删除它。最近更新：${date}。`,
		collectTitle: '我们收集什么',
		collect: {
			browser: '如果你没有账号，本站把你的进度和设置保存在你设备上的浏览器中。',
			google: '你使用 Google 登录时，我们会收到你的名字、电子邮件地址和个人资料照片。',
			progress:
				'如果你有账号，我们还存储你的学习进度，以及你在今日游戏和排行榜局中的得分。我们存储这些内容，让你可以在多台设备上使用它们。',
			board: '如果你加入排行榜，我们存储你为排行榜选择的名字和头像。',
			technical: '我们记录基本的技术数据和使用数据，例如 IP 地址、浏览器和你查看的页面。'
		},
		useTitle: '我们如何使用它',
		use: '我们用它来运行你的账号，让你的进度在各个设备上保持一致，显示排行榜，以及改进本站。我们不出售你的个人信息。帮助我们运行本站的服务提供商为我们处理个人信息。',
		board:
			'只有你选择加入，你才会出现在排行榜上。这时，其他人会看到你选择的名字和头像，以及你的得分。',
		challenge:
			'你分享挑战链接时，链接本身包含得分，以及你使用的名字和动物。每个有这个链接的人都可以看到这些内容。',
		cookies: '本站使用 Cookie 和你浏览器的存储空间，例如用来让你保持登录，以及保存你的进度。',
		choicesTitle: '你的选择',
		choices: {
			before: '',
			link: '个人资料',
			after:
				'页面有一个“删除账号”按钮。它从我们的数据库中删除你的账号、得分和已同步的进度。你也可以在该页面退出排行榜。要删除浏览器保存的数据，就在该浏览器中清除本站的数据。'
		}
	},

	terms: {
		title: '条款',
		intro: (date) => `本页面给出 Learn Maps 的使用条款。最近更新：${date}。`,
		usingTitle: '使用本站',
		about:
			'Learn Maps 是一个免费网站，你可以在这里学习世界各国。它有课程和游戏。账号是可选的。如果你使用本站，就表示你同意这些条款。',
		doNot:
			'不要试图破坏本站或使本站过载。不要试图访问他人的账号。不要试图大量收集他人的名字和得分。',
		accountsTitle: '账号和排行榜',
		yours: {
			before: '你使用 Google 登录。账号只属于你。',
			link: '隐私',
			after: '页面说明我们存储什么，以及如何删除它。'
		},
		board:
			'你可以选择是否加入排行榜。只发送你自己玩的局的得分。我们可以隐藏名字或得分，也可以删除账号。',
		dataTitle: '地图和数据',
		data: {
			before: '地图和数据来自',
			link: '来源与许可',
			after:
				'页面上的来源。每个来源都有自己的许可。本站用于学习。它可能过时或不正确。因此，不要依靠它来旅行、导航或办理官方事务。本站按这些来源给出的内容显示边界和名称。'
		},
		asIsTitle: '按现状提供',
		asIs: '我们按现状提供本站，不提供保证。本站可能更改，可能在一段时间内无法使用，也可能关闭。你可能失去已保存的进度和得分。'
	},

	sources: {
		title: '来源',
		heading: '数据的来源',
		intro:
			'Learn Maps 自己不收集数据。本页面列出收集这些数据的人和机构，以示致谢。它还给出每个来源的许可。',
		mapTitle: '地图',
		mapChanges:
			'Learn Maps 用一种投影重新绘制地图，不显示南极洲。来源把一些地区画在某个国家之内，Learn Maps 把其中一些与该国分开。Learn Maps 根据这张地图测量面积。',
		borders:
			'地图上的边界显示谁控制这片土地，而不是谁对它拥有权利。因此，地图把克里米亚显示在俄罗斯境内，把戈兰高地显示在以色列境内，把西撒哈拉的大部分显示在摩洛哥境内。',
		countries:
			'这197个国家是联合国的193个会员国、2个观察员国，以及台湾和科索沃。台湾在世界地图上是一个国家，所以中国各省的地图不包括它。',
		usaTitle: '美国',
		usaMap:
			'各州地图把阿拉斯加州和夏威夷州显示在西南部的下方，大多数美国地图也是这样。它显示阿拉斯加州的比例比其他州小。这4个区域是 Census Bureau 划分的区域。',
		physicalTitle: '山川湖海',
		physical:
			'Learn Maps 保留约100个最知名的地理事物。它简化这些地理事物的轮廓，并用地图的投影重新绘制。',
		flagsTitle: '旗帜',
		figuresTitle: '数据',
		downloaded: (count) => ({
			before: `Learn Maps 下载了全部${num(count)}项数据，来源是 `,
			between: '。Our World in Data 从下面的发布机构收集这些数据，并按照以下许可分享自己的成果：',
			after: '。'
		}),
		downloadedOn: (count, date) => ({
			before: `Learn Maps 在${date}下载了全部${num(count)}项数据，来源是 `,
			between: '。Our World in Data 从下面的发布机构收集这些数据，并按照以下许可分享自己的成果：',
			after: '。'
		}),
		credit: {
			some: (cite) => ({ before: `${cite} – 处理：`, after: '' }),
			minor: (cite) => ({ before: `${cite} – 少量处理：`, after: '' }),
			major: (cite) => ({ before: `${cite} – 大量处理：`, after: '' })
		},
		firstTitle: '数据的最初发布机构',
		first:
			'Our World in Data 列出一张图表曾经使用过的全部资料。下面的列表只包括本站数据所来自的资料。这些数据全部是2010年或以后的。',
		protectedLand: (owner) =>
			`受保护土地的占比来自 ${owner} 的数据。没有 ${owner} 的许可，任何人都不能把这些数据用于商业用途。`,
		landFigures: (count) => `本站显示${num(count)}项数据。`,
		landFiguresOn: (date) => `Learn Maps 在${date}下载了这些数据。`,
		cited: (cite) => `${cite}。`,
		citedYear: (cite, year) => `${cite}，${year}年。`,
		changesTitle: 'Learn Maps 更改了什么',
		changes:
			'Learn Maps 保留每个地方最新的数据，并把它四舍五入。它给各个地方排名，并把它们分成5种深浅的颜色。发布机构没有检查或批准这个结果。结果中的每个错误都是 Learn Maps 的错误。'
	},

	shared: {
		title: (correct, total, game) => `你在“${game}”中的得分能超过${num(correct)}/${num(total)}吗？`,
		heading: (correct, total) => `你的得分能超过${num(correct)}/${num(total)}吗？`,
		line: (name, correct, total, time) =>
			`${after(name)}的得分是${num(correct)}/${num(total)}，用时${time}。玩相同的一局。`,
		lineFriend: (correct, total, time) =>
			`一位好友的得分是${num(correct)}/${num(total)}，用时${time}。玩相同的一局。`,
		kicker: (game) => `挑战 · ${game}`,
		friend: '一位好友',
		score: (name, correct, total) => `${name} · ${num(correct)}/${num(total)}`,
		inTime: (time) => `用时${time}，只计第一次的成绩`,
		same: (blurb, total) => `${blurb}你会得到相同的${num(total)}题。你不需要账号。`,
		play: '玩这一局',
		allGames: '查看全部游戏',
		aboutSite:
			'Learn Maps 是一张免费的世界地图，用来学习。它显示每个国家的旗帜、首都和数据。它还有课程和游戏。',
		countryIn: (continent) => `${continent} · 国家`,
		territoryIn: (continent) => `${continent} · 地区`,
		placeLine: (capital) => `${seatAt(capital)}：${capital}。它的旗帜、邻居和数据都在地图上。`,
		openOnMap: '在地图上打开'
	},

	errors: {
		failed: '操作没有成功。再试一次。',
		offline: '没有连接。联网后再试一次。',
		signedOut: '你已退出登录。先登录，然后再试一次。',
		tooMany: '请求太多。过一会儿再试一次。',
		name: '选择另一个名字。',
		locked: (animal, how) => `${animal}未解锁。解锁方法：${how}。`
	}
};
