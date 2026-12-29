// Learn: the lessons on the world and its continents, and the pages of one country's
// states or provinces (a "land").
//
// A land has its own nouns for its units, and the tables translate them. A message takes
// them as values:
//   `one`   the noun for 1 unit:        "state",  "federal entity", "province or territory"
//   `many`  the noun for 2 or more:     "states", "federal entities", "provinces and territories"
//   `count` the number of units:        50, 32, 13
//   `the`   the land's name in a sentence: "the United States", "Mexico"
// The nouns come in the form that the dictionary gives. If your language changes a noun
// for its case or its number, write the sentence so that the dictionary form is correct.

import { list, num, ordinalForm, plural } from '../format.ts';

/** English only. A position in an order: "1st", "2nd", "3rd", "4th". */
const nth = (n: number) =>
	ordinalForm(n, { one: `${n}st`, two: `${n}nd`, few: `${n}rd`, other: `${n}th` });

/** English only. Gives the first letter a capital: "the United States" starts a heading. */
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** English only. `continent` is the name of a continent, or null for the whole world. */
const within = (continent: string | null) => (continent ? `in ${continent}` : 'in the world');

export const learn = {
	/** What every lesson has. */
	common: {
		/** The title of the Learn page in the browser's tab. */
		title: 'Learn',
		/** A small label above a heading. "Learn" is the name of this part of the site. */
		noScores: 'Learn · no scores here',
		/** A button: goes to the item before. Keep the arrow at the start. */
		back: '‹ Back',
		/** A button: goes to the next item. Keep the arrow at the end. */
		next: 'Next ›',
		/** A button on the last item: goes to the end of the lesson. */
		finish: 'Finish ›',
		/** A link at the end of a lesson: goes to the list of lessons. */
		anotherLesson: 'Another lesson',
		/** A link back to the Learn page. "Learn" is the name of this part of the site. */
		backToLearn: '‹ Learn',
		/** A small label above the lesson that the visitor opened last. */
		lastLesson: 'Your last lesson',
		/** A link that opens a lesson again. `name` is a continent, or a state or province. */
		continueWith: (name: string) => `Continue: ${name}`,
		/** How many items of a lesson the visitor saw: "12 of 54 seen". */
		seen: (seen: number, total: number) => `${num(seen)} of ${num(total)} seen`,
		/** Above the list of all the items of a lesson. A visitor chooses an item to go to it. */
		seenChoose: (seen: number, total: number) =>
			`${num(seen)} of ${num(total)} seen · choose one to go to it`,
		/** The label of a capital city. */
		capital: 'Capital',
		/** The label of the list of neighbours. */
		neighbours: 'Neighbours',
		/** The names of the neighbours, as a list. */
		neighbourList: (names: readonly string[]) => list(names),
		/** A link to the full card of a country, or of a state or province. */
		more: (name: string) => `More about ${name} ›`
	},

	/** The topics of the lessons, by id. `about` shows below the name. */
	topics: {
		places: {
			name: 'Places',
			about: 'Learn the position of each country, its capital and its neighbours.'
		},
		population: {
			name: 'Population',
			about: 'Learn how many people live in each country, and how crowded each country is.'
		},
		size: {
			name: 'Size',
			about: 'Learn how large each country is, and how much of its land is forest or farmland.'
		},
		/** The value of all that a country makes in one year, divided by its number of people. */
		income: {
			name: 'Output per person',
			about:
				'Learn the value of everything that each country makes, for each person. Learn also how long its people live and go to school.'
		},
		climate: {
			name: 'Climate',
			about: 'Learn how warm each country was in one year, and how much rain and snow fell there.'
		}
	},

	/** The name of a lesson that is not on one continent. It shows where a continent's name shows. */
	theWorld: 'The world',

	/**
	 * The position of a country in the order of one figure: "12th highest of 54 in Africa".
	 * `of` is how many countries have the figure. `continent` is the name of a continent, or
	 * null for the whole world. "Joint" tells that one or more other countries have the
	 * same figure.
	 */
	standing: {
		highest: (of: number, continent: string | null) => `Highest of ${num(of)} ${within(continent)}`,
		jointHighest: (of: number, continent: string | null) =>
			`Joint highest of ${num(of)} ${within(continent)}`,
		lowest: (of: number, continent: string | null) => `Lowest of ${num(of)} ${within(continent)}`,
		nth: (place: number, of: number, continent: string | null) =>
			`${nth(place)} highest of ${num(of)} ${within(continent)}`,
		jointNth: (place: number, of: number, continent: string | null) =>
			`Joint ${nth(place)} highest of ${num(of)} ${within(continent)}`
	},

	/** The Learn page: the list of lessons. */
	index: {
		heading: 'What do you want to learn?',
		/** Names the row of topic buttons for a screen reader. */
		topic: 'Topic',
		/** Follows the description of the topic "Places". */
		oneAtATime: 'The lesson shows one country at a time.',
		/** Follows the description of a topic that has figures. */
		inOrder: 'The lesson shows the countries in order, with the highest figure first.',
		/** The heading of the list of continents. */
		whichContinent: 'Which continent?',
		/** The heading of the list when the world is also in it. */
		worldOrContinent: 'The world, or a continent',
		/** The heading of the list of countries that have a map of their states or provinces. */
		lands: 'One country in more detail',
		/** Below the name of such a country. `tagline` is a phrase from the tables: "Its 50 states and their capitals". */
		landProgress: (tagline: string, seen: number, total: number) =>
			`${tagline} · ${num(seen)} of ${num(total)} seen`
	},

	/** The lesson on the places of one continent. */
	lesson: {
		/** The title of the lesson: the lesson on the places of a continent. */
		title: (continent: string) => `Learn ${continent}`,
		/** A small label: the lesson, and the number of the place it shows. */
		at: (continent: string, n: number, total: number) =>
			`Learn ${continent} · ${num(n)} of ${num(total)}`,
		/** The same label at the end of the lesson. */
		done: (continent: string) => `Learn ${continent} · completed`,
		/** The heading at the end of the lesson. */
		sawAll: (n: number) => `You saw all ${num(n)} places`,
		doneAbout: (continent: string) =>
			`The lesson showed every place in ${continent}: its position, its capital and its neighbours. Play a game to see how much you remember.`,
		/** The label of what a place is, when it is not a member state of the UN. */
		status: 'Status',
		/** The label of the name that a disputed state uses for itself. */
		ownName: 'Its own name',
		/** Shows in the list of neighbours of a place that has none. */
		noLandBorders: 'No land borders',
		/** Names the list of all the places of the lesson for a screen reader. */
		listLabel: (continent: string) => `Places in ${continent}`,
		/** A link to the quiz on the places of the continent. */
		quiz: (continent: string) => `Start the quiz on ${continent}`
	},

	/**
	 * A lesson on one figure: the countries in the order of that figure. `topic` is the
	 * name of the topic ("Population"). `where` is the name of a continent, or "The world".
	 * `continent` is the name of a continent, or null for the whole world.
	 */
	topic: {
		/** The title of the lesson. */
		title: (topic: string, where: string) => `${topic}: ${where}`,
		/** A small label while the figures load. */
		kicker: (where: string, topic: string) => `${where} · ${topic}`,
		/** The same label with the number of the country that shows. */
		kickerAt: (where: string, topic: string, n: number, total: number) =>
			`${where} · ${topic} · ${num(n)} of ${num(total)}`,
		/** The same label at the end of the lesson. */
		kickerDone: (where: string, topic: string) => `${where} · ${topic} · completed`,
		/** The heading at the end of a continent's lesson. */
		sawAll: (n: number) => `You saw all ${num(n)} countries`,
		/** The heading at the end of the world's lesson, which has only the highest countries. */
		sawTop: (n: number) => `You saw the top ${num(n)} countries`,
		/**
		 * Below that heading. `figure` is the name of a figure ("Population"). `most` is the
		 * label of its high end, from the tables: "Most people", "Warmest".
		 */
		summary: (figure: string, continent: string | null, most: string) =>
			`${figure} ${within(continent)}. ${most} first.`,
		/** A small label: the region of the country, and the order of the lesson. */
		regionOrder: (region: string, most: string) => `${region} · ${most} first`,
		/** The position of a country in the world's lesson: "3rd of 195 countries in the world". */
		rankInWorld: (place: number, of: number) =>
			`${nth(place)} of ${num(of)} countries in the world`,
		/** The position of a country in its continent: "3rd of 54 in Africa". */
		rankInContinent: (place: number, of: number, continent: string) =>
			`${nth(place)} of ${num(of)} in ${continent}`,
		/** The position in its continent, then the position in the world. */
		rankInBoth: (
			place: number,
			of: number,
			continent: string,
			worldPlace: number,
			worldOf: number
		) =>
			`${nth(place)} of ${num(of)} in ${continent} · ${nth(worldPlace)} of ${num(worldOf)} in the world`,
		/** The label of a country's part of the total: "Share of Africa". */
		shareOf: (continent: string | null) =>
			continent ? `Share of ${continent}` : 'Share of the world',
		/** Names the list of all the countries of the lesson for a screen reader. */
		listLabel: (topic: string, continent: string | null) =>
			`${topic} ${within(continent)}, in order`,
		/** The year that most of the figures are for. */
		figuresFor: (year: number) => `The figures are for ${year}.`,
		/** A link to the page of the figure in the Atlas. "Atlas" is the name of a part of the site. */
		atlasLink: 'See every place and the sources in the Atlas'
	},

	/** The card that opens the visitor's last lesson again. It is on the home page and on Learn. */
	continueCard: {
		/** A small label above the lesson. */
		kicker: 'Continue learning',
		/** A lesson on a figure: its topic and where it is. `continent` is null for the whole world. */
		figure: (topic: string, continent: string | null) => `${topic}: ${continent ?? 'The world'}`,
		/** The same lesson, as a link that opens it again. */
		continueFigure: (topic: string, continent: string | null) =>
			`Continue: ${topic}, ${continent ?? 'the world'}`,
		/** For a visitor who has not started a lesson. */
		newHere: 'Are you new to the site?',
		learnContinent: 'Learn a continent',
		aboutLesson: 'The lesson shows its countries one at a time. There are no scores.'
	},

	/** The page of one land: the map of its states or provinces. See the top of this file for the values. */
	land: {
		/** The title of the page: "The United States: its 50 states". */
		title: (the: string, count: number, many: string) =>
			`${capital(the)}: its ${num(count)} ${many}`,
		/** The heading of the page: the name of the land, with a capital letter. */
		heading: (the: string) => capital(the),
		/** A screen reader says this when the visitor chooses a state or province on the map. */
		chosen: (name: string) => `You chose ${name}.`,
		/** "12 of 50 states seen". */
		seen: (seen: number, count: number, many: string) =>
			`${num(seen)} of ${num(count)} ${many} seen`,
		/** `tagline` is a phrase from the tables, with no full stop: "Its 50 states and their capitals". */
		intro: (tagline: string, one: string) =>
			`${tagline}. Choose any ${one} on the map. You can also start the lesson or play a game.`,
		/** A link to the lesson, and the title of the lesson: "Learn the 50 states". */
		learnUnits: (count: number, many: string) => `Learn the ${num(count)} ${many}`,
		/** What the lesson shows, for a land that has a game about capitals. */
		lessonWithCapitals: (one: string) =>
			`The lesson shows one ${one} at a time: its position, its capital and its neighbours.`,
		/** What the lesson shows, for a land that has no game about capitals. */
		lessonNoCapitals: (one: string) =>
			`The lesson shows one ${one} at a time: its position and its neighbours.`,
		/**
		 * The heading of the list of the land's regions. `label` is the land's word for a
		 * group of its states or provinces, with a capital letter: "Region", "Zone", "Area".
		 */
		byRegion: (many: string, label: string) => `The ${many} of each ${label.toLowerCase()}`,
		/** The heading of the list of figures: "Figures for the states". */
		figures: (many: string) => `Figures for the ${many}`,
		/** Beside that heading. "One" is one figure of the list. */
		chooseFigure: 'Choose one to colour the map',
		/** A small label above the figure that colours the map. `unit` is the unit of the figure: "people per km²". */
		onTheMap: (unit: string) => `On the map · ${unit}`,
		/** A link: shows the map with no figure on it. */
		plainMap: 'Plain map',
		/** The heading of the list of the land's games. */
		games: 'Games'
	},

	/** The lesson on the states or provinces of one land. See the top of this file for the values. */
	landLesson: {
		/** A link back to the page of the land. `name` is the name of the land: "United States". */
		backTo: (name: string) => `‹ ${name}`,
		/** A small label: the lesson, and the number of the state or province it shows. */
		at: (many: string, n: number, total: number) =>
			`Learn the ${many} · ${num(n)} of ${num(total)}`,
		/** The same label at the end of the lesson. */
		done: (many: string) => `Learn the ${many} · completed`,
		/** The heading at the end of the lesson: "You saw all 50 states". */
		sawAll: (n: number, many: string) => `You saw all ${num(n)} ${many}`,
		doneAbout: (many: string) =>
			`You completed the lesson on the ${many}. Play a game to see how much you remember.`,
		/** A link at the end of the lesson: "Go back to the United States". */
		backToLand: (the: string) => `Go back to ${the}`,
		/** The label of the city with the most people. */
		largestCity: 'Largest city',
		/** Shows when the largest city is also the capital. */
		// eslint-disable-next-line @typescript-eslint/no-unused-vars -- other languages use it
		cityIsCapital: (city: string, land: string) => `${city}, which is also the capital`,
		/** The label of what a unit is, in a land that has more than one type: "Territory". */
		type: 'Type',
		/** The label of the languages of a state or province that are not the language of the land. */
		languages: 'Languages',
		/** The year a state or province became a part of the land. */
		joinedIn: (year: number) => `In ${year}`,
		/** The year, and its position in the order in which they became parts: "In 1803, the 17th of the 50". */
		joinedInOrder: (year: number, order: number, count: number) =>
			`In ${year}, the ${nth(order)} of the ${num(count)}`,
		/** Shows in the list of neighbours of a state or province that has none: "No other state". */
		noNeighbour: (one: string) => `No other ${one}`,
		/** Names the list of all the states or provinces for a screen reader: "The states". */
		listLabel: (many: string) => `The ${many}`,
		/** A link to the quiz on the states or provinces: "Start the quiz on the states". */
		quizUnits: (many: string) => `Start the quiz on the ${many}`,
		/** A link to the quiz on their capitals. */
		// eslint-disable-next-line @typescript-eslint/no-unused-vars -- other languages use it
		quizCapitals: (land: string) => 'Start the quiz on capitals'
	},

	/**
	 * Where a round of a land's game can be: all of the land, or one region. A visitor
	 * chooses one of these in the setup of a game. See the top of this file for the values.
	 */
	scope: {
		/** The choice of the full land: "All 50". English leaves out the noun; write it if your language needs it. */
		// eslint-disable-next-line @typescript-eslint/no-unused-vars
		all: (count: number, many: string) => `All ${num(count)}`,
		/** Explains that choice for a screen reader: "Every state". */
		every: (one: string) => `Every ${one}`,
		/** How many units a region has: "12 states". A region in this list has 3 or more. */
		count: (n: number, one: string, many: string) =>
			plural(n, { one: `${num(n)} ${one}`, other: `${num(n)} ${many}` }),
		/** The full land as the place of a round: "All 50 states". */
		allNamed: (count: number, many: string) => `All ${num(count)} ${many}`
	},

	/** The map of the world, for a screen reader. */
	map: {
		/** The name of the map. */
		world: 'World map',
		/**
		 * The noun for one item of the world map. It goes into sentences as the noun of a
		 * land does ("state"): "Outline of the country to name".
		 */
		country: 'country'
	}
};
