import { list, num } from '../format.ts';
import type { Messages } from '../index.ts';
import { unitSeat } from './atlas.ts';

/** A year with no mark between the thousands: "2011". */
const year = (y: number) => num(y, { useGrouping: false });

/** The countries that a rank is among: "アフリカの54か国中", "世界の195か国中". */
const among = (of: number, continent: string | null) => `${continent ?? '世界'}の${num(of)}か国中`;

/** How much of a lesson the visitor saw. The items can be countries or states: か所 fits both. */
const seenOf = (seen: number, total: number) => `${num(total)}か所中${num(seen)}か所を学習`;

/** What a seat of government is called, by the name of its place or by a land's noun. */
const seat = (place: string) =>
	/省/.test(place)
		? '省都'
		: /自治区|直轄区$|直轄領$/.test(place) && !/州・/.test(place)
			? '首府'
			: /都道府県/.test(place)
				? '都道府県庁所在地'
				: /[都道府県]$/.test(place)
					? `${place.slice(-1)}庁所在地`
					: /州/.test(place)
						? '州都'
						: '首都';

export const learn: Messages['learn'] = {
	common: {
		title: '学ぶ',
		noScores: '学ぶ · スコアはありません',
		back: '‹ 戻る',
		next: '次へ ›',
		finish: '終わる ›',
		anotherLesson: '別のレッスン',
		backToLearn: '‹ 学ぶ',
		lastLesson: '前回のレッスン',
		continueWith: (name) => `続ける：${name}`,
		seen: seenOf,
		seenChoose: (seen, total) => `${seenOf(seen, total)} · 選ぶとそこへ移動します`,
		capital: '首都',
		neighbours: '隣り合う場所',
		neighbourList: (names) => list(names),
		more: (name) => `${name}をもっとくわしく ›`
	},

	topics: {
		places: {
			name: '国の位置',
			about: 'それぞれの国の位置、首都、隣の国・地域を学びます。'
		},
		population: {
			name: '人口',
			about: 'それぞれの国に住む人の数と、人口密度を学びます。'
		},
		size: {
			name: '大きさ',
			about: 'それぞれの国の大きさと、土地に占める森林や農地の割合を学びます。'
		},
		income: {
			name: '1人あたりの生産額',
			about:
				'それぞれの国で生産されたものすべての価値を、1人あたりの額で学びます。平均寿命と、学校に通った年数も学びます。'
		},
		climate: {
			name: '気候',
			about: 'ある1年の、それぞれの国の気温と、雨と雪の量を学びます。'
		}
	},

	theWorld: '世界',

	standing: {
		highest: (of, continent) => `${among(of, continent)}、最大`,
		jointHighest: (of, continent) => `${among(of, continent)}、同率で最大`,
		lowest: (of, continent) => `${among(of, continent)}、最小`,
		nth: (place, of, continent) => `${among(of, continent)}、上から${num(place)}番目`,
		jointNth: (place, of, continent) => `${among(of, continent)}、同率で上から${num(place)}番目`
	},

	index: {
		heading: '何を学びますか？',
		topic: 'テーマ',
		oneAtATime: 'レッスンでは、国を1つずつ示します。',
		inOrder: 'レッスンでは、数値が大きい国から順に示します。',
		whichContinent: 'どの大陸ですか？',
		worldOrContinent: '世界、または大陸',
		lands: '1つの国をくわしく',
		landProgress: (tagline, seen, total) => `${tagline} · ${seenOf(seen, total)}`
	},

	lesson: {
		title: (continent) => `${continent}を学ぶ`,
		at: (continent, n, total) => `${continent}を学ぶ · ${num(n)}/${num(total)}`,
		done: (continent) => `${continent}を学ぶ · 終了`,
		sawAll: (n) => `${num(n)}か所すべてを学習しました`,
		doneAbout: (continent) =>
			`このレッスンでは、${continent}のすべての国・地域の位置、首都、隣の国・地域を示しました。どれくらい覚えているか、ゲームで確かめてください。`,
		status: '地位',
		ownName: '自称',
		noLandBorders: '陸の国境はありません',
		listLabel: (continent) => `${continent}の国・地域`,
		quiz: (continent) => `${continent}のクイズをスタート`
	},

	topic: {
		title: (topic, where) => `${topic}：${where}`,
		kicker: (where, topic) => `${where} · ${topic}`,
		kickerAt: (where, topic, n, total) => `${where} · ${topic} · ${num(n)}/${num(total)}`,
		kickerDone: (where, topic) => `${where} · ${topic} · 終了`,
		sawAll: (n) => `${num(n)}か国すべてを学習しました`,
		sawTop: (n) => `上位${num(n)}か国を学習しました`,
		summary: (figure, continent, most) => `${continent ?? '世界'}の${figure}。${most}順です。`,
		regionOrder: (region, most) => `${region} · ${most}順`,
		rankInWorld: (place, of) => `${among(of, null)}${num(place)}位`,
		rankInContinent: (place, of, continent) => `${among(of, continent)}${num(place)}位`,
		rankInBoth: (place, of, continent, worldPlace, worldOf) =>
			`${among(of, continent)}${num(place)}位 · ${among(worldOf, null)}${num(worldPlace)}位`,
		shareOf: (continent) => `${continent ?? '世界'}に占める割合`,
		listLabel: (topic, continent) => `${continent ?? '世界'}の国の一覧、${topic}の順番`,
		figuresFor: (y) => `数値は${year(y)}年のものです。`,
		atlasLink: 'すべての国・地域と出典を地図帳で見る'
	},

	continueCard: {
		kicker: '学習を続ける',
		figure: (topic, continent) => `${topic}：${continent ?? '世界'}`,
		continueFigure: (topic, continent) => `続ける：${topic}、${continent ?? '世界'}`,
		newHere: 'このサイトは初めてですか？',
		learnContinent: '大陸を学ぶ',
		aboutLesson: 'レッスンでは、大陸の国を1つずつ示します。スコアはありません。'
	},

	land: {
		title: (the, count, many) => `${the}：${num(count)}の${many}`,
		heading: (the) => the,
		chosen: (name) => `${name}を選びました。`,
		seen: (seen, count, many) => `${num(count)}の${many}のうち${num(seen)}を学習`,
		intro: (tagline, one) =>
			`${tagline}です。地図で好きな${one}を選んでください。レッスンやゲームをスタートすることもできます。`,
		learnUnits: (count, many) => `${num(count)}の${many}を学ぶ`,
		lessonWithCapitals: (one) =>
			`レッスンでは、${one}を1つずつ示します。位置、${seat(one)}、隣の${one}を学びます。`,
		lessonNoCapitals: (one) =>
			`レッスンでは、${one}を1つずつ示します。位置と隣の${one}を学びます。`,
		byRegion: (many, label) => `${label}ごとの${many}`,
		figures: (many) => `${many}の統計`,
		chooseFigure: '1つ選ぶと地図に色がつきます',
		onTheMap: (unit) => `地図の表示 · ${unit}`,
		plainMap: '統計なしの地図',
		games: 'ゲーム'
	},

	landLesson: {
		backTo: (name) => `‹ ${name}`,
		at: (many, n, total) => `${many}を学ぶ · ${num(n)}/${num(total)}`,
		done: (many) => `${many}を学ぶ · 終了`,
		sawAll: (n, many) => `${num(n)}の${many}すべてを学習しました`,
		doneAbout: (many) =>
			`${many}のレッスンが終了しました。どれくらい覚えているか、ゲームで確かめてください。`,
		backToLand: (the) => `${the}に戻る`,
		largestCity: '最大の都市',
		// Every land uses this: 州都, 省都 or 都道府県庁所在地.
		cityIsCapital: (city, land) => `${city}（${unitSeat(land)}でもあります）`,
		type: '種類',
		languages: '言語',
		joinedIn: (y) => `${year(y)}年`,
		joinedInOrder: (y, order, count) => `${year(y)}年、${num(count)}か所中${num(order)}番目`,
		noNeighbour: (one) => `隣の${one}はありません`,
		listLabel: (many) => `${many}の一覧`,
		quizUnits: (many) => `${many}のクイズをスタート`,
		// China has 省都, the other lands with this quiz have 州都.
		quizCapitals: (land) => `${unitSeat(land)}のクイズをスタート`
	},

	scope: {
		all: (count, many) => `${num(count)}の${many}すべて`,
		every: (one) => `すべての${one}`,
		count: (n, one) => `${num(n)}の${one}`,
		allNamed: (count, many) => `${num(count)}の${many}すべて`
	},

	map: {
		world: '世界地図',
		country: '国'
	}
};
