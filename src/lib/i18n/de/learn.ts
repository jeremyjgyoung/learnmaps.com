import { atStart, list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

/** The gender of each noun that comes as a value: 0 der, 1 die, 2 das. */
const GENDER: Record<string, 0 | 1 | 2> = {
	Land: 2,
	Territorium: 2,
	Bundesland: 2,
	Bundesstaat: 0,
	Föderationseinheit: 1,
	Provinz: 1,
	Region: 1,
	Gemeinschaft: 1,
	Stadt: 1,
	Präfektur: 1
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

/** The plural of a noun after "zu den" and "von": "Länder" → "Ländern". */
const dative = (many: string) =>
	many
		.split(' und ')
		.map((noun) => (/[ns]$/.test(noun) ? noun : `${noun}n`))
		.join(' und ');

/** A land after "zu". Only one of the 10 lands has an article. */
const toLand = (the: string) =>
	`zu ${the === 'die Vereinigten Staaten' ? 'den Vereinigten Staaten' : the}`;

/** `continent` is the name of a continent, or null for the whole world. */
const within = (continent: string | null) => (continent ? `in ${continent}` : 'weltweit');

/** "Höchster Wert", "Dritthöchster Wert", "11.-höchster Wert" */
const NTH = [
	'',
	'',
	'Zweit',
	'Dritt',
	'Viert',
	'Fünft',
	'Sechst',
	'Siebt',
	'Acht',
	'Neunt',
	'Zehnt'
];
const highest = (n: number) =>
	n === 1 ? 'Höchster Wert' : `${n in NTH ? NTH[n] : `${num(n)}.-`}höchster Wert`;

const among = (of: number, continent: string | null) => `von ${num(of)} ${within(continent)}`;

const playToSee = 'Spiel ein Spiel und sieh, wie viel du noch weißt.';

export const learn: Messages['learn'] = {
	common: {
		title: 'Lernen',
		noScores: 'Lernen · hier zählt kein Ergebnis',
		back: '‹ Zurück',
		next: 'Weiter ›',
		finish: 'Fertig ›',
		anotherLesson: 'Andere Lektion',
		backToLearn: '‹ Lernen',
		lastLesson: 'Deine letzte Lektion',
		continueWith: (name) => `Fortsetzen: ${name}`,
		seen: (seen, total) => `${num(seen)} von ${num(total)} gesehen`,
		seenChoose: (seen, total) =>
			`${num(seen)} von ${num(total)} gesehen · wähle einen Namen, um ihn zu öffnen`,
		capital: 'Hauptstadt',
		neighbours: 'Nachbarn',
		neighbourList: (names) => list(names),
		more: (name) => `Mehr: ${name} ›`
	},

	topics: {
		places: {
			name: 'Gebiete',
			about: 'Lerne die Lage jedes Landes, seine Hauptstadt und seine Nachbarn.'
		},
		population: {
			name: 'Bevölkerung',
			about: 'Lerne, wie viele Menschen in jedem Land leben und wie dicht jedes Land besiedelt ist.'
		},
		size: {
			name: 'Größe',
			about:
				'Lerne, wie groß jedes Land ist und wie viel seiner Landfläche Wald oder Landwirtschaftsfläche ist.'
		},
		income: {
			name: 'Wirtschaftsleistung pro Person',
			about:
				'Lerne, welchen Wert alles hat, was ein Land pro Person herstellt. Lerne auch, wie lange die Menschen dort leben und zur Schule gehen.'
		},
		climate: {
			name: 'Klima',
			about:
				'Lerne, wie warm es in jedem Land in einem Jahr war und wie viel Regen und Schnee dort fiel.'
		}
	},

	theWorld: 'Die Welt',

	standing: {
		highest: (of, continent) => `Höchster Wert ${among(of, continent)}`,
		jointHighest: (of, continent) => `Höchster Wert (geteilt) ${among(of, continent)}`,
		lowest: (of, continent) => `Niedrigster Wert ${among(of, continent)}`,
		nth: (place, of, continent) => `${highest(place)} ${among(of, continent)}`,
		jointNth: (place, of, continent) => `${highest(place)} (geteilt) ${among(of, continent)}`
	},

	index: {
		heading: 'Was möchtest du lernen?',
		topic: 'Thema',
		oneAtATime: 'Die Lektion zeigt ein Land nach dem anderen.',
		inOrder: 'Die Lektion zeigt die Länder der Reihe nach. Der höchste Wert kommt zuerst.',
		whichContinent: 'Welcher Kontinent?',
		worldOrContinent: 'Die Welt oder ein Kontinent',
		lands: 'Ein Land im Detail',
		landProgress: (tagline, seen, total) => `${tagline} · ${num(seen)} von ${num(total)} gesehen`
	},

	lesson: {
		title: (continent) => `${continent} lernen`,
		at: (continent, n, total) => `${continent} lernen · ${num(n)} von ${num(total)}`,
		done: (continent) => `${continent} lernen · abgeschlossen`,
		sawAll: (n) => `Du hast alle ${num(n)} Gebiete gesehen`,
		doneAbout: (continent) =>
			`Die Lektion hat jedes Gebiet in ${continent} gezeigt: seine Lage, seine Hauptstadt und seine Nachbarn. ${playToSee}`,
		status: 'Status',
		ownName: 'Eigener Name',
		noLandBorders: 'Keine Landgrenzen',
		listLabel: (continent) => `Gebiete in ${continent}`,
		quiz: (continent) => `Quiz zu ${continent} starten`
	},

	topic: {
		title: (topic, where) => `${topic}: ${where}`,
		kicker: (where, topic) => `${where} · ${topic}`,
		kickerAt: (where, topic, n, total) => `${where} · ${topic} · ${num(n)} von ${num(total)}`,
		kickerDone: (where, topic) => `${where} · ${topic} · abgeschlossen`,
		sawAll: (n) => `Du hast alle ${num(n)} Länder gesehen`,
		sawTop: (n) => `Du hast die ersten ${num(n)} Länder gesehen`,
		summary: (figure, continent, most) => `${figure} ${within(continent)}. ${most} zuerst.`,
		regionOrder: (region, most) => `${region} · ${most} zuerst`,
		rankInWorld: (place, of) => `Platz ${num(place)} von ${num(of)} Ländern weltweit`,
		rankInContinent: (place, of, continent) => `Platz ${num(place)} von ${num(of)} in ${continent}`,
		rankInBoth: (place, of, continent, worldPlace, worldOf) =>
			`Platz ${num(place)} von ${num(of)} in ${continent} · Platz ${num(worldPlace)} von ${num(worldOf)} weltweit`,
		shareOf: (continent) => (continent ? `Anteil an ${continent}` : 'Anteil an der Welt'),
		listLabel: (topic, continent) => `${topic} ${within(continent)}, der Reihe nach`,
		figuresFor: (year) => `Die Werte sind aus dem Jahr ${year}.`,
		atlasLink: 'Alle Gebiete und die Quellen im Atlas ansehen'
	},

	continueCard: {
		kicker: 'Lernen fortsetzen',
		figure: (topic, continent) => `${topic}: ${continent ?? 'Die Welt'}`,
		continueFigure: (topic, continent) => `Fortsetzen: ${topic}, ${continent ?? 'die Welt'}`,
		newHere: 'Bist du neu auf der Website?',
		learnContinent: 'Einen Kontinent lernen',
		aboutLesson: 'Die Lektion zeigt ein Land nach dem anderen. Hier zählt kein Ergebnis.'
	},

	land: {
		title: (the, count, many) => `${atStart(the)}: die ${num(count)} ${many}`,
		heading: (the) => atStart(the),
		chosen: (name) => `Gewählt: ${name}.`,
		seen: (seen, count, many) => `${num(seen)} von ${num(count)} ${dative(many)} gesehen`,
		intro: (tagline, one) =>
			`${tagline}. Wähle ${put(one, 'einen', 'eine', 'ein')} auf der Karte. Du kannst auch die Lektion starten oder ein Spiel spielen.`,
		learnUnits: (count, many) => `${num(count)} ${many} lernen`,
		lessonWithCapitals: (one) =>
			`Die Lektion zeigt jeweils ${put(one, 'einen', 'eine', 'ein')}: die Lage, die Hauptstadt und die Nachbarn.`,
		lessonNoCapitals: (one) =>
			`Die Lektion zeigt jeweils ${put(one, 'einen', 'eine', 'ein')}: die Lage und die Nachbarn.`,
		byRegion: (many, label) => `${many} nach ${label}`,
		figures: (many) => `Werte für die ${many}`,
		chooseFigure: 'Wähle einen, um die Karte einzufärben',
		onTheMap: (unit) => `Auf der Karte · ${unit}`,
		plainMap: 'Karte ohne Werte',
		games: 'Spiele'
	},

	landLesson: {
		backTo: (name) => `‹ ${name}`,
		at: (many, n, total) => `${many} lernen · ${num(n)} von ${num(total)}`,
		done: (many) => `${many} lernen · abgeschlossen`,
		sawAll: (n, many) => `Du hast alle ${num(n)} ${many} gesehen`,
		doneAbout: (many) => `Du hast die Lektion zu den ${dative(many)} abgeschlossen. ${playToSee}`,
		backToLand: (the) => `Zurück ${toLand(the)}`,
		largestCity: 'Größte Stadt',
		cityIsCapital: (city) => `${city}, zugleich die Hauptstadt`,
		type: 'Art',
		languages: 'Sprachen',
		// The label before it can end in "seit" ("Bundesstaat seit"), so the year stands alone.
		joinedIn: (year) => `${year}`,
		joinedInOrder: (year, order, count) => `${year}, als ${num(order)}. von ${num(count)}`,
		noNeighbour: (one) => put(one, 'Kein anderer', 'Keine andere', 'Kein anderes'),
		listLabel: (many) => `Die ${many}`,
		quizUnits: (many) => `Quiz zu den ${dative(many)} starten`,
		quizCapitals: () => 'Quiz zu den Hauptstädten starten'
	},

	scope: {
		all: (count) => `Alle ${num(count)}`,
		every: (one) => put(one, 'Jeder', 'Jede', 'Jedes'),
		count: (n, one, many) => plural(n, { one: `${num(n)} ${one}`, other: `${num(n)} ${many}` }),
		allNamed: (count, many) => `Alle ${num(count)} ${many}`
	},

	map: {
		world: 'Weltkarte',
		country: 'Land'
	}
};
