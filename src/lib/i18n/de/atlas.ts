import { list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

/** A year has no point between the thousands: "2011". */
const year = (y: number) => num(y, { useGrouping: false });

/** One digit after the decimal mark: "10,7". */
const tenths = (n: number) => num(n, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

const parallel = (degrees: number) => `${num(Math.abs(degrees))}°\u00a0${degrees > 0 ? 'N' : 'S'}`;

/** "höchster", "dritthöchster", "11.-höchster" */
const NTH = [
	'',
	'',
	'zweit',
	'dritt',
	'viert',
	'fünft',
	'sechst',
	'siebt',
	'acht',
	'neunt',
	'zehnt'
];
const nth = (n: number, word: string) =>
	n === 1 ? word : n in NTH ? `${NTH[n]}${word}` : `${num(n)}.-${word}`;

/** "Ländern", "Bundesstaaten": the plural after "zu den". */
const dative = (many: string) =>
	many
		.split(' und ')
		.map((noun) => (/[ns]$/.test(noun) ? noun : `${noun}n`))
		.join(' und ');

/** A land after "in". Only one of the 10 lands has an article. */
const inLand = (the: string) =>
	`in ${the === 'die Vereinigten Staaten' ? 'den Vereinigten Staaten' : the}`;

const allTogether = (whole: string) => `Alle Gebiete auf der Liste haben zusammen ${whole}.`;
const half = (more: boolean) => `${more ? 'mehr als ' : ''}die Hälfte der Gesamtmenge`;

const drawn = (share: string) => `Auf der Karte ist jedes Gebiet so groß wie sein Anteil ${share}.`;

const drawnAt = (times: number | null) =>
	times === null
		? 'zeichnet die Karte das Land in seiner wahren Größe.'
		: `zeichnet die Karte das Land mit dem ${tenths(times)}-Fachen seiner wahren Größe.`;

export const atlas: Messages['atlas'] = {
	common: {
		atlas: 'Atlas',
		inAtlas: (page) => `${page} – Atlas`,
		countries: 'Länder',
		riversAndMountains: 'Flüsse und Gebirge',
		world: 'Welt',
		country: 'Land',
		territory: 'Territorium',
		noData: 'Keine Daten',
		clear: 'Auswahl aufheben',
		selected: (name) => `Gewählt: ${name}.`,
		sources: 'Quellen und Lizenzen',
		twoFigures: 'Zwei Werte',
		trueSize: 'Wahre Größe',
		projections: 'Projektionen',
		test: (game) => `Teste dein Wissen: ${game}`,
		mapWait: 'Warte auf die Karte.',
		mapFailed: 'Die Karte wurde nicht geladen. Lade die Seite neu.'
	},

	loading: {
		figures: 'Warte auf die Werte.',
		figuresFailed: 'Die Werte wurden nicht geladen. Lade die Seite neu.',
		description: 'Warte auf die Beschreibung.',
		descriptionFailed: 'Die Beschreibung wurde nicht geladen. Lade die Seite neu.',
		capitals: 'Warte auf die Hauptstädte.',
		capitalsFailed: 'Die Hauptstädte wurden nicht geladen. Lade die Seite neu.',
		water: 'Warte auf die Flüsse und Meere.',
		waterFailed: 'Die Flüsse und Meere wurden nicht geladen. Lade die Seite neu.'
	},

	numbers: {
		ordinal: (n) => `${num(n)}.`,
		percent: (n) => `${n}\u00a0%`,
		under: (figure) => `unter ${figure}`,
		inYear: (figure, y) => `${figure} im Jahr ${year(y)}`,
		withUnit: (figure, unit) => `${figure} ${unit}`,
		ofTotal: (share) => `${share} der Gesamtmenge`,
		yearLabel: (y) => year(y),
		yearsLabel: (from, to) => `${year(from)}–${year(to)}`,
		coords: (lat, lon) =>
			`${tenths(Math.abs(lat))}°\u00a0${lat >= 0 ? 'N' : 'S'} ${tenths(Math.abs(lon))}°\u00a0${lon >= 0 ? 'O' : 'W'}`,
		latitude: (degrees) => parallel(degrees),

		keyUnder: (limit) => `Unter ${limit}`,
		keyRange: (from, to) => `${from} bis ${to}`,
		keyOver: (limit) => `${limit} und mehr`,

		rank: (place, of, joint, among) => {
			const count =
				among === 'countries'
					? plural(of, { one: `${num(of)} Land`, other: `${num(of)} Ländern` })
					: among === 'places'
						? plural(of, { one: `${num(of)} Gebiet`, other: `${num(of)} Gebieten` })
						: num(of);
			return `${joint ? 'geteilter ' : ''}Platz ${num(place)} von ${count}`;
		},
		standout: (end, place, joint) =>
			`${nth(place, end === 'top' ? 'höchster' : 'niedrigster')} Wert${joint ? ' (geteilt)' : ''}`,
		standoutInWorld: (standout, of) => `${standout} von ${num(of)}`,
		standoutInContinent: (standout, of, continent) => `${standout} von ${num(of)} in ${continent}`,
		standoutInRegion: (standout, of, region) =>
			`${standout} von ${num(of)} · Landesteil: ${region}`,
		standoutInLand: (standout, of, land) => `${standout} von ${num(of)} ${inLand(land)}`,

		middle: (figure) => `Der mittlere Wert ist ${figure}.`,
		middleHalves: (figure) =>
			`Der mittlere Wert ist ${figure}. Die Hälfte liegt darüber und die Hälfte darunter.`,

		onlyHolder: (name, whole) => `Nur „${name}“ steht auf der Liste. Gesamtmenge: ${whole}.`,
		holderOne: (name, more, whole) => `„${name}“ hat allein ${half(more)}. ${allTogether(whole)}`,
		holdersFew: (names, more, whole) =>
			`Diese Gebiete haben zusammen ${half(more)}: ${list(names)}. ${allTogether(whole)}`,
		holdersMany: (count, more, whole) =>
			`Die ${num(count)} Gebiete mit den höchsten Werten haben zusammen ${half(more)}. ${allTogether(whole)}`,

		missing: (names) => `Kein Wert: ${list(names)}.`,
		noCrop: (count, among) =>
			among === 'countries'
				? plural(count, {
						one: 'Für das übrige Land ist keine Produktion erfasst. Die Karte färbt es nicht ein.',
						other: `Für die übrigen ${num(count)} Länder ist keine Produktion erfasst. Die Karte färbt sie nicht ein.`
					})
				: plural(count, {
						one: 'Für das übrige Gebiet ist keine Produktion erfasst. Die Karte färbt es nicht ein.',
						other: `Für die übrigen ${num(count)} Gebiete ist keine Produktion erfasst. Die Karte färbt sie nicht ein.`
					}),

		yearsOne: (y) => `Die Werte sind aus dem Jahr ${year(y)}.`,
		yearsSpan: (from, to) => `Die Werte sind aus den Jahren ${year(from)} bis ${year(to)}.`,
		yearsMostLast: (from, to) =>
			`Die Werte sind aus den Jahren ${year(from)} bis ${year(to)}. Die meisten sind aus dem Jahr ${year(to)}.`,
		yearsMostFrom: (from, to, most) =>
			`Die Werte sind aus den Jahren ${year(from)} bis ${year(to)}. Die meisten sind aus dem Jahr ${year(most)} oder später.`,
		cardYear: (y) =>
			`Die meisten Werte sind aus dem Jahr ${year(y)}. Bei einem Wert aus einem anderen Jahr steht das Jahr dabei.`,
		cardYears: (from, to) =>
			`Die meisten Werte sind aus den Jahren ${year(from)} bis ${year(to)}. Bei einem Wert aus einem anderen Jahr steht das Jahr dabei.`
	},

	compass: {
		north: 'Norden',
		northEast: 'Nordosten',
		east: 'Osten',
		southEast: 'Südosten',
		south: 'Süden',
		southWest: 'Südwesten',
		west: 'Westen',
		northWest: 'Nordwesten'
	},

	home: {
		title: 'Die Welt entdecken',
		seen: (seen, total) => `${num(seen)} von ${num(total)} Ländern und Territorien gesehen`,
		heading: 'Wähle ein Land und lerne es kennen',
		intro:
			'Das ist eine Weltkarte zum Lernen. Sie hat eine Lektion für jeden Kontinent, Spiele und einen Atlas mit Werten.',
		find: 'Finden',
		startHere: 'Oder starte hier',
		waterCount: (find, oceans) =>
			plural(oceans, {
				one: `${num(find)} zu finden · ${num(oceans)} Ozean`,
				other: `${num(find)} zu finden · ${num(oceans)} Ozeane`
			}),
		waterHint:
			'Wähle auf der Karte einen Fluss, einen See, ein Gebirge, eine Wüste oder ein Meer. Dann siehst du den Namen.',
		theOceans: 'Die Ozeane'
	},

	find: {
		placeholder: 'Namen eines Landes eingeben',
		show: 'Liste zeigen',
		hide: 'Liste ausblenden',
		list: 'Gebiete',
		none: 'Kein Gebiet passt'
	},

	card: {
		share: (name) => `${name} teilen`,
		capital: 'Hauptstadt',
		continent: 'Kontinent',
		coast: 'Küste',
		landlocked: 'Keine. Es gibt keinen Zugang zum Meer.',
		status: 'Status',
		ownName: 'Eigener Name',
		about: (name) => `${name} im Überblick`,
		suppliedBy: (source) => `${source} stellt die Werte bereit.`,
		rankOne: 'Platz 1 hat den höchsten Wert.',
		line: 'Die Linie unter jedem Wert zeigt seine Position zwischen dem niedrigsten Wert und dem höchsten Wert.',
		neighbours: (count) => `Landgrenze mit ${num(count)} Nachbarn`,
		noNeighbours: 'Keine Landgrenzen',
		learn: (continent) => `${continent} lernen`,
		quiz: (continent) => `Quiz zu ${continent} starten`,
		notInLesson:
			'Dieses Gebiet ist in keiner Lektion. Wähle einen seiner Nachbarn oder geh zurück zur Welt.',

		standsOut: 'Auffällige Werte',
		allFigures: 'Alle Werte',
		chooseOne: 'Wähle einen, um ihn auf der Karte zu sehen',
		similar: 'Ähnlichste Gebiete',
		byRank: 'Nach dem Platz bei den Werten, die beide haben'
	},

	unit: {
		all: (many) => `Alle ${many}`,
		kind: (kind) => kind,
		capital: () => 'Hauptstadt',
		capitalAndCity: 'Hauptstadt und größte Stadt',
		city: 'Größte Stadt',
		joined: (order, count) => `als ${num(order)}. von ${num(count)}`,
		languages: 'Auch gesprochen',
		peak: 'Höchster Punkt',
		height: (peak, metres) => `${peak}, ${metres}\u00a0m`,
		figuresFrom: (who) => `Quelle der Werte: ${who}.`,
		rankOne: (count, many) => `Platz 1 hat den höchsten Wert der ${num(count)} ${many}.`,
		plainMap: 'Karte ohne Werte',
		learn: (many) => `${many} ab hier lernen`,
		quiz: (many) => `Quiz zu den ${dative(many)} starten`
	},

	showing: {
		label: 'Die Karte zeigt',
		menu: 'Was die Karte zeigt',
		places: 'Gebiete',
		tools: 'Werkzeuge'
	},

	legend: {
		scale: 'Eine hellere Farbe zeigt weniger. Eine dunklere Farbe zeigt mehr.',
		less: 'Weniger',
		more: 'Mehr',
		notStarted: 'Nicht begonnen',
		seen: 'Gesehen',
		known: 'Gelernt',
		selected: 'Gewählt'
	},

	figure: {
		share: 'Diese Karte teilen',
		anchor: (name) =>
			`„${name}“ hat am meisten im Verhältnis zur Fläche. Die Größe bleibt dort gleich, und die anderen Gebiete werden kleiner.`,
		allFigures: 'Alle Werte',
		where: 'Wo',
		withTerritories: 'Mit Territorien',
		inOrder: (count, territories, continent, unit) => {
			const what = territories
				? plural(count, { one: 'Gebiet', other: 'Gebiete' })
				: plural(count, { one: 'Land', other: 'Länder' });
			const where = continent === null ? '' : ` in ${continent}`;
			return `${num(count)} ${what}${where} der Reihe nach · ${unit}`;
		},
		first: (end) => `${end} zuerst`,
		ranges: 'So viele sind in jedem Bereich',
		holders: 'Die Gebiete mit den höchsten Werten',
		have: (count, total) =>
			plural(count, {
				one: `${num(count)} von ${num(total)} Gebieten auf der Karte hat einen Wert.`,
				other: `${num(count)} von ${num(total)} Gebieten auf der Karte haben einen Wert.`
			}),
		compare: 'Mit einem anderen Wert vergleichen',
		source: 'Quelle',
		allSources: 'Alle Quellen und Lizenzen'
	},

	totals: {
		people: {
			name: 'Bevölkerung',
			resize: 'Karte nach Bevölkerung verzerren',
			drawn: drawn('an der Bevölkerung')
		},
		'city-people': {
			name: 'Menschen in Städten',
			resize: 'Karte nach Menschen in Städten verzerren',
			drawn: drawn('an den Menschen, die in Städten leben')
		},
		'forest-area': {
			name: 'Wald',
			resize: 'Karte nach Wald verzerren',
			drawn: drawn('am Wald')
		},
		'farmland-area': {
			name: 'Landwirtschaftsfläche',
			resize: 'Karte nach Landwirtschaftsfläche verzerren',
			drawn: drawn('an der Landwirtschaftsfläche')
		},
		'protected-area': {
			name: 'Geschützte Landfläche',
			resize: 'Karte nach geschützter Landfläche verzerren',
			drawn: drawn('an der geschützten Landfläche')
		},
		earnings: {
			name: 'Gesamte Wirtschaftsleistung',
			resize: 'Karte nach Wirtschaftsleistung verzerren',
			drawn: drawn('am Wert von allem, was die Welt in einem Jahr herstellt')
		},
		'co2-total': {
			name: 'CO₂-Ausstoß',
			resize: 'Karte nach CO₂-Ausstoß verzerren',
			drawn: drawn('am CO₂-Ausstoß')
		},
		'fish-catch': {
			name: 'Fisch und Meeresfrüchte',
			resize: 'Karte nach Fisch und Meeresfrüchten verzerren',
			drawn: drawn('am gefangenen und gezüchteten Fisch')
		},
		'coffee-crop': {
			name: 'Kaffee',
			resize: 'Karte nach Kaffee verzerren',
			drawn: drawn('an der Kaffeeernte')
		},
		'cocoa-crop': {
			name: 'Kakao',
			resize: 'Karte nach Kakao verzerren',
			drawn: drawn('an der Kakaoernte')
		},
		'rice-crop': {
			name: 'Reis',
			resize: 'Karte nach Reis verzerren',
			drawn: drawn('an der Reisernte')
		},
		'wheat-crop': {
			name: 'Weizen',
			resize: 'Karte nach Weizen verzerren',
			drawn: drawn('an der Weizenernte')
		},
		'banana-crop': {
			name: 'Bananen',
			resize: 'Karte nach Bananen verzerren',
			drawn: drawn('an der Bananenernte')
		},
		'sugar-cane-crop': {
			name: 'Zuckerrohr',
			resize: 'Karte nach Zuckerrohr verzerren',
			drawn: drawn('an der Zuckerrohrernte')
		},
		'palm-oil-crop': {
			name: 'Palmöl',
			resize: 'Karte nach Palmöl verzerren',
			drawn: drawn('am hergestellten Palmöl')
		}
	},

	compare: {
		heading: 'Zwei Werte vergleichen',
		intro:
			'Jedes Land ist ein Punkt. Wähle einen Wert für die Richtung von links nach rechts und einen Wert für die Richtung von unten nach oben. Sieh dann, ob in Ländern mit einem höheren ersten Wert auch der zweite Wert höher ist.',
		up: 'Von unten nach oben',
		across: 'Von links nach rechts',
		swap: 'Die zwei Werte tauschen',
		chart: (up, across, pattern) => `Vergleich: ${up} und ${across}. ${pattern}`,
		highlight: 'Kontinent markieren',
		shows: (count, continent) => {
			const where = continent === null ? '' : ` in ${continent}`;
			return plural(count, {
				one: `Was das ${num(count)} Land${where} zeigt`,
				other: `Was die ${num(count)} Länder${where} zeigen`
			});
		},
		caution: 'Das ist ein Muster und keine Ursache. Etwas anderes kann beide Werte verändern.',

		tooFew: 'Zu wenige Gebiete haben beide Werte. Deshalb ist kein Muster zu sehen.',
		same: 'Einer der Werte ist in allen diesen Gebieten gleich. Deshalb gibt es kein Muster.',
		little: 'Ist der eine Wert höher, sagt das wenig über den anderen Wert.',
		more: (often) =>
			often === 3
				? 'Wo der eine Wert höher ist, ist fast immer auch der andere Wert höher.'
				: often === 2
					? 'Wo der eine Wert höher ist, ist meistens auch der andere Wert höher.'
					: 'Wo der eine Wert höher ist, ist oft auch der andere Wert höher.',
		less: (often) =>
			often === 3
				? 'Wo der eine Wert höher ist, ist der andere Wert fast immer niedriger.'
				: often === 2
					? 'Wo der eine Wert höher ist, ist der andere Wert meistens niedriger.'
					: 'Wo der eine Wert höher ist, ist der andere Wert oft niedriger.',

		linesBoth: (times) =>
			`In beiden Richtungen hat jede Linie den ${times === 100 ? 'hundertfachen' : 'zehnfachen'} Wert der Linie davor.`,
		linesAcross: (times) =>
			`Von links nach rechts hat jede Linie den ${times === 100 ? 'hundertfachen' : 'zehnfachen'} Wert der Linie davor.`,
		linesUp: (times) =>
			`Von unten nach oben hat jede Linie den ${times === 100 ? 'hundertfachen' : 'zehnfachen'} Wert der Linie davor.`,
		hidden: (count) =>
			plural(count, {
				one: `${num(count)} Land ist nicht zu sehen, weil einer seiner Werte null ist.`,
				other: `${num(count)} Länder sind nicht zu sehen, weil einer ihrer Werte null ist.`
			}),
		sentences: (sentences) => sentences.join(' ')
	},

	trueSize: {
		heading: 'Wie groß ist ein Land wirklich?',
		intro:
			'Diese Karte verwendet die Mercator-Projektion. Die Projektion zeigt die Formen kleiner Flächen richtig. Aber sie dehnt eine Landfläche umso stärker, je weiter diese vom Äquator entfernt ist. Bei 60° zeichnet sie Landflächen mit dem 4-Fachen ihrer wahren Größe. Wähle ein Land. Zieh es dann nach Norden oder Süden und sieh, wie sich seine Größe ändert.',
		area: (area) => `Die wahre Fläche ist ${area}. Eine neue Position ändert sie nicht.`,
		atHome: (lat, times) =>
			lat === null
				? `An seiner echten Position am Äquator ${drawnAt(times)}`
				: `An seiner echten Position bei ${parallel(lat)} ${drawnAt(times)}`,
		moved: (lat, times) =>
			lat === null ? `Am Äquator ${drawnAt(times)}` : `Bei ${parallel(lat)} ${drawnAt(times)}`,
		note: 'Die Messung gilt für die Mitte des Landes. Die Karte dehnt seine äußeren Ränder stärker.',
		toEquator: 'Zum Äquator verschieben',
		back: 'Zurückschieben',
		orChoose: 'Oder wähle ein Land auf der Karte.',
		map: 'Weltkarte in der Mercator-Projektion. Wähle ein Land.',
		piece: (name) =>
			`${name}. Zieh das Land auf einen anderen Breitengrad oder drück die Pfeiltasten, um es zu bewegen.`,
		equator: 'Äquator'
	},

	projections: {
		heading: 'Die runde Welt auf einer flachen Karte',
		intro:
			'Du kannst eine runde Welt nur flach machen, wenn du einen Teil davon dehnst. Jede Projektion zeigt einige Dinge richtig und verändert andere Dinge. Wähle jede Projektion und sieh, wie sich die Landflächen bewegen.',
		group: 'Projektion',
		keeps: 'Zeigt richtig:',
		stretches: 'Dehnt:',
		circles: 'Gleich große Kreise',
		circlesNote:
			'Jeder Kreis bedeckt eine gleich große Fläche am Boden. Wo eine Karte die Landflächen dehnt, werden die Kreise größer oder sind nicht mehr rund.',
		globe:
			'Die Welt auf einem Globus. Zieh den Globus oder drück die Pfeiltasten, um ihn zu drehen.',
		flat: 'Die Welt auf einer flachen Karte',
		kinds: {
			mercator: {
				name: 'Mercator',
				short: 'Zum Steuern eines Schiffs',
				keeps:
					'Sie zeigt Winkel richtig. Deshalb behalten kleine Flächen ihre Form, und ein Kurs mit gleicher Kompassrichtung ist eine gerade Linie.',
				stretches:
					'Sie dehnt Landflächen, die weit vom Äquator entfernt sind. In der Nähe der Pole dehnt sie noch stärker. Die Pole kann sie nicht zeigen. Grönland sieht so groß aus wie Afrika, aber Afrika ist 14-mal so groß.'
			},
			'equal-earth': {
				name: 'Equal Earth',
				short: 'Alle Flächen sind richtig',
				keeps:
					'Sie zeigt die Fläche jedes Gebiets richtig. Deshalb kannst du Größen in allen Teilen der Karte vergleichen.',
				stretches:
					'Sie verändert Formen. In der Nähe der Kartenränder sind die Formen flacher und schräg.'
			},
			'natural-earth': {
				name: 'Natural Earth',
				short: 'Die Karte dieser Website',
				keeps:
					'Sie zeigt nichts ganz richtig. Sie verändert alles nur ein wenig, damit die ganze Welt fast richtig aussieht.',
				stretches:
					'Sie dehnt Flächen und Formen, aber nur ein wenig. In der Nähe der Pole dehnt sie stärker.'
			},
			globe: {
				name: 'Globus',
				short: 'Er dehnt nichts',
				keeps:
					'Er zeigt alles richtig: Flächen, Formen, Entfernungen und Richtungen. Ein echter Globus macht das auch.',
				stretches:
					'Er dehnt nichts. Aber er zeigt immer nur die halbe Welt, und du siehst die Ränder von der Seite. Zieh den Globus, um ihn zu drehen.'
			}
		}
	}
};
