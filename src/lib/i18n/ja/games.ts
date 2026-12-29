import { list, num } from '../format.ts';
import type { Messages } from '../index.ts';

type Games = Messages['games'];

const levelInLine = {
	easy: 'やさしい',
	medium: 'ふつう',
	hard: 'むずかしい',
	all: '全レベル'
};

const common: Games['common'] = {
	quit: 'やめる',
	changeGame: 'ゲームの設定を変える',
	preparing: 'お待ちください。今日のゲームを準備しています。',
	showAnswer: '答えを見る',
	answerIs: (name) => `答えは${name}です。`,

	howHard: 'むずかしさ',
	levels: { easy: 'やさしい', medium: 'ふつう', hard: 'むずかしい', all: 'すべて' },
	placesOfLevel: {
		easy: '特に大きい国と、特によく知られた国',
		medium: '中くらいの大きさの国',
		hard: '小さい国',
		all: 'すべての国・地域'
	},

	whichFigures: '統計の種類',
	allFigures: (count) => `${num(count)}種類すべて`,
	allFiguresDetail: 'すべてのグループの統計',
	groupExamples: (names) => `例：${list(names)}`,

	title: (where, level) => `${where}、${levelInLine[level]}`,
	done: (game, title) => `${game} · ${title} · 終了`,
	doneBare: (game) => `${game} · 終了`,

	progress: {
		pair: (n, total, title) => `組${num(n)}/${num(total)} · ${title}`,
		map: (n, total, where) => `地図${num(n)}/${num(total)} · ${where}`,
		place: (n, total, title) => `国・地域${num(n)}/${num(total)} · ${title}`,
		route: (n, total, title) => `ルート${num(n)}/${num(total)} · ${title}`,
		set: (n, total, title) => `セット${num(n)}/${num(total)} · ${title}`
	},

	start: {
		pairs: (n) => `スタート：${num(n)}組`,
		maps: (n) => `スタート：地図${num(n)}枚`,
		places: (n) => `スタート：${num(n)}か所`,
		routes: (n) => `スタート：${num(n)}ルート`,
		sets: (n) => `スタート：${num(n)}セット`
	},
	noPlaces: 'この設定で出せる国・地域はありません',

	howMany: {
		pairs: '組の数',
		maps: '地図の数',
		places: '国・地域の数',
		routes: 'ルートの数'
	},

	summary: (places, level) => `${places} · ${levelInLine[level]}`,

	guessesLeft: (n) => `回答できるのは、あと${num(n)}回です。`,
	lastGuess: '最後の1回です。'
};

const higher: Games['higher'] = {
	about:
		'2つの国・地域と、人口や森林などの統計が1つ出ます。数値が大きいほうの国・地域を選んでください。',
	gaps: { easy: '差が大きい', medium: '差が小さめ', hard: '差がとても小さい' },
	figureNote: (name, about) => `${name}。${about}`,
	correct: (more, less) => `正解です。${more.name}：${more.figure}。${less.name}：${less.figure}。`,
	notCorrect: (more, less) =>
		`不正解です。${more.name}：${more.figure}。${less.name}：${less.figure}。`,
	summaryAll: (places, count, level) =>
		`${places} · 統計${num(count)}種類すべて · ${levelInLine[level]}`,
	summaryGroup: (places, group, level) => `${places} · 統計：${group} · ${levelInLine[level]}`
};

const whichFigure: Games['whichFigure'] = {
	about:
		'地図の色は、降水量や年齢の中央値などの統計を1つ示しています。統計の名前は地図に出ません。4つの名前から、その統計を選んでください。それぞれの地図は、世界または1つの大陸を示します。',
	ask: 'この地図は何を示していますか？',
	darker: '色が濃いほど、数値が大きくなります。',
	correct: (name, about) => `正解です。この地図が示す統計：${name}。${about}`,
	notCorrect: (name) => `不正解です。この地図が示す統計は「${name}」ではありません。`,
	summaryAll: (count) => `統計${num(count)}種類すべて · 世界とそれぞれの大陸`,
	summaryGroup: (group) => `統計：${group} · 世界とそれぞれの大陸`
};

const answerIsTo: Games['hot']['answerIsTo'] = {
	north: '答えは北の方向にあります。',
	'north-east': '答えは北東の方向にあります。',
	east: '答えは東の方向にあります。',
	'south-east': '答えは南東の方向にあります。',
	south: '答えは南の方向にあります。',
	'south-west': '答えは南西の方向にあります。',
	west: '答えは西の方向にあります。',
	'north-west': '答えは北西の方向にあります。'
};

const hot: Games['hot'] = {
	about: (guesses) =>
		`国・地域が1つかくれています。どこかを当ててください。回答が不正解のときは、答えまでの距離と、答えがある方向がわかります。地図での回答の色は、距離を示します。回答は${num(guesses)}回までです。`,
	ask: 'かくれている国・地域を見つけてください。',
	foundFirst: (name) => `正解です。答えは${name}です。1回目で見つけました。`,
	found: (name, guesses) => `正解です。答えは${name}です。${num(guesses)}回で見つけました。`,
	answerIsTo,
	clueAway: (name, km, direction) =>
		`${name}から答えまでの距離は${num(km)}kmです。${answerIsTo[direction]}`,
	clueNeighbour: (name, direction) => `${name}は答えと隣り合っています。${answerIsTo[direction]}`,
	guesses: 'あなたの回答',
	tileAway: (km, direction) => `答えまでの距離は${num(km)}kmです。${answerIsTo[direction]}`,
	tileNeighbour: (direction) => `答えと隣り合っています。${answerIsTo[direction]}`,
	keyTitle: '答えまでの距離',
	over: (km) => `${num(km)}kmを超える`,
	between: (from, to) => `${num(from)}km～${num(to)}km`,
	under: (km) => `${num(km)}km未満`,
	mapAway: (km) => `${num(km)}km`,
	mapNeighbour: '答えの隣'
};

const routesInLine = {
	short: '短いルート',
	medium: '中くらいのルート',
	long: '長いルート'
};

const route: Games['route'] = {
	about:
		'国境を接していない国が2つ出ます。その間にある国の名前を答えてください。それぞれの国は、次の国と隣り合っていなければなりません。できるだけ少ない数の国でつないでください。国を答える順番は自由です。',
	howFar: '2つの国の離れ方',
	lengths: { short: '短い', medium: '中くらい', long: '長い' },
	between: (fewest, most) => `両端の間に${num(fewest)}～${num(most)}か国`,
	title: (where, length) => `${where}、${routesInLine[length]}`,
	summary: (places, length) => `${places} · ${routesInLine[length]}`,
	ends: (from, to) => `${from}から${to}まで`,
	instruction: (least) =>
		`間にある国の名前を答えてください。それぞれの国は、次の国と隣り合っていなければなりません。最も短いルートは${num(least)}か国を通ります。`,
	given: '答えた国',
	showRoute: 'ルートを見る',
	joinedShortest: (names) =>
		`正解です。ルートは${list(names)}です。これより短いルートはありません。`,
	joinedLonger: (names, least) =>
		`ルートがつながりました：${list(names)}。必要な国は${num(least)}か国だけです。`,
	connected: (name) => `${name}はルートにつながっています。`,
	notConnected: (name) => `${name}は、今はルートにつながっていません。`,
	oneRoute: (names) => `ルートの1つの例：${list(names)}。`,
	askedForRoute: 'ルートを見ました。',
	notNecessary: (names) => `必要なかった国：${list(names)}。`,
	longer: '最も短いルートより長いルートでした。',
	keyTitle: 'ルート',
	keyNotConnected: 'つながっていない',
	keyConnected: 'つながっている',
	keyEnds: '出発と到着'
};

const sortByInLine = { area: '面積順', population: '人口順' };

const sort: Games['sort'] = {
	about: (count) =>
		`${num(count)}つの輪郭が出ます。どの輪郭も、枠いっぱいの大きさです。最も小さい国・地域から最も大きい国・地域まで、順に輪郭を選んでください。次に、順番を確かめてください。`,
	sortBy: '並べる基準',
	by: {
		area: {
			name: '面積',
			detail: 'それぞれの国・地域の面積',
			ask: '面積が狭い順'
		},
		population: {
			name: '人口',
			detail: 'それぞれの国・地域に住む人の数',
			ask: '人口が少ない順'
		}
	},
	howManySets: (count) => `${num(count)}か所のセットの数`,
	title: (where, by) => `${where}、${sortByInLine[by]}`,
	summary: (places, by) => `${places} · ${sortByInLine[by]}`,
	instruction: (count) =>
		`${num(count)}か所の国・地域を順に選んでください。どの輪郭も、枠いっぱいの大きさです。輪郭の大きさは、国・地域の大きさを示していません。`,
	outlineOf: (name) => `${name}の輪郭`,
	position: (n) => `${num(n)}番目`,
	choose: 'この国・地域を選ぶ',
	toChoose: (n) => `あと${num(n)}か所選ぶ`,
	check: '順番を確かめる',
	allCorrect: (count) => `正解です。${num(count)}か所すべてが正しい順番です。`,
	wrongPositions: (n) => `不正解です。${num(n)}か所の順番が正しくありません。`,
	correctOrder: '正しい順番',
	rank: (n, name) => `${num(n)}. ${name}`,
	figurePutAt: (figure, n) => `${figure}。あなたの順番では${num(n)}番目でした。`,
	places: (names) => list(names),
	missed: (names) => `順番が正しくなかった国・地域：${list(names)}。`
};

/** What the sizes on the map show. `atlas.totals` has the same sentences. */
const drawnBy = (whole: string) =>
	`地図はそれぞれの国・地域を、${whole}に占める割合に応じた大きさで示します。`;

const drawn: Games['resized']['drawn'] = {
	people: drawnBy('人口全体'),
	'city-people': drawnBy('都市に住む人全体'),
	'forest-area': drawnBy('森林全体'),
	'farmland-area': drawnBy('農地全体'),
	'protected-area': drawnBy('陸の保護区全体'),
	earnings: drawnBy('1年間に世界で生産されたものすべての価値'),
	'co2-total': drawnBy('CO₂排出量全体'),
	'fish-catch': drawnBy('漁獲と養殖による魚介類の生産量全体'),
	'coffee-crop': drawnBy('コーヒーの収穫量全体'),
	'cocoa-crop': drawnBy('カカオの収穫量全体'),
	'rice-crop': drawnBy('米の収穫量全体'),
	'wheat-crop': drawnBy('小麦の収穫量全体'),
	'banana-crop': drawnBy('バナナの収穫量全体'),
	'sugar-cane-crop': drawnBy('サトウキビの収穫量全体'),
	'palm-oil-crop': drawnBy('パーム油の生産量全体')
};

const resized: Games['resized'] = {
	about:
		'地図では、それぞれの国を、人口、森林、農地などの全体に占める割合に応じた大きさで示します。面積のわりに割合が大きい国は、大きいままです。割合が小さい国は、小さくなります。4つの名前から、何の割合かを選んでください。',
	ask: 'この地図の大きさは何を示していますか？',
	note: 'この地図は、それぞれの国の面積が全体に占める割合と等しくなるまで、国を小さくしています。',
	drawn,
	correct: (total) => `正解です。${drawn[total]}`,
	correctKept: (total, kept) => `正解です。${drawn[total]}${kept}の大きさは元のままです。`,
	notCorrect: (name) => `不正解です。大きさが示しているのは「${name}」ではありません。`,
	summary: (maps) => `地図${num(maps)}枚 · 世界とそれぞれの大陸`
};

/** The word before a latitude or a longitude. */
const side = { N: '北緯', S: '南緯', E: '東経', W: '西経' };

const north: Games['north'] = {
	about:
		'2つの首都と、1つの方角が出ます。もう1つの首都より、その方角にある首都を選んでください。答えたあとに、2つの首都が地図に出ます。東と西の問題では、2つの首都はいつも同じ大陸にあります。',
	gaps: { easy: '遠く離れている', medium: '少し近い', hard: '数度だけ離れている' },
	ask: {
		north: 'より北にある首都はどちらですか？',
		south: 'より南にある首都はどちらですか？',
		east: 'より東にある首都はどちらですか？',
		west: 'より西にある首都はどちらですか？'
	},
	capitalOf: (capital, country) => `${capital}（${country}）`,
	degrees: (value, letter) =>
		`${side[letter]}${num(value, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}°`,
	correct: (answer, other) =>
		`正解です。${answer.capital}は${answer.degrees}、${other.capital}は${other.degrees}にあります。`,
	notCorrect: (answer, other) =>
		`不正解です。${answer.capital}は${answer.degrees}、${other.capital}は${other.degrees}にあります。`,
	pointLabel: (capital, degrees) => `${capital} ${degrees}`
};

const mystery: Games['mystery'] = {
	about:
		'ある国・地域についての手がかりが、1つずつ出ます。手がかりは、大きさ、最もめずらしい数値、大陸、隣の国・地域、首都の順です。できるだけ少ない手がかりで、その国・地域を見つけてください。回答が不正解のときは、次の手がかりが出ます。',
	ask: 'これはどの国・地域ですか？',
	clues: '手がかり',
	clue: (n) => `手がかり${num(n)}`,
	hint: (more) =>
		`回答を入力するか、地図で国・地域を選んでください。手がかりはあと${num(more)}つあります。`,
	lastClue: '最後の手がかりが出ました。',
	allFigures: 'この国・地域のすべての統計',
	nextClue: '次の手がかりを見る',
	found: (name, clues) => `正解です。答えは${name}です。使った手がかりは${num(clues)}つです。`,
	notCorrect: (name) => `不正解です。答えは${name}ではありません。次の手がかりが出ました。`,
	youGuessed: (names) => `あなたの回答：${list(names)}。`,
	askedForAnswer: '答えを見ました。',

	// A written population ends in 人 already (the `suffix` of the figure).
	sizeBoth: (people, area) => `人口は${people}、面積は湖も含めて${area}です。`,
	sizePeople: (people) => `人口は${people}です。`,
	sizeArea: (area) => `面積は湖も含めて${area}です。`,
	northHalf: '世界の北半分にあります。',
	southHalf: '世界の南半分にあります。',
	figure: (clue) => {
		const first =
			clue.share === null
				? `${clue.name}：${clue.figure}。`
				: `${clue.name}：${clue.figure}、全体の${clue.share}。`;
		const among = clue.countries ? `${num(clue.of)}か国` : `${num(clue.of)}か所`;
		const top = clue.end === 'top';
		const rank =
			clue.place === 1 ? (top ? '最大' : '最小') : `${top ? '上' : '下'}から${num(clue.place)}番目`;
		return `${first}${among}中、${clue.joint ? '同率で' : ''}${rank}です。`;
	},
	inContinent: (continent) => `大陸は${continent}です。`,
	inContinentNoCoast: (continent) => `大陸は${continent}です。海に面していません。`,
	inContinentIsland: (continent) => `大陸は${continent}です。まわりはすべて海です。`,
	oneNeighbour: (named) => `隣の国・地域は1か所だけです：${named}。`,
	oneNeighbourUnnamed: '隣の国・地域は1か所だけです。',
	neighbours: (count, named) => `隣の国・地域は${num(count)}か所あります。その1つは${named}です。`,
	neighboursUnnamed: (count) => `隣の国・地域は${num(count)}か所あります。`,
	noNeighboursNorth: (degrees) =>
		`陸の国境はありません。中央は北緯${num(degrees, { maximumFractionDigits: 0 })}°にあります。`,
	noNeighboursSouth: (degrees) =>
		`陸の国境はありません。中央は南緯${num(degrees, { maximumFractionDigits: 0 })}°にあります。`,
	capital: (capital) => `首都は${capital}です。`,
	firstLetter: (letter, letters) =>
		`名前は「${letter}」で始まります。名前は${num(letters)}文字です。`
};

export const games: Games = {
	common,
	higher,
	whichFigure,
	hot,
	route,
	sort,
	resized,
	north,
	mystery
};
