import { list, num } from '../format.ts';
import type { Messages } from '../index.ts';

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

/** The end of what a screen reader is told about a highlighted place. */
const neighbours = (n: number) =>
	n === 0 ? '隣り合う場所はありません。' : `隣り合う場所は${num(n)}か所です。`;

export const quiz: Messages['quiz'] = {
	noun: {
		country: '国',
		territory: '地域',
		place: '国・地域'
	},

	setup: {
		where: '範囲',
		questionType: '問題の種類',
		howToAnswer: '答え方',
		level: 'レベル',
		questionCount: '問題の数',
		shapeCount: '形の数',
		pieceCount: 'ピースの数',
		startQuestions: (count) => `スタート：${num(count)}問`,
		startShapes: (count) => `スタート：${num(count)}問`,
		noShapes: 'この設定で出せる形はありません',
		startPieces: (count) => `スタート：${num(count)}ピース`,
		summary: (where, choice) => `${where} · ${choice}`,
		summaryWithLevel: (where, level, mode) => `${where} · ${level} · ${mode}`
	},

	play: {
		question: (n, total, where) => `問題${num(n)}/${num(total)} · ${where}`,
		whereAndChoice: (where, choice) => `${where}、${choice}`,
		complete: (game, where) => `${game} · ${where} · 終了`,
		quit: 'やめる',
		changeGame: 'ゲームの設定を変える',
		showAnswer: '答えを見る',
		preparingToday: '今日のゲームを準備しています。',
		learnUnits: (many) => `${many}を学ぶ`
	},

	find: {
		title: (game, where) => `${game}：${where}`,
		about:
			'それぞれの国を地図で見つけます。または、ハイライトされた国の名前を答えます。不正解だった国は、復習でもう一度出ます。',
		aboutLand: (one, land) =>
			`それぞれの${one}を${land}の地図で見つけます。または、ハイライトされた${one}の名前を答えます。不正解だった${one}は、復習でもう一度出ます。`,
		types: {
			find: '地図で見つける',
			name: '国の名前を答える',
			mix: 'ミックス'
		},
		nameUnit: (one) => `${one}の名前を答える`,
		findDetail: (example) =>
			`たとえば「${example}はどこですか？」と出ます。その国を地図で選びます。`,
		findDetailLand: (example, one) =>
			`たとえば「${example}はどこですか？」と出ます。その${one}を地図で選びます。`,
		nameDetail: '国が1つハイライトされます。その名前を選びます。',
		nameDetailLand: (one) => `${one}が1つハイライトされます。その名前を選びます。`,
		mixDetail: '2種類の問題が交互に出ます。',
		findPlace: (name) => `${name}はどこですか？`,
		chooseOnMap:
			'地図で国を選んでください。キーボードでは、Tabキーを押して移動し、Enterキーを押して選んでください。',
		chooseOnMapLand: (one) =>
			`地図で${one}を選んでください。キーボードでは、Tabキーを押して移動し、Enterキーを押して選んでください。`,
		whichHighlighted: 'ハイライトされているのはどの国ですか？',
		whichHighlightedLand: (one) => `ハイライトされているのはどの${one}ですか？`,
		correct: (name, capital) => `正解です。${name}です。${seat(name)}：${capital}。`,
		correctNoCapital: (name) => `正解です。${name}です。`,
		notCorrectName: (name) => `${name}は不正解です。もう一度答えてください。`,
		notCorrect: (chosen) => `不正解です。そこは${chosen}です。`,
		notCorrectShown: (chosen) =>
			`不正解です。そこは${chosen}です。点滅している輪郭を見つけてください。`,
		close: (chosen, target) => `おしいです。そこは${chosen}です。${target}はその隣です。`,
		closeShown: (chosen, target) =>
			`おしいです。そこは${chosen}です。${target}はその隣です。点滅している輪郭を見つけてください。`,
		learnContinent: (continent) => `${continent}を学ぶ`,
		changeQuiz: 'クイズの設定を変える',
		preparing: 'クイズを準備しています。'
	},

	shapes: {
		about:
			'輪郭が1つ、まわりの地図なしで出ます。大きさを示すものはありません。名前を答えてください。そのあと、地図で位置を確かめられます。',
		aboutLand: (one) =>
			`${one}の輪郭が1つ、まわりの地図なしで出ます。大きさを示すものはありません。名前を答えてください。そのあと、地図で位置を確かめられます。`,
		modes: {
			type: '名前を入力する',
			pick: '4つから選ぶ'
		},
		modeDetails: {
			type: '不正解になるたびに、ヒントが出ます。',
			pick: 'こちらのほうがやさしいです。4つの名前のうち1つが正解です。'
		},
		levels: {
			easy: 'やさしい',
			medium: 'ふつう',
			hard: 'むずかしい',
			all: 'すべて'
		},
		levelDetails: {
			easy: '最も大きい国々と、ほとんどの人が知っている形です。',
			medium: '中くらいの大きさの国と、見分けやすい形です。',
			hard: '小さい国と、見分けにくい形です。',
			all: 'すべての形です。'
		},
		allLevels: '全レベル',
		shape: (n, total, where) => `形${num(n)}/${num(total)} · ${where}`,
		whichCountry: 'これはどの国ですか？',
		whichPlace: 'これはどの国・地域ですか？',
		whichUnit: (one) => `これはどの${one}ですか？`,
		lastGuess: '最後の1回',
		guessesLeft: (n) => `あと${num(n)}回`,
		wrongGuesses: '不正解だった回答',
		hints: 'ヒント',
		correct: (name, capital) => `正解です。${name}です。${seat(name)}：${capital}。`,
		correctNoCapital: (name) => `正解です。${name}です。`,
		answer: (name, capital) => `答えは${name}です。${seat(name)}：${capital}。`,
		answerNoCapital: (name) => `答えは${name}です。`,
		notCorrect: (name) => `${name}は不正解です。`,
		close: (name) => `おしいです。${name}は不正解ですが、答えと隣り合っています。`,
		hintContinent: '大陸',
		hintStatus: '地位',
		hintRegion: '地方',
		hintNeighbours: '隣り合う場所',
		hintCapital: '首都',
		noNeighbours: '隣の国・地域はありません',
		noOtherUnit: (one) => `隣の${one}はありません`,
		neighbours: (names) => list(names),
		neighboursAndMore: (names, more) => `${names.join('、')}、ほか${num(more)}か所`
	},

	capitals: {
		about:
			'このゲームには3つのモードがあります。国の首都を答えるモード、首都から国を答えるモード、地図で首都にピンを立てるモードです。不正解だった首都は、復習でもう一度出ます。',
		aboutLand: (one) =>
			`このゲームには3つのモードがあります。${one}の${seat(one)}を答えるモード、${seat(one)}から${one}を答えるモード、地図で${seat(one)}にピンを立てるモードです。不正解だった${seat(one)}は、復習でもう一度出ます。`,
		// The modes `capital` and `pin` serve the countries and the lands: both words.
		modes: {
			capital: '首都を答える',
			country: '国の名前を答える',
			pin: '首都にピンを立てる'
		},
		modesLand: (one) => ({ capital: `${seat(one)}を答える`, pin: `${seat(one)}にピンを立てる` }),
		nameUnit: (one) => `${one}の名前を答える`,
		capitalDetail: '国が1つハイライトされます。その首都を選びます。',
		capitalDetailLand: (one) => `${one}が1つハイライトされます。その${seat(one)}を選びます。`,
		countryDetail: '問題に首都が出ます。その国を選びます。',
		countryDetailLand: (one) => `問題に${seat(one)}が出ます。その${one}を選びます。`,
		pinDetail: (km) => `首都から${num(km)}km以内の位置に、地図でピンを立てます。`,
		pinDetailLand: (km, one) => `${seat(one)}から${num(km)}km以内の位置に、地図でピンを立てます。`,
		whatCapital: (place) => `${place}の${seat(place)}はどこですか？`,
		whichCountry: (city) => `${city}はどの国の首都ですか？`,
		whichUnit: (city, one) => `${city}はどの${one}の${seat(one)}ですか？`,
		whereIs: (city) => `${city}はどこですか？`,
		pinHelp: (place, km) =>
			`${place}の${seat(place)}です。地図には${place}の輪郭が出ています。地図で${seat(place)}の位置を選んでください。${num(km)}km以内のピンは正解です。このモードには、マウスかタッチ画面が必要です。`,
		correct: (city, place) => `正解です。${city}は${place}の${seat(place)}です。`,
		notCorrect: (choice) => `${choice}は不正解です。もう一度答えてください。`,
		pinCorrect: (distance, city) => `正解です。ピンから${city}までの距離は${distance}です。`,
		pinNotCorrect: (distance, city) => `不正解です。ピンから${city}までの距離は${distance}です。`,
		km: (km) => `${num(km)}km`,
		shown: (city) => `地図に${city}の位置が出ています。`,
		cityAndPlace: (city, place) => `${city}（${place}）`,
		youChose: (names) => `${list(names)}を選びました。`,
		askedForAnswer: '答えを見ました。',
		pinTooFar: 'ピンが遠すぎました。'
	},

	flags: {
		about:
			'このゲームには2つのモードがあります。国旗を見て国の名前を答えるモードと、4枚の中から、示された国の国旗を選ぶモードです。ほかの選択肢は、その国の隣の国・地域から出ます。そのため、似ている選択肢もあります。不正解だった国旗は、復習でもう一度出ます。',
		modes: {
			flag: '国の名前を答える',
			country: '国旗を選ぶ'
		},
		modeDetails: {
			flag: '国旗が出ます。その国を選びます。',
			country: '国が1つハイライトされます。その国旗を選びます。'
		},
		whoseFlag: 'この国旗はどこのものですか？',
		whichFlag: (place) => `${place}の国旗はどれですか？`,
		flagToName: '名前を答える国旗',
		flagNumber: (n) => `国旗${num(n)}`,
		flagOf: (place) => `${place}の国旗`,
		correct: (place) => `正解です。${place}の国旗です。`,
		notCorrectName: (name) => `${name}は不正解です。もう一度答えてください。`,
		notCorrectFlag: (place) => `不正解です。それは${place}の国旗です。もう一度答えてください。`
	},

	jigsaw: {
		about:
			'ボードは大陸の形です。はじめは、どの国も置かれていません。国が1つずつ、本当の大きさで出ます。それぞれの国を正しい位置にドラッグしてください。小さすぎてドラッグできない国は出ません。',
		aboutLand: (land, many) =>
			`ボードは${land}の形です。はじめは、どの${many}も置かれていません。${many}が1つずつ、地図での本当の大きさで出ます。それぞれを正しい位置にドラッグしてください。`,
		levels: {
			easy: 'やさしい',
			hard: 'むずかしい'
		},
		levelDetails: {
			easy: 'ボードに境界線が出ます。',
			hard: 'ボードは境界線のない1つの形です。'
		},
		piece: (n, total, where) => `ピース${num(n)}/${num(total)} · ${where}`,
		whereGoes: (name) => `${name}の位置はどこですか？`,
		whereGo: (name) => `${name}の位置はどこですか？`,
		how: 'ピースをボードの正しい位置にドラッグしてください。キーボードでは、矢印キーを押してピースを動かし、Enterキーを押して置いてください。',
		putForMe: 'ピースを正しい位置に置く',
		board: 'ジグソーのボード',
		loosePiece: (name) =>
			`${name}、まだ正しい位置にないピース。正しい位置にドラッグしてください。キーボードでは、矢印キーを押して動かし、Enterキーを押して置いてください。`,
		loading: 'ボードを準備しています。',
		failed: 'ボードを読み込めませんでした。ページを再読み込みしてください。',
		correct: (name) => `正解です。${name}を正しい位置に置きました。`,
		notCorrect: '不正解です。もう一度答えてください。',
		notCorrectOutlined: '不正解です。輪郭が正しい位置を示しています。',
		positionOf: (name) => `ここが${name}の位置です。`,
		putForYou: 'ゲームがピースを正しい位置に置きました。',
		notFirstTry: '1回目は不正解でした。',
		towards: {
			north: '正しい位置は、ピースの北です。',
			'north-east': '正しい位置は、ピースの北東です。',
			east: '正しい位置は、ピースの東です。',
			'south-east': '正しい位置は、ピースの南東です。',
			south: '正しい位置は、ピースの南です。',
			'south-west': '正しい位置は、ピースの南西です。',
			west: '正しい位置は、ピースの西です。',
			'north-west': '正しい位置は、ピースの北西です。'
		}
	},

	map: {
		zoomIn: '拡大',
		zoomOut: '縮小',
		reset: '元に戻す',
		loading: '地図を描いています。',
		failed: '地図を読み込めませんでした。ページを再読み込みしてください。',
		noData: 'データなし',
		nameAndFigure: (name, figure) => `${name} · ${figure}`,
		nameAndFigureHeard: (name, figure) => `${name}、${figure}`,
		aUnit: (one) => one,
		aFeature: '地形',
		outlineToName: (one) => `名前を答える${one}の輪郭`,
		outlineLoading: '輪郭を描いています。',
		outlineFailed: '輪郭を読み込めませんでした。ページを再読み込みしてください。'
	},

	guessBox: {
		typeCountry: '国の名前を入力',
		typeUnit: (one) => `${one}の名前を入力`,
		yourGuess: 'あなたの回答',
		yourAnswer: 'あなたの回答',
		guessLabel: (one) => `あなたの回答：${one}の名前`,
		matches: '一致する名前',
		noMatch: '一致する名前はありません。',
		matchCount: (count) =>
			count === 0 ? '一致する名前はありません。' : `一致する名前は${num(count)}件です。`
	},

	spoken: {
		seconds: (s) => `${num(s)}秒`,
		minutes: (min) => `${num(min)}分`,
		minutesSeconds: (min, s) => `${num(min)}分${num(s)}秒`,
		timeLeft: (time) => `残り${time}`,
		secondsLeft: (s) => `残り${num(s)}秒です。`,
		outOf: (correct, total) => `${num(total)}問中${num(correct)}問`,
		firstTry: (correct, total) => `${num(total)}問中${num(correct)}問、1回目で正解`,
		roundOver: (heading, correct, total) =>
			`${heading}。${num(total)}問中${num(correct)}問、1回目で正解しました。`,
		namingOver: (heading, named, total) =>
			`${heading}。${num(total)}か所中${num(named)}か所の名前を答えました。`,
		unnamedInRegion: (region, one, n, total) =>
			`${region}：西から${num(n)}番目の${one}、全部で${num(total)}か所`,
		unnamed: (one, n, total) => `西から${num(n)}番目の${one}、全部で${num(total)}か所`,
		unnamedInRegionPulses: (region, one, n, total) =>
			`${region}：西から${num(n)}番目の${one}、全部で${num(total)}か所。この${one}の輪郭が点滅しています。`,
		unnamedPulses: (one, n, total) =>
			`西から${num(n)}番目の${one}、全部で${num(total)}か所。この${one}の輪郭が点滅しています。`,
		highlightedInRegion: (one, region, count) =>
			`ハイライトされた${one}がある地方：${region}。${neighbours(count)}`,
		highlighted: (one, count) => `これがハイライトされた${one}です。${neighbours(count)}`,
		namedFeature: (name, kind) => `${name}、${kind}`,
		highlightedFeatureInRegion: (kind, region) => `ハイライトされた${kind}がある地方：${region}。`,
		highlightedFeature: (kind, n, total) =>
			`ハイライトされた${kind}は、全部で${num(total)}か所のうち、西から${num(n)}番目です。`,
		mapChoosePlace: (title, one) => `${title}。${one}を選んでください。`,
		mapChooseFeature: (title) => `${title}。地形を選んでください。`,
		mapChoosePosition: (title) => `${title}。マウスかタッチ画面で位置を選んでください。`,
		hint: (label, value) => `ヒント。${label}：${value}。`,
		hintAndGuesses: (label, value, left) =>
			`ヒント。${label}：${value}。回答できるのは、あと${num(left)}回です。`,
		letterHint: (hint) => `ヒント。${hint}。`,
		guessesLeft: (left) => `回答できるのは、あと${num(left)}回です。`,
		livesLeft: (left) => `残りのライフは${num(left)}です。`,
		sortPieceOut: (name) => `${name}、まだ順番に入っていません`,
		sortPieceAt: (name, position) => `${name}、${num(position)}番目`,
		boardToday: (count) => `今日のランキング：${num(count)}人。`,
		boardStreaks: (count) => `連続記録のランキング：${num(count)}人。`,
		boardWeek: (game, count) => `「${game}」の今週のランキング：${num(count)}人。`,
		boardAllTime: (game, count) => `「${game}」の全期間のランキング：${num(count)}人。`,
		rowStreak: (rank, name, streak) => `${num(rank)}位：${name}。連続記録：${num(streak)}日。`,
		rowStreakMine: (rank, name, streak) =>
			`${num(rank)}位：${name}（あなた）。連続記録：${num(streak)}日。`,
		rowScore: (rank, name, correct, total) =>
			`${num(rank)}位：${name}。スコア：${num(total)}問中${num(correct)}問。`,
		rowScoreMine: (rank, name, correct, total) =>
			`${num(rank)}位：${name}（あなた）。スコア：${num(total)}問中${num(correct)}問。`,
		rowTimed: (rank, name, correct, total, time) =>
			`${num(rank)}位：${name}。スコア：${num(total)}問中${num(correct)}問。時間：${time}。`,
		rowTimedMine: (rank, name, correct, total, time) =>
			`${num(rank)}位：${name}（あなた）。スコア：${num(total)}問中${num(correct)}問。時間：${time}。`
	}
};
