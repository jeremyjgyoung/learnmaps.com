import { list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

/** The gender of each noun that comes as a value: 0 der, 1 die, 2 das. */
const GENDER: Record<string, 0 | 1 | 2> = {
	Land: 2,
	Gebiet: 2,
	Territorium: 2,
	Bundesland: 2,
	Bundesstaat: 0,
	Föderationseinheit: 1,
	Provinz: 1,
	Region: 1,
	Gemeinschaft: 1,
	Stadt: 1,
	Präfektur: 1,
	Fluss: 0,
	See: 0,
	Gebirge: 2,
	Wüste: 1,
	Meer: 2,
	Ozean: 0
};

/** A noun with the word that agrees with it, also in "Provinz oder Territorium". */
const put = (one: string, der: string, die: string, das: string) =>
	one
		.split(' oder ')
		.map((noun, i) => {
			const word = [der, die, das][GENDER[noun] ?? 2];
			return `${i ? word.charAt(0).toLowerCase() + word.slice(1) : word} ${noun}`;
		})
		.join(' oder ');

/** "von Mexiko", "der Vereinigten Staaten": only for the 10 lands. */
const ofLand = (land: string) =>
	land === 'die Vereinigten Staaten' ? 'der Vereinigten Staaten' : `von ${land}`;

// A level is an adjective: small inside a line. Nouns keep their capital letter.
const IN_LINE: Record<string, string> = {
	Leicht: 'leicht',
	Mittel: 'mittel',
	Schwer: 'schwer',
	'Alle Stufen': 'alle Stufen'
};
const inLine = (choice: string) => IN_LINE[choice] ?? choice;

/** The end of what a screen reader is told about a highlighted place. */
const neighbours = (n: number) =>
	n === 0
		? 'Es gibt keine Nachbarn.'
		: plural(n, { one: `Es gibt ${num(n)} Nachbarn.`, other: `Es gibt ${num(n)} Nachbarn.` });

const days = (n: number) => plural(n, { one: `${num(n)} Tag`, other: `${num(n)} Tage` });

const people = (n: number) => plural(n, { one: `${num(n)} Person`, other: `${num(n)} Personen` });

const seconds = (s: number) => plural(s, { one: `${num(s)} Sekunde`, other: `${num(s)} Sekunden` });

const minutes = (min: number) =>
	plural(min, { one: `${num(min)} Minute`, other: `${num(min)} Minuten` });

/** The parts of Italy are regions too, so their own regions have a different noun. */
const inRegion = (one: string) => (one === 'Region' ? 'in diesem Landesteil' : 'in dieser Region');

export const quiz: Messages['quiz'] = {
	noun: {
		country: 'Land',
		territory: 'Territorium',
		place: 'Gebiet'
	},

	setup: {
		where: 'Wo',
		questionType: 'Art der Frage',
		howToAnswer: 'Art der Antwort',
		level: 'Stufe',
		questionCount: 'Zahl der Fragen',
		shapeCount: 'Zahl der Umrisse',
		pieceCount: 'Zahl der Teile',
		startQuestions: (count) =>
			plural(count, {
				one: `Start: ${num(count)} Frage`,
				other: `Start: ${num(count)} Fragen`
			}),
		startShapes: (count) =>
			plural(count, {
				one: `Start: ${num(count)} Umriss`,
				other: `Start: ${num(count)} Umrisse`
			}),
		noShapes: 'Diese Auswahl hat keine Umrisse',
		startPieces: (count) =>
			plural(count, { one: `Start: ${num(count)} Teil`, other: `Start: ${num(count)} Teile` }),
		summary: (where, choice) => `${where} · ${inLine(choice)}`,
		summaryWithLevel: (where, level, mode) => `${where} · ${inLine(level)} · ${inLine(mode)}`
	},

	play: {
		question: (n, total, where) => `Frage ${num(n)} von ${num(total)} · ${where}`,
		whereAndChoice: (where, choice) => `${where}, ${inLine(choice)}`,
		complete: (game, where) => `${game} · ${where} · beendet`,
		quit: 'Abbrechen',
		changeGame: 'Spiel ändern',
		showAnswer: 'Antwort zeigen',
		preparingToday: 'Das Spiel des Tages wird vorbereitet.',
		learnUnits: (many) => `${many} lernen`
	},

	find: {
		title: (game, where) => `${game}: ${where}`,
		about:
			'Du findest jedes Land auf der Karte oder du benennst das markierte Land. Wenn deine Antwort nicht richtig ist, wird in der Wiederholung noch einmal nach dem Land gefragt.',
		aboutLand: (one, land) =>
			`Du findest ${put(one, 'jeden', 'jede', 'jedes')} auf der Karte ${ofLand(land)} oder du benennst ${put(one, 'den markierten', 'die markierte', 'das markierte')}. Wenn deine Antwort nicht richtig ist, wird in der Wiederholung noch einmal nach ${put(one, 'dem', 'der', 'dem')} gefragt.`,
		types: {
			find: 'Auf der Karte finden',
			name: 'Land benennen',
			mix: 'Gemischt'
		},
		nameUnit: (one) => `${one} benennen`,
		findDetail: (example) => `Ein Beispiel ist „Finde: ${example}“. Wähle das Land auf der Karte.`,
		findDetailLand: (example, one) =>
			`Ein Beispiel ist „Finde: ${example}“. Wähle ${put(one, 'den', 'die', 'das')} auf der Karte.`,
		nameDetail: 'Ein Land ist markiert. Wähle seinen Namen.',
		nameDetailLand: (one) =>
			`${put(one, 'Ein', 'Eine', 'Ein')} ist markiert. Wähle den richtigen Namen.`,
		mixDetail: 'Das Spiel stellt die zwei Arten von Fragen im Wechsel.',
		findPlace: (name) => `Finde: ${name}`,
		chooseOnMap:
			'Wähle das Land auf der Karte. Mit einer Tastatur: Drück Tab, um dich zu bewegen, und Enter, um zu wählen.',
		chooseOnMapLand: (one) =>
			`Wähle ${put(one, 'den', 'die', 'das')} auf der Karte. Mit einer Tastatur: Drück Tab, um dich zu bewegen, und Enter, um zu wählen.`,
		whichHighlighted: 'Welches Land ist markiert?',
		whichHighlightedLand: (one) => `${put(one, 'Welcher', 'Welche', 'Welches')} ist markiert?`,
		correct: (name, capital) => `Richtig: ${name}. Hauptstadt: ${capital}.`,
		correctNoCapital: (name) => `Richtig: ${name}.`,
		notCorrectName: (name) => `„${name}“ ist nicht richtig. Versuch es noch einmal.`,
		notCorrect: (chosen) => `Nicht richtig. Das ist: ${chosen}.`,
		notCorrectShown: (chosen) =>
			`Nicht richtig. Das ist: ${chosen}. Finde den Umriss, der pulsiert.`,
		close: (chosen, target) =>
			`Knapp daneben. Das ist: ${chosen}. Gesucht ist ein Nachbar: ${target}.`,
		closeShown: (chosen, target) =>
			`Knapp daneben. Das ist: ${chosen}. Gesucht ist ein Nachbar: ${target}. Finde den Umriss, der pulsiert.`,
		learnContinent: (continent) => `${continent} lernen`,
		changeQuiz: 'Quiz ändern',
		preparing: 'Dein Quiz wird vorbereitet.'
	},

	shapes: {
		about:
			'Das Spiel zeigt einen Umriss ohne Karte. Nichts zeigt seine Größe. Benenne ihn. Dann zeigt die Karte, wo er liegt.',
		aboutLand: (one) =>
			`Das Spiel zeigt einen Umriss ohne Karte. Gesucht ist ${put(one, 'ein', 'eine', 'ein')}. Nichts zeigt die Größe. Benenne den Umriss. Dann zeigt die Karte, wo er liegt.`,
		modes: {
			type: 'Namen eingeben',
			pick: 'Aus 4 wählen'
		},
		modeDetails: {
			type: 'Du bekommst einen Tipp nach jedem Versuch, der nicht richtig ist.',
			pick: 'Das ist leichter. Einer von 4 Namen ist richtig.'
		},
		levels: {
			easy: 'Leicht',
			medium: 'Mittel',
			hard: 'Schwer',
			all: 'Alle'
		},
		levelDetails: {
			easy: 'Die größten Länder und die Umrisse, die die meisten Menschen kennen.',
			medium: 'Mittelgroße Länder und Umrisse, die leicht zu erkennen sind.',
			hard: 'Kleine Länder und Umrisse, die nicht leicht zu erkennen sind.',
			all: 'Alle Umrisse.'
		},
		allLevels: 'alle Stufen',
		shape: (n, total, where) => `Umriss ${num(n)} von ${num(total)} · ${where}`,
		whichCountry: 'Welches Land ist das?',
		whichPlace: 'Welches Gebiet ist das?',
		whichUnit: (one) => `${put(one, 'Welcher', 'Welche', 'Welches')} ist das?`,
		lastGuess: 'Letzter Versuch',
		guessesLeft: (n) =>
			plural(n, { one: `Noch ${num(n)} Versuch`, other: `Noch ${num(n)} Versuche` }),
		wrongGuesses: 'Versuche, die nicht richtig waren',
		hints: 'Tipps',
		correct: (name, capital) => `Richtig: ${name}. Hauptstadt: ${capital}.`,
		correctNoCapital: (name) => `Richtig: ${name}.`,
		answer: (name, capital) => `Die Antwort: ${name}. Hauptstadt: ${capital}.`,
		answerNoCapital: (name) => `Die Antwort: ${name}.`,
		notCorrect: (name) => `„${name}“ ist nicht richtig.`,
		close: (name) => `Knapp daneben. „${name}“ ist nicht richtig, aber ein Nachbar der Antwort.`,
		hintContinent: 'Kontinent',
		hintStatus: 'Status',
		hintRegion: 'Region',
		hintNeighbours: 'Nachbarn',
		hintCapital: 'Hauptstadt',
		noNeighbours: 'Keine Nachbarn',
		noOtherUnit: (one) => put(one, 'Kein anderer', 'Keine andere', 'Kein anderes'),
		neighbours: (names) => list(names),
		neighboursAndMore: (names, more) =>
			plural(more, {
				one: `${names.join(', ')} und ${num(more)} weiterer`,
				other: `${names.join(', ')} und ${num(more)} weitere`
			})
	},

	capitals: {
		about:
			'Dieses Spiel hat 3 Modi. Du benennst die Hauptstadt zu einem Land, du benennst das Land zu einer Hauptstadt oder du setzt auf der Karte einen Pin auf eine Hauptstadt. Wenn deine Antwort nicht richtig ist, wird in der Wiederholung noch einmal nach der Hauptstadt gefragt.',
		aboutLand: (one) =>
			`Dieses Spiel hat 3 Modi. Du benennst die Hauptstadt zu ${put(one, 'einem', 'einer', 'einem')}. Du benennst ${put(one, 'den', 'die', 'das')} zu einer Hauptstadt. Oder du setzt auf der Karte einen Pin auf eine Hauptstadt. Wenn deine Antwort nicht richtig ist, wird in der Wiederholung noch einmal nach der Hauptstadt gefragt.`,
		modes: {
			capital: 'Hauptstadt benennen',
			country: 'Land benennen',
			pin: 'Pin auf die Hauptstadt setzen'
		},
		modesLand: () => ({ capital: 'Hauptstadt benennen', pin: 'Pin auf die Hauptstadt setzen' }),
		nameUnit: (one) => `${one} benennen`,
		capitalDetail: 'Ein Land ist markiert. Wähle seine Hauptstadt.',
		capitalDetailLand: (one) =>
			`${put(one, 'Ein', 'Eine', 'Ein')} ist markiert. Wähle die Hauptstadt.`,
		countryDetail: 'Die Frage nennt eine Hauptstadt. Wähle das Land dazu.',
		countryDetailLand: (one) =>
			`Die Frage nennt eine Hauptstadt. Wähle ${put(one, 'den', 'die', 'das')} dazu.`,
		pinDetail: (km) =>
			`Setze auf der Karte einen Pin, der höchstens ${num(km)}\u00a0km von der Hauptstadt entfernt ist.`,
		pinDetailLand: (km) =>
			`Setze auf der Karte einen Pin, der höchstens ${num(km)}\u00a0km von der Hauptstadt entfernt ist.`,
		whatCapital: (place) => `${place}: Wie heißt die Hauptstadt?`,
		whichCountry: (city) => `${city}: Zu welchem Land gehört diese Hauptstadt?`,
		whichUnit: (city, one) =>
			`${city}: Zu ${put(one, 'welchem', 'welcher', 'welchem')} gehört diese Hauptstadt?`,
		whereIs: (city) => `Wo liegt ${city}?`,
		pinHelp: (place, km) =>
			`Diese Hauptstadt gehört zu: ${place}. Die Karte zeigt den Umriss. Wähle die Position der Hauptstadt auf der Karte. Ein Pin ist richtig, wenn er höchstens ${num(km)}\u00a0km entfernt ist. Für diesen Modus brauchst du eine Maus oder einen Touchscreen.`,
		correct: (city, place) => `Richtig. ${place}: Die Hauptstadt ist ${city}.`,
		notCorrect: (choice) => `„${choice}“ ist nicht richtig. Versuch es noch einmal.`,
		pinCorrect: (distance, city) => `Richtig. ${city}: Dein Pin ist ${distance} entfernt.`,
		pinNotCorrect: (distance, city) => `Nicht richtig. ${city}: Dein Pin ist ${distance} entfernt.`,
		km: (km) => `${num(km)}\u00a0km`,
		shown: (city) => `Die Karte zeigt die Position: ${city}.`,
		cityAndPlace: (city, place) => `${city}, ${place}`,
		youChose: (names) => `Gewählt: ${list(names)}.`,
		askedForAnswer: 'Du hast dir die Antwort zeigen lassen.',
		pinTooFar: 'Dein Pin war zu weit entfernt.'
	},

	flags: {
		about:
			'Dieses Spiel hat 2 Modi. Du benennst das Land zu einer Flagge oder du wählst aus 4 Flaggen die Flagge zu einem Land. Die anderen Antworten stammen von den Nachbarn des Landes, deshalb sehen sich einige ähnlich. Wenn deine Antwort nicht richtig ist, wird in der Wiederholung noch einmal nach der Flagge gefragt.',
		modes: {
			flag: 'Land benennen',
			country: 'Flagge wählen'
		},
		modeDetails: {
			flag: 'Das Spiel zeigt eine Flagge. Wähle das Land dazu.',
			country: 'Ein Land ist markiert. Wähle seine Flagge.'
		},
		whoseFlag: 'Wessen Flagge ist das?',
		whichFlag: (place) => `${place}: Welche Flagge ist richtig?`,
		flagToName: 'Die Flagge zum Benennen',
		flagNumber: (n) => `Flagge ${num(n)}`,
		flagOf: (place) => `Flagge: ${place}`,
		correct: (place) => `Richtig. Flagge: ${place}.`,
		notCorrectName: (name) => `„${name}“ ist nicht richtig. Versuch es noch einmal.`,
		notCorrectFlag: (place) =>
			`Nicht richtig. Diese Flagge gehört zu: ${place}. Versuch es noch einmal.`
	},

	jigsaw: {
		about:
			'Das Spielfeld zeigt einen Kontinent, auf dem noch kein Land an seiner Position ist. Das Spiel gibt dir die Länder einzeln, jedes in seiner wahren Größe. Zieh jedes Land an seine Position. Länder, die zum Ziehen zu klein sind, verwendet das Spiel nicht.',
		aboutLand: (land, many) =>
			`Das Spielfeld zeigt ${land}, aber noch ohne ${many}. Das Spiel gibt dir die ${many} einzeln, immer in der wahren Größe auf der Karte. Zieh jedes Teil an seine Position.`,
		levels: {
			easy: 'Leicht',
			hard: 'Schwer'
		},
		levelDetails: {
			easy: 'Das Spielfeld zeigt die Grenzen.',
			hard: 'Das Spielfeld ist ein einziger Umriss ohne Grenzen.'
		},
		piece: (n, total, where) => `Teil ${num(n)} von ${num(total)} · ${where}`,
		whereGoes: (name) => `${name}: Wohin gehört dieses Teil?`,
		whereGo: (name) => `${name}: Wohin gehört dieses Teil?`,
		how: 'Zieh das Teil auf dem Spielfeld an seine Position. Mit einer Tastatur: Drück die Pfeiltasten, um das Teil zu bewegen, und Enter, um es loszulassen.',
		putForMe: 'Teil an seine Position setzen',
		board: 'Spielfeld des Puzzles',
		loosePiece: (name) =>
			`${name}: Dieses Teil ist noch nicht an seiner Position. Zieh es an seine Position. Mit einer Tastatur: Drück die Pfeiltasten, um es zu bewegen, und Enter, um es loszulassen.`,
		loading: 'Das Spielfeld wird vorbereitet.',
		failed: 'Das Spielfeld wurde nicht geladen. Lade die Seite neu.',
		correct: (name) => `Richtig. An der richtigen Position: ${name}.`,
		notCorrect: 'Nicht richtig. Versuch es noch einmal.',
		notCorrectOutlined: 'Nicht richtig. Der Umriss zeigt die richtige Position.',
		positionOf: (name) => `${name}: Das ist die richtige Position.`,
		putForYou: 'Das Spiel hat das Teil an seine Position gesetzt.',
		notFirstTry: 'Beim ersten Versuch nicht richtig.',
		towards: {
			north: 'Die richtige Position ist nördlich vom Teil.',
			'north-east': 'Die richtige Position ist nordöstlich vom Teil.',
			east: 'Die richtige Position ist östlich vom Teil.',
			'south-east': 'Die richtige Position ist südöstlich vom Teil.',
			south: 'Die richtige Position ist südlich vom Teil.',
			'south-west': 'Die richtige Position ist südwestlich vom Teil.',
			west: 'Die richtige Position ist westlich vom Teil.',
			'north-west': 'Die richtige Position ist nordwestlich vom Teil.'
		}
	},

	map: {
		zoomIn: 'Vergrößern',
		zoomOut: 'Verkleinern',
		reset: 'Zurücksetzen',
		loading: 'Die Karte wird gezeichnet.',
		failed: 'Die Karte wurde nicht geladen. Lade die Seite neu.',
		noData: 'Keine Daten',
		nameAndFigure: (name, figure) => `${name} · ${figure}`,
		nameAndFigureHeard: (name, figure) => `${name}, ${figure}`,
		aUnit: (one) => put(one, 'Ein', 'Eine', 'Ein'),
		aFeature: 'Ein Objekt',
		outlineToName: (one) => `Umriss zum Benennen: ${one}`,
		outlineLoading: 'Der Umriss wird gezeichnet.',
		outlineFailed: 'Der Umriss wurde nicht geladen. Lade die Seite neu.'
	},

	guessBox: {
		typeCountry: 'Namen eines Landes eingeben',
		typeUnit: (one) => `Namen eingeben: ${one}`,
		yourGuess: 'Dein Versuch',
		yourAnswer: 'Deine Antwort',
		guessLabel: (one) => `Dein Versuch: Wie heißt ${put(one, 'der', 'die', 'das')}?`,
		matches: 'Namen, die passen',
		noMatch: 'Kein Name passt.',
		matchCount: (count) =>
			count === 0
				? 'Kein Name passt.'
				: plural(count, {
						one: `${num(count)} Name passt.`,
						other: `${num(count)} Namen passen.`
					})
	},

	spoken: {
		seconds,
		minutes,
		minutesSeconds: (min, s) => `${minutes(min)} ${seconds(s)}`,
		timeLeft: (time) => `Noch ${time}`,
		secondsLeft: (s) => `Noch ${seconds(s)}.`,
		outOf: (correct, total) => `${num(correct)} von ${num(total)}`,
		firstTry: (correct, total) => `${num(correct)} von ${num(total)} beim ersten Versuch richtig`,
		roundOver: (heading, correct, total) =>
			`${heading}. ${num(correct)} von ${num(total)} beim ersten Versuch richtig.`,
		namingOver: (heading, named, total) =>
			`${heading}. Du hast ${num(named)} von ${num(total)} benannt.`,
		unnamedInRegion: (region, one, n, total) =>
			`${region}: ${one} ${num(n)} von ${num(total)}, von Westen nach Osten`,
		unnamed: (one, n, total) => `${one} ${num(n)} von ${num(total)}, von Westen nach Osten`,
		unnamedInRegionPulses: (region, one, n, total) =>
			`${region}: ${one} ${num(n)} von ${num(total)}, von Westen nach Osten. Dieser Umriss pulsiert.`,
		unnamedPulses: (one, n, total) =>
			`${one} ${num(n)} von ${num(total)}, von Westen nach Osten. Dieser Umriss pulsiert.`,
		highlightedInRegion: (one, region, count) =>
			`${put(one, 'Der markierte', 'Die markierte', 'Das markierte')} liegt ${inRegion(one)}: ${region}. ${neighbours(count)}`,
		highlighted: (one, count) =>
			`Das ist ${put(one, 'der markierte', 'die markierte', 'das markierte')}. ${neighbours(count)}`,
		namedFeature: (name, kind) => `${name}, ${kind}`,
		highlightedFeatureInRegion: (kind, region) =>
			`${put(kind, 'Der markierte', 'Die markierte', 'Das markierte')} liegt in dieser Region: ${region}.`,
		highlightedFeature: (kind, n, total) =>
			`${put(kind, 'Der markierte', 'Die markierte', 'Das markierte')} ist Nummer ${num(n)} von ${num(total)}, von Westen nach Osten.`,
		mapChoosePlace: (title, one) => `${title}. Wähle ${put(one, 'einen', 'eine', 'ein')}.`,
		mapChooseFeature: (title) => `${title}. Wähle ein Objekt.`,
		mapChoosePosition: (title) =>
			`${title}. Wähle eine Position mit einer Maus oder einem Touchscreen.`,
		hint: (label, value) => `Tipp. ${label}: ${value}.`,
		hintAndGuesses: (label, value, left) =>
			plural(left, {
				one: `Tipp. ${label}: ${value}. Noch ${num(left)} Versuch.`,
				other: `Tipp. ${label}: ${value}. Noch ${num(left)} Versuche.`
			}),
		letterHint: (hint) => `Tipp. ${hint}.`,
		guessesLeft: (left) =>
			plural(left, { one: `Noch ${num(left)} Versuch.`, other: `Noch ${num(left)} Versuche.` }),
		livesLeft: (left) => `Noch ${num(left)} Leben.`,
		sortPieceOut: (name) => `${name}, noch an keiner Position`,
		sortPieceAt: (name, position) => `${name}, Position ${num(position)}`,
		boardToday: (count) => `Rangliste von heute: ${people(count)}.`,
		boardStreaks: (count) => `Rangliste der Serien: ${people(count)}.`,
		boardWeek: (game, count) => `${game}, diese Woche: ${people(count)}.`,
		boardAllTime: (game, count) => `${game}, insgesamt: ${people(count)}.`,
		rowStreak: (rank, name, streak) => `Platz ${num(rank)}: ${name}. Serie: ${days(streak)}.`,
		rowStreakMine: (rank, name, streak) =>
			`Platz ${num(rank)}: ${name} (du). Serie: ${days(streak)}.`,
		rowScore: (rank, name, correct, total) =>
			`Platz ${num(rank)}: ${name}. Ergebnis: ${num(correct)} von ${num(total)}.`,
		rowScoreMine: (rank, name, correct, total) =>
			`Platz ${num(rank)}: ${name} (du). Ergebnis: ${num(correct)} von ${num(total)}.`,
		rowTimed: (rank, name, correct, total, time) =>
			`Platz ${num(rank)}: ${name}. Ergebnis: ${num(correct)} von ${num(total)}. Zeit: ${time}.`,
		rowTimedMine: (rank, name, correct, total, time) =>
			`Platz ${num(rank)}: ${name} (du). Ergebnis: ${num(correct)} von ${num(total)}. Zeit: ${time}.`
	}
};
