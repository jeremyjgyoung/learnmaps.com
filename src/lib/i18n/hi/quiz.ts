import { list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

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

/** Feminine nouns among the values: "कौन-सी नदी". */
const fem = (noun: string) => /इकाई|इकाइयाँ|नदी|झील|पर्वतमाला/.test(noun);
const which = (one: string) => (fem(one) ? 'कौन-सी' : 'कौन-सा');

/** The end of what a screen reader is told about a highlighted place. */
const neighbours = (n: number) =>
	n === 0
		? 'इसका कोई पड़ोसी नहीं है।'
		: plural(n, { one: `इसका ${num(n)} पड़ोसी है।`, other: `इसके ${num(n)} पड़ोसी हैं।` });

export const quiz: Messages['quiz'] = {
	noun: {
		country: 'देश',
		territory: 'क्षेत्र',
		place: 'स्थान'
	},

	setup: {
		where: 'कहाँ',
		questionType: 'सवाल का प्रकार',
		howToAnswer: 'जवाब कैसे दें',
		level: 'स्तर',
		questionCount: 'सवालों की संख्या',
		shapeCount: 'आकृतियों की संख्या',
		pieceCount: 'टुकड़ों की संख्या',
		startQuestions: (count) => `शुरू करें: ${num(count)} सवाल`,
		startShapes: (count) =>
			plural(count, {
				one: `शुरू करें: ${num(count)} आकृति`,
				other: `शुरू करें: ${num(count)} आकृतियाँ`
			}),
		noShapes: 'इस विकल्प में कोई आकृति नहीं है',
		startPieces: (count) =>
			plural(count, {
				one: `शुरू करें: ${num(count)} टुकड़ा`,
				other: `शुरू करें: ${num(count)} टुकड़े`
			}),
		summary: (where, choice) => `${where} · ${choice}`,
		summaryWithLevel: (where, level, mode) => `${where} · ${level} · ${mode}`
	},

	play: {
		question: (n, total, where) => `${num(total)} में से सवाल ${num(n)} · ${where}`,
		whereAndChoice: (where, choice) => `${where}, ${choice}`,
		complete: (game, where) => `${game} · ${where} · पूरा`,
		quit: 'छोड़ें',
		changeGame: 'खेल बदलें',
		showAnswer: 'जवाब दिखाएँ',
		preparingToday: 'साइट आज का खेल तैयार कर रही है।',
		learnUnits: (many) => `${many} सीखें`
	},

	find: {
		title: (game, where) => `${game}: ${where}`,
		about:
			'हर देश को नक्शे पर खोजें, या चिह्नित देश का नाम बताएँ। अगर आपका जवाब सही नहीं है, तो दोहराव में उस देश का सवाल फिर से आता है।',
		aboutLand: (one, land) =>
			`${land} के नक्शे पर हर ${one} को खोजें, या चिह्नित ${one} का नाम बताएँ। अगर आपका जवाब सही नहीं है, तो दोहराव में उस ${one} का सवाल फिर से आता है।`,
		types: {
			find: 'नक्शे पर खोजें',
			name: 'देश का नाम बताएँ',
			mix: 'मिला-जुला'
		},
		nameUnit: (one) => `${one} का नाम बताएँ`,
		findDetail: (example) => `उदाहरण के लिए “${example} खोजें”। नक्शे पर वह देश चुनें।`,
		findDetailLand: (example, one) => `उदाहरण के लिए “${example} खोजें”। नक्शे पर वह ${one} चुनें।`,
		nameDetail: 'एक देश चिह्नित है। उसका नाम चुनें।',
		nameDetailLand: (one) => `एक ${one} चिह्नित है। उसका नाम चुनें।`,
		mixDetail: 'खेल दोनों प्रकार के सवाल बारी-बारी से पूछता है।',
		findPlace: (name) => `${name} खोजें`,
		chooseOnMap: 'नक्शे पर वह देश चुनें। कीबोर्ड पर आगे बढ़ने के लिए Tab और चुनने के लिए Enter दबाएँ।',
		chooseOnMapLand: (one) =>
			`नक्शे पर वह ${one} चुनें। कीबोर्ड पर आगे बढ़ने के लिए Tab और चुनने के लिए Enter दबाएँ।`,
		whichHighlighted: 'कौन-सा देश चिह्नित है?',
		whichHighlightedLand: (one) => `${which(one)} ${one} चिह्नित है?`,
		correct: (name, capital) => `सही। यह ${name} है। राजधानी: ${capital}।`,
		correctNoCapital: (name) => `सही। यह ${name} है।`,
		notCorrectName: (name) => `${name} सही नहीं है। फिर से कोशिश करें।`,
		notCorrect: (chosen) => `सही नहीं। यह ${chosen} है।`,
		notCorrectShown: (chosen) => `सही नहीं। यह ${chosen} है। वह रूपरेखा खोजें जो छोटी-बड़ी हो रही है।`,
		close: (chosen, target) => `पास ही। यह ${chosen} है। ${target} इसका पड़ोसी है।`,
		closeShown: (chosen, target) =>
			`पास ही। यह ${chosen} है। ${target} इसका पड़ोसी है। वह रूपरेखा खोजें जो छोटी-बड़ी हो रही है।`,
		learnContinent: (continent) => `${continent} सीखें`,
		changeQuiz: 'क्विज़ बदलें',
		preparing: 'साइट आपकी क्विज़ तैयार कर रही है।'
	},

	shapes: {
		about:
			'खेल एक रूपरेखा दिखाता है, जिसके आसपास कोई नक्शा नहीं होता। उसका आकार कहीं नहीं बताया जाता। उसका नाम बताएँ। फिर नक्शा दिखाता है कि वह कहाँ है।',
		aboutLand: (one) =>
			`खेल एक ${one} की रूपरेखा दिखाता है, जिसके आसपास कोई नक्शा नहीं होता। उसका आकार कहीं नहीं बताया जाता। उसका नाम बताएँ। फिर नक्शा दिखाता है कि उसकी जगह कहाँ है।`,
		modes: {
			type: 'नाम टाइप करें',
			pick: '4 में से चुनें'
		},
		modeDetails: {
			type: 'जो अनुमान सही नहीं है, उसके बाद आपको एक संकेत मिलता है।',
			pick: 'यह ज़्यादा आसान है। 4 में से एक नाम सही है।'
		},
		levels: {
			easy: 'आसान',
			medium: 'मध्यम',
			hard: 'कठिन',
			all: 'सभी'
		},
		levelDetails: {
			easy: 'सबसे बड़े देश और वे आकृतियाँ जिन्हें ज़्यादातर लोग जानते हैं।',
			medium: 'मध्यम आकार के देश और वे आकृतियाँ जिन्हें पहचानना आसान है।',
			hard: 'छोटे देश और वे आकृतियाँ जिन्हें पहचानना आसान नहीं है।',
			all: 'सभी आकृतियाँ।'
		},
		allLevels: 'सभी स्तर',
		shape: (n, total, where) => `${num(total)} में से आकृति ${num(n)} · ${where}`,
		whichCountry: 'यह कौन-सा देश है?',
		whichPlace: 'यह कौन-सा स्थान है?',
		whichUnit: (one) => `यह ${which(one)} ${one} है?`,
		lastGuess: 'आखिरी अनुमान',
		guessesLeft: (n) => `${num(n)} अनुमान बाकी`,
		wrongGuesses: 'वे अनुमान जो सही नहीं थे',
		hints: 'संकेत',
		correct: (name, capital) => `सही। यह ${name} है। राजधानी: ${capital}।`,
		correctNoCapital: (name) => `सही। यह ${name} है।`,
		answer: (name, capital) => `जवाब ${name} है। राजधानी: ${capital}।`,
		answerNoCapital: (name) => `जवाब ${name} है।`,
		notCorrect: (name) => `${name} सही नहीं है।`,
		close: (name) => `पास ही। ${name} सही नहीं है। यह जवाब का पड़ोसी है।`,
		hintContinent: 'महाद्वीप',
		hintStatus: 'स्थिति',
		hintRegion: 'भाग',
		hintNeighbours: 'पड़ोसी',
		hintCapital: 'राजधानी',
		noNeighbours: 'कोई पड़ोसी नहीं',
		noOtherUnit: (one) => `कोई और ${one} नहीं`,
		neighbours: (names) => list(names),
		neighboursAndMore: (names, more) => `${names.join(', ')} और ${num(more)} अन्य`
	},

	capitals: {
		about:
			'इस खेल में 3 मोड हैं। देश की राजधानी का नाम बताएँ, बताएँ कि कोई राजधानी किस देश की है, या नक्शे पर राजधानी पर पिन लगाएँ। अगर आपका जवाब सही नहीं है, तो दोहराव में उस राजधानी का सवाल फिर से आता है।',
		aboutLand: (one) =>
			`इस खेल में 3 मोड हैं। किसी ${one} की राजधानी का नाम बताएँ, बताएँ कि कोई राजधानी किस ${one} की है, या नक्शे पर राजधानी पर पिन लगाएँ। अगर आपका जवाब सही नहीं है, तो दोहराव में उस राजधानी का सवाल फिर से आता है।`,
		modes: {
			capital: 'राजधानी का नाम बताएँ',
			country: 'देश का नाम बताएँ',
			pin: 'राजधानी पर पिन लगाएँ'
		},
		modesLand: () => ({ capital: 'राजधानी का नाम बताएँ', pin: 'राजधानी पर पिन लगाएँ' }),
		nameUnit: (one) => `${one} का नाम बताएँ`,
		capitalDetail: 'एक देश चिह्नित है। उसकी राजधानी चुनें।',
		capitalDetailLand: (one) => `एक ${one} चिह्नित है। उसकी राजधानी चुनें।`,
		countryDetail: 'सवाल में एक राजधानी दी जाती है। उसका देश चुनें।',
		countryDetailLand: (one) => `सवाल में एक राजधानी दी जाती है। चुनें कि वह किस ${one} की राजधानी है।`,
		pinDetail: (km) => `नक्शे पर राजधानी से ${num(km)} किमी के अंदर पिन लगाएँ।`,
		pinDetailLand: (km) => `नक्शे पर राजधानी से ${num(km)} किमी के अंदर पिन लगाएँ।`,
		whatCapital: (place) => `${place} की राजधानी क्या है?`,
		whichCountry: (city) => `${city} किस देश की राजधानी है?`,
		whichUnit: (city, one) => `${city} किस ${one} की राजधानी है?`,
		whereIs: (city) => `${city} कहाँ है?`,
		pinHelp: (place, km) =>
			`यह ${place} की राजधानी है। नक्शे पर ${place} की रूपरेखा दिखती है। नक्शे पर राजधानी की जगह चुनें। ${num(km)} किमी के अंदर लगा पिन सही है। इस मोड के लिए माउस या टच स्क्रीन ज़रूरी है।`,
		correct: (city, place) => `सही। ${place} की राजधानी ${city} है।`,
		notCorrect: (choice) => `${choice} सही नहीं है। फिर से कोशिश करें।`,
		pinCorrect: (distance, city) => `सही। आपका पिन ${city} से ${distance} दूर है।`,
		pinNotCorrect: (distance, city) => `सही नहीं। आपका पिन ${city} से ${distance} दूर है।`,
		km: (km) => `${num(km)} किमी`,
		shown: (city) => `नक्शा ${city} की जगह दिखाता है।`,
		cityAndPlace: (city, place) => `${city}, ${place}`,
		youChose: (names) => `आपने ${list(names)} को चुना।`,
		askedForAnswer: 'आपने जवाब माँगा।',
		pinTooFar: 'आपका पिन बहुत दूर था।'
	},

	flags: {
		about:
			'इस खेल में 2 मोड हैं। झंडा देखकर देश का नाम बताएँ, या 4 झंडों में से देश का झंडा चुनें। बाकी विकल्प उस देश के पड़ोसियों से आते हैं, इसलिए कुछ विकल्प मिलते-जुलते दिखते हैं। अगर आपका जवाब सही नहीं है, तो दोहराव में उस झंडे का सवाल फिर से आता है।',
		modes: {
			flag: 'देश का नाम बताएँ',
			country: 'झंडा चुनें'
		},
		modeDetails: {
			flag: 'खेल एक झंडा दिखाता है। उसका देश चुनें।',
			country: 'एक देश चिह्नित है। उसका झंडा चुनें।'
		},
		whoseFlag: 'यह किसका झंडा है?',
		whichFlag: (place) => `${place} का झंडा कौन-सा है?`,
		flagToName: 'वह झंडा जिसे पहचानना है',
		flagNumber: (n) => `झंडा ${num(n)}`,
		flagOf: (place) => `${place} का झंडा`,
		correct: (place) => `सही। यह ${place} का झंडा है।`,
		notCorrectName: (name) => `${name} सही नहीं है। फिर से कोशिश करें।`,
		notCorrectFlag: (place) => `सही नहीं। यह ${place} का झंडा है। फिर से कोशिश करें।`
	},

	jigsaw: {
		about:
			'बोर्ड एक महाद्वीप दिखाता है, जिसमें देशों की जगहें खाली हैं। खेल आपको एक-एक करके देश देता है। हर देश अपने असली आकार में होता है। हर देश को खींचकर उसकी जगह पर रखें। जो देश खींचने के लिए बहुत छोटे हैं, वे खेल में नहीं आते।',
		aboutLand: (land, many) =>
			`बोर्ड ${land} को दिखाता है, जिसमें ${of(many)} की जगहें खाली हैं। खेल आपको ${many} एक-एक करके देता है। हर टुकड़ा नक्शे पर अपने असली आकार में होता है। हर टुकड़े को खींचकर उसकी जगह पर रखें।`,
		levels: {
			easy: 'आसान',
			hard: 'कठिन'
		},
		levelDetails: {
			easy: 'बोर्ड सीमाएँ दिखाता है।',
			hard: 'बोर्ड एक ही आकृति है, जिसमें सीमाएँ नहीं हैं।'
		},
		piece: (n, total, where) => `${num(total)} में से टुकड़ा ${num(n)} · ${where}`,
		whereGoes: (name) => `${name} की जगह कहाँ है?`,
		whereGo: (name) => `${name} की जगह कहाँ है?`,
		how: 'टुकड़े को खींचकर बोर्ड पर उसकी जगह पर रखें। कीबोर्ड पर टुकड़े को तीर वाली कुंजियों से खिसकाएँ और छोड़ने के लिए Enter दबाएँ।',
		putForMe: 'टुकड़े को उसकी जगह पर रखें',
		board: 'जिगसॉ का बोर्ड',
		loosePiece: (name) =>
			`${name}, एक टुकड़ा जो अपनी जगह पर नहीं है। इसे खींचकर इसकी जगह पर रखें। कीबोर्ड पर इसे तीर वाली कुंजियों से खिसकाएँ और छोड़ने के लिए Enter दबाएँ।`,
		loading: 'साइट बोर्ड तैयार कर रही है।',
		failed: 'बोर्ड लोड नहीं हुआ। पेज फिर से लोड करें।',
		correct: (name) => `सही। ${name} अपनी जगह पर है।`,
		notCorrect: 'सही नहीं। फिर से कोशिश करें।',
		notCorrectOutlined: 'सही नहीं। रूपरेखा सही जगह दिखाती है।',
		positionOf: (name) => `यह ${name} की जगह है।`,
		putForYou: 'खेल ने टुकड़े को उसकी जगह पर रखा।',
		notFirstTry: 'पहली कोशिश में सही नहीं।',
		towards: {
			north: 'सही जगह टुकड़े के उत्तर में है।',
			'north-east': 'सही जगह टुकड़े के उत्तर-पूर्व में है।',
			east: 'सही जगह टुकड़े के पूर्व में है।',
			'south-east': 'सही जगह टुकड़े के दक्षिण-पूर्व में है।',
			south: 'सही जगह टुकड़े के दक्षिण में है।',
			'south-west': 'सही जगह टुकड़े के दक्षिण-पश्चिम में है।',
			west: 'सही जगह टुकड़े के पश्चिम में है।',
			'north-west': 'सही जगह टुकड़े के उत्तर-पश्चिम में है।'
		}
	},

	map: {
		zoomIn: 'ज़ूम इन करें',
		zoomOut: 'ज़ूम आउट करें',
		reset: 'रीसेट करें',
		loading: 'साइट नक्शा बना रही है।',
		failed: 'नक्शा लोड नहीं हुआ। पेज फिर से लोड करें।',
		noData: 'कोई डेटा नहीं',
		nameAndFigure: (name, figure) => `${name} · ${figure}`,
		nameAndFigureHeard: (name, figure) => `${name}, ${figure}`,
		aUnit: (one) => `एक ${one}`,
		aFeature: 'एक भू-आकृति',
		outlineToName: (one) => `जिस ${one} का नाम बताना है, उसकी रूपरेखा`,
		outlineLoading: 'साइट रूपरेखा बना रही है।',
		outlineFailed: 'रूपरेखा लोड नहीं हुई। पेज फिर से लोड करें।'
	},

	guessBox: {
		typeCountry: 'देश का नाम टाइप करें',
		typeUnit: (one) => `${one} का नाम टाइप करें`,
		yourGuess: 'आपका अनुमान',
		yourAnswer: 'आपका जवाब',
		guessLabel: (one) => `आपका अनुमान: ${one} का नाम`,
		matches: 'मेल खाने वाले नाम',
		noMatch: 'कोई नाम मेल नहीं खाता।',
		matchCount: (count) =>
			count === 0
				? 'कोई नाम मेल नहीं खाता।'
				: plural(count, {
						one: `${num(count)} नाम मेल खाता है।`,
						other: `${num(count)} नाम मेल खाते हैं।`
					})
	},

	spoken: {
		seconds: (s) => `${num(s)} सेकंड`,
		minutes: (min) => `${num(min)} मिनट`,
		minutesSeconds: (min, s) => `${num(min)} मिनट ${num(s)} सेकंड`,
		timeLeft: (time) => `${time} बाकी`,
		secondsLeft: (s) => `${num(s)} सेकंड बाकी।`,
		outOf: (correct, total) => `${num(total)} में से ${num(correct)}`,
		firstTry: (correct, total) => `${num(total)} में से ${num(correct)} पहली कोशिश में सही`,
		roundOver: (heading, correct, total) =>
			`${heading}। ${num(total)} में से ${num(correct)} पहली कोशिश में सही।`,
		namingOver: (heading, named, total) =>
			`${heading}। आपने ${num(total)} में से ${num(named)} ${named === 1 ? 'का नाम बताया' : 'के नाम बताए'}।`,
		unnamedInRegion: (region, one, n, total) =>
			`${region}: ${one} नंबर ${num(n)}, कुल ${num(total)}, पश्चिम से पूर्व की ओर`,
		unnamed: (one, n, total) => `${one} नंबर ${num(n)}, कुल ${num(total)}, पश्चिम से पूर्व की ओर`,
		unnamedInRegionPulses: (region, one, n, total) =>
			`${region}: ${one} नंबर ${num(n)}, कुल ${num(total)}, पश्चिम से पूर्व की ओर। इस ${one} की रूपरेखा छोटी-बड़ी हो रही है।`,
		unnamedPulses: (one, n, total) =>
			`${one} नंबर ${num(n)}, कुल ${num(total)}, पश्चिम से पूर्व की ओर। इस ${one} की रूपरेखा छोटी-बड़ी हो रही है।`,
		highlightedInRegion: (one, region, count) =>
			`चिह्नित ${one} इस भाग में है: ${region}। ${neighbours(count)}`,
		highlighted: (one, count) => `यह चिह्नित ${one} है। ${neighbours(count)}`,
		namedFeature: (name, kind) => `${name}, ${kind}`,
		highlightedFeatureInRegion: (kind, region) => `चिह्नित ${kind} इस भाग में है: ${region}।`,
		highlightedFeature: (kind, n, total) =>
			`पश्चिम से पूर्व की ओर, चिह्नित ${kind} ${num(total)} में से नंबर ${num(n)} है।`,
		mapChoosePlace: (title, one) => `${title}। एक ${one} चुनें।`,
		mapChooseFeature: (title) => `${title}। एक भू-आकृति चुनें।`,
		mapChoosePosition: (title) => `${title}। माउस या टच स्क्रीन से एक जगह चुनें।`,
		hint: (label, value) => `संकेत। ${label}: ${value}।`,
		hintAndGuesses: (label, value, left) => `संकेत। ${label}: ${value}। ${num(left)} अनुमान बाकी।`,
		letterHint: (hint) => `संकेत। ${hint}।`,
		guessesLeft: (left) => `${num(left)} अनुमान बाकी।`,
		livesLeft: (left) => `${num(left)} जीवन बाकी।`,
		sortPieceOut: (name) => `${name}, अभी क्रम में नहीं`,
		sortPieceAt: (name, position) => `${name}, क्रम में नंबर ${num(position)}`,
		boardToday: (count) => `आज का लीडरबोर्ड: ${num(count)} खिलाड़ी।`,
		boardStreaks: (count) => `सिलसिलों का लीडरबोर्ड: ${num(count)} खिलाड़ी।`,
		boardWeek: (game, count) => `${game}, इस हफ़्ते: ${num(count)} खिलाड़ी।`,
		boardAllTime: (game, count) => `${game}, अब तक: ${num(count)} खिलाड़ी।`,
		rowStreak: (rank, name, streak) => `रैंक ${num(rank)}: ${name}। सिलसिला: ${num(streak)} दिन।`,
		rowStreakMine: (rank, name, streak) =>
			`रैंक ${num(rank)}: ${name} (आप)। सिलसिला: ${num(streak)} दिन।`,
		rowScore: (rank, name, correct, total) =>
			`रैंक ${num(rank)}: ${name}। स्कोर: ${num(total)} में से ${num(correct)}।`,
		rowScoreMine: (rank, name, correct, total) =>
			`रैंक ${num(rank)}: ${name} (आप)। स्कोर: ${num(total)} में से ${num(correct)}।`,
		rowTimed: (rank, name, correct, total, time) =>
			`रैंक ${num(rank)}: ${name}। स्कोर: ${num(total)} में से ${num(correct)}। समय: ${time}।`,
		rowTimedMine: (rank, name, correct, total, time) =>
			`रैंक ${num(rank)}: ${name} (आप)। स्कोर: ${num(total)} में से ${num(correct)}। समय: ${time}।`
	}
};
