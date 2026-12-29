import { num } from '../format.ts';
import type { Messages } from '../index.ts';

export const account: Messages['account'] = {
	common: {
		profile: 'プロフィール',
		signIn: 'ログイン',
		signOut: 'ログアウト',
		leaderboard: 'ランキング',
		notNow: '今はしない',
		number: (n) => num(n)
	},

	button: {
		label: (name) => `プロフィール：${name}`
	},

	page: {
		kicker: 'アカウント',
		offTitle: 'アカウントはまだ使えません',
		offText:
			'このサイトでは、アカウントの準備がまだできていません。進み具合は、これまでと同じように、このブラウザーに保存されます。',
		backToMap: '地図に戻る',
		checking: 'ログインの状態を確認しています…',
		noConnection: '接続できません',
		unreachable: 'アカウントに接続できません。進み具合は、このブラウザーに安全に残っています。',
		tryAgain: 'もう一度試す',
		signedInAs: (email) => `${email}でログイン中`,
		saveFailed: '今回は進み具合を保存できませんでした。自動でもう一度保存します。',
		savedAt: (time) => `${time}に、進み具合をアカウントに保存しました。`,
		saving: '進み具合をアカウントに保存しています…',
		onBoard: 'ランキングに参加',
		onBoardYes: 'あなたの名前、画像、スコアがランキングに出ます。',
		onBoardNo: 'オフです。あなたの名前とスコアは、ほかの人には見えません。',
		save: '保存',
		saved: '保存しました。',
		seeLeaderboard: 'ランキングを見る',
		deleteTitle: 'アカウントの削除',
		deleteText:
			'ログイン情報、プロフィール、すべてのスコア、アカウントにある進み具合のコピーを削除します。この操作は元に戻せません。このブラウザーにある進み具合は、このブラウザーに残ります。',
		deleteAsk: 'すべてを完全に削除しますか？',
		deleteYes: 'はい、削除する',
		deleteNo: '削除しない',
		deleteButton: 'アカウントを削除…',
		free: '無料 · 任意',
		saveTitle: '進み具合を保存',
		saveText:
			'ログインすると、学んだ内容をすべての端末で使えます。希望する場合は、スコアをランキングに出すこともできます。アカウントがなくても、このサイトのすべてを使えます。',
		places: '国・地域',
		inReview: '復習',
		streak: '連続記録',
		holds: 'これは、今このブラウザーにある進み具合です。ログインすると、アカウントに入ります。',
		signInFailed: 'ログインが完了しませんでした。もう一度試してください。',
		withGoogle: 'Googleで続行',
		keeps: 'ログインすると、このサイトはGoogleの名前、メールアドレス、画像、進み具合を保存します。',
		whatIsKept: '保存する内容と削除の方法',
		terms: '利用規約'
	},

	profile: {
		nameLabel: 'ランキングでの名前',
		nameNote: '下の名前かニックネームを使ってください。ほかの人に見えます。',
		name: {
			short: (n) => `${num(n)}文字以上にしてください。`,
			long: (n) => `${num(n)}文字以下にしてください。`,
			letters: '文字、数字、スペースだけを使ってください。',
			empty: '文字か数字を1つ以上使ってください。',
			rude: '別の名前を選んでください。'
		},
		picture: '画像',
		animal: '動物',
		photo: '写真',
		fromGoogle: 'Googleの写真',
		learntMeans:
			'ある国・地域の正解の数が不正解の数以上になると、その国・地域を学んだことになります。'
	},

	join: {
		kicker: 'ログインしました · 進み具合は保存されています',
		title: 'ランキングに参加しますか？',
		text: '参加すると、今日のゲームのスコア、連続記録、ランキング戦の最もよい結果がランキングに出ます。この名前とこの画像がいっしょに出ます。あなたについてのほかの情報は出ません。',
		yes: 'ランキングに参加する',
		change: { before: 'この設定は、', link: 'プロフィール', after: 'でいつでも変えられます。' }
	},

	animals: {
		yours: (n, total) => `あなたの動物 · ${num(n)}/${num(total)}`,
		locked: (n) => `ロック中 · あと${num(n)}種類`,
		titled: (animal, home) => `${animal}、${home}`,
		from: (animal, home) => `${animal}、${home}の動物`,
		lockedLabel: (animal) => `${animal}、ロック中`,
		heading: (animal, home) => `${animal} · ${home}。`,
		how: {
			start: 'はじめから使える',
			learn: (home) => `${home}を学ぶ`,
			play: {
				places: '国の位置のゲームを終える',
				looks: '形か国旗のゲームを終える',
				capitals: '首都のゲームを終える',
				figures: '統計のゲームを終える',
				lands: '1つの国の州や県などのゲームを終える'
			},
			daily: '今日のゲームで遊ぶ',
			streak: (n) => `今日のゲームで${num(n)}日続けて遊ぶ`,
			perfect: (n) => `${num(n)}問以上のラウンドで、すべての問題に1回目で正解する`,
			review: '復習のラウンドを終える',
			night: '夜にラウンドを終える',
			december: '12月にラウンドを終える',
			known: (n) => `${num(n)}か所の国・地域を学ぶ`
		},
		why: {
			start: 'はじめから使えます。',
			learn: (home) => `${home}を学びました。`,
			play: {
				places: '国の位置のゲームを終えました。',
				looks: '形か国旗のゲームを終えました。',
				capitals: '首都のゲームを終えました。',
				figures: '統計のゲームを終えました。',
				lands: '1つの国の州や県などのゲームを終えました。'
			},
			daily: '今日のゲームで遊びました。',
			streak: (n) => `今日のゲームで${num(n)}日続けて遊びました。`,
			perfect: '1つのラウンドで、すべての問題に1回目で正解しました。',
			review: '復習のラウンドを終えました。',
			night: '夜にラウンドを終えました。',
			december: '12月にラウンドを終えました。',
			known: (n) => `${num(n)}か所の国・地域を学びました。`
		},
		unlocked: '動物のロックを解除しました',
		unlockedMore: (n) => `動物のロックを解除しました · あと${num(n)}種類`,
		use: (animal) => `${animal}を自分の画像にする`,
		next: '次の動物',
		continue: '続ける',
		signInToUse: {
			before: '',
			link: 'ログイン',
			after: 'すると、ランキングで自分の画像として使えます。'
		},
		seeAll: '自分の動物をすべて見る'
	},

	leaderboard: {
		title: 'ランキング',
		kicker: '遊ぶ · ランキング',
		shareTitle: 'Learn Mapsのランキング',
		share: '共有',
		off: 'このサイトには、まだランキングがありません。スコアと連続記録は、このブラウザーに保存されます。',
		chooseGame: 'ゲームを選ぶ',
		whichBoard: 'ランキングの種類',
		tabs: { today: '今日', streaks: '連続記録', game: 'ゲーム' },
		// The name of a game can end in ？, so it stands in quotes and not before a full stop.
		dayGame: (day, game) => `第${num(day)}回は「${game}」です。`,
		sameRound: 'すべてのプレイヤーに同じラウンドが出ます。1回目の回答がスコアになります。',
		playToday: '今日のゲームで遊ぶ',
		streaksNote:
			'連続記録は、プレイヤーが今日のゲームで続けて遊んだ日数です。このランキングには、今も続いている連続記録だけが出ます。',
		game: 'ゲーム',
		whichScores: 'スコアの期間',
		thisWeek: '今週',
		allTime: '全期間',
		playRound: 'ランキング戦で遊ぶ',
		loading: 'ランキングを読み込んでいます…',
		failed:
			'ランキングを読み込めませんでした。接続を確認してください。次に、もう一度試してください。',
		empty: 'このランキングには、まだだれもいません。最初の1人になってください。',
		rank: (n) => num(n),
		you: (name) => `${name}（あなた）`,
		score: (correct, total) => `${num(correct)}/${num(total)}`,
		days: (n) => `${num(n)}日`,
		players: (n) => `このランキングのプレイヤーは${num(n)}人です。`,
		signInNote: {
			before: '',
			link: 'ログイン',
			after: 'すると、進み具合を保存して、ここにスコアを出せます。'
		},
		notOn: 'ランキングに参加していないので、あなたのスコアはほかの人には見えません。',
		joinIt: 'ランキングに参加する',
		rules:
			'順位は、1回目で正解した数、次に時間で決まります。それぞれのプレイヤーのスコアは、そのプレイヤーのブラウザーが送信します。'
	},

	policy: {
		contact: '連絡先：',
		mayUpdate: 'このページは更新することがあります。ページの上の日付は、最新版の日付です。'
	},

	privacy: {
		title: 'プライバシー',
		intro: (date) =>
			`このページでは、Learn Mapsが集める情報、その使い方、削除の方法を説明します。最終更新日：${date}。`,
		collectTitle: '集める情報',
		collect: {
			browser:
				'アカウントがない場合、進み具合と設定は、あなたの端末にあるブラウザーに保存されます。',
			google:
				'Googleでログインすると、運営者はあなたの名前、メールアドレス、プロフィール画像を受け取ります。',
			progress:
				'アカウントがある場合、運営者は学習の進み具合と、今日のゲームとランキング戦のスコアも保存します。2台以上の端末で使えるようにするためです。',
			board: 'ランキングに参加すると、運営者は、そのためにあなたが選んだ名前と画像を保存します。',
			technical:
				'運営者は、基本的な技術データと利用データを記録します。たとえば、IPアドレス、ブラウザー、見たページです。'
		},
		useTitle: '情報の使い方',
		use: '運営者は、集めた情報を、アカウントの運用、端末の間で進み具合を同じに保つこと、ランキングの表示、サイトの改善のために使います。あなたの個人情報を売ることはありません。サイトの運営を助けるサービス事業者が、運営者のために個人情報を処理します。',
		board:
			'ランキングに出るのは、参加を選んだ場合だけです。その場合、あなたが選んだ名前と画像、そしてスコアがほかの人に見えます。',
		challenge:
			'挑戦のリンクを共有すると、リンクそのものに、スコアと、あなたが使った名前と動物が入ります。リンクを持っている人は、だれでもそれを読めます。',
		cookies:
			'このサイトは、Cookieとブラウザーの保存領域を使います。たとえば、ログインしたままにするためと、進み具合を保存するためです。',
		choicesTitle: 'あなたが選べること',
		choices: {
			before: '',
			link: 'プロフィール',
			after:
				'には「アカウントを削除」ボタンがあります。このボタンは、アカウント、スコア、同期した進み具合を運営者のデータベースから削除します。そのページで、ランキングへの参加をやめることもできます。ブラウザーが保存したデータを削除するには、そのブラウザーでこのサイトのデータを消去してください。'
		}
	},

	terms: {
		title: '利用規約',
		intro: (date) => `このページは、Learn Mapsを使うときの規約です。最終更新日：${date}。`,
		usingTitle: 'サイトの利用',
		about:
			'Learn Mapsは、世界の国々を学ぶ無料のサイトです。レッスンとゲームがあります。アカウントは任意です。このサイトを使うと、この規約に同意したことになります。',
		doNot:
			'サイトを壊そうとしたり、大きな負荷をかけようとしたりしないでください。ほかの人のアカウントに入ろうとしないでください。ほかの人の名前とスコアを大量に集めようとしないでください。',
		accountsTitle: 'アカウントとランキング',
		yours: {
			before:
				'ログインにはGoogleを使います。アカウントはあなただけのものです。運営者が保存する内容と削除の方法は、',
			link: 'プライバシー',
			after: 'のページで説明しています。'
		},
		board:
			'ランキングに参加するかどうかは、あなたが選びます。自分で遊んだラウンドのスコアだけを送ってください。運営者は、名前やスコアを非表示にすること、またはアカウントを削除することがあります。',
		dataTitle: '地図と統計',
		data: {
			before: '地図と統計は、',
			link: '出典とライセンス',
			after:
				'のページにある出典のものです。それぞれの出典に、それぞれのライセンスがあります。このサイトは学習のためのものです。内容が古い場合や、正しくない場合があります。そのため、旅行、航行、公的な手続きでは、このサイトに頼らないでください。国境と名前は、出典が示すとおりに表示しています。'
		},
		asIsTitle: '現状のままの提供',
		asIs: '運営者は、このサイトを現状のまま、保証なしで提供します。サイトは、変わること、しばらく使えなくなること、終了することがあります。保存した進み具合とスコアが失われることがあります。'
	},

	sources: {
		title: '出典',
		heading: 'データの出典',
		intro:
			'Learn Mapsは、自分ではデータを集めていません。このページでは、データを集めた人々を紹介します。それぞれの出典のライセンスも示します。',
		mapTitle: '地図',
		mapChanges:
			'Learn Mapsは、地図を1つの図法で描き直しています。南極大陸は表示しません。また、出典では国の一部として描かれている地域のいくつかを、その国から分けています。面積は、Learn Mapsがこの地図から測ったものです。',
		borders:
			'地図の国境は、だれがその土地を支配しているかを示します。だれに権利があるかを示すものではありません。そのため、地図では、クリミアはロシアに、ゴラン高原はイスラエルに、西サハラの大部分はモロッコに入っています。',
		countries:
			'197か国は、193の国連加盟国、2つの国連オブザーバー国家、台湾、コソボです。台湾は世界地図で1つの国なので、中国の省の地図には入っていません。',
		usaTitle: 'アメリカ合衆国',
		usaMap:
			'州の地図では、アメリカ合衆国のほとんどの地図と同じように、アラスカ州とハワイ州が南西部の下にあります。アラスカ州は、ほかの州より縮小して表示しています。4つの地方は、Census Bureauの区分です。',
		physicalTitle: '陸と水',
		physical:
			'Learn Mapsは、最もよく知られた地形を約100か所選んでいます。輪郭を簡単にして、地図の図法で描き直しています。',
		flagsTitle: '国旗',
		figuresTitle: '統計',
		downloaded: (count) => ({
			before: `Learn Mapsは、${num(count)}種類の統計すべてを`,
			between:
				'からダウンロードしました。Our World in Dataは、下の公表元から統計を集めています。Our World in Data自身の成果は、ライセンス',
			after: 'で共有されています。'
		}),
		downloadedOn: (count, date) => ({
			before: `Learn Mapsは、${date}に、${num(count)}種類の統計すべてを`,
			between:
				'からダウンロードしました。Our World in Dataは、下の公表元から統計を集めています。Our World in Data自身の成果は、ライセンス',
			after: 'で共有されています。'
		}),
		credit: {
			some: (cite) => ({ before: `${cite} – 加工：`, after: '' }),
			minor: (cite) => ({ before: `${cite} – 小規模な加工：`, after: '' }),
			major: (cite) => ({ before: `${cite} – 大規模な加工：`, after: '' })
		},
		firstTitle: '統計の最初の公表元',
		first:
			'Our World in Dataは、グラフにこれまで使ったすべての資料を一覧にしています。下の一覧には、このサイトの統計のもとになった資料だけがあります。これらの数値は、すべて2010年以降のものです。',
		protectedLand: (owner) =>
			`陸の保護区の割合は、${owner}のデータによるものです。${owner}の許可なしに、このデータを商用で使うことはだれにもできません。`,
		landFigures: (count) => `このサイトでは、${num(count)}種類の統計を表示しています。`,
		landFiguresOn: (date) => `Learn Mapsは、${date}に数値をダウンロードしました。`,
		cited: (cite) => `${cite}。`,
		citedYear: (cite, year) => `${cite}、${year}年。`,
		changesTitle: 'Learn Mapsが変えたこと',
		changes:
			'Learn Mapsは、それぞれの国・地域の最も新しい数値を使い、その数値を丸めています。国・地域に順位をつけ、5段階の色の濃さに分けています。公表元は、この結果を確認も承認もしていません。結果にある誤りは、すべてLearn Mapsの誤りです。'
	},

	shared: {
		title: (correct, total, game) =>
			`「${game}」で${num(correct)}/${num(total)}より高いスコアを取れますか？`,
		heading: (correct, total) => `${num(correct)}/${num(total)}より高いスコアを取れますか？`,
		line: (name, correct, total, time) =>
			`${name}のスコアは${num(correct)}/${num(total)}、時間は${time}でした。同じラウンドで遊んでください。`,
		lineFriend: (correct, total, time) =>
			`友だちのスコアは${num(correct)}/${num(total)}、時間は${time}でした。同じラウンドで遊んでください。`,
		kicker: (game) => `挑戦 · ${game}`,
		friend: '友だち',
		score: (name, correct, total) => `${name} · ${num(correct)}/${num(total)}`,
		inTime: (time) => `1回目で正解、時間は${time}`,
		same: (blurb, total) => `${blurb}同じ${num(total)}問が出ます。アカウントは必要ありません。`,
		play: 'ラウンドで遊ぶ',
		allGames: 'すべてのゲームを見る',
		aboutSite:
			'Learn Mapsは、学ぶための無料の世界地図です。それぞれの国の国旗、首都、統計を見られます。レッスンとゲームもあります。',
		countryIn: (continent) => `${continent} · 国`,
		territoryIn: (continent) => `${continent} · 地域`,
		placeLine: (capital) => `首都：${capital}。国旗、隣の国・地域、統計が地図でわかります。`,
		openOnMap: '地図で見る'
	},

	errors: {
		failed: 'うまくいきませんでした。もう一度試してください。',
		offline: '接続がありません。オンラインになってから、もう一度試してください。',
		signedOut: 'ログアウトしています。ログインしてから、もう一度試してください。',
		tooMany: 'リクエストが多すぎました。少し待ってから、もう一度試してください。',
		name: '別の名前を選んでください。',
		locked: (animal, how) => `${animal}はロック中です。ロックを解除する方法：${how}。`
	}
};
