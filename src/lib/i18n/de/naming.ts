import { num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

/** The gender of each kind of feature: 0 der, 1 die, 2 das. */
const GENDER: Record<string, 0 | 1 | 2> = {
	Fluss: 0,
	See: 0,
	Gebirge: 2,
	Wüste: 1,
	Meer: 2,
	Ozean: 0
};

/** A kind of feature with the word that agrees with it. */
const put = (kind: string, der: string, die: string, das: string) =>
	`${[der, die, das][GENDER[kind] ?? 2]} ${kind}`;

// "hat 1 Buchstaben", "hat 7 Buchstaben": the object has the same form for every count.
const startsWith = (first: string, letters: number, words: number) =>
	words > 1
		? `Der Name beginnt mit ${first}. Er hat ${num(letters)} Buchstaben in ${num(words)} Wörtern.`
		: `Der Name beginnt mit ${first}. Er hat ${num(letters)} Buchstaben.`;

export const naming: Messages['naming'] = {
	kicker: (game, choices) => `${game} · ${choices.join(', ')}`,
	kickerResults: (game, choices) => `${game} · ${choices.join(', ')} · beendet`,
	summary: (where, choices) => [where, ...choices].join(' · '),
	changeGame: 'Spiel ändern',
	clock: (minutes, seconds) => `${num(minutes)}:${num(seconds, { minimumIntegerDigits: 2 })}`,

	setup: {
		about:
			'Gib den Namen jedes Gebiets ein, bis die Karte voll ist. Wähle ein Gebiet auf der Karte und gib dann seinen Namen ein. Die Auswahl unten ändert die Reihenfolge der Gebiete, was du eingibst und was die Runde beendet.',
		start: (n) => plural(n, { one: `Start: ${num(n)} Gebiet`, other: `Start: ${num(n)} Gebiete` }),
		noPlaces: 'Diese Auswahl hat keine Gebiete',

		order: 'Reihenfolge der Gebiete',
		orders: {
			pick: {
				name: 'Du wählst',
				detail: 'Wähle ein Gebiet auf der Karte und gib dann seinen Namen ein.'
			},
			any: {
				name: 'Beliebige Reihenfolge',
				detail:
					'Gib die Namen in beliebiger Reihenfolge ein. Die Karte färbt jedes Gebiet ein, wenn du seinen Namen eingibst.'
			},
			next: {
				name: 'Eins nach dem anderen',
				detail: 'Die Karte markiert ein Gebiet, dann das nächste Gebiet.'
			},
			chain: {
				name: 'Nachbarn',
				detail:
					'Du kannst nur die Nachbarn der Gebiete wählen, die fertig sind. Die Inseln kommen zuletzt.'
			},
			flag: {
				name: 'Nach Flagge',
				detail:
					'Das Spiel zeigt eine Flagge. Wenn du das Gebiet dazu benennst, färbt die Karte dieses Gebiet ein.'
			}
		},

		what: 'Was du eingibst',
		whats: {
			country: { name: 'Namen', detail: 'Gib den Namen jedes Gebiets ein.' },
			capital: { name: 'Hauptstädte', detail: 'Gib die Hauptstadt jedes Gebiets ein.' }
		},

		which: 'Wie viele',
		all: 'Alle',
		allDetail: (n) => plural(n, { one: `${num(n)} Gebiet`, other: `${num(n)} Gebiete` }),
		missed: 'In der letzten Runde verpasst',
		missedDetail: (n) =>
			plural(n, {
				one: `${num(n)} Gebiet hier, das du in der letzten Runde nicht beim ersten Versuch benannt hast.`,
				other: `Die ${num(n)} Gebiete hier, die du in der letzten Runde nicht beim ersten Versuch benannt hast.`
			}),
		missedNone: 'Hier gibt es keine verpassten Gebiete.',

		typing: 'Art der Eingabe',
		typings: {
			list: {
				name: 'Mit Liste',
				detail: 'Wähle aus einer Liste der Namen, die zu den eingegebenen Buchstaben passen.'
			},
			free: {
				name: 'Ohne Liste',
				detail:
					'Es gibt keine Liste. Das Spiel akzeptiert einen langen Namen auch mit 1 oder 2 Buchstaben, die nicht richtig sind.'
			}
		},

		ends: 'Was die Runde beendet',
		endings: {
			none: {
				name: 'Kein Limit',
				detail: 'Du spielst, bis die Karte voll ist oder bis du die Runde abbrichst.'
			},
			clock: {
				name: 'Mit Zeitlimit',
				detail: (time, n) =>
					plural(n, {
						one: `Du hast ${time} Minuten für ${num(n)} Gebiet.`,
						other: `Du hast ${time} Minuten für diese ${num(n)} Gebiete.`
					})
			},
			lives: {
				name: (n) => `${num(n)} Leben`,
				detail: (n) =>
					plural(n, {
						one: `Die Runde endet nach ${num(n)} Namen, der nicht richtig ist.`,
						other: `Die Runde endet nach ${num(n)} Namen, die nicht richtig sind.`
					}),
				notWithAnyOrder: (order) => `Nicht möglich mit „${order}“.`
			}
		}
	},

	play: {
		quit: 'Abbrechen',

		everyCountry: 'Benenne jedes Land',
		everyPlace: 'Benenne jedes Gebiet',
		everyCapital: 'Benenne jede Hauptstadt',
		choosePlace: 'Wähle ein Gebiet und gib dann seinen Namen ein.',
		whichCountry: 'Welches Land ist das?',
		whichPlace: 'Welches Gebiet ist das?',
		capitalOf: (place) => `${place}: Wie heißt die Hauptstadt?`,
		flagCountry: 'Welches Land hat diese Flagge?',
		flagPlace: 'Welches Gebiet hat diese Flagge?',
		flagCapital: 'Wie heißt die Hauptstadt des Gebiets mit dieser Flagge?',
		flagAlt: 'Die Flagge zum Benennen',

		anyOrder:
			'Gib die Namen in beliebiger Reihenfolge ein. Die Karte färbt jedes Gebiet ein, wenn du seinen Namen eingibst.',
		neighboursOpen: (n) =>
			plural(n, {
				one: `Du kannst ${num(n)} Gebiet wählen. Es ist ein Nachbar eines Gebiets, das fertig ist.`,
				other: `Du kannst ${num(n)} Gebiete wählen. Sie sind Nachbarn der Gebiete, die fertig sind.`
			}),
		placesRemain: (n) =>
			plural(n, {
				one: `Noch ${num(n)} Gebiet.`,
				other: `Noch ${num(n)} Gebiete. Beginne mit einem beliebigen Gebiet.`
			}),

		typeCountry: 'Land eingeben',
		typePlace: 'Gebiet eingeben',
		typeCapital: 'Hauptstadt eingeben',

		correct: (name) => `Richtig: ${name}.`,
		correctCapital: (capital, place) => `Richtig. ${place}: Die Hauptstadt ist ${capital}.`,
		notCorrect: (given) =>
			`Nicht richtig. Die Antwort ist nicht „${given}“. Versuch es noch einmal.`,
		notCorrectTyped: (typed) =>
			`Nicht richtig. Die Antwort ist nicht „${typed}“. Versuch es noch einmal.`,
		answerIs: (name) => `Die Antwort: ${name}.`,
		capitalIs: (capital, place) => `${place}: Die Hauptstadt ist ${capital}.`,
		alreadyDone: (name) => `Schon fertig: ${name}.`,
		capitalAlreadyDone: (capital, place) => `${place}: Die Hauptstadt ${capital} ist schon fertig.`,
		notInRound: (typed) => `„${typed}“ ist kein Name in dieser Runde.`,

		firstLetter: 'Ersten Buchstaben zeigen',
		showAnswer: 'Antwort zeigen',

		named: (n, total) => `${num(n)} von ${num(total)} benannt`,
		shown: (n) => `${num(n)} gezeigt`,
		timeLeft: (time) => `Noch ${time}`,
		livesLeft: (n) => `Noch ${num(n)} Leben`
	},

	hints: {
		shown: startsWith,
		heard: (first, letters, words) => `Tipp. ${startsWith(first, letters, words)}`
	},

	map: {
		capitals: 'Hauptstädte',
		places: 'Gebiete',
		shown: 'Gezeigt',
		withHelp: 'Mit Hilfe',
		named: 'Benannt',
		chosen: 'Gewählt'
	},

	results: {
		titles: {
			perfect: 'Perfekte Runde',
			complete: 'Karte vollständig',
			quit: 'Runde abgebrochen',
			time: 'Keine Zeit mehr',
			lives: 'Keine Leben mehr'
		},
		heard: {
			perfect: (named, total) => `Perfekte Runde. Du hast ${num(named)} von ${num(total)} benannt.`,
			complete: (named, total) =>
				`Karte vollständig. Du hast ${num(named)} von ${num(total)} benannt.`,
			quit: (named, total) => `Runde abgebrochen. Du hast ${num(named)} von ${num(total)} benannt.`,
			time: (named, total) => `Keine Zeit mehr. Du hast ${num(named)} von ${num(total)} benannt.`,
			lives: (named, total) => `Keine Leben mehr. Du hast ${num(named)} von ${num(total)} benannt.`
		},
		ring: 'benannt',
		firstTry: 'Beim ersten Versuch',
		outOf: (n, total) => `${num(n)} von ${num(total)}`,
		time: 'Zeit',
		notNamed: (n) => `Nicht benannt: ${num(n)}`,
		outlined: (n) =>
			plural(n, {
				one: 'Die Karte zeigt den Umriss. Bewege den Mauszeiger auf den Umriss, um den Namen zu sehen.',
				other:
					'Die Karte zeigt die Umrisse. Bewege den Mauszeiger auf einen Umriss, um den Namen zu sehen.'
			}),
		helped: (n) =>
			`Mit einem Tipp, nach einem Namen, der nicht richtig war, oder gezeigt: ${num(n)}`,
		capitalAndPlace: (capital, place) => `${capital}, ${place}`,
		playMissed: (n) => `Verpasste spielen: ${num(n)}`,
		playAgain: 'Noch einmal spielen'
	},

	landAndWater: {
		about:
			'Finde ein Objekt auf der Karte nach seinem Namen oder benenne das markierte Objekt. Ein Objekt ist ein Fluss, ein See, ein Gebirge, eine Wüste, ein Meer oder ein Ozean. Du kannst auch den Namen jedes Objekts eingeben. Die Karte zeigt auch die anderen Objekte derselben Art. So wählst du den richtigen Fluss aus den Flüssen in seiner Nähe.',
		startFeatures: (n) =>
			plural(n, { one: `Start: ${num(n)} Objekt`, other: `Start: ${num(n)} Objekte` }),
		startQuestions: (n) =>
			plural(n, { one: `Start: ${num(n)} Frage`, other: `Start: ${num(n)} Fragen` }),

		where: 'Wo',
		everywhere: 'Überall',
		what: 'Was',
		everything: 'Alles',
		features: (n) => plural(n, { one: `${num(n)} Objekt`, other: `${num(n)} Objekte` }),
		noFeatures: 'Keine Objekte hier',
		howMany: 'Wie viele Fragen',

		mode: 'Art der Antwort',
		modes: {
			find: {
				name: 'Finden',
				detail: 'Das Spiel nennt den Namen eines Objekts. Wähle das Objekt auf der Karte.'
			},
			name: {
				name: 'Benennen',
				detail: 'Die Karte markiert ein Objekt. Wähle seinen Namen.'
			},
			all: {
				name: 'Alle benennen',
				detail:
					'Wähle ein Objekt und gib dann seinen Namen ein. Mach weiter, bis jedes Objekt seinen Namen hat.'
			}
		},

		question: (n, total, choices) => `Frage ${num(n)} von ${num(total)} · ${choices.join(', ')}`,
		findHeading: (name) => `Gesucht: ${name}`,
		findLead: (kind) =>
			`Wähle das Objekt auf der Karte. Mit einer Tastatur: Drück Tab, um dich zu bewegen, und Enter, um zu wählen. Gesucht ist ${put(kind, 'ein', 'eine', 'ein')}.`,
		nameHeading: (kind) => `${put(kind, 'Welcher', 'Welche', 'Welches')} ist markiert?`,
		whichKind: (kind) => `${put(kind, 'Welcher', 'Welche', 'Welches')} ist das?`,
		chooseFeature: 'Wähle ein Objekt und gib dann seinen Namen ein.',
		featuresRemain: (n) =>
			plural(n, {
				one: `Noch ${num(n)} Objekt.`,
				other: `Noch ${num(n)} Objekte. Beginne mit einem beliebigen Objekt.`
			}),
		typeName: 'Namen eingeben',

		findNotCorrect: (chosen) => `Nicht richtig. Das ist: ${chosen}. Versuch es noch einmal.`,
		findShown: (chosen, target) =>
			`Nicht richtig. Das ist: ${chosen}. Die Karte markiert jetzt: ${target}.`,

		highlighted: (n) =>
			plural(n, { one: 'Die Karte markiert es.', other: 'Die Karte markiert sie.' }),
		highlightedAndNamed: (n) =>
			plural(n, {
				one: 'Die Karte markiert es und zeigt seinen Namen.',
				other: 'Die Karte markiert sie und zeigt ihre Namen.'
			}),

		preparing: 'Das Spiel des Tages wird vorbereitet.'
	}
};
