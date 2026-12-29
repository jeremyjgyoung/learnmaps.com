// The home page, the Atlas, the card of a place and everything that writes a figure.
//
// A "figure" is a number about a place. A "place" is a country or a territory.

import { list, num, ordinalForm, plural } from '../format.ts';

/** A position in an order: "1st", "2nd", "3rd", "4th". */
const nth = (n: number) =>
	ordinalForm(n, { one: `${n}st`, two: `${n}nd`, few: `${n}rd`, other: `${n}th` });

/** A year in the digits of the language, with no mark between the thousands: "2011". */
const year = (y: number) => num(y, { useGrouping: false });

/** An angle with one digit after the decimal mark: "10.7". */
const tenths = (n: number) => num(n, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** A latitude in full degrees: "60° N", "30° S". "N" is north and "S" is south. */
const parallel = (degrees: number) =>
	degrees > 0 ? `${num(Math.abs(degrees))}° N` : `${num(Math.abs(degrees))}° S`;

/** How many times too large the Mercator map draws a country: "1.8". */
const factor = (times: number) =>
	num(times, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export const atlas = {
	/** Words that more than one page of the Atlas uses. */
	common: {
		/** The name of the Atlas in a line that shows where a page is. */
		atlas: 'Atlas',
		/** The title of a page of the Atlas in the browser's tab. `page` is the name of the page. */
		inAtlas: (page: string) => `${page} — Atlas`,
		/** The map of the countries, with no figures: a button and a link. */
		countries: 'Countries',
		/** The map with the rivers, lakes, mountain ranges, deserts and seas: a button and a heading. */
		riversAndMountains: 'Rivers and mountains',
		/** The full world, as opposed to one continent: a button. */
		world: 'World',
		/** What a place is: a label above its name. */
		country: 'Country',
		territory: 'Territory',
		/** Shown in the position of a figure when a place has none. */
		noData: 'No data',
		/** The label of the "×" button that removes the selection of a place. */
		clear: 'Clear the selection',
		/** Read aloud when a visitor chooses a place on the map. `name` is the place. */
		selected: (name: string) => `You chose ${name}.`,
		/** A link to the page that lists the sources of the data. */
		sources: 'Sources and licences',
		/** The names of the three tools of the Atlas. */
		twoFigures: 'Two figures',
		trueSize: 'True size',
		projections: 'Projections',
		/** A link to a game. `game` is the name of the game. */
		test: (game: string) => `Test your knowledge: ${game}`,
		/** Shown while the map of a tool loads, and when it did not load. */
		mapWait: 'Wait for the map.',
		mapFailed: 'The map did not load. Load the page again.'
	},

	/** Shown in the position of data while it loads, and when it did not load. */
	loading: {
		figures: 'Wait for the figures.',
		figuresFailed: 'The figures did not load. Load the page again.',
		description: 'Wait for the description.',
		descriptionFailed: 'The description did not load. Load the page again.',
		capitals: 'Wait for the capitals.',
		capitalsFailed: 'The capitals did not load. Load the page again.',
		water: 'Wait for the rivers and seas.',
		waterFailed: 'The rivers and seas did not load. Load the page again.'
	},

	/** How every number, rank and year on the site is written. */
	numbers: {
		/** A position in an order: "1st", "2nd", "3rd", "4th", "11th", "21st". */
		ordinal: (n: number) => nth(n),
		/** A share of a total. `n` is the number, already written: "30%". */
		percent: (n: string) => `${n}%`,
		/** A figure that the source gives only as less than its lowest value: "under 2.5%". */
		under: (figure: string) => `under ${figure}`,
		/** A figure with the year that it is for: "0.4% in 2011". */
		inYear: (figure: string, y: number) => `${figure} in ${year(y)}`,
		/** A total with the thing that it counts: "8.09 billion people". */
		withUnit: (figure: string, unit: string) => `${figure} ${unit}`,
		/** After a rank. `share` is a percentage: "30% of the total". */
		ofTotal: (share: string) => `${share} of the total`,
		/** One year as a label: "2023". */
		yearLabel: (y: number) => year(y),
		/** The first and the last year of a set of figures, as a label: "2010–2025". */
		yearsLabel: (from: number, to: number) => `${year(from)}–${year(to)}`,
		/**
		 * The position of the middle of a place on the globe: "10.7°S 53.2°W". `lat` is its
		 * latitude and `lon` its longitude, in degrees. The letters are for north, south,
		 * east and west.
		 */
		coords: (lat: number, lon: number) =>
			`${tenths(Math.abs(lat))}°${lat >= 0 ? 'N' : 'S'} ${tenths(Math.abs(lon))}°${lon >= 0 ? 'E' : 'W'}`,
		/** A line of latitude on a map: "60° N", "30° S". */
		latitude: (degrees: number) => parallel(degrees),

		/** The three kinds of label in the key of the map. The values are numbers, already written. */
		keyUnder: (limit: string) => `Under ${limit}`,
		keyRange: (from: string, to: string) => `${from} to ${to}`,
		keyOver: (limit: string) => `${limit} and over`,

		/**
		 * The rank of a place: "26th of 197", "joint 1st of 194", "3rd of 236 places". Rank 1
		 * has the highest figure. `joint` says that a different place has the same figure.
		 * `among` says which word follows the count, if one does.
		 */
		rank: (place: number, of: number, joint: boolean, among: '' | 'countries' | 'places') => {
			const count =
				among === 'countries'
					? plural(of, { one: `${num(of)} country`, other: `${num(of)} countries` })
					: among === 'places'
						? plural(of, { one: `${num(of)} place`, other: `${num(of)} places` })
						: num(of);
			return joint ? `joint ${nth(place)} of ${count}` : `${nth(place)} of ${count}`;
		},
		/**
		 * The position of a figure, counted from the highest or from the lowest: "the highest",
		 * "the 3rd lowest", "the joint 2nd highest". `joint` says that a different place has the
		 * same figure.
		 */
		standout: (end: 'top' | 'bottom', place: number, joint: boolean) => {
			if (end === 'top') {
				if (place === 1) return joint ? 'the joint highest' : 'the highest';
				return joint ? `the joint ${nth(place)} highest` : `the ${nth(place)} highest`;
			}
			if (place === 1) return joint ? 'the joint lowest' : 'the lowest';
			return joint ? `the joint ${nth(place)} lowest` : `the ${nth(place)} lowest`;
		},
		/**
		 * The same, with the number of places that have the figure: "the 2nd highest of 197".
		 * `standout` is the message above. `of` is the number of places.
		 */
		standoutInWorld: (standout: string, of: number) => `${standout} of ${num(of)}`,
		/** "the highest of 38 in Asia". `continent` is the name of a continent. */
		standoutInContinent: (standout: string, of: number, continent: string) =>
			`${standout} of ${num(of)} in ${continent}`,
		/** "the highest of 12 in the Midwest". `region` is the name of a part of a country. */
		standoutInRegion: (standout: string, of: number, region: string) =>
			`${standout} of ${num(of)} in the ${region}`,
		/** "the highest of 32 in Mexico". `land` is the name of a country, as a sentence has it. */
		standoutInLand: (standout: string, of: number, land: string) =>
			`${standout} of ${num(of)} in ${land}`,

		/** The middle figure (the median) of a list. `figure` has its unit: "60%". */
		middle: (figure: string) => `The middle figure is ${figure}.`,
		/** The same, when half of the places are above the middle figure. */
		middleHalves: (figure: string) =>
			`The middle figure is ${figure}. Half are above it and half are below it.`,

		/**
		 * For a figure that has a total, such as people or area. `whole` is the total with
		 * its unit: "100 km²". `more` says that the places have more than half of the total,
		 * and not exactly half.
		 */
		onlyHolder: (name: string, whole: string) =>
			`${name} is the only place listed. It has ${whole}.`,
		/** One place has half of the total. */
		holderOne: (name: string, more: boolean, whole: string) =>
			more
				? `${name} alone has more than half of the total. All places listed together have ${whole}.`
				: `${name} alone has half of the total. All places listed together have ${whole}.`,
		/** From 2 to 5 places have half of the total. `names` are those places, the largest first. */
		holdersFew: (names: readonly string[], more: boolean, whole: string) =>
			more
				? `${list(names)} together have more than half of the total. All places listed together have ${whole}.`
				: `${list(names)} together have half of the total. All places listed together have ${whole}.`,
		/** More than 5 places have half of the total. `count` is the number of those places. */
		holdersMany: (count: number, more: boolean, whole: string) =>
			more
				? `The ${num(count)} biggest together have more than half of the total. All places listed together have ${whole}.`
				: `The ${num(count)} biggest together have half of the total. All places listed together have ${whole}.`,

		/** The places that have no figure. `names` has 1 name or more. */
		missing: (names: readonly string[]) =>
			plural(names.length, {
				one: `${list(names)} has no figure.`,
				other: `${list(names)} have no figure.`
			}),
		/**
		 * The places that do not grow a crop. `count` is the number of those places. `among`
		 * says if the list has only countries, or also territories.
		 */
		noCrop: (count: number, among: 'countries' | 'places') =>
			among === 'countries'
				? plural(count, {
						one: 'The other country has no recorded production. The map does not shade it.',
						other: `The other ${num(count)} countries have no recorded production. The map does not shade them.`
					})
				: plural(count, {
						one: 'The other place has no recorded production. The map does not shade it.',
						other: `The other ${num(count)} places have no recorded production. The map does not shade them.`
					}),

		/** The years that the figures of one map are for. */
		yearsOne: (y: number) => `The figures are for ${year(y)}.`,
		yearsSpan: (from: number, to: number) => `The figures are for ${year(from)} to ${year(to)}.`,
		/** Most of the figures are for the last year. */
		yearsMostLast: (from: number, to: number) =>
			`The figures are for ${year(from)} to ${year(to)}. Most are for ${year(to)}.`,
		/** Most of the figures are for the year `most` or for a later year. */
		yearsMostFrom: (from: number, to: number, most: number) =>
			`The figures are for ${year(from)} to ${year(to)}. Most are from ${year(most)} or later.`,
		/** The years that the figures on the card of a place are for. */
		cardYear: (y: number) =>
			`Most figures are for ${year(y)}. A figure for another year shows its year.`,
		cardYears: (from: number, to: number) =>
			`Most figures are for ${year(from)} to ${year(to)}. A figure for another year shows its year.`
	},

	/** The eight directions of a compass. */
	compass: {
		north: 'north',
		northEast: 'north-east',
		east: 'east',
		southEast: 'south-east',
		south: 'south',
		southWest: 'south-west',
		west: 'west',
		northWest: 'north-west'
	},

	/** The home page: the map of the world, with a card for the place that a visitor chooses. */
	home: {
		/** The title of the home page in the browser's tab. */
		title: 'Explore the world',
		/** `seen` is the number of places that the visitor opened. `total` is the number of places. */
		seen: (seen: number, total: number) =>
			`${num(seen)} of ${num(total)} countries and territories seen`,
		heading: 'Choose a country to learn about it',
		intro:
			'This is a map of the world to learn from. It has a lesson for each continent, games and an atlas of figures.',
		/** The label of the text box that finds a place by its name. */
		find: 'Find',
		/** The heading above the links to today's game, the lessons and Review. */
		startHere: 'Or start here',
		/**
		 * Above the map of rivers and mountains. `find` is the number of rivers, lakes, mountain
		 * ranges, deserts and seas. `oceans` is the number of oceans.
		 */
		waterCount: (find: number, oceans: number) =>
			plural(oceans, {
				one: `${num(find)} to find · ${num(oceans)} ocean`,
				other: `${num(find)} to find · ${num(oceans)} oceans`
			}),
		waterHint: 'Choose a river, lake, mountain range, desert or sea on the map to see its name.',
		/** Where an ocean is, in the position of the name of a continent. */
		theOceans: 'The oceans'
	},

	/** The text box that finds a place by its name. */
	find: {
		placeholder: 'Type the name of a country',
		/** The labels of the arrow button that opens and closes the list of places. */
		show: 'Show the list',
		hide: 'Hide the list',
		/** The name of the list of places, for a screen reader. */
		list: 'Places',
		/** Shown in the list when no name has the typed letters. */
		none: 'No place matches'
	},

	/** The card of a country or territory. */
	card: {
		/** The label of the share button. `name` is the place. */
		share: (name: string) => `Share ${name}`,
		capital: 'Capital',
		continent: 'Continent',
		/** The label of the next message. */
		coast: 'Coast',
		landlocked: 'None. It is landlocked.',
		/** The label of the political status of a place, such as "Territory of France". */
		status: 'Status',
		/** The label of the name that a place uses for itself, such as "Republic of Kosovo". */
		ownName: 'Its own name',
		/** The heading of the description of a place. `name` is the place, as a sentence has it. */
		about: (name: string) => `About ${name}`,
		/** `source` is the name of an organisation: "Our World in Data". */
		suppliedBy: (source: string) => `${source} supplies the figures.`,
		rankOne: 'Rank 1 is the highest.',
		line: 'The line below each figure shows its position between the lowest figure and the highest figure.',
		/** The heading above the neighbours of a place. `count` is the number of neighbours. */
		neighbours: (count: number) => `Shares a border with ${num(count)}`,
		noNeighbours: 'No land borders',
		/** Links to the lesson and the quiz of a continent. `continent` is its name. */
		learn: (continent: string) => `Learn ${continent}`,
		quiz: (continent: string) => `Start a quiz about ${continent}`,
		/** For a place on the map that no lesson has. */
		notInLesson:
			'This place is not in a lesson. Choose one of its neighbours, or go back to the world.',

		/** The heading above the figures that are near the highest or the lowest of all places. */
		standsOut: 'Stands out for',
		allFigures: 'All its figures',
		chooseOne: 'Choose one to see it on the map',
		/** The heading above the places that have the nearest ranks. */
		similar: 'Most similar places',
		byRank: 'By rank, on the figures that both have'
	},

	/** The card of one state, province or prefecture of a country. */
	unit: {
		/** The button that closes the card. `many` is the word for the units: "states". */
		all: (many: string) => `All ${many}`,
		/** What a unit is, as a label: "State". `kind` is the word from the data: "state". */
		kind: (kind: string) => kind.charAt(0).toUpperCase() + kind.slice(1),
		/**
		 * The label of its capital. `land` is the id of the country: "usa", "china". English has
		 * one word for all of them; use the word your language has for a capital of this kind.
		 */
		// eslint-disable-next-line @typescript-eslint/no-unused-vars -- other languages use it
		capital: (land: string) => 'Capital',
		capitalAndCity: 'Capital and biggest city',
		city: 'Biggest city',
		/**
		 * Below the year that a unit joined its country: "the 26th of the 50". `order` is its
		 * position in the order of joining. `count` is the number of units.
		 */
		joined: (order: number, count: number) => `the ${nth(order)} of the ${num(count)}`,
		/** The label of a language that a unit speaks in addition to the language of its country. */
		languages: 'Also speaks',
		peak: 'Highest point',
		/** The highest point and its height. `metres` is a number, already written: "4,421". */
		height: (peak: string, metres: string) => `${peak}, ${metres} m`,
		/** `who` is the organisation that the figures are from. */
		figuresFrom: (who: string) => `The figures are from ${who}.`,
		/** `count` and `many` are the number of units and the word for them: "50", "states". */
		rankOne: (count: number, many: string) => `Rank 1 is the highest of the ${num(count)} ${many}.`,
		/** A link to the map with no figure on it. */
		plainMap: 'Plain map',
		/** Links to the lesson and the quiz. `many` is the word for the units: "states". */
		learn: (many: string) => `Learn the ${many} from here`,
		quiz: (many: string) => `Start a quiz about the ${many}`
	},

	/** The menu on the map that chooses what the map shows. */
	showing: {
		/** The label of the menu button. The thing that the map shows follows it. */
		label: 'The map shows',
		/** The name of the menu, for a screen reader. */
		menu: 'What the map shows',
		/** The heading above "Countries" and "Rivers and mountains". */
		places: 'Places',
		/** The heading above the three tools. */
		tools: 'Tools'
	},

	/** The key below the map. */
	legend: {
		/** Read aloud in the position of a row of five colours. */
		scale: 'A paler colour shows less. A darker colour shows more.',
		less: 'Less',
		more: 'More',
		/** How well the visitor knows a country. */
		notStarted: 'Not started',
		seen: 'Seen',
		known: 'Known',
		selected: 'Selected'
	},

	/** The page of one figure: the map in five shades, and all places in order. */
	figure: {
		/** The label of the share button. */
		share: 'Share this map',
		/** Explains the map when each place has the size of its share of a total. `name` is a place. */
		anchor: (name: string) =>
			`${name} has the most for its area. It keeps its size, and the other places become smaller.`,
		/** A link from a place to its card. */
		allFigures: 'All its figures',
		/** The heading above the buttons for the world and the continents. */
		where: 'Where',
		withTerritories: 'With territories',
		/**
		 * The heading above the list. `count` is the number of places in the list.
		 * `territories` says that the list also has territories. `continent` is the name of
		 * a continent, or null for the world. `unit` is the unit of the figure: "km²".
		 */
		inOrder: (count: number, territories: boolean, continent: string | null, unit: string) => {
			const n = num(count);
			if (territories) {
				return continent === null
					? plural(count, {
							one: `${n} place in order · ${unit}`,
							other: `${n} places in order · ${unit}`
						})
					: plural(count, {
							one: `${n} place in ${continent} in order · ${unit}`,
							other: `${n} places in ${continent} in order · ${unit}`
						});
			}
			return continent === null
				? plural(count, {
						one: `${n} country in order · ${unit}`,
						other: `${n} countries in order · ${unit}`
					})
				: plural(count, {
						one: `${n} country in ${continent} in order · ${unit}`,
						other: `${n} countries in ${continent} in order · ${unit}`
					});
		},
		/**
		 * The two buttons that set the order of the list. `end` is a word from the data for
		 * one end of the list: "Highest", "Most people".
		 */
		first: (end: string) => `${end} first`,
		ranges: 'How many are in each range',
		holders: 'The places with the most',
		/** `count` is the number of places that have a figure. `total` is the number of places. */
		have: (count: number, total: number) =>
			plural(count, {
				one: `${num(count)} of the ${num(total)} places on the map has a figure.`,
				other: `${num(count)} of the ${num(total)} places on the map have a figure.`
			}),
		compare: 'Compare with another figure',
		source: 'Source',
		allSources: 'All sources and licences'
	},

	/**
	 * The totals that the map can show as the size of each place. `name` is a label,
	 * `resize` is a button and `drawn` explains the map.
	 */
	totals: {
		people: {
			name: 'People',
			resize: 'Resize the map by people',
			drawn: 'The map draws each place as big as its share of the people.'
		},
		'city-people': {
			name: 'People in cities',
			resize: 'Resize the map by people in cities',
			drawn: 'The map draws each place as big as its share of the people who live in cities.'
		},
		'forest-area': {
			name: 'Forest',
			resize: 'Resize the map by forest',
			drawn: 'The map draws each place as big as its share of the forest.'
		},
		'farmland-area': {
			name: 'Farmland',
			resize: 'Resize the map by farmland',
			drawn: 'The map draws each place as big as its share of the farmland.'
		},
		'protected-area': {
			name: 'Protected land',
			resize: 'Resize the map by protected land',
			drawn: 'The map draws each place as big as its share of the protected land.'
		},
		earnings: {
			name: 'Total output',
			resize: 'Resize the map by total output',
			drawn:
				'The map draws each place as big as its share of the value of everything made in the world in a year.'
		},
		'co2-total': {
			name: 'CO₂ given off',
			resize: 'Resize the map by CO₂ given off',
			drawn: 'The map draws each place as big as its share of the CO₂ given off.'
		},
		'fish-catch': {
			name: 'Fish and seafood',
			resize: 'Resize the map by fish and seafood',
			drawn: 'The map draws each place as big as its share of the fish caught and farmed.'
		},
		'coffee-crop': {
			name: 'Coffee',
			resize: 'Resize the map by coffee',
			drawn: 'The map draws each place as big as its share of the coffee grown.'
		},
		'cocoa-crop': {
			name: 'Cocoa',
			resize: 'Resize the map by cocoa',
			drawn: 'The map draws each place as big as its share of the cocoa grown.'
		},
		'rice-crop': {
			name: 'Rice',
			resize: 'Resize the map by rice',
			drawn: 'The map draws each place as big as its share of the rice grown.'
		},
		'wheat-crop': {
			name: 'Wheat',
			resize: 'Resize the map by wheat',
			drawn: 'The map draws each place as big as its share of the wheat grown.'
		},
		'banana-crop': {
			name: 'Bananas',
			resize: 'Resize the map by bananas',
			drawn: 'The map draws each place as big as its share of the bananas grown.'
		},
		'sugar-cane-crop': {
			name: 'Sugar cane',
			resize: 'Resize the map by sugar cane',
			drawn: 'The map draws each place as big as its share of the sugar cane grown.'
		},
		'palm-oil-crop': {
			name: 'Palm oil',
			resize: 'Resize the map by palm oil',
			drawn: 'The map draws each place as big as its share of the palm oil made.'
		}
	},

	/** The tool "Two figures": a chart with a dot for each country. */
	compare: {
		heading: 'Compare two figures',
		intro:
			'Each country is a dot. Choose one figure for left to right and one figure for bottom to top. Then see if the countries with more of one also have more of the other.',
		/** The labels of the two menus that choose a figure. */
		up: 'Bottom to top',
		across: 'Left to right',
		swap: 'Swap the two figures',
		/**
		 * Read aloud in the position of the chart. `up` and `across` are the names of the
		 * two figures. `pattern` is one of the sentences below, from `tooFew` to `less`.
		 */
		chart: (up: string, across: string, pattern: string) =>
			`${up} compared with ${across}. ${pattern}`,
		/** The heading above the buttons for the world and the continents. */
		highlight: 'Highlight a continent',
		/**
		 * The heading above the pattern. `count` is the number of countries. `continent` is
		 * the name of a continent, or null for the world.
		 */
		shows: (count: number, continent: string | null) =>
			continent === null
				? plural(count, {
						one: `What the ${num(count)} country shows`,
						other: `What the ${num(count)} countries show`
					})
				: plural(count, {
						one: `What the ${num(count)} country in ${continent} shows`,
						other: `What the ${num(count)} countries in ${continent} show`
					}),
		caution: 'This is a pattern and not a cause. Something else can change both figures.',

		/** The pattern between the two figures. "One" and "the other" are the two figures. */
		tooFew: 'Too few places have both figures to show a pattern.',
		same: 'One of the figures is the same in all these places, so there is no pattern.',
		little: 'Having more of one says little about the other.',
		/** `often` is how regular the pattern is: 3 is the most regular, 1 the least. */
		more: (often: 1 | 2 | 3) =>
			often === 3
				? 'The places with more of one nearly always have more of the other.'
				: often === 2
					? 'The places with more of one usually have more of the other.'
					: 'The places with more of one more often than not have more of the other.',
		less: (often: 1 | 2 | 3) =>
			often === 3
				? 'The places with more of one nearly always have less of the other.'
				: often === 2
					? 'The places with more of one usually have less of the other.'
					: 'The places with more of one more often than not have less of the other.',

		/**
		 * The lines of the chart, when each line is 10 or 100 times the line before it. `times`
		 * says which of the two.
		 */
		linesBoth: (times: 10 | 100) =>
			times === 100
				? 'In both directions, each line is a hundred times the one before.'
				: 'In both directions, each line is ten times the one before.',
		linesAcross: (times: 10 | 100) =>
			times === 100
				? 'From left to right, each line is a hundred times the one before.'
				: 'From left to right, each line is ten times the one before.',
		linesUp: (times: 10 | 100) =>
			times === 100
				? 'From bottom to top, each line is a hundred times the one before.'
				: 'From bottom to top, each line is ten times the one before.',
		/** `count` is the number of countries that the chart cannot show. */
		hidden: (count: number) =>
			plural(count, {
				one: `${num(count)} country is not shown, because one of its figures is zero.`,
				other: `${num(count)} countries are not shown, because one of their figures is zero.`
			}),
		/** Puts sentences one after the other. A language with no space between sentences joins them with nothing. */
		sentences: (sentences: readonly string[]) => sentences.join(' ')
	},

	/** The tool "True size": a visitor drags a country on a Mercator map to a different latitude. */
	trueSize: {
		heading: 'What is its true size?',
		intro:
			'This map uses the Mercator projection. The projection keeps the shapes of small areas correct. But it stretches land more when the land is further from the equator. At 60° it draws land at 4 times its true size. Choose a country. Then drag it north or south and see its size change.',
		/** `area` is a figure with its unit: "2.17 million km²". */
		area: (area: string) => `Its real area is ${area}. A new position does not change it.`,
		/**
		 * The country in its real position. `lat` is its latitude in full degrees, or null on
		 * the equator. `times` is how many times too large the map draws it, or null when the
		 * map draws it at its true size.
		 */
		atHome: (lat: number | null, times: number | null) =>
			lat === null
				? times === null
					? 'In its real position, on the equator, the map draws it at its true size.'
					: `In its real position, on the equator, the map draws it at ${factor(times)} times its true size.`
				: times === null
					? `In its real position, at ${parallel(lat)}, the map draws it at its true size.`
					: `In its real position, at ${parallel(lat)}, the map draws it at ${factor(times)} times its true size.`,
		/** The country after the visitor moved it. The values are as in the message above. */
		moved: (lat: number | null, times: number | null) =>
			lat === null
				? times === null
					? 'On the equator, the map draws it at its true size.'
					: `On the equator, the map draws it at ${factor(times)} times its true size.`
				: times === null
					? `At ${parallel(lat)}, the map draws it at its true size.`
					: `At ${parallel(lat)}, the map draws it at ${factor(times)} times its true size.`,
		note: 'The measurement is for the middle of the country. The map stretches its far edges more.',
		toEquator: 'Move it to the equator',
		back: 'Move it back',
		orChoose: 'Or choose a country on the map.',
		/** The name of the map, for a screen reader. */
		map: 'World map in the Mercator projection. Choose a country.',
		/** The name of the country that the visitor can drag, for a screen reader. `name` is the country. */
		piece: (name: string) =>
			`${name}. Drag it to a different latitude, or press the arrow keys to move it.`,
		/** The name of the line of latitude at 0°. */
		equator: 'Equator'
	},

	/** The tool "Projections": the same world on four different maps. */
	projections: {
		heading: 'The round world on a flat map',
		intro:
			'You cannot make a round world flat unless you stretch some part of it. Each projection keeps some things correct and changes other things. Choose each projection and see the land move.',
		/** The name of the four buttons, for a screen reader. */
		group: 'Projection',
		/** The labels before the two descriptions of a projection. */
		keeps: 'Keeps correct:',
		stretches: 'Stretches:',
		circles: 'Circles of equal size',
		circlesNote:
			'Each circle covers the same area of ground. Where a map stretches the land, the circles become larger or lose their round shape.',
		/** The names of the picture, for a screen reader. */
		globe: 'The world on a globe. Drag the globe or press the arrow keys to turn it.',
		flat: 'The world on a flat map',
		/**
		 * The four projections. `name` is the name of the projection. `short` is on its
		 * button. `keeps` and `stretches` follow the two labels above.
		 */
		kinds: {
			mercator: {
				name: 'Mercator',
				short: 'To steer a ship',
				keeps:
					'It keeps angles correct. Thus small areas keep their shapes, and a course on one compass bearing is a straight line.',
				stretches:
					'It stretches land that is far from the equator, and it stretches land more near the poles. It cannot show the poles. Greenland looks as big as Africa, but Africa is 14 times bigger.'
			},
			'equal-earth': {
				name: 'Equal Earth',
				short: 'All areas are correct',
				keeps:
					'It keeps the area of each place correct. Thus you can compare sizes in all parts of the map.',
				stretches:
					'It changes shapes. Near the edges of the map, shapes are flatter and they slant.'
			},
			'natural-earth': {
				name: 'Natural Earth',
				short: 'The map of this site',
				keeps:
					'It keeps nothing fully correct. It changes each thing by a small quantity, so that the full world looks almost correct.',
				stretches:
					'It stretches areas and shapes, but only by a small quantity. Near the poles it stretches them more.'
			},
			globe: {
				name: 'Globe',
				short: 'It stretches nothing',
				keeps:
					'It keeps all things correct: areas, shapes, distances and directions. A real globe does the same.',
				stretches:
					'It stretches nothing. But it shows only half of the world at one time, and you see the edges from the side. Drag the globe to turn it.'
			}
		}
	}
};
