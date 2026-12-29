import { list, num } from '../format.ts';
import type { Messages } from '../index.ts';

/** A score, written the same way everywhere: "3/5". */
const outOf = (right: number, total: number) => `${num(right)}/${num(total)}`;

/** The score of a round, as a label with no full stop: "5問中3問、1回目で正解". */
const firstTry = (right: number, total: number) => `${num(total)}問中${num(right)}問、1回目で正解`;

/** How long the streak is, as a sentence. */
const streakIs = (days: number) => `連続記録は${num(days)}日です。`;

const games = (n: number) => `ゲーム${num(n)}種類`;

/** A number of things: "9つ", "10個". */
const things = (n: number) => (n < 10 ? `${num(n)}つ` : `${num(n)}個`);

/** A number of what Review asks about, with the counter of its kind. */
const amount = {
	place: (n: number) => `${num(n)}か所`,
	capital: things,
	flag: (n: number) => `${num(n)}枚`
};

// Review asks about countries and about the states of a land, so the words fit both.
const counted = {
	place: (n: number) => `位置${amount.place(n)}`,
	capital: (n: number) => `首都・州都${amount.capital(n)}`,
	flag: (n: number) => `国旗${amount.flag(n)}`
};

type Due = readonly { skill: keyof typeof counted; n: number }[];

/** "位置3か所、首都・州都2つ" */
const dueList = (due: Due) => list(due.map((d) => counted[d.skill](d.n)));

/** Added to the feedback when the map starts to show where the answer is. */
const withOutline = (feedback: string, outline: boolean) =>
	outline ? `${feedback}点滅している輪郭を見つけてください。` : feedback;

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

export const round: Messages['round'] = {
	settingUp: 'ラウンドを準備しています…',

	score: {
		firstTry,
		ring: outOf,
		ringCaption: '1回目で正解',
		ringLabel: (value, total, caption) => `${num(total)}か所中${num(value)}か所${caption}`
	},

	play: {
		seeResults: '結果を見る',
		next: '次へ',
		progress: (answered, total, right) =>
			`${num(total)}問中${num(answered)}問に回答しました。${firstTry(right, answered)}です。`
	},

	results: {
		complete: 'ラウンド終了',
		perfect: '全問正解',
		accuracy: '正答率',
		percent: (share) => num(share, { style: 'percent', maximumFractionDigits: 0 }),
		time: '時間',
		missed: 'もう一度確認',
		chose: (names) => `${list(names)}を選びました。`,
		askedForAnswer: '答えを見ました。',
		notFirstTry: '1回目では不正解でした。',
		replayMissed: (n) => `不正解の${num(n)}問だけもう一度遊ぶ`,
		again: 'もう一度遊ぶ'
	},

	setup: {
		games: 'ゲーム',
		change: 'ラウンドを変更',
		kept: '選んだ内容は保存されます。',
		where: '範囲',
		everywhere: '世界全体',
		places: (n) => `${num(n)}か所`,
		whichPlaces: 'どの国・地域',
		countriesOnly: '国のみ',
		countriesOnlyDetail: '国連加盟国、国連オブザーバー国家、台湾、コソボ',
		withTerritories: '地域も含む',
		addsSuchAs: (n, examples) => `${list(examples)}など、${num(n)}地域を加えます。`,
		adds: (n, names) => `${num(n)}地域を加えます：${list(names)}。`,
		noTerritories: 'この範囲に地域はありません。',
		length: (n) => num(n),
		all: 'すべて',
		detail: (detail) => `：${detail}`
	},

	after: {
		playLeaderboardRound: 'ランキング戦で遊ぶ',
		countsForLeaderboard: 'スコアはランキングの対象になります。',
		leaderboardRound: 'ランキング戦',
		score: (right, total, time) => `スコアは${outOf(right, total)}、時間は${time}です。`,
		sendToFriend: 'リンクを友だちに送ってください。友だちにも同じ問題が出ます。',
		challengeFriend: '友だちに挑戦を送る',
		anotherLeaderboardRound: '別のランキング戦で遊ぶ',
		challenge: '挑戦',
		friendScore: (name, right, total, time) =>
			`${name || '友だち'}のスコアは${outOf(right, total)}、時間は${time}でした。`,
		yourScore: (right, total, time) =>
			`あなたのスコアは${outOf(right, total)}、時間は${time}でした。`,
		youWin: 'あなたの勝ちです。',
		theyWin: '今回は友だちの勝ちです。',
		tie: '引き分けです。',
		sendScoreBack: '友だちにスコアを送る',
		shareWords: (right, total, game) =>
			`Learn Mapsの「${game}」で、スコアは${outOf(right, total)}でした。もっと高いスコアを取れますか？`,
		todayKept: '今日のスコアはランキングに載っています。',
		bestThisWeek: '今週の最高スコアです。',
		seeLeaderboard: 'ランキングを見る',
		firstTryCounts: '記録になるのは、今日の1回目だけです。',
		notBest: '今週の最高スコアではありません。前のスコアがランキングに残ります。',
		notSent: 'このスコアをランキングに送れませんでした。',
		signIn: 'ログインしてスコアをランキングに載せる'
	},

	daily: {
		kicker: (day) => `今日のゲーム · 第${num(day)}回`,
		streak: streakIs,
		tomorrow: (game) => `明日のゲームは「${game}」です。`,
		share: '共有',
		linkCopied: 'リンクをコピーしました。好きなところに貼り付けてください。',
		resultCopied: '結果をコピーしました。',
		notCopied: 'このブラウザーでは結果をコピーできません。',
		done: (right, total, days) => `終了しました。${firstTry(right, total)}です。${streakIs(days)}`,
		continueStreak: (about, days) => `${about}${num(days)}日の連続記録を続けてください。`,
		result: (o) =>
			[
				`Learn Maps · 第${num(o.day)}回 · ${o.game}`,
				`${o.squares} ${firstTry(o.right, o.total)}`,
				`連続記録：${num(o.streak)}日`
			].join('\n'),
		today: '今日',
		todayDone: '今日 · 終了'
	},

	share: {
		button: '共有',
		copied: 'リンクをコピーしました。',
		notCopied: 'このブラウザーではリンクをコピーできません。',

		cards: {
			site: {
				kicker: (n) => `地図帳 · レッスン · ${games(n)}`,
				title: '地図で世界を学ぶ',
				line: '国ごとの国旗、首都、統計を見たら、力を試してください。'
			},
			play: {
				kicker: (n) => `遊ぶ · ${games(n)}`,
				title: 'ゲームを選ぶ',
				line: '国旗、首都、国境、形のゲームと、毎日新しいゲームがあります。'
			},
			pages: {
				learn: {
					kicker: '学ぶ',
					title: '国を学ぶ',
					line: '大陸を1つずつ、国を1つずつ学びます。'
				},
				review: {
					kicker: '遊ぶ',
					title: '復習',
					line: '不正解だった問題が、覚えるまでもう一度出ます。'
				},
				leaderboard: {
					kicker: '遊ぶ',
					title: 'ランキング',
					line: '今日のゲーム、最も長い連続記録、各ゲームの最高のラウンドです。'
				},
				compare: {
					kicker: '地図帳',
					title: '2つの統計',
					line: 'それぞれの国が1つの点です。2つの統計が位置を決めます。'
				},
				trueSize: {
					kicker: '地図帳',
					title: '本当の大きさ',
					line: '国を北か南にドラッグして、どれだけ伸びるかを見てください。'
				},
				projections: {
					kicker: '地図帳',
					title: '図法',
					line: '同じ世界を描く4つの方法と、それぞれが引き伸ばすものです。'
				},
				sources: {
					kicker: 'Learn Maps',
					title: '出典とライセンス',
					line: '地図と統計の出典です。'
				},
				privacy: {
					kicker: 'Learn Maps',
					title: 'プライバシー',
					line: 'このサイトが保存するものと、削除する方法です。'
				},
				terms: {
					kicker: 'Learn Maps',
					title: '利用規約',
					line: 'このサイトを使うための規約を、やさしい言葉で書いています。'
				}
			},
			atlasKicker: (group) => `地図帳 · ${group}`,
			learnKicker: (n) => `学ぶ · ${num(n)}か国`,
			learnLine: '国を1つずつ見たら、力を試してください。',
			quizKicker: (quiz, n) => `${quiz} · ${num(n)}か国`,
			quizLine: '国を地図で見つけます。またはハイライトされた国の名前を答えます。',
			gameKicker: (group) => `遊ぶ · ${group}`,
			landLearnKicker: (count, many) => `学ぶ · ${num(count)}の${many}`,
			landLearnTitle: (many, the) => `${the}の${many}`,
			landLearnLine: (many) => `${many}を1つずつ見てください。`,
			landLine: (tagline) => `${tagline}。`,
			countryKicker: (continent) => `${continent} · 国`,
			territoryKicker: (continent) => `${continent} · 地域`,
			placeLine: (capital) =>
				`${capital ? `首都：${capital}。` : ''}国旗、隣の国・地域、統計が地図でわかります。`,
			scoreKicker: (game) => `${game || 'Learn Maps'} · 挑戦`,
			scoreTitle: (right, total) => `${outOf(right, total)}を超えられますか？`,
			scoreTitleAt: (right, total, game) =>
				`${game ? `「${game}」` : 'Learn Maps'}で${outOf(right, total)}より高いスコアを取れますか？`,
			scoreLine: (name, right, total, time) =>
				`${name || '友だち'}は${outOf(right, total)}、${time}でした。同じ問題で遊んでください。`,
			scoreLinePlay: (name, right, total, time) =>
				`${name || '友だち'}のスコアは${outOf(right, total)}、時間は${time}でした。同じラウンドで遊んでください。`
		}
	},

	review: {
		title: '復習',
		count: counted,
		link: (due) => `${dueList(due)}をもう一度確認`,
		dueToday: (due) => `今日もう一度確認するもの：${dueList(due)}`,
		nothingDue: '今日もう一度確認するものはありません',
		loading: '今日もう一度出す問題を探しています…',
		how: (gaps) =>
			'ゲームで1回目に正解できなかった問題は、次の日に復習でもう一度出ます。' +
			`1回目で正解するたびに、次に出るまでの間隔が長くなります。間隔は順に${list(gaps.map((g) => `${num(g)}日`))}です。` +
			'そのあとは、覚えたことになります。',
		start: (skill, n, total) =>
			n < total
				? `スタート：${counted[skill](total)}のうち${amount[skill](n)}`
				: `スタート：${counted[skill](n)}`,
		playGame: 'ゲームで遊ぶ',
		later: '後日もう一度出る問題',
		tomorrow: (n) => `明日：${num(n)}問`,
		thisWeek: (n) => `今週（あさって以降）：${num(n)}問`,
		afterThisWeek: (n) => `来週以降：${num(n)}問`,
		doneKicker: '復習 · 終了',
		backToPlay: '「遊ぶ」に戻る',
		progress: (n, total) => `復習 · ${outOf(n, total)}`,
		quit: 'やめる',
		find: (name) => `${name}はどこですか？`,
		findHow: (one) =>
			`地図で${one}を選んでください。キーボードでは、Tabキーを押して移動し、Enterキーを押して選んでください。`,
		capitalOf: (name) => `${name}の${seat(name)}はどこですか？`,
		whoseFlag: 'この国旗はどこのものですか？',
		flagAlt: '名前を答える国旗',
		whichHighlighted: (one) => `ハイライトされた${one}はどこですか？`,

		feedback: {
			capital: (city, name) => `正解です。${city}は${name}の${seat(name)}です。`,
			flag: (name) => `正解です。${name}の国旗です。`,
			placeWithCapital: (name, capital) => `正解です。${name}です。${seat(name)}：${capital}。`,
			place: (name) => `正解です。${name}です。`,
			notThat: (name) => `${name}は不正解です。もう一度答えてください。`,
			close: (chosen, target, outline) =>
				withOutline(`おしいです。そこは${chosen}です。${target}はその隣です。`, outline),
			notCorrect: (chosen, outline) => withOutline(`不正解です。そこは${chosen}です。`, outline)
		}
	},

	playPage: {
		title: '遊ぶ',
		games,
		leaderboard: 'ランキング',
		heading: 'ゲームを選ぶ',
		again: 'もう一度遊ぶ',
		land: (count, many, n) => `${num(count)}の${many} · ${games(n)}`
	},

	motion: {
		label: '動き',
		levels: { smooth: 'なめらか', slow: 'とてもゆっくり', off: 'オフ' }
	},

	picker: {
		world: '世界',
		seen: (seen, total) => `${num(total)}か所中${num(seen)}か所を学習`,
		topSeen: (top, seen, total) => `上位${num(top)}か国 · ${num(total)}か所中${num(seen)}か所を学習`
	},

	related: {
		heading: 'ゲームで試す'
	}
};
