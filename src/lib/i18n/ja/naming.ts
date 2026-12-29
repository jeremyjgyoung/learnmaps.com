import { num } from '../format.ts';
import type { Messages } from '../index.ts';

/** The hint for a name. A name of 1 word does not say the number of words. */
const startsWith = (first: string, letters: number, words: number) =>
	words > 1
		? `名前は「${first}」で始まります。${num(words)}語で、${num(letters)}文字です。`
		: `名前は「${first}」で始まります。${num(letters)}文字です。`;

export const naming: Messages['naming'] = {
	kicker: (game, choices) => `${game} · ${choices.join('、')}`,
	kickerResults: (game, choices) => `${game} · ${choices.join('、')} · 終了`,
	summary: (where, choices) => [where, ...choices].join(' · '),
	changeGame: 'ゲームの設定を変える',
	clock: (minutes, seconds) => `${num(minutes)}:${num(seconds, { minimumIntegerDigits: 2 })}`,

	setup: {
		about:
			'地図が全部うまるまで、すべての国・地域の名前を入力します。地図で国・地域を選んで、名前を入力してください。下の設定で、国・地域の順番、入力するもの、ラウンドの終わり方を変えられます。',
		start: (n) => `スタート：${num(n)}か所`,
		noPlaces: 'この設定で出せる国・地域はありません',

		order: '国・地域の順番',
		orders: {
			pick: {
				name: '自分で選ぶ',
				detail: '地図で国・地域を選んで、名前を入力します。'
			},
			any: {
				name: '順番は自由',
				detail: '好きな順番で名前を入力します。名前を入力すると、地図のその国・地域に色がつきます。'
			},
			next: {
				name: '1つずつ',
				detail: '地図で国・地域が1つハイライトされます。答えると、次の国・地域に進みます。'
			},
			chain: {
				name: '隣の国・地域',
				detail: '回答済みの国・地域の隣だけを選べます。島は最後です。'
			},
			flag: {
				name: '国旗から',
				detail: '国旗が出ます。その国・地域の名前を答えると、地図のその国・地域に色がつきます。'
			}
		},

		what: '入力するもの',
		whats: {
			country: { name: '名前', detail: 'それぞれの国・地域の名前を入力します。' },
			capital: { name: '首都', detail: 'それぞれの国・地域の首都を入力します。' }
		},

		which: '出題する数',
		all: 'すべて',
		allDetail: (n) => `${num(n)}か所`,
		missed: '前回のラウンドで答えられなかったもの',
		missedDetail: (n) =>
			`前回のラウンドで、1回目で名前を答えられなかった、この範囲の${num(n)}か所です。`,
		missedNone: 'この範囲に、答えられなかった国・地域はありません。',

		typing: '入力のしかた',
		typings: {
			list: {
				name: '一覧あり',
				detail: '入力した文字に一致する名前の一覧から選びます。'
			},
			free: {
				name: '一覧なし',
				detail: '一覧は出ません。長い名前は、1文字か2文字が正しくなくても正解になります。'
			}
		},

		ends: 'ラウンドの終わり方',
		endings: {
			none: {
				name: '制限なし',
				detail: '地図が全部うまるまで、またはラウンドをやめるまで遊びます。'
			},
			clock: {
				name: '制限時間あり',
				detail: (time, n) => `この${num(n)}か所の制限時間は${time}です。`
			},
			lives: {
				name: (n) => `ライフ${num(n)}`,
				detail: (n) => `不正解の名前が${num(n)}回になると、ラウンドが終わります。`,
				notWithAnyOrder: (order) => `「${order}」では使えません。`
			}
		}
	},

	play: {
		quit: 'やめる',

		everyCountry: 'すべての国の名前を答えてください',
		everyPlace: 'すべての国・地域の名前を答えてください',
		everyCapital: 'すべての首都の名前を答えてください',
		choosePlace: '国・地域を選んで、名前を入力してください。',
		whichCountry: 'この国はどこですか？',
		whichPlace: 'この国・地域はどこですか？',
		capitalOf: (place) => `${place}の首都はどこですか？`,
		flagCountry: 'この国旗はどの国のものですか？',
		flagPlace: 'この国旗はどの国・地域のものですか？',
		flagCapital: 'この国旗の国・地域の首都はどこですか？',
		flagAlt: '名前を答える国旗',

		anyOrder:
			'好きな順番で名前を入力してください。名前を入力すると、地図のその国・地域に色がつきます。',
		neighboursOpen: (n) =>
			`${num(n)}か所から選べます。どれも、回答済みの国・地域と隣り合っています。`,
		placesRemain: (n) =>
			n === 1
				? `残りは${num(n)}か所です。`
				: `残りは${num(n)}か所です。どの国・地域からでも始められます。`,

		typeCountry: '国の名前を入力',
		typePlace: '国・地域の名前を入力',
		typeCapital: '首都の名前を入力',

		correct: (name) => `正解です。${name}です。`,
		correctCapital: (capital, place) => `正解です。${capital}は${place}の首都です。`,
		notCorrect: (given) => `不正解です。答えは${given}ではありません。もう一度答えてください。`,
		notCorrectTyped: (typed) =>
			`不正解です。答えは「${typed}」ではありません。もう一度答えてください。`,
		answerIs: (name) => `答えは${name}です。`,
		capitalIs: (capital, place) => `${place}の首都は${capital}です。`,
		alreadyDone: (name) => `${name}は回答済みです。`,
		capitalAlreadyDone: (capital, place) => `${place}の首都、${capital}は回答済みです。`,
		notInRound: (typed) => `「${typed}」は、このラウンドの名前ではありません。`,

		firstLetter: '最初の文字を見る',
		showAnswer: '答えを見る',

		named: (n, total) => `${num(total)}か所中${num(n)}か所回答`,
		shown: (n) => `答えを見た：${num(n)}か所`,
		timeLeft: (time) => `残り${time}`,
		livesLeft: (n) => `残りライフ${num(n)}`
	},

	hints: {
		shown: startsWith,
		heard: (first, letters, words) => `ヒント。${startsWith(first, letters, words)}`
	},

	map: {
		capitals: '首都',
		places: '国・地域',
		shown: '答えを見た',
		withHelp: '助けあり',
		named: '回答済み',
		chosen: '回答中'
	},

	results: {
		titles: {
			perfect: '全問正解',
			complete: '地図が完成',
			quit: 'ラウンドを中止',
			time: '時間切れ',
			lives: 'ライフ切れ'
		},
		heard: {
			perfect: (named, total) =>
				`全問正解です。${num(total)}か所中${num(named)}か所の名前を答えました。`,
			complete: (named, total) =>
				`地図が完成しました。${num(total)}か所中${num(named)}か所の名前を答えました。`,
			quit: (named, total) =>
				`ラウンドを中止しました。${num(total)}か所中${num(named)}か所の名前を答えました。`,
			time: (named, total) =>
				`時間切れです。${num(total)}か所中${num(named)}か所の名前を答えました。`,
			lives: (named, total) =>
				`ライフがなくなりました。${num(total)}か所中${num(named)}か所の名前を答えました。`
		},
		ring: '回答',
		firstTry: '1回目で正解',
		outOf: (n, total) => `${num(n)}/${num(total)}`,
		time: '時間',
		notNamed: (n) => `答えていない名前：${num(n)}`,
		outlined: () => '地図に輪郭が出ています。輪郭にポインターを合わせると、名前が出ます。',
		helped: (n) => `ヒントのあと、不正解のあとに答えた名前と、答えを見た名前：${num(n)}`,
		capitalAndPlace: (capital, place) => `${capital}（${place}）`,
		playMissed: (n) => `答えられなかった${num(n)}か所で遊ぶ`,
		playAgain: 'もう一度遊ぶ'
	},

	landAndWater: {
		about:
			'名前を見て、その地形を地図で見つけます。または、ハイライトされた地形の名前を答えます。すべての地形の名前を入力することもできます。地図には同じ種類のほかの地形も出ます。そのため、たとえば近くの川の中から正しい川を選びます。',
		startFeatures: (n) => `スタート：${num(n)}か所`,
		startQuestions: (n) => `スタート：${num(n)}問`,

		where: '範囲',
		everywhere: '世界全体',
		what: '地形の種類',
		everything: 'すべて',
		features: (n) => `${num(n)}か所`,
		noFeatures: 'ここに地形はありません',
		howMany: '問題の数',

		mode: '答え方',
		modes: {
			find: {
				name: '見つける',
				detail: '地形の名前が出ます。その地形を地図で選びます。'
			},
			name: {
				name: '名前を答える',
				detail: '地図で地形がハイライトされます。その名前を選びます。'
			},
			all: {
				name: '全部答える',
				detail: '地形を選んで、名前を入力します。すべての地形に名前がつくまで続けます。'
			}
		},

		question: (n, total, choices) => `問題${num(n)}/${num(total)} · ${choices.join('、')}`,
		findHeading: (name) => `${name}はどこですか？`,
		findLead: (kind) =>
			`地図で選んでください。キーボードでは、Tabキーを押して移動し、Enterキーを押して選んでください。種類は${kind}です。`,
		nameHeading: (kind) => `ハイライトされた${kind}の名前は何ですか？`,
		whichKind: (kind) => `この${kind}の名前は何ですか？`,
		chooseFeature: '地形を選んで、名前を入力してください。',
		featuresRemain: (n) =>
			n === 1
				? `残りは${num(n)}か所です。`
				: `残りは${num(n)}か所です。どの地形からでも始められます。`,
		typeName: '名前を入力',

		findNotCorrect: (chosen) => `不正解です。そこは${chosen}です。もう一度答えてください。`,
		findShown: (chosen, target) =>
			`不正解です。そこは${chosen}です。地図で${target}がハイライトされています。`,

		highlighted: () => '地図でハイライトされています。',
		highlightedAndNamed: () => '地図でハイライトされ、名前も出ています。',

		preparing: '今日のゲームを準備しています。'
	}
};
