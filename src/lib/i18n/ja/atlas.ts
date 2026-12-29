import { list, num } from '../format.ts';
import type { Messages } from '../index.ts';

/** A year with no mark between the thousands: "2011". */
const year = (y: number) => num(y, { useGrouping: false });

/** An angle with one digit after the decimal mark: "10.7". */
const tenths = (n: number) => num(n, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** A latitude in full degrees: "北緯60°", "南緯30°". */
const parallel = (degrees: number) => `${degrees > 0 ? '北緯' : '南緯'}${num(Math.abs(degrees))}°`;

/** How many times too large the Mercator map draws a country, or its true size. */
const drawnAt = (times: number | null) =>
	times === null
		? '地図は国を本当の大きさで示します。'
		: `地図は国を本当の大きさの${tenths(times)}倍で示します。`;

/** Where a country is: "赤道上", "北緯60°". */
const where = (lat: number | null) => (lat === null ? '赤道上' : parallel(lat));

/** A total that is shown as the size of each place. `whole` is the total. */
const drawnBy = (whole: string) =>
	`地図はそれぞれの国・地域を、${whole}に占める割合に応じた大きさで示します。`;

/** What the seat of a unit is called, by the id of its land. */
export const unitSeat = (land: string) =>
	land === 'japan' ? '都道府県庁所在地' : land === 'china' ? '省都' : '州都';

export const atlas: Messages['atlas'] = {
	common: {
		atlas: '地図帳',
		inAtlas: (page) => `${page} — 地図帳`,
		countries: '国',
		riversAndMountains: '川と山',
		world: '世界',
		country: '国',
		territory: '地域',
		noData: 'データなし',
		clear: '選んだところを解除',
		selected: (name) => `${name}を選びました。`,
		sources: '出典とライセンス',
		twoFigures: '2つの統計',
		trueSize: '本当の大きさ',
		projections: '図法',
		test: (game) => `力を試す：${game}`,
		mapWait: '地図を読み込んでいます。',
		mapFailed: '地図を読み込めませんでした。ページを再読み込みしてください。'
	},

	loading: {
		figures: '統計を読み込んでいます。',
		figuresFailed: '統計を読み込めませんでした。ページを再読み込みしてください。',
		description: '説明を読み込んでいます。',
		descriptionFailed: '説明を読み込めませんでした。ページを再読み込みしてください。',
		capitals: '首都を読み込んでいます。',
		capitalsFailed: '首都を読み込めませんでした。ページを再読み込みしてください。',
		water: '川と海を読み込んでいます。',
		waterFailed: '川と海を読み込めませんでした。ページを再読み込みしてください。'
	},

	numbers: {
		ordinal: (n) => `${num(n)}番目`,
		percent: (n) => `${n}%`,
		under: (figure) => `${figure}未満`,
		inYear: (figure, y) => `${figure}（${year(y)}年）`,
		withUnit: (figure, unit) => `${figure}${unit}`,
		ofTotal: (share) => `全体の${share}`,
		yearLabel: (y) => `${year(y)}年`,
		yearsLabel: (from, to) => `${year(from)}～${year(to)}年`,
		coords: (lat, lon) =>
			`${lat >= 0 ? '北緯' : '南緯'}${tenths(Math.abs(lat))}° ${lon >= 0 ? '東経' : '西経'}${tenths(Math.abs(lon))}°`,
		latitude: (degrees) => parallel(degrees),

		keyUnder: (limit) => `${limit}未満`,
		keyRange: (from, to) => `${from}～${to}`,
		keyOver: (limit) => `${limit}以上`,

		// With no word for what is counted, the places can be countries or the units of a
		// land: か所 is right for both.
		rank: (place, of, joint, among) =>
			`${num(of)}${among === 'countries' ? 'か国' : 'か所'}中${joint ? '同率' : ''}${num(place)}位`,
		standout: (end, place, joint) => {
			if (place === 1) return `${joint ? '同率で' : ''}${end === 'top' ? '最大' : '最小'}`;
			return `${joint ? '同率で' : ''}${end === 'top' ? '上' : '下'}から${num(place)}番目`;
		},
		standoutInWorld: (standout, of) => `${num(of)}か所中、${standout}`,
		standoutInContinent: (standout, of, continent) => `${continent}の${num(of)}か所中、${standout}`,
		standoutInRegion: (standout, of, region) => `${region}の${num(of)}か所中、${standout}`,
		standoutInLand: (standout, of, land) => `${land}の${num(of)}か所中、${standout}`,

		middle: (figure) => `中央値は${figure}です。`,
		middleHalves: (figure) =>
			`中央値は${figure}です。半分は中央値より大きく、半分は中央値より小さい数値です。`,

		onlyHolder: (name, whole) => `一覧にあるのは${name}だけです。数値は${whole}です。`,
		holderOne: (name, more, whole) =>
			`${name}だけで全体の${more ? '半分を超えます' : '半分になります'}。一覧全体の合計は${whole}です。`,
		holdersFew: (names, more, whole) =>
			`${list(names)}を合わせると、全体の${more ? '半分を超えます' : '半分になります'}。一覧全体の合計は${whole}です。`,
		holdersMany: (count, more, whole) =>
			`上位${num(count)}か所を合わせると、全体の${more ? '半分を超えます' : '半分になります'}。一覧全体の合計は${whole}です。`,

		missing: (names) => `${list(names)}の数値はありません。`,
		noCrop: (count, among) =>
			`残りの${num(count)}${among === 'countries' ? 'か国' : 'か所'}には、生産の記録がありません。地図では色をつけていません。`,

		yearsOne: (y) => `数値は${year(y)}年のものです。`,
		yearsSpan: (from, to) => `数値は${year(from)}年から${year(to)}年までのものです。`,
		yearsMostLast: (from, to) =>
			`数値は${year(from)}年から${year(to)}年までのものです。ほとんどは${year(to)}年のものです。`,
		yearsMostFrom: (from, to, most) =>
			`数値は${year(from)}年から${year(to)}年までのものです。ほとんどは${year(most)}年以降のものです。`,
		cardYear: (y) =>
			`ほとんどの数値は${year(y)}年のものです。ほかの年の数値には、その年を示しています。`,
		cardYears: (from, to) =>
			`ほとんどの数値は${year(from)}年から${year(to)}年までのものです。ほかの年の数値には、その年を示しています。`
	},

	compass: {
		north: '北',
		northEast: '北東',
		east: '東',
		southEast: '南東',
		south: '南',
		southWest: '南西',
		west: '西',
		northWest: '北西'
	},

	home: {
		title: '世界を探検する',
		seen: (seen, total) => `国・地域${num(total)}か所中${num(seen)}か所を学習`,
		heading: '国を選んで学ぶ',
		intro: '学ぶための世界地図です。大陸ごとのレッスン、ゲーム、統計の地図帳があります。',
		find: '探す',
		startHere: 'またはここからスタート',
		waterCount: (find, oceans) => `見つける地形：${num(find)} · 大洋：${num(oceans)}`,
		waterHint: '地図で川、湖、山脈、砂漠、海のどれかを選ぶと、名前がわかります。',
		theOceans: '大洋'
	},

	find: {
		placeholder: '国の名前を入力',
		show: '一覧を表示',
		hide: '一覧を閉じる',
		list: '国・地域',
		none: '一致する国・地域はありません'
	},

	card: {
		share: (name) => `${name}を共有`,
		capital: '首都',
		continent: '大陸',
		status: '地位',
		ownName: '自称',
		about: (name) => `${name}について`,
		suppliedBy: (source) => `数値は${source}が提供しています。`,
		rankOne: '1位が最大の数値です。',
		line: '数値の下の線は、最小の数値と最大の数値の間のどこに位置するかを示しています。',
		neighbours: (count) => `隣り合う場所：${num(count)}か所`,
		// The card of a state uses this too, so it does not say 国境.
		learn: (continent) => `${continent}を学ぶ`,
		quiz: (continent) => `${continent}のクイズをスタート`,
		notInLesson: 'この国・地域はレッスンにありません。隣の国・地域を選ぶか、世界に戻ってください。',

		standsOut: '目立つ統計',
		allFigures: 'すべての統計',
		chooseOne: '1つ選ぶと地図に表示されます',
		// The card of a state uses this too, so it does not say 国・地域.
		similar: '最もよく似たところ',
		byRank: '両方に数値がある統計の順位で比較'
	},

	unit: {
		all: (many) => `すべての${many}`,
		kind: (kind) => kind,
		capital: (land) => unitSeat(land),
		// The card of every land uses this: 州都, 省都 or 都道府県庁所在地.
		capitalAndCity: (land) => `${unitSeat(land)}・最大の都市`,
		city: '最大の都市',
		joined: (order, count) => `${num(count)}か所中${num(order)}番目`,
		languages: 'ほかに話される言語',
		peak: '最高地点',
		height: (peak, metres) => `${peak}、${metres}m`,
		figuresFrom: (who) => `数値の出典は${who}です。`,
		rankOne: (count, many) => `1位が、${num(count)}の${many}の中で最大の数値です。`,
		plainMap: '統計なしの地図',
		learn: (many) => `ここから${many}を学ぶ`,
		quiz: (many) => `${many}のクイズをスタート`
	},

	showing: {
		label: '地図の表示',
		menu: '地図に表示するもの',
		places: '国と地形',
		tools: 'ツール'
	},

	legend: {
		scale: '色が薄いほど数値が小さく、色が濃いほど数値が大きいことを示します。',
		less: '小さい',
		more: '大きい',
		notStarted: '未学習',
		seen: '学習済み',
		known: '覚えた',
		selected: '選んだところ'
	},

	figure: {
		share: 'この地図を共有',
		anchor: (name) =>
			`${name}は面積のわりに数値が最も大きいので、大きさは変わりません。ほかの国・地域は小さくなります。`,
		allFigures: 'すべての統計',
		where: '範囲',
		withTerritories: '地域も含む',
		inOrder: (count, territories, continent, unit) =>
			`${continent === null ? '' : `${continent}の`}${num(count)}${territories ? 'か所' : 'か国'}の順番 · ${unit}`,
		first: (end) => `${end}順`,
		ranges: '数値の範囲ごとの数',
		holders: '上位の国・地域',
		have: (count, total) => `地図の${num(total)}か所中${num(count)}か所に数値があります。`,
		compare: '別の統計と比べる',
		source: '出典',
		allSources: 'すべての出典とライセンス'
	},

	totals: {
		people: {
			name: '人口',
			resize: '人口に合わせて地図を変形',
			drawn: drawnBy('人口全体')
		},
		'city-people': {
			name: '都市に住む人',
			resize: '都市に住む人に合わせて地図を変形',
			drawn: drawnBy('都市に住む人全体')
		},
		'forest-area': {
			name: '森林',
			resize: '森林に合わせて地図を変形',
			drawn: drawnBy('森林全体')
		},
		'farmland-area': {
			name: '農地',
			resize: '農地に合わせて地図を変形',
			drawn: drawnBy('農地全体')
		},
		'protected-area': {
			name: '陸の保護区',
			resize: '陸の保護区に合わせて地図を変形',
			drawn: drawnBy('陸の保護区全体')
		},
		earnings: {
			name: '総生産額',
			resize: '総生産額に合わせて地図を変形',
			drawn: drawnBy('1年間に世界で生産されたものすべての価値')
		},
		'co2-total': {
			name: 'CO₂排出量',
			resize: 'CO₂排出量に合わせて地図を変形',
			drawn: drawnBy('CO₂排出量全体')
		},
		'fish-catch': {
			name: '魚介類',
			resize: '魚介類に合わせて地図を変形',
			drawn: drawnBy('漁獲と養殖による魚介類の生産量全体')
		},
		'coffee-crop': {
			name: 'コーヒー',
			resize: 'コーヒーに合わせて地図を変形',
			drawn: drawnBy('コーヒーの収穫量全体')
		},
		'cocoa-crop': {
			name: 'カカオ',
			resize: 'カカオに合わせて地図を変形',
			drawn: drawnBy('カカオの収穫量全体')
		},
		'rice-crop': {
			name: '米',
			resize: '米に合わせて地図を変形',
			drawn: drawnBy('米の収穫量全体')
		},
		'wheat-crop': {
			name: '小麦',
			resize: '小麦に合わせて地図を変形',
			drawn: drawnBy('小麦の収穫量全体')
		},
		'banana-crop': {
			name: 'バナナ',
			resize: 'バナナに合わせて地図を変形',
			drawn: drawnBy('バナナの収穫量全体')
		},
		'sugar-cane-crop': {
			name: 'サトウキビ',
			resize: 'サトウキビに合わせて地図を変形',
			drawn: drawnBy('サトウキビの収穫量全体')
		},
		'palm-oil-crop': {
			name: 'パーム油',
			resize: 'パーム油に合わせて地図を変形',
			drawn: drawnBy('パーム油の生産量全体')
		}
	},

	compare: {
		heading: '2つの統計を比べる',
		intro:
			'それぞれの国が1つの点です。左から右の統計を1つ、下から上の統計を1つ選んでください。次に、片方の数値が大きい国はもう片方の数値も大きいかどうかを見てください。',
		up: '下から上',
		across: '左から右',
		swap: '2つの統計を入れ替える',
		chart: (up, across, pattern) => `${up}と${across}を比べたグラフです。${pattern}`,
		highlight: '大陸をハイライト',
		shows: (count, continent) =>
			`${continent === null ? '' : `${continent}の`}${num(count)}か国からわかること`,
		caution:
			'これは傾向で、原因ではありません。ほかの何かが両方の数値を変えている可能性があります。',

		tooFew: '両方の数値がある国・地域が少なすぎるので、傾向はわかりません。',
		same: '片方の数値がこれらの国・地域ですべて同じなので、傾向はありません。',
		little: '片方の数値が大きくても、もう片方の数値についてはほとんどわかりません。',
		more: (often) =>
			often === 3
				? '片方の数値が大きい国・地域は、ほぼ必ず、もう片方の数値も大きくなっています。'
				: often === 2
					? '片方の数値が大きい国・地域は、たいてい、もう片方の数値も大きくなっています。'
					: '片方の数値が大きい国・地域は、半分より多くの場合に、もう片方の数値も大きくなっています。',
		less: (often) =>
			often === 3
				? '片方の数値が大きい国・地域は、ほぼ必ず、もう片方の数値が小さくなっています。'
				: often === 2
					? '片方の数値が大きい国・地域は、たいてい、もう片方の数値が小さくなっています。'
					: '片方の数値が大きい国・地域は、半分より多くの場合に、もう片方の数値が小さくなっています。',

		linesBoth: (times) => `どちらの方向でも、それぞれの線は1つ前の線の${num(times)}倍です。`,
		linesAcross: (times) => `左から右へ、それぞれの線は1つ前の線の${num(times)}倍です。`,
		linesUp: (times) => `下から上へ、それぞれの線は1つ前の線の${num(times)}倍です。`,
		hidden: (count) => `片方の数値がゼロなので、${num(count)}か国は表示していません。`,
		sentences: (sentences) => sentences.join('')
	},

	trueSize: {
		heading: '本当の大きさはどれくらいですか？',
		intro:
			'この地図はメルカトル図法を使っています。この図法は、狭い範囲の形を正しく保ちます。しかし、赤道から遠い土地ほど大きく引き伸ばします。緯度60°では、土地を本当の大きさの4倍で示します。国を選んでください。次に、北か南にドラッグして、大きさの変化を見てください。',
		area: (area) => `実際の面積は${area}です。位置を変えても、面積は変わりません。`,
		atHome: (lat, times) => `実際の位置（${where(lat)}）では、${drawnAt(times)}`,
		moved: (lat, times) => `${where(lat)}では、${drawnAt(times)}`,
		note: 'この値は国の中心で測ったものです。地図は、赤道から遠い端をさらに大きく引き伸ばします。',
		toEquator: '赤道に移動する',
		back: '元の位置に戻す',
		orChoose: 'または、地図で国を選んでください。',
		map: 'メルカトル図法の世界地図です。国を選んでください。',
		piece: (name) =>
			`${name}。別の緯度にドラッグしてください。矢印キーを押して動かすこともできます。`,
		equator: '赤道'
	},

	projections: {
		heading: '丸い世界を平らな地図に',
		intro:
			'丸い世界は、どこかを引き伸ばさないと平らにできません。それぞれの図法は、あるものを正しく保ち、ほかのものを変えます。図法を1つずつ選んで、陸地が動く様子を見てください。',
		group: '図法',
		keeps: '正しく保つもの：',
		stretches: '引き伸ばすもの：',
		circles: '同じ大きさの円',
		circlesNote:
			'どの円も、同じ面積の地面をおおっています。地図が土地を引き伸ばすところでは、円は大きくなるか、丸い形ではなくなります。',
		globe: '地球儀に描いた世界です。回すには、地球儀をドラッグするか、矢印キーを押してください。',
		flat: '平らな地図に描いた世界',
		kinds: {
			mercator: {
				name: 'メルカトル図法',
				short: '船の進路を決める',
				keeps:
					'角度を正しく保ちます。そのため、狭い範囲の形は変わりません。また、羅針盤の同じ方位に進む航路は直線になります。',
				stretches:
					'赤道から遠い土地を引き伸ばします。極に近いほど、大きく引き伸ばします。極を示すことはできません。グリーンランドはアフリカと同じくらいの大きさに見えますが、アフリカは14倍の大きさです。'
			},
			'equal-earth': {
				name: 'イコールアース図法',
				short: 'すべての面積が正しい',
				keeps:
					'それぞれの国・地域の面積を正しく保ちます。そのため、地図のどの部分でも大きさを比べられます。',
				stretches: '形を変えます。地図の端に近いところでは、形が平たくなり、斜めに傾きます。'
			},
			'natural-earth': {
				name: 'ナチュラルアース図法',
				short: 'このサイトの地図',
				keeps:
					'完全に正しく保つものはありません。どれも少しずつ変えるので、世界全体がほぼ正しく見えます。',
				stretches: '面積と形を引き伸ばしますが、わずかです。極の近くでは、もっと引き伸ばします。'
			},
			globe: {
				name: '地球儀',
				short: '何も引き伸ばさない',
				keeps: '面積、形、距離、方向のすべてを正しく保ちます。本物の地球儀も同じです。',
				stretches:
					'何も引き伸ばしません。しかし、一度に見えるのは世界の半分だけです。端のほうは横から見ることになります。回すには、地球儀をドラッグしてください。'
			}
		}
	}
};
