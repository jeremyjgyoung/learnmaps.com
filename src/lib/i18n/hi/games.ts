import { list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

type Games = Messages['games'];

/** A level in a line of small text: "यूरोप, आसान". */
const levelInLine = {
	easy: 'आसान',
	medium: 'मध्यम',
	hard: 'कठिन',
	all: 'सभी स्तर'
};

/** A position in an order, as a label: "तीसरा सबसे ज़्यादा", "26वाँ". Not before a feminine noun. */
const nth = (n: number) =>
	['पहला', 'दूसरा', 'तीसरा', 'चौथा', 'पाँचवाँ', 'छठा'][n - 1] ?? `${num(n)}वाँ`;

const common: Games['common'] = {
	quit: 'छोड़ें',
	changeGame: 'खेल बदलें',
	preparing: 'थोड़ा इंतज़ार करें। साइट आज का खेल तैयार कर रही है।',
	showAnswer: 'जवाब दिखाएँ',
	answerIs: (name) => `जवाब ${name} है।`,

	howHard: 'कितना कठिन',
	levels: { easy: 'आसान', medium: 'मध्यम', hard: 'कठिन', all: 'सभी' },
	placesOfLevel: {
		easy: 'सबसे बड़े और सबसे जाने-माने देश',
		medium: 'मध्यम आकार के देश',
		hard: 'छोटे देश',
		all: 'सभी स्थान'
	},

	whichFigures: 'कौन-से आँकड़े',
	allFigures: (count) => `सभी ${num(count)}`,
	allFiguresDetail: 'सभी समूहों के आँकड़े',
	groupExamples: (names) => `उदाहरण के लिए: ${list(names)}`,

	title: (where, level) => `${where}, ${levelInLine[level]}`,
	done: (game, title) => `${game} · ${title} · पूरा`,
	doneBare: (game) => `${game} · पूरा`,

	progress: {
		pair: (n, total, title) => `${num(total)} में से जोड़ी ${num(n)} · ${title}`,
		map: (n, total, where) => `${num(total)} में से नक्शा ${num(n)} · ${where}`,
		place: (n, total, title) => `${num(total)} में से स्थान ${num(n)} · ${title}`,
		route: (n, total, title) => `${num(total)} में से रास्ता ${num(n)} · ${title}`,
		set: (n, total, title) => `${num(total)} में से सेट ${num(n)} · ${title}`
	},

	start: {
		pairs: (n) => plural(n, { one: `शुरू करें: ${num(n)} जोड़ी`, other: `शुरू करें: ${num(n)} जोड़ियाँ` }),
		maps: (n) => plural(n, { one: `शुरू करें: ${num(n)} नक्शा`, other: `शुरू करें: ${num(n)} नक्शे` }),
		places: (n) => `शुरू करें: ${num(n)} स्थान`,
		routes: (n) => plural(n, { one: `शुरू करें: ${num(n)} रास्ता`, other: `शुरू करें: ${num(n)} रास्ते` }),
		sets: (n) => `शुरू करें: ${num(n)} सेट`
	},
	noPlaces: 'इन विकल्पों में कोई स्थान नहीं है',

	howMany: {
		pairs: 'कितनी जोड़ियाँ',
		maps: 'कितने नक्शे',
		places: 'कितने स्थान',
		routes: 'कितने रास्ते'
	},

	summary: (places, level) => `${places} · ${levelInLine[level]}`,

	guessesLeft: (n) =>
		plural(n, {
			one: `आपके पास ${num(n)} और अनुमान है।`,
			other: `आपके पास ${num(n)} और अनुमान हैं।`
		}),
	lastGuess: 'यह आपका आखिरी अनुमान है।'
};

const higher: Games['higher'] = {
	about: 'खेल 2 स्थान और 1 आँकड़ा दिखाता है, उदाहरण के लिए जनसंख्या या वन। ज़्यादा आँकड़े वाला स्थान चुनें।',
	gaps: { easy: 'बड़ा अंतर', medium: 'कम अंतर', hard: 'बहुत कम अंतर' },
	figureNote: (name, about) => `${name}। ${about}`,
	correct: (more, less) => `सही। ${more.name}: ${more.figure}। ${less.name}: ${less.figure}।`,
	notCorrect: (more, less) =>
		`सही नहीं। ${more.name}: ${more.figure}। ${less.name}: ${less.figure}।`,
	summaryAll: (places, count, level) => `${places} · सभी ${num(count)} आँकड़े · ${levelInLine[level]}`,
	summaryGroup: (places, group, level) => `${places} · आँकड़े: ${group} · ${levelInLine[level]}`
};

const whichFigure: Games['whichFigure'] = {
	about:
		'नक्शे के रंग 1 आँकड़ा दिखाते हैं, उदाहरण के लिए बारिश या मध्यिका आयु। नक्शा आँकड़े का नाम नहीं बताता। 4 नामों में से वह आँकड़ा चुनें। हर नक्शा दुनिया या 1 महाद्वीप दिखाता है।',
	ask: 'यह नक्शा क्या दिखाता है?',
	darker: 'ज़्यादा गहरा रंग ज़्यादा आँकड़ा दिखाता है।',
	correct: (name, about) => `सही। नक्शा यह दिखाता है: ${name}। ${about}`,
	notCorrect: (name) => `सही नहीं। नक्शा यह नहीं दिखाता: ${name}।`,
	summaryAll: (count) => `सभी ${num(count)} आँकड़े · दुनिया और हर महाद्वीप`,
	summaryGroup: (group) => `आँकड़े: ${group} · दुनिया और हर महाद्वीप`
};

const answerIsTo = {
	north: 'जवाब उत्तर की ओर है।',
	'north-east': 'जवाब उत्तर-पूर्व की ओर है।',
	east: 'जवाब पूर्व की ओर है।',
	'south-east': 'जवाब दक्षिण-पूर्व की ओर है।',
	south: 'जवाब दक्षिण की ओर है।',
	'south-west': 'जवाब दक्षिण-पश्चिम की ओर है।',
	west: 'जवाब पश्चिम की ओर है।',
	'north-west': 'जवाब उत्तर-पश्चिम की ओर है।'
};

const hot: Games['hot'] = {
	about: (guesses) =>
		`खेल 1 स्थान छिपाता है। किसी स्थान का अनुमान लगाएँ। अगर अनुमान सही नहीं है, तो खेल जवाब से उसकी दूरी और जवाब की दिशा बताता है। नक्शे पर अनुमान का रंग दूरी दिखाता है। आपके पास ${num(guesses)} अनुमान हैं।`,
	ask: 'छिपा हुआ स्थान खोजें।',
	foundFirst: (name) => `सही। जवाब ${name} है। आपने इसे पहली कोशिश में खोजा।`,
	found: (name, guesses) =>
		plural(guesses, {
			one: `सही। जवाब ${name} है। आपने इसे ${num(guesses)} अनुमान में खोजा।`,
			other: `सही। जवाब ${name} है। आपने इसे ${num(guesses)} अनुमानों में खोजा।`
		}),
	answerIsTo,
	clueAway: (name, km, direction) =>
		`${name} जवाब से ${num(km)} किमी दूर है। ${answerIsTo[direction]}`,
	clueNeighbour: (name, direction) => `${name} जवाब का पड़ोसी है। ${answerIsTo[direction]}`,
	guesses: 'आपके अनुमान',
	tileAway: (km, direction) => `यह जवाब से ${num(km)} किमी दूर है। ${answerIsTo[direction]}`,
	tileNeighbour: (direction) => `यह जवाब का पड़ोसी है। ${answerIsTo[direction]}`,
	keyTitle: 'जवाब से दूरी',
	over: (km) => `${num(km)} किमी से ज़्यादा`,
	between: (from, to) => `${num(from)} से ${num(to)} किमी`,
	under: (km) => `${num(km)} किमी से कम`,
	mapAway: (km) => `${num(km)} किमी`,
	mapNeighbour: 'जवाब का पड़ोसी'
};

const routesInLine = {
	short: 'छोटे रास्ते',
	medium: 'मध्यम रास्ते',
	long: 'लंबे रास्ते'
};

const route: Games['route'] = {
	about:
		'खेल 2 देश देता है, जिनके बीच कोई साझा सीमा नहीं है। उनके बीच के देशों के नाम बताएँ। हर देश अगले देश का पड़ोसी होना चाहिए। जितने कम देश हो सकें, उतने इस्तेमाल करें। देशों के नाम किसी भी क्रम में बताए जा सकते हैं।',
	howFar: 'कितनी दूर',
	lengths: { short: 'छोटा', medium: 'मध्यम', long: 'लंबा' },
	between: (fewest, most) => `2 सिरों के बीच ${num(fewest)} से ${num(most)} देश`,
	title: (where, length) => `${where}, ${routesInLine[length]}`,
	summary: (places, length) => `${places} · ${routesInLine[length]}`,
	ends: (from, to) => `${from} से ${to} तक`,
	instruction: (least) =>
		plural(least, {
			one: `उनके बीच के देशों के नाम बताएँ। हर देश अगले देश का पड़ोसी होना चाहिए। सबसे छोटा रास्ता ${num(least)} देश से होकर जाता है।`,
			other: `उनके बीच के देशों के नाम बताएँ। हर देश अगले देश का पड़ोसी होना चाहिए। सबसे छोटा रास्ता ${num(least)} देशों से होकर जाता है।`
		}),
	given: 'आपके जवाब के देश',
	showRoute: 'एक रास्ता दिखाएँ',
	joinedShortest: (names) => `सही। रास्ता यह है: ${list(names)}। कोई रास्ता इससे छोटा नहीं है।`,
	joinedLonger: (names, least) =>
		plural(least, {
			one: `रास्ता पूरा है: ${list(names)}। केवल ${num(least)} देश ज़रूरी है।`,
			other: `रास्ता पूरा है: ${list(names)}। केवल ${num(least)} देश ज़रूरी हैं।`
		}),
	connected: (name) => `${name} रास्ते से जुड़ा है।`,
	notConnected: (name) => `${name} अभी रास्ते से जुड़ा नहीं है।`,
	oneRoute: (names) => `एक संभव रास्ता: ${list(names)}।`,
	askedForRoute: 'आपने रास्ता माँगा।',
	notNecessary: (names) => `ज़रूरी नहीं: ${list(names)}।`,
	longer: 'आपका रास्ता सबसे छोटे रास्ते से लंबा था।',
	keyTitle: 'रास्ता',
	keyNotConnected: 'जुड़ा नहीं',
	keyConnected: 'जुड़ा हुआ',
	keyEnds: 'शुरुआत और अंत'
};

const sortByInLine = { area: 'क्षेत्रफल के क्रम में', population: 'जनसंख्या के क्रम में' };

const sort: Games['sort'] = {
	about: (count) =>
		`खेल ${num(count)} रूपरेखाएँ दिखाता है। हर रूपरेखा अपने फ़्रेम को भरती है। सबसे छोटे स्थान से सबसे बड़े स्थान तक, रूपरेखाओं को क्रम में चुनें। फिर क्रम जाँचें।`,
	sortBy: 'किसके क्रम में',
	by: {
		area: {
			name: 'क्षेत्रफल',
			detail: 'हर स्थान का क्षेत्रफल',
			ask: 'सबसे कम क्षेत्रफल से सबसे ज़्यादा क्षेत्रफल तक'
		},
		population: {
			name: 'जनसंख्या',
			detail: 'हर स्थान पर लोगों की संख्या',
			ask: 'सबसे कम लोगों से सबसे ज़्यादा लोगों तक'
		}
	},
	howManySets: (count) => `${num(count)} स्थानों के कितने सेट`,
	title: (where, by) => `${where}, ${sortByInLine[by]}`,
	summary: (places, by) => `${places} · ${sortByInLine[by]}`,
	instruction: (count) =>
		`${num(count)} स्थानों को क्रम में चुनें। हर रूपरेखा अपने फ़्रेम को भरती है। रूपरेखा का आकार स्थान का आकार नहीं दिखाता।`,
	outlineOf: (name) => `${name} की रूपरेखा`,
	position: (n) => `नंबर ${num(n)}`,
	choose: 'यह स्थान चुनें',
	toChoose: (n) => `${num(n)} और स्थान चुनें`,
	check: 'क्रम जाँचें',
	allCorrect: (count) => `सही। सभी ${num(count)} सही क्रम में हैं।`,
	wrongPositions: (n) =>
		plural(n, {
			one: `सही नहीं। ${num(n)} अपनी सही जगह पर नहीं है।`,
			other: `सही नहीं। ${num(n)} अपनी सही जगह पर नहीं हैं।`
		}),
	correctOrder: 'सही क्रम',
	rank: (n, name) => `${num(n)}. ${name}`,
	figurePutAt: (figure, n) => `${figure}। आपने इसे नंबर ${num(n)} पर रखा।`,
	places: (names) => list(names),
	missed: (names) => `अपनी सही जगह पर नहीं: ${list(names)}।`
};

/** The same sentences as `atlas.totals`: keep the two the same. */
const drawn: Games['resized']['drawn'] = {
	people: 'नक्शा हर स्थान को उतना बड़ा दिखाता है, जितना लोगों में उसका हिस्सा है।',
	'city-people': 'नक्शा हर स्थान को उतना बड़ा दिखाता है, जितना शहरों में रहने वाले लोगों में उसका हिस्सा है।',
	'forest-area': 'नक्शा हर स्थान को उतना बड़ा दिखाता है, जितना वन में उसका हिस्सा है।',
	'farmland-area': 'नक्शा हर स्थान को उतना बड़ा दिखाता है, जितना खेती की ज़मीन में उसका हिस्सा है।',
	'protected-area': 'नक्शा हर स्थान को उतना बड़ा दिखाता है, जितना संरक्षित ज़मीन में उसका हिस्सा है।',
	earnings:
		'नक्शा हर स्थान को उतना बड़ा दिखाता है, जितना दुनिया में एक साल में बनी सभी चीज़ों के मूल्य में उसका हिस्सा है।',
	'co2-total': 'नक्शा हर स्थान को उतना बड़ा दिखाता है, जितना छोड़ी गई CO₂ में उसका हिस्सा है।',
	'fish-catch': 'नक्शा हर स्थान को उतना बड़ा दिखाता है, जितना पकड़ी और पाली गई मछली में उसका हिस्सा है।',
	'coffee-crop': 'नक्शा हर स्थान को उतना बड़ा दिखाता है, जितना उगाई गई कॉफ़ी में उसका हिस्सा है।',
	'cocoa-crop': 'नक्शा हर स्थान को उतना बड़ा दिखाता है, जितना उगाए गए कोको में उसका हिस्सा है।',
	'rice-crop': 'नक्शा हर स्थान को उतना बड़ा दिखाता है, जितना उगाए गए चावल में उसका हिस्सा है।',
	'wheat-crop': 'नक्शा हर स्थान को उतना बड़ा दिखाता है, जितना उगाए गए गेहूँ में उसका हिस्सा है।',
	'banana-crop': 'नक्शा हर स्थान को उतना बड़ा दिखाता है, जितना उगाए गए केलों में उसका हिस्सा है।',
	'sugar-cane-crop': 'नक्शा हर स्थान को उतना बड़ा दिखाता है, जितना उगाए गए गन्ने में उसका हिस्सा है।',
	'palm-oil-crop': 'नक्शा हर स्थान को उतना बड़ा दिखाता है, जितना बनाए गए पाम तेल में उसका हिस्सा है।'
};

const resized: Games['resized'] = {
	about:
		'नक्शा हर देश को उतना बड़ा दिखाता है, जितना किसी कुल मात्रा में उसका हिस्सा है, उदाहरण के लिए लोग, वन या खेती की ज़मीन। जिस देश का हिस्सा उसके क्षेत्रफल के हिसाब से बड़ा है, वह बड़ा रहता है। जिस देश का हिस्सा छोटा है, वह छोटा हो जाता है। 4 नामों में से वह कुल मात्रा चुनें।',
	ask: 'इस नक्शे पर आकार क्या दिखाते हैं?',
	note: 'नक्शा हर देश को तब तक छोटा करता है, जब तक उसका क्षेत्रफल किसी कुल मात्रा में उसके हिस्से के बराबर न हो जाए।',
	drawn,
	correct: (total) => `सही। ${drawn[total]}`,
	correctKept: (total, kept) => `सही। ${drawn[total]} ${kept} का आकार वही रहता है।`,
	notCorrect: (name) => `सही नहीं। आकार यह नहीं दिखाते: ${name}।`,
	summary: (maps) =>
		plural(maps, {
			one: `${num(maps)} नक्शा · दुनिया और हर महाद्वीप`,
			other: `${num(maps)} नक्शे · दुनिया और हर महाद्वीप`
		})
};

/** The letter after a latitude or a longitude. */
const side = { N: 'उ.', S: 'द.', E: 'पू.', W: 'प.' };

const north: Games['north'] = {
	about:
		'खेल 2 राजधानियाँ और 1 दिशा दिखाता है। वह राजधानी चुनें जो उस दिशा में ज़्यादा आगे है। आपके जवाब के बाद नक्शा दोनों राजधानियाँ दिखाता है। पूर्व और पश्चिम के लिए दोनों राजधानियाँ हमेशा एक ही महाद्वीप में होती हैं।',
	gaps: { easy: 'बड़ा अंतर', medium: 'कम अंतर', hard: 'कुछ डिग्री का अंतर' },
	ask: {
		north: 'कौन-सी राजधानी ज़्यादा उत्तर में है?',
		south: 'कौन-सी राजधानी ज़्यादा दक्षिण में है?',
		east: 'कौन-सी राजधानी ज़्यादा पूर्व में है?',
		west: 'कौन-सी राजधानी ज़्यादा पश्चिम में है?'
	},
	capitalOf: (capital, country) => `${capital}, ${country}`,
	degrees: (value, letter) =>
		`${num(value, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}° ${side[letter]}`,
	correct: (answer, other) =>
		`सही। ${answer.capital} ${answer.degrees} पर है। ${other.capital} ${other.degrees} पर है।`,
	notCorrect: (answer, other) =>
		`सही नहीं। ${answer.capital} ${answer.degrees} पर है। ${other.capital} ${other.degrees} पर है।`,
	pointLabel: (capital, degrees) => `${capital} ${degrees}`
};

const mystery: Games['mystery'] = {
	about:
		'खेल एक-एक करके सुराग देता है और उनसे एक स्थान का वर्णन करता है। सुराग उसका आकार, उसके सबसे असामान्य आँकड़े, उसका महाद्वीप, उसके पड़ोसी और फिर उसकी राजधानी बताते हैं। जितने कम सुरागों से हो सके, स्थान खोजें। अगर अनुमान सही नहीं है, तो अगला सुराग दिखता है।',
	ask: 'यह कौन-सा स्थान है?',
	clues: 'सुराग',
	clue: (n) => `सुराग ${num(n)}`,
	hint: (more) =>
		plural(more, {
			one: `अनुमान टाइप करें या नक्शे पर कोई स्थान चुनें। ${num(more)} और सुराग है।`,
			other: `अनुमान टाइप करें या नक्शे पर कोई स्थान चुनें। ${num(more)} और सुराग हैं।`
		}),
	lastClue: 'यह आखिरी सुराग था।',
	allFigures: 'इस स्थान के सभी आँकड़े',
	nextClue: 'अगला सुराग दिखाएँ',
	found: (name, clues) =>
		plural(clues, {
			one: `सही। जवाब ${name} है। आपने ${num(clues)} सुराग इस्तेमाल किया।`,
			other: `सही। जवाब ${name} है। आपने ${num(clues)} सुराग इस्तेमाल किए।`
		}),
	notCorrect: (name) => `सही नहीं। जवाब ${name} नहीं है। यह अगला सुराग है।`,
	youGuessed: (names) => `आपने ${list(names)} का अनुमान लगाया।`,
	askedForAnswer: 'आपने जवाब माँगा।',

	sizeBoth: (people, area) => `यहाँ ${people} लोग रहते हैं। इसकी ज़मीन और झीलों का क्षेत्रफल ${area} है।`,
	sizePeople: (people) => `यहाँ ${people} लोग रहते हैं।`,
	sizeArea: (area) => `इसकी ज़मीन और झीलों का क्षेत्रफल ${area} है।`,
	northHalf: 'यह दुनिया के उत्तरी आधे हिस्से में है।',
	southHalf: 'यह दुनिया के दक्षिणी आधे हिस्से में है।',
	figure: (clue) => {
		const first =
			clue.share === null
				? `${clue.name}: ${clue.figure}।`
				: `${clue.name}: ${clue.figure}, कुल का ${clue.share}।`;
		const among = clue.countries
			? plural(clue.of, { one: `${num(clue.of)} देश में`, other: `${num(clue.of)} देशों में` })
			: plural(clue.of, {
					one: `${num(clue.of)} स्थान में`,
					other: `${num(clue.of)} स्थानों में`
				});
		const joint = clue.joint ? 'संयुक्त रूप से ' : '';
		const position = clue.place === 1 ? '' : `${nth(clue.place)} `;
		const end = clue.end === 'top' ? 'सबसे ज़्यादा' : 'सबसे कम';
		return `${first} यह ${among} ${joint}${position}${end} आँकड़ा है।`;
	},
	inContinent: (continent) => `यह ${continent} में है।`,
	inContinentNoCoast: (continent) => `यह ${continent} में है। इसका कोई तट नहीं है।`,
	inContinentIsland: (continent) => `यह ${continent} में है। इसके चारों ओर समुद्र है।`,
	oneNeighbour: (named) => `इसका केवल 1 पड़ोसी है: ${named}।`,
	oneNeighbourUnnamed: 'इसका केवल 1 पड़ोसी है।',
	neighbours: (count, named) =>
		plural(count, {
			one: `इसका ${num(count)} पड़ोसी है: ${named}।`,
			other: `इसके ${num(count)} पड़ोसी हैं। उनमें से एक ${named} है।`
		}),
	neighboursUnnamed: (count) =>
		plural(count, {
			one: `इसका ${num(count)} पड़ोसी है।`,
			other: `इसके ${num(count)} पड़ोसी हैं।`
		}),
	noNeighboursNorth: (degrees) =>
		`इसकी कोई ज़मीनी सीमा नहीं है। इसका केंद्र भूमध्य रेखा से ${num(degrees, { maximumFractionDigits: 0 })}° उत्तर में है।`,
	noNeighboursSouth: (degrees) =>
		`इसकी कोई ज़मीनी सीमा नहीं है। इसका केंद्र भूमध्य रेखा से ${num(degrees, { maximumFractionDigits: 0 })}° दक्षिण में है।`,
	capital: (capital) => `इसकी राजधानी ${capital} है।`,
	firstLetter: (letter, letters) =>
		plural(letters, {
			one: `इसका नाम “${letter}” से शुरू होता है। इसके नाम में ${num(letters)} अक्षर है।`,
			other: `इसका नाम “${letter}” से शुरू होता है। इसके नाम में ${num(letters)} अक्षर हैं।`
		})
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
