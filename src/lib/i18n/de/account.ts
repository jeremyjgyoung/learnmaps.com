import { num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

export const account: Messages['account'] = {
	common: {
		profile: 'Dein Profil',
		signIn: 'Anmelden',
		signOut: 'Abmelden',
		leaderboard: 'Rangliste',
		notNow: 'Jetzt nicht',
		number: (n) => num(n)
	},

	button: {
		label: (name) => `Dein Profil: ${name}`
	},

	page: {
		kicker: 'Konto',
		offTitle: 'Konten sind noch nicht verfügbar',
		offText:
			'Auf dieser Website sind noch keine Konten eingerichtet. Die Website speichert deinen Fortschritt in diesem Browser, so wie immer.',
		backToMap: 'Zurück zur Karte',
		checking: 'Die Website prüft, wer angemeldet ist …',
		noConnection: 'Keine Verbindung',
		unreachable:
			'Die Website kann keine Verbindung zu deinem Konto herstellen. Dein Fortschritt ist in diesem Browser sicher.',
		tryAgain: 'Noch einmal versuchen',
		signedInAs: (email) => `Angemeldet als ${email}`,
		saveFailed:
			'Die Website konnte deinen Fortschritt dieses Mal nicht speichern. Sie versucht es automatisch noch einmal.',
		savedAt: (time) =>
			`Die Website hat deinen Fortschritt um ${time} Uhr in deinem Konto gespeichert.`,
		saving: 'Die Website speichert deinen Fortschritt in deinem Konto …',
		onBoard: 'Auf der Rangliste',
		onBoardYes: 'Die Rangliste zeigt deinen Namen, dein Bild und deine Ergebnisse.',
		onBoardNo: 'Aus. Andere Personen sehen deinen Namen und deine Ergebnisse nicht.',
		save: 'Speichern',
		saved: 'Gespeichert.',
		seeLeaderboard: 'Rangliste ansehen',
		deleteTitle: 'Dein Konto löschen',
		deleteText:
			'Das löscht deine Anmeldung, dein Profil, alle deine Ergebnisse und die Kopie deines Fortschritts in deinem Konto. Du kannst das nicht rückgängig machen. Der Fortschritt in diesem Browser bleibt in diesem Browser.',
		deleteAsk: 'Möchtest du alles endgültig löschen?',
		deleteYes: 'Ja, löschen',
		deleteNo: 'Behalten',
		deleteButton: 'Konto löschen …',
		free: 'Kostenlos · freiwillig',
		saveTitle: 'Speichere deinen Fortschritt',
		saveText:
			'Melde dich an, um das Gelernte auf allen deinen Geräten zu behalten. Wenn du möchtest, kannst du auch deine Ergebnisse auf die Rangliste setzen. Kein Teil der Website braucht ein Konto.',
		places: 'Gebiete',
		inReview: 'In der Wiederholung',
		streak: 'Serie',
		holds:
			'Das ist der Fortschritt, der jetzt in diesem Browser ist. Wenn du dich anmeldest, kommt er in dein Konto.',
		signInFailed: 'Die Anmeldung wurde nicht abgeschlossen. Versuch es noch einmal.',
		withGoogle: 'Weiter mit Google',
		keeps:
			'Wenn du dich anmeldest, speichert die Website deinen Google-Namen, deine E-Mail-Adresse, dein Bild und deinen Fortschritt.',
		whatIsKept: 'Was die Website speichert und wie du es löschst',
		terms: 'Nutzungsbedingungen'
	},

	profile: {
		nameLabel: 'Name auf der Rangliste',
		nameNote: 'Verwende einen Vornamen oder einen Spitznamen. Andere Personen sehen ihn.',
		name: {
			short: (n) => `Verwende mindestens ${num(n)} Zeichen.`,
			long: (n) => `Verwende höchstens ${num(n)} Zeichen.`,
			letters: 'Verwende nur Buchstaben, Ziffern und Leerzeichen.',
			empty: 'Verwende mindestens 1 Buchstaben oder 1 Ziffer.',
			rude: 'Wähle einen anderen Namen.'
		},
		picture: 'Bild',
		animal: 'Tier',
		photo: 'Foto',
		fromGoogle: 'Von Google',
		learntMeans:
			'Ein Gebiet ist gelernt, wenn du dafür mindestens so viele richtige Antworten hast wie Antworten, die nicht richtig sind.'
	},

	join: {
		kicker: 'Angemeldet · dein Fortschritt ist gespeichert',
		title: 'Bei der Rangliste mitmachen?',
		text: 'Wenn du mitmachst, zeigt die Rangliste dein Ergebnis im Spiel des Tages, deine Serie und deine besten Ranglistenrunden. Sie zeigt sie mit diesem Namen und diesem Bild. Sonst zeigt sie nichts über dich.',
		yes: 'Bei der Rangliste mitmachen',
		change: {
			before: 'Du kannst das jederzeit auf der Seite ',
			link: 'Dein Profil',
			after: ' ändern.'
		}
	},

	animals: {
		yours: (n, total) => `Deine Tiere · ${num(n)} von ${num(total)}`,
		locked: (n) => `Gesperrt · noch ${num(n)} freizuschalten`,
		titled: (animal, home) => `${animal}, ${home}`,
		from: (animal, home) => `${animal}, Heimat: ${home}`,
		lockedLabel: (animal) => `${animal}, gesperrt`,
		heading: (animal, home) => `${animal} · ${home}.`,
		how: {
			start: 'Von Anfang an frei',
			learn: (home) => `${home} lernen`,
			play: {
				places: 'Ein Spiel zur Lage der Gebiete zu Ende spielen',
				looks: 'Ein Spiel zu Umrissen oder Flaggen zu Ende spielen',
				capitals: 'Ein Spiel zu Hauptstädten zu Ende spielen',
				figures: 'Ein Spiel zu Werten zu Ende spielen',
				lands: 'Ein Spiel zu den Teilen eines Landes zu Ende spielen'
			},
			daily: 'Das Spiel des Tages spielen',
			streak: (n) =>
				plural(n, {
					one: `Das Spiel des Tages an ${num(n)} Tag spielen`,
					other: `Das Spiel des Tages an ${num(n)} Tagen in Folge spielen`
				}),
			perfect: (n) =>
				`In einer Runde mit ${num(n)} oder mehr Fragen alle Antworten beim ersten Versuch richtig haben`,
			review: 'Eine Runde der Wiederholung zu Ende spielen',
			night: 'Eine Runde in der Nacht zu Ende spielen',
			december: 'Eine Runde im Dezember zu Ende spielen',
			known: (n) => plural(n, { one: `${num(n)} Gebiet lernen`, other: `${num(n)} Gebiete lernen` })
		},
		why: {
			start: 'Dieses Tier ist von Anfang an frei.',
			learn: (home) => `Du hast dieses Land gelernt: ${home}.`,
			play: {
				places: 'Du hast ein Spiel zur Lage der Gebiete zu Ende gespielt.',
				looks: 'Du hast ein Spiel zu Umrissen oder Flaggen zu Ende gespielt.',
				capitals: 'Du hast ein Spiel zu Hauptstädten zu Ende gespielt.',
				figures: 'Du hast ein Spiel zu Werten zu Ende gespielt.',
				lands: 'Du hast ein Spiel zu den Teilen eines Landes zu Ende gespielt.'
			},
			daily: 'Du hast das Spiel des Tages gespielt.',
			streak: (n) =>
				plural(n, {
					one: `Du hast das Spiel des Tages an ${num(n)} Tag gespielt.`,
					other: `Du hast das Spiel des Tages an ${num(n)} Tagen in Folge gespielt.`
				}),
			perfect: 'Alle deine Antworten in einer Runde waren beim ersten Versuch richtig.',
			review: 'Du hast eine Runde der Wiederholung zu Ende gespielt.',
			night: 'Du hast eine Runde in der Nacht zu Ende gespielt.',
			december: 'Du hast eine Runde im Dezember zu Ende gespielt.',
			known: (n) =>
				plural(n, {
					one: `Du hast ${num(n)} Gebiet gelernt.`,
					other: `Du hast ${num(n)} Gebiete gelernt.`
				})
		},
		unlocked: 'Tier freigeschaltet',
		unlockedMore: (n) => `Tier freigeschaltet · noch ${num(n)} zu sehen`,
		use: (animal) => `Als Bild verwenden: ${animal}`,
		next: 'Nächstes Tier',
		continue: 'Weiter',
		signInToUse: {
			before: '',
			link: 'Melde dich an',
			after: ', um es als dein Bild auf der Rangliste zu verwenden.'
		},
		seeAll: 'Alle deine Tiere ansehen'
	},

	leaderboard: {
		title: 'Rangliste',
		kicker: 'Spielen · Rangliste',
		shareTitle: 'Rangliste von Learn Maps',
		share: 'Teilen',
		off: 'Diese Website hat noch keine Rangliste. Die Website speichert deine Ergebnisse und deine Serie in diesem Browser.',
		chooseGame: 'Spiel wählen',
		whichBoard: 'Welche Liste',
		tabs: { today: 'Heute', streaks: 'Serien', game: 'Spiele' },
		dayGame: (day, game) => `Tag ${num(day)} · ${game}.`,
		sameRound: 'Alle bekommen dieselbe Runde. Dein erster Versuch zählt.',
		playToday: 'Spiel des Tages spielen',
		streaksNote:
			'Eine Serie ist die Zahl der Tage in Folge, an denen eine Person das Spiel des Tages gespielt hat. Diese Liste zeigt nur die Serien, die jetzt noch andauern.',
		game: 'Spiel',
		whichScores: 'Welche Ergebnisse',
		thisWeek: 'Diese Woche',
		allTime: 'Insgesamt',
		playRound: 'Ranglistenrunde spielen',
		loading: 'Die Liste wird geladen …',
		failed:
			'Die Website konnte die Liste nicht laden. Prüfe deine Verbindung. Versuch es dann noch einmal.',
		empty: 'Auf dieser Liste steht noch niemand. Mach den Anfang.',
		rank: (n) => num(n),
		you: (name) => `${name} (du)`,
		score: (correct, total) => `${num(correct)}/${num(total)}`,
		days: (n) => plural(n, { one: `${num(n)} Tag`, other: `${num(n)} Tage` }),
		players: (n) =>
			plural(n, {
				one: `${num(n)} Person steht auf dieser Liste.`,
				other: `${num(n)} Personen stehen auf dieser Liste.`
			}),
		signInNote: {
			before: '',
			link: 'Melde dich an',
			after:
				', um deinen Fortschritt zu speichern und deine Ergebnisse auf die Rangliste zu setzen.'
		},
		notOn:
			'Du stehst nicht auf der Rangliste, deshalb sehen andere Personen deine Ergebnisse nicht.',
		joinIt: 'Bei der Rangliste mitmachen',
		rules:
			'Die Reihenfolge richtet sich nach der Zahl der richtigen Antworten beim ersten Versuch, dann nach der Zeit. Der Browser jeder Person sendet die Ergebnisse dieser Person.'
	},

	policy: {
		contact: 'Kontakt:',
		mayUpdate:
			'Wir können diese Seite aktualisieren. Das Datum oben ist das Datum der neuesten Fassung.'
	},

	privacy: {
		title: 'Datenschutz',
		intro: (date) =>
			`Diese Seite erklärt, was Learn Maps erfasst, wie wir es verwenden und wie du es löschst. Letzte Aktualisierung: ${date}.`,
		collectTitle: 'Was wir erfassen',
		collect: {
			browser:
				'Wenn du kein Konto hast, speichert die Website deinen Fortschritt und deine Einstellungen in deinem Browser, auf deinem Gerät.',
			google:
				'Wenn du dich mit Google anmeldest, erhalten wir deinen Namen, deine E-Mail-Adresse und dein Profilbild.',
			progress:
				'Wenn du ein Konto hast, speichern wir auch deinen Lernfortschritt und deine Ergebnisse im Spiel des Tages und in Ranglistenrunden. Wir speichern sie, damit du sie auf mehr als einem Gerät verwenden kannst.',
			board:
				'Wenn du bei der Rangliste mitmachst, speichern wir den Namen und das Bild, die du dafür wählst.',
			technical:
				'Wir zeichnen grundlegende technische Daten und Nutzungsdaten auf, zum Beispiel die IP-Adresse, den Browser und die Seiten, die du ansiehst.'
		},
		useTitle: 'Wie wir es verwenden',
		use: 'Wir verwenden diese Daten, um dein Konto zu betreiben, um deinen Fortschritt auf deinen Geräten gleich zu halten, um die Rangliste zu zeigen und um die Website zu verbessern. Wir verkaufen deine persönlichen Daten nicht. Dienstleister, die uns helfen, die Website zu betreiben, verarbeiten sie für uns.',
		board:
			'Du stehst nur auf der Rangliste, wenn du das wählst. Dann sehen andere Personen den Namen und das Bild, die du gewählt hast, und deine Ergebnisse.',
		challenge:
			'Wenn du den Link zu einer Herausforderung teilst, enthält der Link selbst das Ergebnis und den Namen und das Tier, die du verwendet hast. Jede Person, die den Link hat, kann sie lesen.',
		cookies:
			'Die Website verwendet Cookies und den Speicher deines Browsers, zum Beispiel damit du angemeldet bleibst und um deinen Fortschritt zu speichern.',
		choicesTitle: 'Deine Wahl',
		choices: {
			before: 'Auf der Seite ',
			link: 'Dein Profil',
			after:
				' gibt es die Schaltfläche „Konto löschen“. Sie entfernt dein Konto, deine Ergebnisse und deinen synchronisierten Fortschritt aus unserer Datenbank. Auf dieser Seite kannst du auch die Rangliste verlassen. Um die Daten zu entfernen, die ein Browser gespeichert hat, lösche in diesem Browser die Daten dieser Website.'
		}
	},

	terms: {
		title: 'Nutzungsbedingungen',
		intro: (date) =>
			`Diese Seite nennt die Bedingungen für die Nutzung von Learn Maps. Letzte Aktualisierung: ${date}.`,
		usingTitle: 'Nutzung der Website',
		about:
			'Learn Maps ist eine kostenlose Website, auf der du die Länder der Welt lernst. Sie hat Lektionen und Spiele. Ein Konto ist freiwillig. Wenn du die Website nutzt, stimmst du diesen Bedingungen zu.',
		doNot:
			'Versuch nicht, die Website zu beschädigen oder zu überlasten. Versuch nicht, Zugang zum Konto einer anderen Person zu bekommen. Versuch nicht, die Namen und die Ergebnisse anderer Personen in großen Mengen zu sammeln.',
		accountsTitle: 'Konten und die Rangliste',
		yours: {
			before: 'Du meldest dich mit Google an. Das Konto gehört nur dir. Die Seite ',
			link: 'Datenschutz',
			after: ' erklärt, was wir speichern und wie du es löschst.'
		},
		board:
			'Du wählst, ob du bei der Rangliste mitmachst. Sende nur Ergebnisse aus Runden, die du selbst gespielt hast. Wir können einen Namen oder ein Ergebnis ausblenden oder ein Konto entfernen.',
		dataTitle: 'Die Karten und die Werte',
		data: {
			before: 'Sie stammen aus den Quellen auf der Seite ',
			link: 'Quellen und Lizenzen',
			after:
				'. Jede Quelle hat ihre eigene Lizenz. Die Website ist zum Lernen da. Sie kann veraltet oder nicht richtig sein. Verlass dich deshalb nicht auf sie, wenn es um Reisen, um Navigation oder um amtliche Angelegenheiten geht. Die Website zeigt Grenzen und Namen so, wie diese Quellen sie angeben.'
		},
		asIsTitle: 'So, wie sie ist',
		asIs: 'Wir stellen die Website so bereit, wie sie ist, ohne Garantie. Die Website kann sich ändern, sie kann für einige Zeit nicht verfügbar sein oder sie kann schließen. Du kannst gespeicherten Fortschritt und gespeicherte Ergebnisse verlieren.'
	},

	sources: {
		title: 'Quellen',
		heading: 'Die Quellen der Daten',
		intro:
			'Learn Maps erhebt selbst keine Daten. Diese Seite nennt alle, die die Daten erhoben haben. Sie nennt auch die Lizenz jeder Quelle.',
		mapTitle: 'Die Karte',
		mapChanges:
			'Learn Maps zeichnet die Karte neu in einer einzigen Projektion und zeigt die Antarktis nicht. Learn Maps trennt auch einige Territorien von dem Land, zu dem die Quelle sie zeichnet. Learn Maps misst die Flächen auf dieser Karte.',
		borders:
			'Eine Grenze auf der Karte zeigt, wer das Gebiet kontrolliert, und nicht, wer das Recht darauf hat. Deshalb zeigt die Karte die Krim in Russland, die Golanhöhen in Israel und den größten Teil der Westsahara in Marokko.',
		countries:
			'Die 197 Länder sind die 193 Mitgliedstaaten der Vereinten Nationen, ihre 2 Beobachterstaaten, Taiwan und Kosovo. Taiwan ist auf der Weltkarte ein Land, deshalb enthält die Karte der Provinzen Chinas es nicht.',
		usaTitle: 'Die Vereinigten Staaten',
		usaMap:
			'Die Karte der Bundesstaaten zeigt Alaska und Hawaii unter dem Südwesten, so wie die meisten Karten der Vereinigten Staaten. Sie zeigt Alaska kleiner als die anderen Bundesstaaten. Die 4 Regionen sind die Regionen des Census Bureau.',
		physicalTitle: 'Land und Wasser',
		physical:
			'Learn Maps behält etwa 100 der bekanntesten Objekte. Learn Maps vereinfacht ihre Umrisse und zeichnet sie neu in der Projektion der Karte.',
		flagsTitle: 'Flaggen',
		figuresTitle: 'Die Werte',
		downloaded: (count) => ({
			before: `Learn Maps hat alle ${num(count)} Werte von `,
			between:
				' heruntergeladen. Our World in Data sammelt sie bei den Herausgebern unten und teilt die eigene Arbeit unter der Lizenz ',
			after: '.'
		}),
		downloadedOn: (count, date) => ({
			before: `Learn Maps hat alle ${num(count)} Werte am ${date} von `,
			between:
				' heruntergeladen. Our World in Data sammelt sie bei den Herausgebern unten und teilt die eigene Arbeit unter der Lizenz ',
			after: '.'
		}),
		credit: {
			some: (cite) => ({ before: `${cite} – verarbeitet von `, after: '' }),
			minor: (cite) => ({ before: `${cite} – mit geringer Verarbeitung durch `, after: '' }),
			major: (cite) => ({ before: `${cite} – mit umfangreicher Verarbeitung durch `, after: '' })
		},
		firstTitle: 'Die ersten Herausgeber der Werte',
		first:
			'Our World in Data nennt alle Arbeiten, die ein Diagramm zu irgendeiner Zeit verwendet hat. Die Liste unten enthält nur die Arbeiten, aus denen die Werte auf dieser Website stammen. Alle diese Werte sind aus dem Jahr 2010 oder später.',
		protectedLand: (owner) =>
			`Der Anteil der geschützten Landfläche stammt aus den Daten von ${owner}. Niemand darf diese Daten ohne die Erlaubnis von ${owner} kommerziell verwenden.`,
		landFigures: (count) =>
			plural(count, {
				one: `Die Website zeigt ${num(count)} Wert.`,
				other: `Die Website zeigt ${num(count)} Werte.`
			}),
		landFiguresOn: (date) => `Learn Maps hat sie am ${date} heruntergeladen.`,
		cited: (cite) => `${cite}.`,
		citedYear: (cite, year) => `${cite}, ${year}.`,
		changesTitle: 'Was Learn Maps ändert',
		changes:
			'Learn Maps behält für jedes Gebiet den neuesten Wert und rundet ihn. Learn Maps ordnet die Gebiete nach ihrem Platz und teilt sie in 5 Farbstufen ein. Die Herausgeber haben das Resultat nicht geprüft und nicht genehmigt. Jeder Fehler darin ist ein Fehler von Learn Maps.'
	},

	shared: {
		title: (correct, total, game) =>
			`Schaffst du ein besseres Ergebnis als ${num(correct)} von ${num(total)} in „${game}“?`,
		heading: (correct, total) =>
			`Schaffst du ein besseres Ergebnis als ${num(correct)} von ${num(total)}?`,
		line: (name, correct, total, time) =>
			`${name}: ${num(correct)} von ${num(total)} richtig in ${time}. Spiel dieselbe Runde.`,
		lineFriend: (correct, total, time) =>
			`Ein Freund oder eine Freundin hat ${num(correct)} von ${num(total)} in ${time} geschafft. Spiel dieselbe Runde.`,
		kicker: (game) => `Herausforderung · ${game}`,
		friend: 'Jemand',
		score: (name, correct, total) => `${name} · ${num(correct)} von ${num(total)}`,
		inTime: (time) => `in ${time}, beim ersten Versuch`,
		same: (blurb, total) =>
			plural(total, {
				one: `${blurb} Du bekommst dieselbe ${num(total)} Frage. Du brauchst kein Konto.`,
				other: `${blurb} Du bekommst dieselben ${num(total)} Fragen. Du brauchst kein Konto.`
			}),
		play: 'Runde spielen',
		allGames: 'Alle Spiele ansehen',
		aboutSite:
			'Learn Maps ist eine kostenlose Weltkarte zum Lernen. Sie zeigt jedes Land mit seiner Flagge, seiner Hauptstadt und seinen Werten. Learn Maps hat auch Lektionen und Spiele.',
		countryIn: (continent) => `${continent} · Land`,
		territoryIn: (continent) => `${continent} · Territorium`,
		placeLine: (capital) =>
			`Hauptstadt: ${capital}. Flagge, Nachbarn und Werte sind auf der Karte.`,
		openOnMap: 'Auf der Karte öffnen'
	},

	errors: {
		failed: 'Das hat nicht funktioniert. Versuch es noch einmal.',
		offline: 'Es gibt keine Verbindung. Versuch es noch einmal, wenn du online bist.',
		signedOut: 'Du bist abgemeldet. Melde dich an. Versuch es dann noch einmal.',
		tooMany: 'Es gab zu viele Anfragen. Warte kurz und versuch es dann noch einmal.',
		name: 'Wähle einen anderen Namen.',
		locked: (animal, how) => `Dieses Tier ist gesperrt: ${animal}. So schaltest du es frei: ${how}.`
	}
};
