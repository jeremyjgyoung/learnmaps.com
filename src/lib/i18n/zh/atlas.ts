import { list, num } from '../format.ts';
import type { Messages } from '../index.ts';

/** A position in an order: "第1", "第2". */
const nth = (n: number) => `第${num(n)}`;

/** A year with no mark between the thousands: "2011". */
const year = (y: number) => num(y, { useGrouping: false });

const tenths = (n: number) => num(n, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** "北纬60°", "南纬30°" */
const parallel = (degrees: number) => `${degrees > 0 ? '北纬' : '南纬'}${num(Math.abs(degrees))}°`;

const factor = (times: number) =>
	num(times, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** A Latin word has a space between it and a Chinese character: "人均 GDP 与人口". */
const before = (text: string) => (/^\p{Script=Latin}/u.test(text) ? ` ${text}` : text);
const after = (text: string) => (/\p{Script=Latin}$/u.test(text) ? `${text} ` : text);

/** Explains the map that draws each place by its share of a total. */
const drawnBy = (total: string) => `地图上每个地方的大小，对应它在${total}中的占比。`;

const half = (more: boolean) => (more ? '占总数的一半以上' : '占总数的一半');
const together = (whole: string) => `列出的所有地方共有${whole}。`;

/** What the seat of a unit is called, by the id of its land. */
export const unitSeat = (land: string) =>
	land === 'china' ? '省会/首府' : land === 'japan' ? '都道府县厅所在地' : '首府';

export const atlas: Messages['atlas'] = {
	common: {
		atlas: '地图集',
		inAtlas: (page) => `${page} — 地图集`,
		countries: '国家',
		riversAndMountains: '河流与山脉',
		world: '世界',
		country: '国家',
		territory: '地区',
		noData: '无数据',
		clear: '清除选择',
		selected: (name) => `你选择了${name}。`,
		sources: '来源与许可',
		twoFigures: '两项数据',
		trueSize: '真实大小',
		projections: '投影',
		test: (game) => `测试你的知识：${game}`,
		mapWait: '正在加载地图。',
		mapFailed: '地图没有加载。请重新加载页面。'
	},

	loading: {
		figures: '正在加载数据。',
		figuresFailed: '数据没有加载。请重新加载页面。',
		description: '正在加载介绍。',
		descriptionFailed: '介绍没有加载。请重新加载页面。',
		capitals: '正在加载首都。',
		capitalsFailed: '首都没有加载。请重新加载页面。',
		water: '正在加载河流和海域。',
		waterFailed: '河流和海域没有加载。请重新加载页面。'
	},

	numbers: {
		ordinal: nth,
		percent: (n) => `${n}%`,
		under: (figure) => `低于${figure}`,
		inYear: (figure, y) => `${figure}（${year(y)}年）`,
		withUnit: (figure, unit) => `${figure}${unit}`,
		ofTotal: (share) => `占总数的${share}`,
		yearLabel: (y) => year(y),
		yearsLabel: (from, to) => `${year(from)}–${year(to)}`,
		coords: (lat, lon) =>
			`${lat >= 0 ? '北纬' : '南纬'}${tenths(Math.abs(lat))}° ${lon >= 0 ? '东经' : '西经'}${tenths(Math.abs(lon))}°`,
		latitude: (degrees) => parallel(degrees),

		keyUnder: (limit) => `低于${limit}`,
		keyRange: (from, to) => `${from}至${to}`,
		keyOver: (limit) => `${limit}及以上`,

		rank: (place, of, joint, among) => {
			const noun = among === 'countries' ? '国家' : among === 'places' ? '地方' : '';
			return `${joint ? '并列' : ''}${nth(place)}名，共${num(of)}个${noun}`;
		},
		standout: (end, place, joint) => {
			const extreme = end === 'top' ? '高' : '低';
			return `${joint ? '并列' : ''}${place === 1 ? '最' : nth(place)}${extreme}`;
		},
		standoutInWorld: (standout, of) => `${num(of)}个地方中${standout}`,
		standoutInContinent: (standout, of, continent) => `${continent}${num(of)}个地方中${standout}`,
		standoutInRegion: (standout, of, region) => `${region}${num(of)}个地方中${standout}`,
		standoutInLand: (standout, of, land) => `${land}${num(of)}个地方中${standout}`,

		middle: (figure) => `中间的数据是${figure}。`,
		middleHalves: (figure) => `中间的数据是${figure}。一半比它高，一半比它低。`,

		onlyHolder: (name, whole) => `列出的地方只有${name}。它有${whole}。`,
		holderOne: (name, more, whole) => `仅${name}就${half(more)}。${together(whole)}`,
		holdersFew: (names, more, whole) => `${list(names)}合计${half(more)}。${together(whole)}`,
		holdersMany: (count, more, whole) =>
			`前${num(count)}个地方合计${half(more)}。${together(whole)}`,

		missing: (names) => `${list(names)}没有数据。`,
		noCrop: (count, among) =>
			`其余${num(count)}个${among === 'countries' ? '国家' : '地方'}没有产量记录，在地图上不着色。`,

		yearsOne: (y) => `数据的年份是${year(y)}年。`,
		yearsSpan: (from, to) => `数据的年份是${year(from)}年至${year(to)}年。`,
		yearsMostLast: (from, to) =>
			`数据的年份是${year(from)}年至${year(to)}年。大部分是${year(to)}年的数据。`,
		yearsMostFrom: (from, to, most) =>
			`数据的年份是${year(from)}年至${year(to)}年。大部分是${year(most)}年或更晚的数据。`,
		cardYear: (y) => `大部分数据是${year(y)}年的。其他年份的数据标有年份。`,
		cardYears: (from, to) =>
			`大部分数据是${year(from)}年至${year(to)}年的。其他年份的数据标有年份。`
	},

	compass: {
		north: '北',
		northEast: '东北',
		east: '东',
		southEast: '东南',
		south: '南',
		southWest: '西南',
		west: '西',
		northWest: '西北'
	},

	home: {
		title: '探索世界',
		seen: (seen, total) => `已看${num(seen)}/${num(total)}个国家和地区`,
		heading: '选择一个国家，了解它',
		intro: '这是一张用来学习的世界地图。这里有每个大洲的课程、游戏和一套数据地图集。',
		find: '查找',
		startHere: '或者从这里开始',
		waterCount: (find, oceans) => `可以找到${num(find)}个地理事物 · ${num(oceans)}个大洋`,
		waterHint: '在地图上选择河流、湖泊、山脉、沙漠或海域，查看它的名称。',
		theOceans: '大洋'
	},

	find: {
		placeholder: '输入国家名称',
		show: '显示列表',
		hide: '隐藏列表',
		list: '地方',
		none: '没有匹配的地方'
	},

	card: {
		share: (name) => `分享${before(name)}`,
		// The card is for a country or a territory, so the label has both words.
		capital: '首都/首府',
		continent: '大洲',
		status: '政治地位',
		ownName: '自用名称',
		about: (name) => `关于${before(name)}`,
		suppliedBy: (source) => `数据由${before(after(source))}提供。`,
		rankOne: '第1名为最高。',
		line: '每项数据下方的线显示它在最低和最高之间的位置。',
		neighbours: (count) => `与${num(count)}个地方接壤`,
		learn: (continent) => `学习${continent}`,
		quiz: (continent) => `开始${continent}测验`,
		notInLesson: '这个地方不在课程中。选择它的一个邻居，或者返回世界地图。',

		standsOut: '突出的数据',
		allFigures: '它的全部数据',
		chooseOne: '选择一项，在地图上查看',
		similar: '最相似的地方',
		byRank: '按双方都有的数据的排名'
	},

	unit: {
		all: (many) => `全部${many}`,
		kind: (kind) => kind,
		// China has two words (a province has a 省会) and Japan has its own.
		capital: (land) => unitSeat(land),
		capitalAndCity: (land) => `${unitSeat(land)}和最大城市`,
		city: '最大城市',
		joined: (order, count) => `${num(count)}个中的${nth(order)}个`,
		languages: '其他语言',
		peak: '最高点',
		height: (peak, metres) => `${peak}，${metres}米`,
		figuresFrom: (who) => `数据来自${before(who)}。`,
		rankOne: (count, many) => `在${num(count)}个${many}中，第1名为最高。`,
		plainMap: '普通地图',
		learn: (many) => `从这里开始学习各${many}`,
		quiz: (many) => `开始各${many}的测验`
	},

	showing: {
		label: '地图显示',
		menu: '地图显示的内容',
		places: '地方',
		tools: '工具'
	},

	legend: {
		scale: '颜色越浅，数据越低。颜色越深，数据越高。',
		less: '更少',
		more: '更多',
		notStarted: '未开始',
		seen: '已看',
		known: '已掌握',
		selected: '已选择'
	},

	figure: {
		share: '分享这张地图',
		anchor: (name) => `相对于面积，${name}的数据最高。它保持原来的大小，其他地方变小。`,
		allFigures: '它的全部数据',
		where: '范围',
		withTerritories: '包括地区',
		inOrder: (count, territories, continent, unit) =>
			`${continent ?? ''}${num(count)}个${territories ? '地方' : '国家'}，按顺序排列 · ${unit}`,
		first: (end) => `${end}的在前`,
		ranges: '每个区间有多少个',
		holders: '拥有最多的地方',
		have: (count, total) => `地图上的${num(total)}个地方中，${num(count)}个有数据。`,
		compare: '与另一项数据比较',
		source: '来源',
		allSources: '全部来源与许可'
	},

	totals: {
		people: {
			name: '人口',
			resize: '按人口改变大小',
			drawn: drawnBy('总人口')
		},
		'city-people': {
			name: '城镇人口',
			resize: '按城镇人口改变大小',
			drawn: drawnBy('城镇总人口')
		},
		'forest-area': {
			name: '森林',
			resize: '按森林改变大小',
			drawn: drawnBy('森林总面积')
		},
		'farmland-area': {
			name: '农业用地',
			resize: '按农业用地改变大小',
			drawn: drawnBy('农业用地总面积')
		},
		'protected-area': {
			name: '受保护土地',
			resize: '按受保护土地改变大小',
			drawn: drawnBy('受保护土地总面积')
		},
		earnings: {
			name: 'GDP 总量',
			resize: '按 GDP 总量改变大小',
			drawn: drawnBy('全世界一年内生产的全部东西的价值')
		},
		'co2-total': {
			name: 'CO₂ 排放量',
			resize: '按 CO₂ 排放量改变大小',
			drawn: drawnBy(' CO₂ 总排放量')
		},
		'fish-catch': {
			name: '水产品',
			resize: '按水产品改变大小',
			drawn: drawnBy('捕捞和养殖的水产品总量')
		},
		'coffee-crop': {
			name: '咖啡',
			resize: '按咖啡改变大小',
			drawn: drawnBy('咖啡总产量')
		},
		'cocoa-crop': {
			name: '可可',
			resize: '按可可改变大小',
			drawn: drawnBy('可可总产量')
		},
		'rice-crop': {
			name: '稻谷',
			resize: '按稻谷改变大小',
			drawn: drawnBy('稻谷总产量')
		},
		'wheat-crop': {
			name: '小麦',
			resize: '按小麦改变大小',
			drawn: drawnBy('小麦总产量')
		},
		'banana-crop': {
			name: '香蕉',
			resize: '按香蕉改变大小',
			drawn: drawnBy('香蕉总产量')
		},
		'sugar-cane-crop': {
			name: '甘蔗',
			resize: '按甘蔗改变大小',
			drawn: drawnBy('甘蔗总产量')
		},
		'palm-oil-crop': {
			name: '棕榈油',
			resize: '按棕榈油改变大小',
			drawn: drawnBy('棕榈油总产量')
		}
	},

	compare: {
		heading: '比较两项数据',
		intro:
			'每个国家是一个点。从左到右选择一项数据，从下到上选择一项数据。然后看看，一项数据更高的国家，另一项数据是不是也更高。',
		up: '从下到上',
		across: '从左到右',
		swap: '交换两项数据',
		chart: (up, across, pattern) => `${after(up)}与${before(after(across))}的比较。${pattern}`,
		highlight: '高亮显示一个大洲',
		shows: (count, continent) => `${continent ?? ''}${num(count)}个国家显示的规律`,
		caution: '这是规律，不是原因。其他因素可能同时改变这两项数据。',

		tooFew: '两项数据都有的地方太少，看不出规律。',
		same: '在所有这些地方，其中一项数据都相同，所以没有规律。',
		little: '一项数据更高，几乎不能说明另一项数据的高低。',
		more: (often) =>
			`一项数据更高的地方，另一项数据${often === 3 ? '几乎总是' : often === 2 ? '通常' : '多半'}也更高。`,
		less: (often) =>
			`一项数据更高的地方，另一项数据${often === 3 ? '几乎总是' : often === 2 ? '通常' : '多半'}更低。`,

		linesBoth: (times) => `在两个方向上，每条线都是前一条线的${num(times)}倍。`,
		linesAcross: (times) => `从左到右，每条线都是前一条线的${num(times)}倍。`,
		linesUp: (times) => `从下到上，每条线都是前一条线的${num(times)}倍。`,
		hidden: (count) => `${num(count)}个国家有一项数据为0，所以没有显示。`,
		sentences: (sentences) => sentences.join('')
	},

	trueSize: {
		heading: '它的真实大小是多少？',
		intro:
			'这张地图使用墨卡托投影。这种投影使小区域的形状保持正确。但是，陆地离赤道越远，地图对它的拉伸就越大。在纬度60°，地图把陆地画成真实大小的4倍。选择一个国家。然后把它向北或向南拖动，看看它的大小怎样改变。',
		area: (area) => `它的真实面积是${area}。改变位置不会改变面积。`,
		atHome: (lat, times) => {
			const where = lat === null ? '赤道' : parallel(lat);
			return times === null
				? `在它的真实位置（${where}），地图按真实大小画出它。`
				: `在它的真实位置（${where}），地图把它画成真实大小的${factor(times)}倍。`;
		},
		moved: (lat, times) => {
			const where = lat === null ? '赤道' : parallel(lat);
			return times === null
				? `在${where}，地图按真实大小画出它。`
				: `在${where}，地图把它画成真实大小的${factor(times)}倍。`;
		},
		note: '这是在国家的中部测量的。地图对远处边缘的拉伸更大。',
		toEquator: '移到赤道',
		back: '移回原位',
		orChoose: '或者在地图上选择一个国家。',
		map: '墨卡托投影的世界地图。选择一个国家。',
		piece: (name) => `${name}。把它拖到不同的纬度，或者按方向键移动它。`,
		equator: '赤道'
	},

	projections: {
		heading: '平面地图上的圆形世界',
		intro:
			'要把圆形的世界变成平面，就必须拉伸它的某些部分。每种投影使一些内容保持正确，并改变其他内容。选择每种投影，看看陆地怎样移动。',
		group: '投影',
		keeps: '保持正确：',
		stretches: '拉伸：',
		circles: '大小相等的圆',
		circlesNote: '每个圆覆盖的地面面积相同。在地图拉伸陆地的地方，圆会变大，或者不再是圆形。',
		globe: '地球仪上的世界。拖动地球仪，或者按方向键转动它。',
		flat: '平面地图上的世界',
		kinds: {
			mercator: {
				name: '墨卡托投影',
				short: '用于航海',
				keeps: '它使角度保持正确。所以，小区域保持原来的形状，罗盘方位不变的航线是一条直线。',
				stretches:
					'它拉伸离赤道远的陆地，越靠近两极，拉伸越大。它无法显示两极。格陵兰看起来和非洲一样大，但是非洲的面积是格陵兰的14倍。'
			},
			'equal-earth': {
				name: '等积地球投影',
				short: '面积全部正确',
				keeps: '它使每个地方的面积保持正确。所以，你可以比较地图上任何部分的大小。',
				stretches: '它改变形状。在地图边缘附近，形状更扁，而且倾斜。'
			},
			'natural-earth': {
				name: '自然地球投影',
				short: '本站的地图',
				keeps:
					'它没有使任何内容保持完全正确。它对每项内容只作很小的改变，所以整个世界看起来几乎正确。',
				stretches: '它拉伸面积和形状，但是程度很小。在两极附近，拉伸更大。'
			},
			globe: {
				name: '地球仪',
				short: '没有拉伸',
				keeps: '它使一切保持正确：面积、形状、距离和方向。真正的地球仪也是这样。',
				stretches:
					'它没有任何拉伸。但是，它一次只显示半个世界，而且你是从侧面看到边缘的。拖动地球仪可以转动它。'
			}
		}
	}
};
