import { list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

type Games = Messages['games'];

/** A level in a line of small text: "Europa, leicht". */
const levelInLine = {
	easy: 'leicht',
	medium: 'mittel',
	hard: 'schwer',
	all: 'alle Stufen'
};

const common: Games['common'] = {
	quit: 'Abbrechen',
	changeGame: 'Spiel ändern',
	preparing: 'Warte einen Moment. Das Spiel des Tages wird vorbereitet.',
	showAnswer: 'Antwort zeigen',
	answerIs: (name) => `Die Antwort: ${name}.`,

	howHard: 'Schwierigkeit',
	levels: { easy: 'Leicht', medium: 'Mittel', hard: 'Schwer', all: 'Alle' },
	placesOfLevel: {
		easy: 'Die größten und bekanntesten Länder',
		medium: 'Mittelgroße Länder',
		hard: 'Kleine Länder',
		all: 'Alle Gebiete'
	},

	whichFigures: 'Welche Werte',
	allFigures: (count) => `Alle ${num(count)}`,
	allFiguresDetail: 'Werte aus allen Gruppen',
	groupExamples: (names) => `Zum Beispiel: ${list(names)}`,

	title: (where, level) => `${where}, ${levelInLine[level]}`,
	done: (game, title) => `${game} · ${title} · beendet`,
	doneBare: (game) => `${game} · beendet`,

	progress: {
		pair: (n, total, title) => `Paar ${num(n)} von ${num(total)} · ${title}`,
		map: (n, total, where) => `Karte ${num(n)} von ${num(total)} · ${where}`,
		place: (n, total, title) => `Gebiet ${num(n)} von ${num(total)} · ${title}`,
		route: (n, total, title) => `Route ${num(n)} von ${num(total)} · ${title}`,
		set: (n, total, title) => `Gruppe ${num(n)} von ${num(total)} · ${title}`
	},

	start: {
		pairs: (n) => plural(n, { one: `Start: ${num(n)} Paar`, other: `Start: ${num(n)} Paare` }),
		maps: (n) => plural(n, { one: `Start: ${num(n)} Karte`, other: `Start: ${num(n)} Karten` }),
		places: (n) => plural(n, { one: `Start: ${num(n)} Gebiet`, other: `Start: ${num(n)} Gebiete` }),
		routes: (n) => plural(n, { one: `Start: ${num(n)} Route`, other: `Start: ${num(n)} Routen` }),
		sets: (n) => plural(n, { one: `Start: ${num(n)} Gruppe`, other: `Start: ${num(n)} Gruppen` })
	},
	noPlaces: 'Für diese Einstellungen gibt es keine Gebiete',

	howMany: {
		pairs: 'Wie viele Paare',
		maps: 'Wie viele Karten',
		places: 'Wie viele Gebiete',
		routes: 'Wie viele Routen'
	},

	summary: (places, level) => `${places} · ${levelInLine[level]}`,

	guessesLeft: (n) =>
		plural(n, {
			one: `Du hast noch ${num(n)} Versuch.`,
			other: `Du hast noch ${num(n)} Versuche.`
		}),
	lastGuess: 'Das ist dein letzter Versuch.'
};

const higher: Games['higher'] = {
	about:
		'Das Spiel zeigt 2 Gebiete und 1 Wert, zum Beispiel Bevölkerung oder Wald. Wähle das Gebiet mit dem höheren Wert.',
	gaps: { easy: 'Weit auseinander', medium: 'Näher beieinander', hard: 'Sehr nah beieinander' },
	figureNote: (name, about) => `${name}. ${about}`,
	correct: (more, less) => `Richtig. ${more.name}: ${more.figure}. ${less.name}: ${less.figure}.`,
	notCorrect: (more, less) =>
		`Nicht richtig. ${more.name}: ${more.figure}. ${less.name}: ${less.figure}.`,
	summaryAll: (places, count, level) =>
		`${places} · alle ${num(count)} Werte · ${levelInLine[level]}`,
	summaryGroup: (places, group, level) => `${places} · Werte: ${group} · ${levelInLine[level]}`
};

const whichFigure: Games['whichFigure'] = {
	about:
		'Die Farben der Karte zeigen 1 Wert, zum Beispiel Regen oder das Medianalter. Die Karte nennt den Namen des Werts nicht. Wähle den Wert aus 4 Namen. Jede Karte zeigt die Welt oder 1 Kontinent.',
	ask: 'Was zeigt diese Karte?',
	darker: 'Eine dunklere Farbe zeigt einen höheren Wert.',
	correct: (name, about) => `Richtig. Die Karte zeigt: ${name}. ${about}`,
	notCorrect: (name) => `Nicht richtig. Die Karte zeigt nicht „${name}“.`,
	summaryAll: (count) => `Alle ${num(count)} Werte · die Welt und jeder Kontinent`,
	summaryGroup: (group) => `Werte: ${group} · die Welt und jeder Kontinent`
};

const answerIsTo: Games['hot']['answerIsTo'] = {
	north: 'Die Antwort liegt in Richtung Norden.',
	'north-east': 'Die Antwort liegt in Richtung Nordosten.',
	east: 'Die Antwort liegt in Richtung Osten.',
	'south-east': 'Die Antwort liegt in Richtung Südosten.',
	south: 'Die Antwort liegt in Richtung Süden.',
	'south-west': 'Die Antwort liegt in Richtung Südwesten.',
	west: 'Die Antwort liegt in Richtung Westen.',
	'north-west': 'Die Antwort liegt in Richtung Nordwesten.'
};

const hot: Games['hot'] = {
	about: (guesses) =>
		`Das Spiel versteckt 1 Gebiet. Rate ein Gebiet. Wenn der Versuch nicht richtig ist, nennt dir das Spiel die Entfernung und die Richtung zur Antwort. Die Farbe des Versuchs auf der Karte zeigt die Entfernung. Du hast ${num(guesses)} Versuche.`,
	ask: 'Finde das versteckte Gebiet.',
	foundFirst: (name) => `Richtig. Die Antwort: ${name}. Du hast sie beim ersten Versuch gefunden.`,
	found: (name, guesses) =>
		plural(guesses, {
			one: `Richtig. Die Antwort: ${name}. Du hast sie mit ${num(guesses)} Versuch gefunden.`,
			other: `Richtig. Die Antwort: ${name}. Du hast sie mit ${num(guesses)} Versuchen gefunden.`
		}),
	answerIsTo,
	clueAway: (name, km, direction) =>
		`${name}: ${num(km)}\u00a0km bis zur Antwort. ${answerIsTo[direction]}`,
	clueNeighbour: (name, direction) =>
		`„${name}“ ist ein Nachbar der Antwort. ${answerIsTo[direction]}`,
	guesses: 'Deine Versuche',
	tileAway: (km, direction) => `${num(km)}\u00a0km bis zur Antwort. ${answerIsTo[direction]}`,
	tileNeighbour: (direction) => `Das ist ein Nachbar der Antwort. ${answerIsTo[direction]}`,
	keyTitle: 'Entfernung bis zur Antwort',
	over: (km) => `Mehr als ${num(km)}\u00a0km`,
	between: (from, to) => `${num(from)}\u00a0km bis ${num(to)}\u00a0km`,
	under: (km) => `Weniger als ${num(km)}\u00a0km`,
	mapAway: (km) => `${num(km)}\u00a0km`,
	mapNeighbour: 'Ein Nachbar der Antwort'
};

const routesInLine = {
	short: 'kurze Routen',
	medium: 'mittlere Routen',
	long: 'lange Routen'
};

const route: Games['route'] = {
	about:
		'Das Spiel nennt 2 Länder, die keine gemeinsame Grenze haben. Gib die Namen der Länder dazwischen ein. Jedes Land muss ein Nachbar des nächsten Landes sein. Verwende so wenige Länder wie möglich. Du kannst die Länder in beliebiger Reihenfolge eingeben.',
	howFar: 'Wie weit auseinander',
	lengths: { short: 'Kurz', medium: 'Mittel', long: 'Lang' },
	between: (fewest, most) => `${num(fewest)} bis ${num(most)} Länder zwischen den 2 Enden`,
	title: (where, length) => `${where}, ${routesInLine[length]}`,
	summary: (places, length) => `${places} · ${routesInLine[length]}`,
	// "von … nach …" needs the article of some names, so a dash joins the 2 ends.
	ends: (from, to) => `${from} – ${to}`,
	instruction: (least) =>
		plural(least, {
			one: `Gib die Namen der Länder dazwischen ein. Jedes Land muss ein Nachbar des nächsten Landes sein. Die kürzeste Route führt durch ${num(least)} Land.`,
			other: `Gib die Namen der Länder dazwischen ein. Jedes Land muss ein Nachbar des nächsten Landes sein. Die kürzeste Route führt durch ${num(least)} Länder.`
		}),
	given: 'Die Länder in deiner Antwort',
	showRoute: 'Route zeigen',
	joinedShortest: (names) => `Richtig. Die Route: ${list(names)}. Keine Route ist kürzer.`,
	joinedLonger: (names, least) =>
		plural(least, {
			one: `Die Route ist vollständig: ${list(names)}. Nur ${num(least)} Land ist nötig.`,
			other: `Die Route ist vollständig: ${list(names)}. Nur ${num(least)} Länder sind nötig.`
		}),
	connected: (name) => `„${name}“ ist mit der Route verbunden.`,
	notConnected: (name) => `„${name}“ ist im Moment nicht mit der Route verbunden.`,
	oneRoute: (names) => `Eine mögliche Route: ${list(names)}.`,
	askedForRoute: 'Du hast dir eine Route zeigen lassen.',
	notNecessary: (names) => `Nicht nötig: ${list(names)}.`,
	longer: 'Deine Route war länger als die kürzeste Route.',
	keyTitle: 'Route',
	keyNotConnected: 'Nicht verbunden',
	keyConnected: 'Verbunden',
	keyEnds: 'Start und Ende'
};

const sortByInLine = { area: 'nach Fläche', population: 'nach Bevölkerung' };

const sort: Games['sort'] = {
	about: (count) =>
		`Das Spiel zeigt ${num(count)} Umrisse. Jeder Umriss füllt seinen Rahmen. Wähle die Umrisse der Reihe nach, vom kleinsten Gebiet bis zum größten Gebiet. Prüfe dann die Reihenfolge.`,
	sortBy: 'Ordnen nach',
	by: {
		area: {
			name: 'Fläche',
			detail: 'Die Fläche jedes Gebiets',
			ask: 'Von der kleinsten bis zur größten Fläche'
		},
		population: {
			name: 'Bevölkerung',
			detail: 'Wie viele Menschen in jedem Gebiet leben',
			ask: 'Von den wenigsten bis zu den meisten Menschen'
		}
	},
	howManySets: (count) => `Wie viele ${num(count)}er-Gruppen`,
	title: (where, by) => `${where}, ${sortByInLine[by]}`,
	summary: (places, by) => `${places} · ${sortByInLine[by]}`,
	instruction: (count) =>
		`Wähle die ${num(count)} Gebiete der Reihe nach. Jeder Umriss füllt seinen Rahmen. Die Größe eines Umrisses zeigt nicht die Größe des Gebiets.`,
	outlineOf: (name) => `Umriss: ${name}`,
	position: (n) => `${num(n)}.`,
	choose: 'Dieses Gebiet wählen',
	toChoose: (n) =>
		plural(n, { one: `Noch ${num(n)} Gebiet wählen`, other: `Noch ${num(n)} Gebiete wählen` }),
	check: 'Reihenfolge prüfen',
	allCorrect: (count) => `Richtig. Alle ${num(count)} sind in der richtigen Reihenfolge.`,
	wrongPositions: (n) =>
		plural(n, {
			one: `Nicht richtig. ${num(n)} Gebiet ist nicht an der richtigen Position.`,
			other: `Nicht richtig. ${num(n)} Gebiete sind nicht an der richtigen Position.`
		}),
	correctOrder: 'Die richtige Reihenfolge',
	rank: (n, name) => `${num(n)}. ${name}`,
	figurePutAt: (figure, n) => `${figure}. Deine Position: ${num(n)}.`,
	places: (names) => list(names),
	missed: (names) => `Nicht an der richtigen Position: ${list(names)}.`
};

// The same sentences as `atlas.totals`.
const drawnAs = (share: string) =>
	`Auf der Karte ist jedes Gebiet so groß wie sein Anteil ${share}.`;

const drawn: Games['resized']['drawn'] = {
	people: drawnAs('an der Bevölkerung'),
	'city-people': drawnAs('an den Menschen, die in Städten leben'),
	'forest-area': drawnAs('am Wald'),
	'farmland-area': drawnAs('an der Landwirtschaftsfläche'),
	'protected-area': drawnAs('an der geschützten Landfläche'),
	earnings: drawnAs('am Wert von allem, was die Welt in einem Jahr herstellt'),
	'co2-total': drawnAs('am CO₂-Ausstoß'),
	'fish-catch': drawnAs('am gefangenen und gezüchteten Fisch'),
	'coffee-crop': drawnAs('an der Kaffeeernte'),
	'cocoa-crop': drawnAs('an der Kakaoernte'),
	'rice-crop': drawnAs('an der Reisernte'),
	'wheat-crop': drawnAs('an der Weizenernte'),
	'banana-crop': drawnAs('an der Bananenernte'),
	'sugar-cane-crop': drawnAs('an der Zuckerrohrernte'),
	'palm-oil-crop': drawnAs('am hergestellten Palmöl')
};

const resized: Games['resized'] = {
	about:
		'Auf der Karte ist jedes Land so groß wie sein Anteil an einer Gesamtmenge, zum Beispiel an den Menschen, am Wald oder an der Landwirtschaftsfläche. Ein Land, das für seine Fläche einen großen Anteil hat, bleibt groß. Ein Land mit einem kleinen Anteil wird klein. Wähle die Gesamtmenge aus 4 Namen.',
	ask: 'Was zeigen die Größen auf dieser Karte?',
	note: 'Die Karte macht jedes Land kleiner, bis seine Fläche seinem Anteil an einer Gesamtmenge entspricht.',
	drawn,
	correct: (total) => `Richtig. ${drawn[total]}`,
	correctKept: (total, kept) => `Richtig. ${drawn[total]} Die Größe bleibt gleich: ${kept}.`,
	notCorrect: (name) => `Nicht richtig. Die Größen zeigen nicht „${name}“.`,
	summary: (maps) =>
		plural(maps, {
			one: `${num(maps)} Karte · die Welt und jeder Kontinent`,
			other: `${num(maps)} Karten · die Welt und jeder Kontinent`
		})
};

/** The letter after a latitude or a longitude: east is O (Osten). */
const side = { N: 'N', S: 'S', E: 'O', W: 'W' };

const north: Games['north'] = {
	about:
		'Das Spiel zeigt 2 Hauptstädte und 1 Richtung. Wähle die Hauptstadt, die weiter in dieser Richtung liegt. Nach deiner Antwort zeigt die Karte die 2 Hauptstädte. Bei Osten und Westen liegen die 2 Hauptstädte immer auf demselben Kontinent.',
	gaps: { easy: 'Weit auseinander', medium: 'Näher beieinander', hard: 'Wenige Grad auseinander' },
	ask: {
		north: 'Welche Hauptstadt liegt weiter nördlich?',
		south: 'Welche Hauptstadt liegt weiter südlich?',
		east: 'Welche Hauptstadt liegt weiter östlich?',
		west: 'Welche Hauptstadt liegt weiter westlich?'
	},
	capitalOf: (capital, country) => `${capital}, ${country}`,
	degrees: (value, letter) =>
		`${num(value, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}°\u00a0${side[letter]}`,
	correct: (answer, other) =>
		`Richtig. ${answer.capital} liegt auf ${answer.degrees}. ${other.capital} liegt auf ${other.degrees}.`,
	notCorrect: (answer, other) =>
		`Nicht richtig. ${answer.capital} liegt auf ${answer.degrees}. ${other.capital} liegt auf ${other.degrees}.`,
	pointLabel: (capital, degrees) => `${capital} ${degrees}`
};

/** "höchste", "dritthöchste", "15.-höchste". */
const NTH = ['zweit', 'dritt', 'viert', 'fünft', 'sechst', 'siebt', 'acht', 'neunt', 'zehnt'];
const ranked = (place: number, end: 'höchste' | 'niedrigste') => {
	if (place === 1) return end;
	const nth = NTH[place - 2];
	return nth ? `${nth}${end}` : `${num(place)}.-${end}`;
};

const mystery: Games['mystery'] = {
	about:
		'Das Spiel beschreibt ein Gebiet und zeigt immer nur 1 Hinweis auf einmal. Die Hinweise nennen seine Größe, seine ungewöhnlichsten Werte, seinen Kontinent, seine Nachbarn und dann seine Hauptstadt. Finde das Gebiet mit so wenigen Hinweisen wie möglich. Ein Versuch, der nicht richtig ist, zeigt den nächsten Hinweis.',
	ask: 'Welches Gebiet ist das?',
	clues: 'Hinweise',
	clue: (n) => `Hinweis ${num(n)}`,
	hint: (more) =>
		plural(more, {
			one: `Gib einen Namen ein oder wähle ein Gebiet auf der Karte. Es gibt noch ${num(more)} Hinweis.`,
			other: `Gib einen Namen ein oder wähle ein Gebiet auf der Karte. Es gibt noch ${num(more)} Hinweise.`
		}),
	lastClue: 'Das war der letzte Hinweis.',
	allFigures: 'Alle Werte dieses Gebiets',
	nextClue: 'Nächsten Hinweis zeigen',
	found: (name, clues) =>
		plural(clues, {
			one: `Richtig. Die Antwort: ${name}. Du hast ${num(clues)} Hinweis gebraucht.`,
			other: `Richtig. Die Antwort: ${name}. Du hast ${num(clues)} Hinweise gebraucht.`
		}),
	notCorrect: (name) =>
		`Nicht richtig. Die Antwort ist nicht „${name}“. Hier ist der nächste Hinweis.`,
	youGuessed: (names) => `Geraten: ${list(names)}.`,
	askedForAnswer: 'Du hast dir die Antwort zeigen lassen.',

	sizeBoth: (people, area) =>
		`Dort leben ${people} Menschen. Land und Seen haben zusammen eine Fläche von ${area}.`,
	sizePeople: (people) => `Dort leben ${people} Menschen.`,
	sizeArea: (area) => `Land und Seen haben zusammen eine Fläche von ${area}.`,
	northHalf: 'Das Gebiet liegt in der nördlichen Hälfte der Welt.',
	southHalf: 'Das Gebiet liegt in der südlichen Hälfte der Welt.',
	figure: (clue) => {
		const first =
			clue.share === null
				? `${clue.name}: ${clue.figure}.`
				: `${clue.name}: ${clue.figure}, ${clue.share} der Gesamtmenge.`;
		const nth = ranked(clue.place, clue.end === 'top' ? 'höchste' : 'niedrigste');
		const among = clue.countries
			? plural(clue.of, { one: `${num(clue.of)} Land`, other: `${num(clue.of)} Ländern` })
			: plural(clue.of, { one: `${num(clue.of)} Gebiet`, other: `${num(clue.of)} Gebieten` });
		return `${first} Das ist der ${nth} Wert von ${among}${clue.joint ? ' (geteilt)' : ''}.`;
	},
	inContinent: (continent) => `Das Gebiet liegt in ${continent}.`,
	inContinentNoCoast: (continent) => `Das Gebiet liegt in ${continent}. Es hat keine Küste.`,
	inContinentIsland: (continent) =>
		`Das Gebiet liegt in ${continent}. Auf allen Seiten ist das Meer.`,
	oneNeighbour: (named) => `Das Gebiet hat nur 1 Nachbarn: ${named}.`,
	oneNeighbourUnnamed: 'Das Gebiet hat nur 1 Nachbarn.',
	// "hat 1 Nachbarn", "hat 5 Nachbarn": the object has the same form for every count.
	neighbours: (count, named) => `Das Gebiet hat ${num(count)} Nachbarn. Einer davon: ${named}.`,
	neighboursUnnamed: (count) => `Das Gebiet hat ${num(count)} Nachbarn.`,
	noNeighboursNorth: (degrees) =>
		`Das Gebiet hat keine Landgrenze. Seine Mitte liegt ${num(degrees, { maximumFractionDigits: 0 })}° nördlich vom Äquator.`,
	noNeighboursSouth: (degrees) =>
		`Das Gebiet hat keine Landgrenze. Seine Mitte liegt ${num(degrees, { maximumFractionDigits: 0 })}° südlich vom Äquator.`,
	capital: (capital) => `Die Hauptstadt: ${capital}.`,
	// "hat 1 Buchstaben", "hat 7 Buchstaben": the same form for every count.
	firstLetter: (letter, letters) =>
		`Der Name beginnt mit ${letter}. Er hat ${num(letters)} Buchstaben.`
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
