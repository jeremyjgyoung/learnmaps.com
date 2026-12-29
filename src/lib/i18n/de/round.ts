import { list, num, plural } from '../format.ts';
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

/** "der Vereinigten Staaten", "von Mexiko". Only one of the 10 lands has an article. */
const ofLand = (the: string) =>
	the === 'die Vereinigten Staaten' ? 'der Vereinigten Staaten' : `von ${the}`;

const outOf = (right: number, total: number) => `${num(right)} von ${num(total)}`;

const firstTry = (right: number, total: number) =>
	`${outOf(right, total)} beim ersten Versuch richtig`;

const daysOf = (n: number) => plural(n, { one: `${num(n)} Tag`, other: `${num(n)} Tage` });

const streakIs = (days: number) => `Deine Serie: ${daysOf(days)}.`;

const games = (n: number) => plural(n, { one: `${num(n)} Spiel`, other: `${num(n)} Spiele` });

const countries = (n: number) => plural(n, { one: `${num(n)} Land`, other: `${num(n)} Länder` });

const counted = {
	place: (n: number) => plural(n, { one: `${num(n)} Gebiet`, other: `${num(n)} Gebiete` }),
	capital: (n: number) =>
		plural(n, { one: `${num(n)} Hauptstadt`, other: `${num(n)} Hauptstädte` }),
	flag: (n: number) => plural(n, { one: `${num(n)} Flagge`, other: `${num(n)} Flaggen` })
};

/** The same nouns after "von", where the count is always 2 or more. */
const DATIVE = { place: 'Gebieten', capital: 'Hauptstädten', flag: 'Flaggen' };

type Due = readonly { skill: keyof typeof counted; n: number }[];

const dueList = (due: Due) => list(due.map((d) => counted[d.skill](d.n)));

const withOutline = (feedback: string, outline: boolean) =>
	outline ? `${feedback} Finde den Umriss, der pulsiert.` : feedback;

export const round: Messages['round'] = {
	settingUp: 'Deine Runde wird vorbereitet …',

	score: {
		firstTry,
		ring: (value, total) => `${num(value)}/${num(total)}`,
		ringCaption: '1. Versuch',
		ringLabel: (value, total, caption) => `${outOf(value, total)} ${caption}`
	},

	play: {
		seeResults: 'Ergebnis ansehen',
		next: 'Weiter',
		progress: (answered, total, right) =>
			`${outOf(answered, total)} Fragen beantwortet. ${firstTry(right, answered)}.`
	},

	results: {
		complete: 'Runde beendet',
		perfect: 'Perfekte Runde',
		accuracy: 'Genauigkeit',
		percent: (share) => num(share, { style: 'percent', maximumFractionDigits: 0 }),
		time: 'Zeit',
		missed: 'Sieh dir diese noch einmal an',
		chose: (names) => `Gewählt: ${list(names)}.`,
		askedForAnswer: 'Du hast dir die Antwort zeigen lassen.',
		notFirstTry: 'Beim ersten Versuch nicht richtig.',
		replayMissed: (n) =>
			plural(n, {
				one: `Nur die ${num(n)} nicht richtige noch einmal spielen`,
				other: `Nur die ${num(n)} nicht richtigen noch einmal spielen`
			}),
		again: 'Noch einmal spielen'
	},

	setup: {
		games: 'Spiele',
		change: 'Runde ändern',
		kept: 'Deine Auswahl wird gespeichert.',
		where: 'Wo',
		everywhere: 'Überall',
		places: counted.place,
		whichPlaces: 'Welche Gebiete',
		countriesOnly: 'Nur Länder',
		countriesOnlyDetail: 'UN-Mitglieder, UN-Beobachter, Taiwan und Kosovo',
		withTerritories: 'Mit Territorien',
		addsSuchAs: (n, examples) =>
			`Dazu kommen ${num(n)} Territorien, zum Beispiel ${list(examples)}.`,
		adds: (n, names) =>
			plural(n, {
				one: `Dazu kommt ${num(n)} Territorium: ${list(names)}.`,
				other: `Dazu kommen ${num(n)} Territorien: ${list(names)}.`
			}),
		noTerritories: 'Hier gibt es keine Territorien.',
		length: (n) => num(n),
		all: 'Alle',
		detail: (detail) => `: ${detail}`
	},

	after: {
		playLeaderboardRound: 'Ranglistenrunde spielen',
		countsForLeaderboard: 'Dein Ergebnis zählt für die Rangliste.',
		leaderboardRound: 'Ranglistenrunde',
		score: (right, total, time) => `${outOf(right, total)} in ${time}.`,
		sendToFriend: 'Schick den Link an Freunde. Sie bekommen dieselben Fragen.',
		challengeFriend: 'Freunde herausfordern',
		anotherLeaderboardRound: 'Noch eine Ranglistenrunde spielen',
		challenge: 'Herausforderung',
		friendScore: (name, right, total, time) =>
			name
				? `${name}: ${outOf(right, total)} richtig in ${time}.`
				: `Ein Freund oder eine Freundin hat ${outOf(right, total)} in ${time} geschafft.`,
		yourScore: (right, total, time) => `Du hast ${outOf(right, total)} in ${time} geschafft.`,
		youWin: 'Du gewinnst.',
		theyWin: 'Diesmal gewinnt die andere Person.',
		tie: 'Unentschieden.',
		sendScoreBack: 'Dein Ergebnis zurückschicken',
		shareWords: (right, total, game) =>
			`Mein Ergebnis in „${game}“ auf Learn Maps: ${outOf(right, total)}. Schaffst du ein besseres Ergebnis?`,
		todayKept: 'Dein Ergebnis von heute steht auf der Rangliste.',
		bestThisWeek: 'Das ist dein bestes Ergebnis diese Woche.',
		seeLeaderboard: 'Rangliste ansehen',
		firstTryCounts: 'Heute zählt nur dein erster Versuch.',
		notBest:
			'Das ist nicht dein bestes Ergebnis diese Woche. Dein früheres Ergebnis bleibt auf der Rangliste.',
		notSent: 'Dieses Ergebnis konnte nicht an die Rangliste gesendet werden.',
		signIn: 'Melde dich an, um deine Ergebnisse auf die Rangliste zu setzen'
	},

	daily: {
		kicker: (day) => `Spiel des Tages · Tag ${num(day)}`,
		streak: streakIs,
		tomorrow: (game) => `Das Spiel von morgen: „${game}“.`,
		share: 'Teilen',
		linkCopied: 'Der Link ist kopiert. Füge ihn ein, wo du willst.',
		resultCopied: 'Das Ergebnis ist kopiert.',
		notCopied: 'Dieser Browser kann das Ergebnis nicht kopieren.',
		done: (right, total, days) => `Beendet. ${firstTry(right, total)}. ${streakIs(days)}`,
		continueStreak: (about, days) =>
			plural(days, {
				one: `${about} Setz deine Serie von ${num(days)} Tag fort.`,
				other: `${about} Setz deine Serie von ${num(days)} Tagen fort.`
			}),
		result: (o) =>
			[
				`Learn Maps · Tag ${num(o.day)} · ${o.game}`,
				`${o.squares} ${firstTry(o.right, o.total)}`,
				`Serie: ${daysOf(o.streak)}`
			].join('\n'),
		today: 'Heute',
		todayDone: 'Heute · beendet'
	},

	share: {
		button: 'Teilen',
		copied: 'Der Link ist kopiert.',
		notCopied: 'Dieser Browser kann den Link nicht kopieren.',

		cards: {
			site: {
				kicker: (n) => `Atlas · Lektionen · ${games(n)}`,
				title: 'Die Welt auf einer Karte lernen',
				line: 'Entdecke jedes Land: Flagge, Hauptstadt, Werte. Dann teste dich.'
			},
			play: {
				kicker: (n) => `Spielen · ${games(n)}`,
				title: 'Wähle ein Spiel',
				line: 'Flaggen, Hauptstädte, Grenzen, Umrisse und jeden Tag ein neues Spiel.'
			},
			pages: {
				learn: {
					kicker: 'Lernen',
					title: 'Die Länder lernen',
					line: 'Lerne einen Kontinent nach dem anderen, ein Land nach dem anderen.'
				},
				review: {
					kicker: 'Spielen',
					title: 'Wiederholung',
					line: 'Was nicht richtig war, wird noch einmal gefragt, bis du es weißt.'
				},
				leaderboard: {
					kicker: 'Spielen',
					title: 'Rangliste',
					line: 'Spiel des Tages, längste Serien und die beste Runde jedes Spiels.'
				},
				compare: {
					kicker: 'Atlas',
					title: 'Zwei Werte',
					line: 'Jedes Land ist ein Punkt. Zwei Werte bestimmen seine Position.'
				},
				trueSize: {
					kicker: 'Atlas',
					title: 'Wahre Größe',
					line: 'Zieh ein Land nach Norden oder Süden. Sieh, wie die Karte es dehnt.'
				},
				projections: {
					kicker: 'Atlas',
					title: 'Projektionen',
					line: 'Vier Arten, dieselbe Welt zu zeichnen, und was jede Art dehnt.'
				},
				sources: {
					kicker: 'Learn Maps',
					title: 'Quellen und Lizenzen',
					line: 'Die Quellen der Karten und der Werte.'
				},
				privacy: {
					kicker: 'Learn Maps',
					title: 'Datenschutz',
					line: 'Was die Website speichert und wie du es löschen kannst.'
				},
				terms: {
					kicker: 'Learn Maps',
					title: 'Nutzungsbedingungen',
					line: 'Die Bedingungen für die Nutzung der Website, in einfachen Worten.'
				}
			},
			atlasKicker: (group) => `Atlas · ${group}`,
			learnKicker: (n) => `Lernen · ${countries(n)}`,
			learnLine: 'Sieh dir ein Land nach dem anderen an. Dann teste dich.',
			quizKicker: (quiz, n) => `${quiz} · ${countries(n)}`,
			quizLine: 'Finde jedes Land auf der Karte oder benenne das markierte Land.',
			gameKicker: (group) => `Spielen · ${group}`,
			landLearnKicker: (count, many) => `Lernen · ${num(count)} ${many}`,
			landLearnTitle: (many, the) => `Die ${many} ${ofLand(the)}`,
			landLearnLine: (many) => `Sieh dir die ${many} nacheinander an.`,
			landLine: (tagline) => `${tagline}.`,
			countryKicker: (continent) => `${continent} · Land`,
			territoryKicker: (continent) => `${continent} · Territorium`,
			placeLine: (capital) =>
				capital
					? `Hauptstadt: ${capital}. Flagge, Nachbarn und Werte sind auf der Karte.`
					: 'Flagge, Nachbarn und Werte sind auf der Karte.',
			scoreKicker: (game) => `${game || 'Learn Maps'} · Herausforderung`,
			scoreTitle: (right, total) => `Besser als ${outOf(right, total)}?`,
			scoreTitleAt: (right, total, game) =>
				`Schaffst du ein besseres Ergebnis als ${outOf(right, total)} ${game ? `in „${game}“` : 'auf Learn Maps'}?`,
			scoreLine: (name, right, total, time) =>
				name
					? `${name}: ${outOf(right, total)} richtig in ${time}. Spiel dieselben Fragen.`
					: `Jemand hat ${outOf(right, total)} in ${time} geschafft. Spiel dieselben Fragen.`,
			scoreLinePlay: (name, right, total, time) =>
				name
					? `${name}: ${outOf(right, total)} richtig in ${time}. Spiel dieselbe Runde.`
					: `Ein Freund oder eine Freundin hat ${outOf(right, total)} in ${time} geschafft. Spiel dieselbe Runde.`
		}
	},

	review: {
		title: 'Wiederholung',
		count: counted,
		link: (due) => `${dueList(due)} wiederholen`,
		dueToday: (due) => `Heute ${dueList(due)} wiederholen`,
		nothingDue: 'Heute gibt es nichts zu wiederholen',
		loading: 'Die Fragen für heute werden gesucht …',
		how: (gaps) =>
			'Was du in einem Spiel beim ersten Versuch nicht richtig beantwortest, wird am nächsten Tag in der Wiederholung noch einmal gefragt. ' +
			`Jedes Mal, wenn du es beim ersten Versuch richtig beantwortest, wird es später noch einmal gefragt: nach ${list(gaps.map((g) => num(g)))} Tagen. ` +
			'Danach weißt du es.',
		start: (skill, n, total) =>
			n < total
				? `Start: ${num(n)} von ${num(total)} ${DATIVE[skill]}`
				: `Start: ${counted[skill](n)}`,
		playGame: 'Ein Spiel spielen',
		later: 'Später noch einmal gefragt',
		tomorrow: (n) => plural(n, { one: `${num(n)} Frage morgen`, other: `${num(n)} Fragen morgen` }),
		thisWeek: (n) =>
			plural(n, {
				one: `${num(n)} Frage später diese Woche`,
				other: `${num(n)} Fragen später diese Woche`
			}),
		afterThisWeek: (n) =>
			plural(n, {
				one: `${num(n)} Frage nach dieser Woche`,
				other: `${num(n)} Fragen nach dieser Woche`
			}),
		doneKicker: 'Wiederholung · beendet',
		backToPlay: 'Zurück zu „Spielen“',
		progress: (n, total) => `Wiederholung · ${outOf(n, total)}`,
		quit: 'Abbrechen',
		find: (name) => `Finde: ${name}`,
		findHow: (one) =>
			`Wähle ${put(one, 'den', 'die', 'das')} auf der Karte. Mit einer Tastatur: Drück Tab, um dich zu bewegen, und Enter, um zu wählen.`,
		capitalOf: (name) => `${name}: Wie heißt die Hauptstadt?`,
		whoseFlag: 'Wessen Flagge ist das?',
		flagAlt: 'Die Flagge zum Benennen',
		whichHighlighted: (one) => `${put(one, 'Welcher', 'Welche', 'Welches')} ist markiert?`,

		feedback: {
			capital: (city, name) => `Richtig. ${name}: Die Hauptstadt ist ${city}.`,
			flag: (name) => `Richtig. Flagge: ${name}.`,
			placeWithCapital: (name, capital) => `Richtig: ${name}. Hauptstadt: ${capital}.`,
			place: (name) => `Richtig: ${name}.`,
			notThat: (name) => `„${name}“ ist nicht richtig. Versuch es noch einmal.`,
			close: (chosen, target, outline) =>
				withOutline(
					`Knapp daneben. Das ist: ${chosen}. Gesucht ist ein Nachbar: ${target}.`,
					outline
				),
			notCorrect: (chosen, outline) => withOutline(`Nicht richtig. Das ist: ${chosen}.`, outline)
		}
	},

	playPage: {
		title: 'Spielen',
		games,
		leaderboard: 'Rangliste',
		heading: 'Wähle ein Spiel',
		again: 'Noch einmal spielen',
		land: (count, many, n) => `${num(count)} ${many} · ${games(n)}`
	},

	motion: {
		label: 'Bewegung',
		levels: { smooth: 'Fließend', slow: 'Sehr langsam', off: 'Aus' }
	},

	picker: {
		world: 'Die Welt',
		seen: (seen, total) => `${outOf(seen, total)} gesehen`,
		topSeen: (top, seen, total) => `Die ersten ${num(top)} · ${outOf(seen, total)} gesehen`
	},

	related: {
		heading: 'Probier es in einem Spiel aus'
	}
};
