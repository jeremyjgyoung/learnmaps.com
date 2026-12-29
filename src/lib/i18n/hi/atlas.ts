import { list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

/** A position in an order, as a label: "तीसरा सबसे ज़्यादा", "26वाँ". Not before a feminine noun. */
const nth = (n: number) =>
	['पहला', 'दूसरा', 'तीसरा', 'चौथा', 'पाँचवाँ', 'छठा'][n - 1] ?? `${num(n)}वाँ`;

/** The plural of a unit noun before a postposition: "50 राज्यों में". Keyed by `many`. */
const OBLIQUE: Record<string, string> = {
	देश: 'देशों',
	क्षेत्र: 'क्षेत्रों',
	स्थान: 'स्थानों',
	राज्य: 'राज्यों',
	प्रांत: 'प्रांतों',
	'संघीय इकाइयाँ': 'संघीय इकाइयों',
	'प्रांत और क्षेत्र': 'प्रांतों और क्षेत्रों',
	'समुदाय और शहर': 'समुदायों और शहरों',
	'राज्य और केंद्र शासित प्रदेश': 'राज्यों और केंद्र शासित प्रदेशों'
};
const of = (many: string) => OBLIQUE[many] ?? many;

const year = (y: number) => num(y, { useGrouping: false });

const tenths = (n: number) => num(n, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** "60° उत्तर", "30° दक्षिण" */
const parallel = (degrees: number) =>
	`${num(Math.abs(degrees))}° ${degrees > 0 ? 'उत्तर' : 'दक्षिण'}`;

/** How large the Mercator map draws a country, as the end of a sentence. */
const drawnAt = (times: number | null) =>
	times === null
		? 'नक्शा इसे असली आकार में दिखाता है।'
		: `नक्शा इसे असली आकार का ${tenths(times)} गुना दिखाता है।`;

/** What every map of a total says. `what` is the total, before "में": "लोगों". */
const drawn = (what: string) => `नक्शा हर स्थान को उतना बड़ा दिखाता है, जितना ${what} में उसका हिस्सा है।`;

const total = (whole: string) => `सूची के सभी स्थानों का कुल: ${whole}।`;

export const atlas: Messages['atlas'] = {
	common: {
		atlas: 'एटलस',
		inAtlas: (page) => `${page} — एटलस`,
		countries: 'देश',
		riversAndMountains: 'नदियाँ और पर्वत',
		world: 'दुनिया',
		country: 'देश',
		territory: 'क्षेत्र',
		noData: 'कोई डेटा नहीं',
		clear: 'चुना हुआ स्थान हटाएँ',
		selected: (name) => `आपने ${name} को चुना।`,
		sources: 'स्रोत और लाइसेंस',
		twoFigures: 'दो आँकड़े',
		trueSize: 'असली आकार',
		projections: 'प्रक्षेप',
		test: (game) => `अपना ज्ञान परखें: ${game}`,
		mapWait: 'नक्शे का इंतज़ार करें।',
		mapFailed: 'नक्शा लोड नहीं हुआ। पेज फिर से लोड करें।'
	},

	loading: {
		figures: 'आँकड़ों का इंतज़ार करें।',
		figuresFailed: 'आँकड़े लोड नहीं हुए। पेज फिर से लोड करें।',
		description: 'विवरण का इंतज़ार करें।',
		descriptionFailed: 'विवरण लोड नहीं हुआ। पेज फिर से लोड करें।',
		capitals: 'राजधानियों का इंतज़ार करें।',
		capitalsFailed: 'राजधानियाँ लोड नहीं हुईं। पेज फिर से लोड करें।',
		water: 'नदियों और सागरों का इंतज़ार करें।',
		waterFailed: 'नदियाँ और सागर लोड नहीं हुए। पेज फिर से लोड करें।'
	},

	numbers: {
		ordinal: (n) => nth(n),
		percent: (n) => `${n}%`,
		under: (figure) => `${figure} से कम`,
		inYear: (figure, y) => `${year(y)} में ${figure}`,
		withUnit: (figure, unit) => `${figure} ${unit}`,
		ofTotal: (share) => `कुल का ${share}`,
		yearLabel: (y) => year(y),
		yearsLabel: (from, to) => `${year(from)}–${year(to)}`,
		coords: (lat, lon) =>
			`${tenths(Math.abs(lat))}° ${lat >= 0 ? 'उ.' : 'द.'} ${tenths(Math.abs(lon))}° ${lon >= 0 ? 'पू.' : 'प.'}`,
		latitude: (degrees) => parallel(degrees),

		keyUnder: (limit) => `${limit} से कम`,
		keyRange: (from, to) => `${from} से ${to}`,
		keyOver: (limit) => `${limit} या ज़्यादा`,

		rank: (place, count, joint, among) => {
			const group =
				among === 'countries'
					? plural(count, { one: `${num(count)} देश`, other: `${num(count)} देशों` })
					: among === 'places'
						? plural(count, { one: `${num(count)} स्थान`, other: `${num(count)} स्थानों` })
						: num(count);
			return `${group} में ${joint ? 'संयुक्त रैंक' : 'रैंक'} ${num(place)}`;
		},
		standout: (end, place, joint) => {
			const most = end === 'top' ? 'सबसे ज़्यादा' : 'सबसे कम';
			const position = place === 1 ? most : `${nth(place)} ${most}`;
			return joint ? `संयुक्त रूप से ${position}` : position;
		},
		standoutInWorld: (standout, count) => `${num(count)} में ${standout}`,
		standoutInContinent: (standout, count, continent) =>
			`${continent} के ${num(count)} में ${standout}`,
		standoutInRegion: (standout, count, region) => `${region} के ${num(count)} में ${standout}`,
		standoutInLand: (standout, count, land) => `${land} के ${num(count)} में ${standout}`,

		middle: (figure) => `बीच का आँकड़ा ${figure} है।`,
		middleHalves: (figure) => `बीच का आँकड़ा ${figure} है। आधे स्थान इससे ऊपर हैं और आधे इससे नीचे।`,

		onlyHolder: (name, whole) => `सूची में केवल ${name} है। इसका कुल: ${whole}।`,
		holderOne: (name, more, whole) =>
			more
				? `अकेले ${name} का हिस्सा कुल के आधे से ज़्यादा है। ${total(whole)}`
				: `अकेले ${name} का हिस्सा कुल का आधा है। ${total(whole)}`,
		holdersFew: (names, more, whole) =>
			more
				? `${list(names)} का हिस्सा मिलाकर कुल के आधे से ज़्यादा है। ${total(whole)}`
				: `${list(names)} का हिस्सा मिलाकर कुल का आधा है। ${total(whole)}`,
		holdersMany: (count, more, whole) =>
			more
				? `सबसे ज़्यादा आँकड़े वाले ${num(count)} स्थानों का हिस्सा मिलाकर कुल के आधे से ज़्यादा है। ${total(whole)}`
				: `सबसे ज़्यादा आँकड़े वाले ${num(count)} स्थानों का हिस्सा मिलाकर कुल का आधा है। ${total(whole)}`,

		missing: (names) => `${list(names)} का कोई आँकड़ा नहीं है।`,
		noCrop: (count, among) =>
			among === 'countries'
				? plural(count, {
						one: 'बाकी देश में उत्पादन दर्ज नहीं है। नक्शा उसमें रंग नहीं भरता।',
						other: `बाकी ${num(count)} देशों में उत्पादन दर्ज नहीं है। नक्शा उनमें रंग नहीं भरता।`
					})
				: plural(count, {
						one: 'बाकी स्थान में उत्पादन दर्ज नहीं है। नक्शा उसमें रंग नहीं भरता।',
						other: `बाकी ${num(count)} स्थानों में उत्पादन दर्ज नहीं है। नक्शा उनमें रंग नहीं भरता।`
					}),

		yearsOne: (y) => `ये आँकड़े ${year(y)} के हैं।`,
		yearsSpan: (from, to) => `ये आँकड़े ${year(from)} से ${year(to)} तक के हैं।`,
		yearsMostLast: (from, to) =>
			`ये आँकड़े ${year(from)} से ${year(to)} तक के हैं। ज़्यादातर ${year(to)} के हैं।`,
		yearsMostFrom: (from, to, most) =>
			`ये आँकड़े ${year(from)} से ${year(to)} तक के हैं। ज़्यादातर ${year(most)} या उसके बाद के हैं।`,
		cardYear: (y) => `ज़्यादातर आँकड़े ${year(y)} के हैं। किसी और साल के आँकड़े के साथ उसका साल लिखा है।`,
		cardYears: (from, to) =>
			`ज़्यादातर आँकड़े ${year(from)} से ${year(to)} तक के हैं। किसी और साल के आँकड़े के साथ उसका साल लिखा है।`
	},

	compass: {
		north: 'उत्तर',
		northEast: 'उत्तर-पूर्व',
		east: 'पूर्व',
		southEast: 'दक्षिण-पूर्व',
		south: 'दक्षिण',
		southWest: 'दक्षिण-पश्चिम',
		west: 'पश्चिम',
		northWest: 'उत्तर-पश्चिम'
	},

	home: {
		title: 'दुनिया को जानें',
		seen: (seen, count) =>
			`${num(count)} देशों और क्षेत्रों में से ${num(seen)} ${seen === 1 ? 'देखा' : 'देखे'}`,
		heading: 'कोई देश चुनें और उसके बारे में जानें',
		intro: 'यह सीखने के लिए दुनिया का नक्शा है। इसमें हर महाद्वीप का एक पाठ, खेल और आँकड़ों का एटलस है।',
		find: 'खोजें',
		startHere: 'या यहाँ से शुरू करें',
		waterCount: (find, oceans) => `खोजने के लिए ${num(find)} · ${num(oceans)} महासागर`,
		waterHint: 'नक्शे पर कोई नदी, झील, पर्वतमाला, रेगिस्तान या सागर चुनें और उसका नाम देखें।',
		theOceans: 'महासागर'
	},

	find: {
		placeholder: 'देश का नाम टाइप करें',
		show: 'सूची दिखाएँ',
		hide: 'सूची छिपाएँ',
		list: 'स्थान',
		none: 'इस नाम का कोई स्थान नहीं'
	},

	card: {
		share: (name) => `${name} शेयर करें`,
		capital: 'राजधानी',
		continent: 'महाद्वीप',
		coast: 'तट',
		landlocked: 'कोई नहीं। इसके चारों ओर ज़मीन है।',
		status: 'स्थिति',
		ownName: 'इसका अपना नाम',
		about: (name) => `${name} के बारे में`,
		suppliedBy: (source) => `${source} ये आँकड़े उपलब्ध कराता है।`,
		rankOne: 'रैंक 1 सबसे ज़्यादा है।',
		line: 'हर आँकड़े के नीचे की रेखा दिखाती है कि वह सबसे कम और सबसे ज़्यादा आँकड़े के बीच कहाँ है।',
		neighbours: (count) =>
			plural(count, {
				one: `${num(count)} पड़ोसी से सीमा लगती है`,
				other: `${num(count)} पड़ोसियों से सीमा लगती है`
			}),
		noNeighbours: 'कोई ज़मीनी सीमा नहीं',
		learn: (continent) => `${continent} सीखें`,
		quiz: (continent) => `${continent} पर क्विज़ शुरू करें`,
		notInLesson: 'यह स्थान किसी पाठ में नहीं है। इसका कोई पड़ोसी चुनें, या दुनिया के नक्शे पर वापस जाएँ।',

		standsOut: 'इसकी खास बातें',
		allFigures: 'इसके सभी आँकड़े',
		chooseOne: 'नक्शे पर देखने के लिए एक चुनें',
		similar: 'सबसे मिलते-जुलते स्थान',
		byRank: 'रैंक के हिसाब से, उन आँकड़ों में जो दोनों के पास हैं'
	},

	unit: {
		all: (many) => `सभी ${many}`,
		kind: (kind) => kind,
		capital: () => 'राजधानी',
		capitalAndCity: 'राजधानी और सबसे बड़ा शहर',
		city: 'सबसे बड़ा शहर',
		joined: (order, count) => `${num(count)} में नंबर ${num(order)}`,
		languages: 'अन्य भाषाएँ',
		peak: 'सबसे ऊँचा बिंदु',
		height: (peak, metres) => `${peak}, ${metres} मी`,
		figuresFrom: (who) => `ये आँकड़े ${who} के हैं।`,
		rankOne: (count, many) => `${num(count)} ${of(many)} में रैंक 1 सबसे ज़्यादा है।`,
		plainMap: 'सादा नक्शा',
		learn: (many) => `यहाँ से ${many} सीखें`,
		quiz: (many) => `${of(many)} पर क्विज़ शुरू करें`
	},

	showing: {
		label: 'नक्शा दिखाता है',
		menu: 'नक्शा क्या दिखाता है',
		places: 'स्थान',
		tools: 'टूल'
	},

	legend: {
		scale: 'हल्का रंग कम दिखाता है। गहरा रंग ज़्यादा दिखाता है।',
		less: 'कम',
		more: 'ज़्यादा',
		notStarted: 'शुरू नहीं किया',
		seen: 'देखा',
		known: 'याद है',
		selected: 'चुना हुआ'
	},

	figure: {
		share: 'यह नक्शा शेयर करें',
		anchor: (name) =>
			`क्षेत्रफल के हिसाब से ${name} का आँकड़ा सबसे ज़्यादा है। ${name} का आकार वही रहता है, और बाकी स्थान छोटे हो जाते हैं।`,
		allFigures: 'इसके सभी आँकड़े',
		where: 'कहाँ',
		withTerritories: 'क्षेत्रों सहित',
		inOrder: (count, territories, continent, unit) => {
			const places = `${num(count)} ${territories ? 'स्थान' : 'देश'}`;
			return continent === null
				? `${places} क्रम में · ${unit}`
				: `${continent} के ${places} क्रम में · ${unit}`;
		},
		first: (end) => `${end} पहले`,
		ranges: 'हर श्रेणी में कितने स्थान हैं',
		holders: 'सबसे ज़्यादा आँकड़े वाले स्थान',
		have: (count, all) =>
			plural(count, {
				one: `नक्शे के ${num(all)} में से ${num(count)} स्थान का आँकड़ा है।`,
				other: `नक्शे के ${num(all)} में से ${num(count)} स्थानों का आँकड़ा है।`
			}),
		compare: 'दूसरे आँकड़े से तुलना करें',
		source: 'स्रोत',
		allSources: 'सभी स्रोत और लाइसेंस'
	},

	totals: {
		people: {
			name: 'लोग',
			resize: 'लोगों के हिसाब से आकार बदलें',
			drawn: drawn('लोगों')
		},
		'city-people': {
			name: 'शहरों के लोग',
			resize: 'शहरों के लोगों के हिसाब से आकार बदलें',
			drawn: drawn('शहरों में रहने वाले लोगों')
		},
		'forest-area': {
			name: 'वन',
			resize: 'वन के हिसाब से आकार बदलें',
			drawn: drawn('वन')
		},
		'farmland-area': {
			name: 'खेती की ज़मीन',
			resize: 'खेती की ज़मीन के हिसाब से आकार बदलें',
			drawn: drawn('खेती की ज़मीन')
		},
		'protected-area': {
			name: 'संरक्षित ज़मीन',
			resize: 'संरक्षित ज़मीन के हिसाब से आकार बदलें',
			drawn: drawn('संरक्षित ज़मीन')
		},
		earnings: {
			name: 'कुल उत्पादन',
			resize: 'कुल उत्पादन के हिसाब से आकार बदलें',
			drawn: drawn('दुनिया में एक साल में बनी सभी चीज़ों के मूल्य')
		},
		'co2-total': {
			name: 'छोड़ी गई CO₂',
			resize: 'छोड़ी गई CO₂ के हिसाब से आकार बदलें',
			drawn: drawn('छोड़ी गई CO₂')
		},
		'fish-catch': {
			name: 'मछली और समुद्री भोजन',
			resize: 'मछली और समुद्री भोजन के हिसाब से आकार बदलें',
			drawn: drawn('पकड़ी और पाली गई मछली')
		},
		'coffee-crop': {
			name: 'कॉफ़ी',
			resize: 'कॉफ़ी के हिसाब से आकार बदलें',
			drawn: drawn('उगाई गई कॉफ़ी')
		},
		'cocoa-crop': {
			name: 'कोको',
			resize: 'कोको के हिसाब से आकार बदलें',
			drawn: drawn('उगाए गए कोको')
		},
		'rice-crop': {
			name: 'चावल',
			resize: 'चावल के हिसाब से आकार बदलें',
			drawn: drawn('उगाए गए चावल')
		},
		'wheat-crop': {
			name: 'गेहूँ',
			resize: 'गेहूँ के हिसाब से आकार बदलें',
			drawn: drawn('उगाए गए गेहूँ')
		},
		'banana-crop': {
			name: 'केले',
			resize: 'केलों के हिसाब से आकार बदलें',
			drawn: drawn('उगाए गए केलों')
		},
		'sugar-cane-crop': {
			name: 'गन्ना',
			resize: 'गन्ने के हिसाब से आकार बदलें',
			drawn: drawn('उगाए गए गन्ने')
		},
		'palm-oil-crop': {
			name: 'पाम तेल',
			resize: 'पाम तेल के हिसाब से आकार बदलें',
			drawn: drawn('बनाए गए पाम तेल')
		}
	},

	compare: {
		heading: 'दो आँकड़ों की तुलना करें',
		intro:
			'हर देश एक बिंदु है। एक आँकड़ा बाएँ से दाएँ के लिए चुनें और एक आँकड़ा नीचे से ऊपर के लिए। फिर देखें कि जिन देशों का एक आँकड़ा ज़्यादा है, क्या उनका दूसरा आँकड़ा भी ज़्यादा है।',
		up: 'नीचे से ऊपर',
		across: 'बाएँ से दाएँ',
		swap: 'दोनों आँकड़े आपस में बदलें',
		chart: (up, across, pattern) => `तुलना: ${up} और ${across}। ${pattern}`,
		highlight: 'महाद्वीप को चिह्नित करें',
		shows: (count, continent) => {
			const where = continent === null ? '' : `${continent} के `;
			return plural(count, {
				one: `${where}${num(count)} देश में क्या दिखता है`,
				other: `${where}${num(count)} देशों में क्या दिखता है`
			});
		},
		caution: 'यह एक पैटर्न है, कारण नहीं। कोई और चीज़ दोनों आँकड़ों को बदल सकती है।',

		tooFew: 'बहुत कम स्थानों के दोनों आँकड़े मौजूद हैं, इसलिए कोई पैटर्न नहीं दिखता।',
		same: 'इन सभी स्थानों में एक आँकड़ा बराबर है, इसलिए कोई पैटर्न नहीं है।',
		little: 'एक आँकड़ा ज़्यादा होने से दूसरे के बारे में कम पता चलता है।',
		more: (often) =>
			often === 3
				? 'जिन स्थानों का एक आँकड़ा ज़्यादा है, उनका दूसरा आँकड़ा भी लगभग हमेशा ज़्यादा होता है।'
				: often === 2
					? 'जिन स्थानों का एक आँकड़ा ज़्यादा है, उनका दूसरा आँकड़ा भी आम तौर पर ज़्यादा होता है।'
					: 'जिन स्थानों का एक आँकड़ा ज़्यादा है, उनमें से आधे से ज़्यादा का दूसरा आँकड़ा भी ज़्यादा होता है।',
		less: (often) =>
			often === 3
				? 'जिन स्थानों का एक आँकड़ा ज़्यादा है, उनका दूसरा आँकड़ा लगभग हमेशा कम होता है।'
				: often === 2
					? 'जिन स्थानों का एक आँकड़ा ज़्यादा है, उनका दूसरा आँकड़ा आम तौर पर कम होता है।'
					: 'जिन स्थानों का एक आँकड़ा ज़्यादा है, उनमें से आधे से ज़्यादा का दूसरा आँकड़ा कम होता है।',

		linesBoth: (times) =>
			`दोनों दिशाओं में, हर रेखा का मान पिछली रेखा का ${times === 100 ? 'सौ' : 'दस'} गुना है।`,
		linesAcross: (times) =>
			`बाएँ से दाएँ, हर रेखा का मान पिछली रेखा का ${times === 100 ? 'सौ' : 'दस'} गुना है।`,
		linesUp: (times) =>
			`नीचे से ऊपर, हर रेखा का मान पिछली रेखा का ${times === 100 ? 'सौ' : 'दस'} गुना है।`,
		hidden: (count) =>
			plural(count, {
				one: `${num(count)} देश नहीं दिखाया गया है, क्योंकि उसका एक आँकड़ा शून्य है।`,
				other: `${num(count)} देश नहीं दिखाए गए हैं, क्योंकि उनका एक आँकड़ा शून्य है।`
			}),
		sentences: (sentences) => sentences.join(' ')
	},

	trueSize: {
		heading: 'इसका असली आकार क्या है?',
		intro:
			'यह नक्शा मर्केटर प्रक्षेप का है। यह प्रक्षेप छोटे इलाकों की आकृति सही रखता है। लेकिन ज़मीन भूमध्य रेखा से जितनी दूर होती है, यह उसे उतना ही ज़्यादा फैलाता है। 60° पर यह ज़मीन को उसके असली आकार का 4 गुना दिखाता है। कोई देश चुनें। फिर उसे उत्तर या दक्षिण की ओर खींचें और उसका आकार बदलता हुआ देखें।',
		area: (area) => `इसका असली क्षेत्रफल ${area} है। नई जगह पर भी यह नहीं बदलता।`,
		atHome: (lat, times) =>
			lat === null
				? `इसकी असली जगह भूमध्य रेखा पर है। वहाँ ${drawnAt(times)}`
				: `इसकी असली जगह ${parallel(lat)} पर है। वहाँ ${drawnAt(times)}`,
		moved: (lat, times) =>
			lat === null ? `भूमध्य रेखा पर ${drawnAt(times)}` : `${parallel(lat)} पर ${drawnAt(times)}`,
		note: 'यह माप देश के बीच के हिस्से का है। नक्शा उसके दूर के किनारों को ज़्यादा फैलाता है।',
		toEquator: 'भूमध्य रेखा पर ले जाएँ',
		back: 'वापस ले जाएँ',
		orChoose: 'या नक्शे पर कोई देश चुनें।',
		map: 'मर्केटर प्रक्षेप में दुनिया का नक्शा। कोई देश चुनें।',
		piece: (name) => `${name}। इसे किसी और अक्षांश पर खींचें, या इसे हिलाने के लिए तीर वाली कुंजियाँ दबाएँ।`,
		equator: 'भूमध्य रेखा'
	},

	projections: {
		heading: 'समतल नक्शे पर गोल दुनिया',
		intro:
			'गोल दुनिया के किसी हिस्से को फैलाए बिना उसे समतल नहीं बनाया जा सकता। हर प्रक्षेप कुछ चीज़ें सही रखता है और बाकी चीज़ें बदल देता है। हर प्रक्षेप को चुनें और ज़मीन को बदलते हुए देखें।',
		group: 'प्रक्षेप',
		keeps: 'क्या सही रखता है:',
		stretches: 'क्या फैलाता है:',
		circles: 'बराबर आकार के वृत्त',
		circlesNote:
			'हर वृत्त ज़मीन के बराबर क्षेत्रफल पर है। जहाँ नक्शा ज़मीन को फैलाता है, वहाँ वृत्त बड़े हो जाते हैं या गोल नहीं रहते।',
		globe: 'ग्लोब पर दुनिया। ग्लोब को घुमाने के लिए उसे खींचें या तीर वाली कुंजियाँ दबाएँ।',
		flat: 'समतल नक्शे पर दुनिया',
		kinds: {
			mercator: {
				name: 'मर्केटर',
				short: 'जहाज़ चलाने के लिए',
				keeps:
					'यह कोण सही रखता है। इसलिए छोटे इलाकों की आकृति वही रहती है, और कंपास की एक ही दिशा में चलने का रास्ता सीधी रेखा होता है।',
				stretches:
					'यह भूमध्य रेखा से दूर की ज़मीन को फैलाता है, और ध्रुवों के पास की ज़मीन को और ज़्यादा फैलाता है। यह ध्रुवों को नहीं दिखा सकता। ग्रीनलैंड अफ़्रीका जितना बड़ा दिखता है, लेकिन अफ़्रीका उससे 14 गुना बड़ा है।'
			},
			'equal-earth': {
				name: 'इक्वल अर्थ',
				short: 'सभी क्षेत्रफल सही हैं',
				keeps: 'यह हर स्थान का क्षेत्रफल सही रखता है। इसलिए आप नक्शे के हर हिस्से में आकारों की तुलना कर सकते हैं।',
				stretches: 'यह आकृतियाँ बदल देता है। नक्शे के किनारों के पास आकृतियाँ ज़्यादा चपटी और तिरछी होती हैं।'
			},
			'natural-earth': {
				name: 'नैचुरल अर्थ',
				short: 'इस साइट का नक्शा',
				keeps:
					'यह किसी भी चीज़ को पूरी तरह सही नहीं रखता। यह हर चीज़ को थोड़ा-थोड़ा बदलता है, ताकि पूरी दुनिया लगभग सही दिखे।',
				stretches:
					'यह क्षेत्रफल और आकृतियों को फैलाता है, लेकिन केवल थोड़ा-सा। ध्रुवों के पास यह उन्हें ज़्यादा फैलाता है।'
			},
			globe: {
				name: 'ग्लोब',
				short: 'कुछ नहीं फैलाता',
				keeps: 'यह सब कुछ सही रखता है: क्षेत्रफल, आकृतियाँ, दूरियाँ और दिशाएँ। असली ग्लोब भी ऐसा ही करता है।',
				stretches:
					'यह कुछ नहीं फैलाता। लेकिन यह एक बार में केवल आधी दुनिया दिखाता है, और किनारे तिरछे दिखते हैं। ग्लोब को घुमाने के लिए उसे खींचें।'
			}
		}
	}
};
