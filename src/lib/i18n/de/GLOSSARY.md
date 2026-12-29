# German (de) glossary for Learn Maps

Standard German of Germany, current spelling rules (Duden). Every translator of German follows this file exactly.

## a. Form of address and tone

- Address the reader as **du**, always in lower case (du, dich, dir, dein). Never Sie or ihr. This includes the Privacy and Terms pages.
- An instruction that is a sentence takes the du imperative: Wähle, Finde, Gib … ein, Zieh, Drück, Warte, Lade, Versuch. A button, a tab or a menu word takes the infinitive or a noun, with no pronoun: "Antwort zeigen", "Link kopieren", "Noch einmal spielen", "Abbrechen".
- No "bitte" unless the English says "please". No exclamation marks. No "leider".
- Plain school German: short main clauses, verbs and not nouns ("Die Karte zeigt …", not "Es erfolgt die Anzeige …"). Avoid the passive where someone or something acts.
- Do not name the gender of a person. "Players", "people" and "users" are **Menschen**, **Personen** or **alle** ("Alle bekommen dieselbe Runde.", "5 Personen stehen auf dieser Liste."). Never Spieler, Nutzer, Benutzer, Einwohner. No forms with *, : or _.
- A friend: use the plural **Freunde** where you can ("Freunde herausfordern", "Schick den Link an Freunde."). One friend with no name is "Ein Freund oder eine Freundin"; where there is little room (a picture, a name slot) it is "Jemand". After that, "die andere Person".
- "the site" does things in English ("The site prepares your quiz."). German says it more simply: "Dein Quiz wird vorbereitet." is right here. "Learn Maps" may be a subject ("Learn Maps misst die Fläche …"); it has no article.

## b. Punctuation, digits, numbers and units

- Quote marks: „ “ and, inside them, ‚ ‘. Apostrophe: ’. Never " or '.
- Dash between words: – with a space on each side (the English —). Range in a label: – with no spaces ("2010–2025"). Range in a sentence: "von 1991 bis 2020". A range of numbers: "62 bis 68".
- No comma before "und" in a list. Commas before subordinate clauses and "zu" clauses as Duden asks.
- After a colon: a capital letter if a whole sentence or a noun follows.
- Digits 0–9, always through `num()`: 1.234.567 and 63,6. Four digits also take the point (1.340 km). A year has none (1917).
- Between a number and its unit or % stands a no-break space (U+00A0): "30 %", "40 km", "4.421 m", "0 °C", "84 km²". `num(x, { style: 'percent' })` writes it the same way. In a TypeScript file write it as `\u00a0`. In a JSON file type a normal space, and when the file is done run this from the repo (it also puts right a suffix that starts with a space):

```sh
python3 -c "import re,sys; p=sys.argv[1]; s=open(p,encoding='utf-8').read(); u=r'(%|km²|km|mm|m|°C|µg/m³)(?![\w²])'; s=re.sub(r'(?<=\d) '+u, '\u00a0\\\\1', s); s=re.sub(r'(\"suffix\": \") ', '\\\\1\u00a0', s); open(p,'w',encoding='utf-8').write(s)" src/lib/i18n/de/FILE.json
```

- km, m, km², mm, °C, µg/m³ stay. Tonnes = **Tonnen**. Hours, minutes and seconds in a label: Std., Min., Sek.; for a screen reader the whole words ("1 Minute 5 Sekunden").
- "per" = **pro**: "Menschen pro km²", "pro Person", "pro Jahr". Two in a row: "pro Person und Jahr".
- Money: in a sentence "3 Dollar", "3 Euro". The `prefix` field is "$" or "€" with a no-break space after it ("$ 17.100"), because the site always writes it before the number.
- Large numbers: the site writes "17,2 Millionen", "8,09 Milliarden", "2,5 Billionen". Do the same in the descriptions, with the same value: million = Million/Millionen, **billion = Milliarde(n)**, **trillion = Billion(en)**. 390,000 = 390.000. Never "Mio." or "Mrd.", never round.
- In descriptions write the numbers one to twelve as words where the English has words, and digits where it has digits. "about" = **etwa**. "two thirds" = zwei Drittel, "one quarter" = ein Viertel, "half" = die Hälfte. "under 2.5%" = "unter 2,5 %". "more than" = mehr als. "75 and over" = "75 und mehr" (figures), "ab 75 Jahren" (ages).
- "in 1920" = "im Jahr 1920" or only "1920", never "in 1920". "the 18th century" = "das 18. Jahrhundert". A date: "1. Juli 2020".
- Latitude and longitude: "60° N", "30° S", "10,7° S 53,2° W". East is **O**, not E.
- Compass, as a noun: Norden, Nordosten, Osten, Südosten, Süden, Südwesten, Westen, Nordwesten. "further north" = weiter nördlich; "north of the piece" = nördlich vom Teil.
- A position in an order: "1.", "2.", "26." with a point (`${num(n)}.`). A rank is **Platz**: "Platz 26 von 197", shared: "geteilter Platz 1 von 194". "Rank 1 is the highest." = "Platz 1 hat den höchsten Wert."

## c. Fixed terms (one translation each)

| English                                             | German                                                | Note                                                                                                                                             |
| --------------------------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| choose, select                                      | wählen                                                | "Wähle …"; "You chose X." = "Gewählt: X."; "Clear the selection" = "Auswahl aufheben"                                                            |
| highlighted / highlight                             | markiert / markieren                                  |                                                                                                                                                  |
| pulses                                              | pulsiert                                              | "Finde den Umriss, der pulsiert."                                                                                                                |
| figure                                              | Wert                                                  | m; plural Werte. Never Zahl, Kennzahl, Statistik                                                                                                 |
| place                                               | Gebiet                                                | n; a country or a territory. Never Ort                                                                                                           |
| country                                             | Land                                                  | n; Länder, dative Ländern                                                                                                                        |
| territory                                           | Territorium                                           | n; Territorien. "Mit Territorien", "Nur Länder"                                                                                                  |
| continent                                           | Kontinent                                             | m                                                                                                                                                |
| capital                                             | Hauptstadt                                            | f; Hauptstädte. Also for the German states                                                                                                       |
| neighbour                                           | Nachbar                                               | m; plural Nachbarn, dative Nachbarn. Not Nachbarland                                                                                             |
| correct / Correct.                                  | richtig / Richtig.                                    |                                                                                                                                                  |
| not correct / Not correct.                          | nicht richtig / Nicht richtig.                        | never falsch                                                                                                                                     |
| Close. (a near miss)                                | Knapp daneben.                                        |                                                                                                                                                  |
| try, guess (noun) / guess (verb)                    | Versuch (m) / raten                                   | "beim ersten Versuch", "Letzter Versuch", "noch 3 Versuche"                                                                                      |
| Try again.                                          | Versuch es noch einmal.                               | button: "Noch einmal versuchen"                                                                                                                  |
| hint / clue (Mystery place)                         | Tipp / Hinweis                                        | m / m                                                                                                                                            |
| round                                               | Runde                                                 | f; "Runde beendet", "Perfekte Runde", "Runde abgebrochen"                                                                                        |
| score                                               | Ergebnis                                              | n; "deine Ergebnisse"; never Punkte; "See the results" = "Ergebnis ansehen"                                                                      |
| streak                                              | Serie                                                 | f; "Deine Serie: 5 Tage."                                                                                                                        |
| level                                               | Stufe                                                 | f; "alle Stufen"; "How hard" = Schwierigkeit                                                                                                     |
| easy / medium / hard                                | Leicht / Mittel / Schwer                              | in a line of small text also: leicht, mittel, schwer                                                                                             |
| Start                                               | Start                                                 | "Start: 10 Fragen"                                                                                                                               |
| Quit                                                | Abbrechen                                             |                                                                                                                                                  |
| Next / Back / Finish                                | Weiter › / ‹ Zurück / Fertig ›                        |                                                                                                                                                  |
| continue                                            | Fortsetzen                                            | "Fortsetzen: Afrika". A button that closes a window = "Weiter"; also "Weiter mit Google"                                                         |
| again                                               | noch einmal                                           | "Noch einmal spielen"                                                                                                                            |
| Review (part of the site)                           | Wiederholung                                          | f; "wird in der Wiederholung noch einmal gefragt"                                                                                                |
| today's game                                        | Spiel des Tages                                       | n; "Tomorrow's game is X." = "Das Spiel von morgen: X."; "day 28" = Tag 28                                                                       |
| challenge                                           | Herausforderung                                       | f; "Challenge a friend" = "Freunde herausfordern"                                                                                                |
| leaderboard                                         | Rangliste                                             | f; one list on it ("board") = Liste                                                                                                              |
| leaderboard round                                   | Ranglistenrunde                                       | f                                                                                                                                                |
| lesson / quiz / game                                | Lektion (f) / Quiz (n) / Spiel (n)                    |                                                                                                                                                  |
| the site                                            | die Website                                           | f                                                                                                                                                |
| account                                             | Konto                                                 | n; "Delete account" = "Konto löschen"                                                                                                            |
| profile / Your profile                              | Profil / Dein Profil                                  | n                                                                                                                                                |
| sign in / sign out                                  | Anmelden / Abmelden                                   | sentence: "Melde dich an"; "the sign-in" = die Anmeldung                                                                                         |
| animal (a player's picture)                         | Tier                                                  | n; picture = Bild, photo = Foto                                                                                                                  |
| locked / unlock                                     | gesperrt / freischalten                               | "Tier freigeschaltet"                                                                                                                            |
| map                                                 | Karte                                                 | f; "Weltkarte"                                                                                                                                   |
| Atlas / Learn / Play                                | Atlas / Lernen / Spielen                              | the three menu words                                                                                                                             |
| seen / learnt, known                                | gesehen / gelernt                                     | key of the map: "Nicht begonnen", "Gesehen", "Gelernt"                                                                                           |
| outline; shape (in a game)                          | Umriss                                                | m; Umrisse                                                                                                                                       |
| shape (in Projections) / true size                  | Form / wahre Größe                                    | f                                                                                                                                                |
| flag                                                | Flagge                                                | f; never Fahne                                                                                                                                   |
| pin                                                 | Pin                                                   | m; "Setze einen Pin auf …"                                                                                                                       |
| position (where a country lies)                     | Lage                                                  | f; "seine Lage, seine Hauptstadt und seine Nachbarn"                                                                                             |
| position (a spot for a pin or a piece; in an order) | Position                                              | f; "an der richtigen Position", "Zieh das Teil an seine Position."                                                                               |
| type (on a keyboard)                                | eingeben                                              | "Gib den Namen ein." The typing itself: Eingabe                                                                                                  |
| find / name (verb)                                  | finden / benennen                                     | "Auf der Karte finden", "Land benennen", "8 von 10 benannt"                                                                                      |
| order / in order                                    | Reihenfolge / der Reihe nach                          | "Any order" = "Beliebige Reihenfolge"                                                                                                            |
| time limit                                          | Zeitlimit                                             | n; "No limit" = "Kein Limit"                                                                                                                     |
| lives                                               | Leben                                                 | n; 1 Leben, 3 Leben                                                                                                                              |
| complete (a place, the map)                         | fertig / vollständig                                  | "schon fertig"; "Karte vollständig"                                                                                                              |
| complete, done (small label after a round)          | beendet                                               | "Quiz · Europa · beendet"                                                                                                                        |
| completed (a lesson)                                | abgeschlossen                                         |                                                                                                                                                  |
| source / licence                                    | Quelle / Lizenz                                       | f; "Quellen und Lizenzen"                                                                                                                        |
| No data                                             | Keine Daten                                           |                                                                                                                                                  |
| share (a link) / copy the link                      | teilen / Link kopieren                                | "Der Link ist kopiert."                                                                                                                          |
| share (a part of a total)                           | Anteil                                                | m; "30 % der Gesamtmenge"                                                                                                                        |
| region                                              | Region                                                | f                                                                                                                                                |
| state (in a status)                                 | Staat                                                 | "UN-Mitgliedstaat"                                                                                                                               |
| feature (river, lake, sea …)                        | Objekt                                                | n; Objekte. In the text that explains the game, name the kinds                                                                                   |
| river / lake / mountain range; desert / sea / ocean | Fluss / See / Gebirge; Wüste / Meer / Ozean           |                                                                                                                                                  |
| land (the surface)                                  | Landfläche                                            | "Land" alone means country; keep it only in "an Land", "auf dem Land" (countryside), "Keine Landgrenzen" (No land borders) and "Land und Wasser" |
| question / answer                                   | Frage / Antwort                                       | f; "Show the answer" = "Antwort zeigen"; "You asked for the answer." = "Du hast dir die Antwort zeigen lassen."                                  |
| highest / lowest; most / fewest                     | höchster / niedrigster; meiste / wenigste             | "the middle figure" = der mittlere Wert                                                                                                          |
| population / people / area                          | Bevölkerung / Menschen / Fläche                       | counts and "per km²" also Menschen                                                                                                               |
| output (of an economy)                              | Wirtschaftsleistung                                   | f                                                                                                                                                |
| piece (Jigsaw) / board                              | Teil (n) / Spielfeld (n)                              |                                                                                                                                                  |
| route / pair / set                                  | Route (f) / Paar (n) / Gruppe (f)                     |                                                                                                                                                  |
| projection / equator / key of the map               | Projektion (f) / Äquator (m) / Legende (f)            | "Mercator-Projektion"; distance = Entfernung                                                                                                     |
| world / the world                                   | Welt / Die Welt                                       | "in the world" = weltweit                                                                                                                        |
| Where / Everywhere / All                            | Wo / Überall / Alle                                   |                                                                                                                                                  |
| for example / thus, so                              | zum Beispiel / deshalb                                | never z. B.                                                                                                                                      |
| drag / press                                        | ziehen / drücken                                      | keys: Tab, Enter, Pfeiltasten                                                                                                                    |
| mouse / touch screen / keyboard / device            | Maus / Touchscreen / Tastatur / Gerät                 | page = Seite                                                                                                                                     |
| Wait for X.                                         | Warte auf X.                                          |                                                                                                                                                  |
| X did not load. Load the page again.                | X wurde nicht geladen. Lade die Seite neu.            |                                                                                                                                                  |
| progress / save / delete / settings                 | Fortschritt (m) / speichern / löschen / Einstellungen |                                                                                                                                                  |
| Privacy / Terms                                     | Datenschutz / Nutzungsbedingungen                     |                                                                                                                                                  |
| Language / Main menu; this week / all time          | Sprache / Hauptmenü; diese Woche / insgesamt          |                                                                                                                                                  |

## d. The 15 games and the 6 groups of figures

| id              | Name                 | id             | Name             |
| --------------- | -------------------- | -------------- | ---------------- |
| quiz            | Quiz                 | jigsaw         | Puzzle           |
| shapes          | Umrisse              | further-north  | Weiter nördlich? |
| higher-or-lower | Höher oder niedriger | capitals       | Hauptstädte      |
| which-figure    | Was zeigt die Karte? | flags          | Flaggen          |
| hot-and-cold    | Nah oder fern        | land-and-water | Land und Wasser  |
| border-route    | Grenzroute           | mystery-place  | Wo bin ich?      |
| size-sort       | Nach Größe           | name-them-all  | Alle benennen    |
| resized         | Verzerrte Karte      |                |                  |

Inside a sentence put the name of a game in quote marks („Wo bin ich?“). In a title or a line with · it has none.

Groups of figures: people = **Menschen**, land = **Landschaft**, economy = **Wirtschaft**, living = **Lebensqualität**, air = **Luft und Meer**, grows = **Ernte und Fisch**. A land's groups with the same English name take the same words.
Groups of games: Lage der Gebiete · Umrisse und Flaggen · Hauptstädte · Werte · Ein Land im Detail.
Names of figures that come back in the lands: use those of data.json (Bevölkerung, Bevölkerungsdichte, Menschen in Städten, Medianalter, Lebenserwartung, Fläche, Temperatur, Regen und Schnee, Wirtschaftsleistung pro Person, Schuljahre …) with the same `unit`, `most` and `least`.

## e. The 10 lands

| Land    | name               | the                     | one                          | many                          | Gender |
| ------- | ------------------ | ----------------------- | ---------------------------- | ----------------------------- | ------ |
| usa     | Vereinigte Staaten | die Vereinigten Staaten | Bundesstaat                  | Bundesstaaten                 | m      |
| mexico  | Mexiko             | Mexiko                  | Föderationseinheit           | Föderationseinheiten          | f      |
| canada  | Kanada             | Kanada                  | Provinz oder Territorium     | Provinzen und Territorien     | f, n   |
| brazil  | Brasilien          | Brasilien               | Föderationseinheit           | Föderationseinheiten          | f      |
| germany | Deutschland        | Deutschland             | Bundesland                   | Bundesländer                  | n      |
| italy   | Italien            | Italien                 | Region                       | Regionen                      | f      |
| spain   | Spanien            | Spanien                 | Gemeinschaft oder Stadt      | Gemeinschaften und Städte     | f, f   |
| japan   | Japan              | Japan                   | Präfektur                    | Präfekturen                   | f      |
| india   | Indien             | Indien                  | Bundesstaat oder Territorium | Bundesstaaten und Territorien | m, n   |
| china   | China              | China                   | Provinz oder Region          | Provinzen und Regionen        | f, f   |

`one` and `many` are nominative; German has only `one` and `other` for a count, and the noun after a number is `many`. In running text a state of Mexico, Brazil or India is a **Bundesstaat**, of Germany a **Bundesland**. "Union territory" = Unionsterritorium, "Federal district" = Bundesdistrikt, "City-state" = Stadtstaat, "Autonomous community" = Autonome Gemeinschaft, "Autonomous city" = Autonome Stadt, "Autonomous region" = Autonome Region, "Municipality" (China) = Regierungsunmittelbare Stadt, "Special administrative region" = Sonderverwaltungsregion, "Metropolis" (Tokyo) = Metropole. `regionLabel`: Region; Italy: Landesteil; India: Zone.

Nouns must never be put in lower case: where the English calls `toLowerCase`, take the value as it comes.

A noun that comes as a value needs its article. Copy these helpers into your file (only those that you use):

```ts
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
	Landesteil: 0,
	Zone: 1,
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
/** The plural of a noun after "in den", "mit den", "von den": "Länder" → "Ländern". */
const dative = (many: string) =>
	many
		.split(' und ')
		.map((noun) => (/[ns]$/.test(noun) ? noun : `${noun}n`))
		.join(' und ');
```

- "Which state is highlighted?" = `${put(one, 'Welcher', 'Welche', 'Welches')} ist markiert?`
- "Choose the state on the map." = `Wähle ${put(one, 'den', 'die', 'das')} auf der Karte.`
- "Name the state" (label) = `${one} benennen`. "Every state" = `${put(one, 'Jeder', 'Jede', 'Jedes')}`.
- "the highlighted state" = `${put(one, 'der markierte', 'die markierte', 'das markierte')}`; after a verb: 'den markierten', 'die markierte', 'das markierte'.
- "No other state" = `${put(one, 'Kein anderer', 'Keine andere', 'Kein anderes')}`.
- "Learn the states" = `${many} lernen`. "a quiz about the states" = `Quiz zu den ${dative(many)}`.
- Do not use the genitive singular of such a noun ("des Bundesstaates"): turn the sentence round.

`land.the` is right as a subject, after "Die Karte zeigt", and after a colon. After a preposition use a table: `die Vereinigten Staaten` → in/von/zu **den Vereinigten Staaten**, genitive **der Vereinigten Staaten**; every other land is "in Mexiko", "von Mexiko". Such a table is allowed for the 10 lands and nothing else. The 6 continents take "in", "von", "aus" with no article ("in Afrika", "in Ozeanien").

## f. `inSentence`

- **features** (rivers, lakes, ranges, deserts, seas): yes, every row has it, in data.json: the nominative with its article ("der Nil", "das Rote Meer", "die Alpen"). In the messages of Land and water, put it after a colon: "Gesucht: der Nil" (for "Where is the Nile?"), "Richtig: der Nil.", "Schon fertig: die Alpen.", "Die Karte markiert jetzt: das Rote Meer." It can be singular or plural, so "Wo ist …?" is not right for every name. Never put it after a preposition or as an object ("Finde der Nil").
- **countries** and **units**: no. Do not add the field. The same message often gets the plain name on one page and the other form on the next, so the sentence itself must be right for the plain name (section g).

## g. Sentences with a name they cannot change

German names may need an article (Schweiz, Türkei, Irak, Niederlande, Saarland) and the value does not have one. So a name of a country, capital, state or player stands **after a colon, before a colon, alone in a label, or in quote marks**. Never write "in ${name}", "von ${name}", "Das ist ${name}." or "Finde ${name}".

| English                                              | German                                                                                                     |
| ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Find X.                                              | Finde: X                                                                                                   |
| Where is X? (X is a capital: cities have no article) | Wo liegt X?                                                                                                |
| Where does X go? (Jigsaw)                            | X: Wohin gehört dieses Teil?                                                                               |
| Correct. That is X.                                  | Richtig: X.                                                                                                |
| Correct. That is X. Capital: C.                      | Richtig: X. Hauptstadt: C.                                                                                 |
| Not correct. That is X.                              | Nicht richtig. Das ist: X.                                                                                 |
| That is X. / The answer is X.                        | Die Antwort: X.                                                                                            |
| X is not correct. Try again.                         | „X“ ist nicht richtig. Versuch es noch einmal.                                                             |
| Close. That is X. T is its neighbour.                | Knapp daneben. Das ist: X. Gesucht ist ein Nachbar: T.                                                     |
| What is the capital of X?                            | X: Wie heißt die Hauptstadt?                                                                               |
| Correct. C is the capital of X.                      | Richtig. X: Die Hauptstadt ist C.                                                                          |
| C is the capital of which country?                   | C: Zu welchem Land gehört diese Hauptstadt?                                                                |
| Which is the flag of X?                              | X: Welche Flagge ist richtig?                                                                              |
| Flag of X / Outline of X                             | Flagge: X / Umriss: X                                                                                      |
| X is a neighbour of the answer.                      | „X“ ist ein Nachbar der Antwort.                                                                           |
| X is 400 km from the answer.                         | X: 400 km bis zur Antwort.                                                                                 |
| X has no figure. (one or a list)                     | Kein Wert: X.                                                                                              |
| X alone has half of the total.                       | „X“ hat allein die Hälfte der Gesamtmenge.                                                                 |
| About X / More about X                               | X im Überblick / Mehr: X ›                                                                                 |
| N of M / N of M correct                              | N von M / N von M richtig                                                                                  |
| N of M correct on the first try                      | N von M beim ersten Versuch richtig                                                                        |
| in Africa / in the Midwest / in Mexico               | in Afrika / Region: Mittlerer Westen / in Mexiko (table in section e)                                      |
| Learn X (a continent) / Learn Mexico                 | X lernen                                                                                                   |
| Share X                                              | X teilen                                                                                                   |
| Use the X as your picture (animal)                   | Als Bild verwenden: X                                                                                      |
| A had a score of 3 of 5 in 0:52.                     | A: 3 von 5 richtig in 0:52. — with no name: "Ein Freund oder eine Freundin hat 3 von 5 in 0:52 geschafft." |

"The 3rd highest of 197" is "dritthöchster Wert von 197": zweit-, dritt-, viert-, fünft-, sechst-, siebt-, acht-, neunt-, zehnt- + höchster / niedrigster, and from 11 on `${num(n)}.-höchster`. Shared: "(geteilt)" after it.

The labels `most` and `least` start with an adjective in the nominative and no article ("Meiste Menschen", "Größte Fläche"), so that "Meiste Menschen zuerst" and a heading are both right. Never "Meister …" (it reads as "master"): write "Größter Anteil an Wald", "Größte Reisernte", "Höchster Niederschlag".

## h. Names

- Countries: the short name of German school atlases. Vereinigte Staaten (not USA; but "US-" in compounds), Vereinigtes Königreich, Elfenbeinküste, Kap Verde, Osttimor, Myanmar, Belarus (not Weißrussland), Tschechien, Moldau, Eswatini, Nordmazedonien, DR Kongo, Republik Kongo, Botsuana, Simbabwe, Palästina, Taiwan, Kosovo, Hongkong, Macau. The whole list is in data.json: use those spellings everywhere. In running text the usual article and case apply ("in der Schweiz", "der Irak", "im Kosovo", "in den Vereinigten Staaten").
- Saint, Saint-, St = **St.** for the English-speaking islands (St. Lucia, St. Kitts und Nevis, St. Helena); the French names keep Saint- (Saint-Martin, Saint-Barthélemy, Saint-Pierre und Miquelon); Sint Maarten.
- Capitals: the German name where there is one in daily use (Kiew, Peking, Tokio, Neu-Delhi, Kopenhagen, Eriwan, Tiflis, Bukarest, Mexiko-Stadt). If there is none, the local name with its accents.
- States of the USA: as in German news: Kalifornien, all others as in English (North Carolina, New Mexico, West Virginia, Hawaii). Canada: Neufundland und Labrador, Nordwest-Territorien, Québec; the others as in English (British Columbia, Nova Scotia). Other lands: the German name where one is in daily use (Bayern, Toskana, Sizilien, Lombardei, Apulien, Latium, Andalusien, Katalonien, Baskenland, Kanarische Inseln, Balearische Inseln, Westbengalen, Innere Mongolei, Tibet, Peking), else the local name with its accents. Japan: the bare name with no "Präfektur" and no long marks (Kyoto, Osaka, Tokio, Hokkaido).
- "Mount X" stays "Mount X" only where English is a language of the country or the name is usual in German (USA, Canada, Vanuatu; Mount Everest, Mount Kenya). Everywhere else the German or local name without "Mount": Ararat, Damawand, Paektu, Kinabalu, Karthala, Kamerunberg, Montagne Pelée, Ätna, Fuji, Iwaki-san, Tai Shan. In running text a Japanese mountain can be "der Berg Koya". "The south slope of …" is translated.
- US citizenship = US-Staatsbürgerschaft; all others = Staatsangehörigkeit. Casino = Kasino. The 1950s = die 1950er-Jahre. Main exports = wichtigste Exportgüter.
- A region of a land, in a line for every land = Landesteil (in Italy "Region" is the unit).
- Rivers, lakes and seas: see data.json. Victoriasee, Totes Meer, Persischer Golf, Ärmelkanal, Japanisches Meer. Where English gives two names, keep both: "Japanisches Meer (Ostmeer)".
- Disputed places: the same status as the English, no stronger and no weaker. "claimed by X" = "von X beansprucht"; "Self-declared state" = selbsterklärter Staat; "recognised only by Turkey" = "nur von der Türkei anerkannt"; "Partially recognised state" = teilweise anerkannter Staat; "Disputed territory" = umstrittenes Gebiet; "controls" = kontrolliert; "(status disputed)" = "(Status umstritten)". "Overseas Territory" = Überseegebiet. In these set terms "Gebiet" is not the word for place.
- Own names: Demokratische Arabische Republik Sahara, Republik Somaliland, Staat Palästina, Republik China (Taiwan), Türkische Republik Nordzypern, Republik Kosovo, Staat Vatikanstadt.
- Publishers as a source stay as they are (UN, FAO, World Bank, Eurostat, Census Bureau, INEGI, Statistics Canada). In a sentence about the world: Vereinte Nationen, Weltgesundheitsorganisation, Europäische Union, Sowjetunion, NATO, Zweiter Weltkrieg, Industrielle Revolution.
