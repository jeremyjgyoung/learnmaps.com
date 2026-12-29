// The eight games about figures and positions. Each game has its own object, and
// `common` has the words that more than one of them uses.
//
// The names of the games are in the table of games (../../games/registry.ts). No message
// here has the name of a game as fixed text: a message that shows one gets it as a value.
//
// Words to keep the same everywhere: a "place" is a country or a territory, a "figure" is
// a number about a place, "the answer" is the place or the thing the visitor must find,
// and a "guess" is one try at the answer.

import { list, num, ordinalForm, plural } from '../format.ts';

type Level = 'easy' | 'medium' | 'hard';
type LevelOrAll = Level | 'all';

/** A level in a line of small text: "Europe, easy". */
const levelInLine: Record<LevelOrAll, string> = {
	easy: 'easy',
	medium: 'medium',
	hard: 'hard',
	all: 'all levels'
};

/** A position in an order: "1st", "2nd", "3rd", "4th". */
const position = (n: number) =>
	ordinalForm(n, { one: `${n}st`, two: `${n}nd`, few: `${n}rd`, other: `${n}th` });

const common = {
	/** The button that stops a round before its end. */
	quit: 'Quit',
	/**
	 * The button at the end of a round. It goes back to the start of the same game, where
	 * the visitor can change the round.
	 */
	changeGame: 'Change the game',
	/** Shown for a moment before today's game starts. */
	preparing: 'Wait a moment. The site prepares today’s game.',
	/** The button that ends a question and shows its answer. */
	showAnswer: 'Show the answer',
	/** Feedback after the visitor asks for the answer, or has no more guesses. */
	answerIs: (name: string) => `The answer is ${name}.`,

	/** The heading above the levels of difficulty. */
	howHard: 'How hard',
	/** The levels of difficulty, on their buttons. "All" is all levels together. */
	levels: { easy: 'Easy', medium: 'Medium', hard: 'Hard', all: 'All' },
	/** Under each level, for a game where the level sets which places the game asks about. */
	placesOfLevel: {
		easy: 'The largest and best-known countries',
		medium: 'Countries of medium size',
		hard: 'Small countries',
		all: 'All the places'
	},

	/** The heading above the groups of figures. */
	whichFigures: 'Which figures',
	/** The button for all the groups of figures together. `count` is the number of figures. */
	allFigures: (count: number) => `All ${count}`,
	/** Under the button for all the figures. */
	allFiguresDetail: 'Figures from all groups',
	/** Under the button for one group of figures: the names of 2 figures in the group. */
	groupExamples: (names: readonly string[]) => `For example: ${list(names)}`,

	/**
	 * A round in a few words: where its places are, and its level. `where` is a continent
	 * or "Everywhere".
	 */
	title: (where: string, level: Level) => `${where}, ${levelInLine[level]}`,
	/**
	 * The small line above the result of a round. `game` is the name of the game, and
	 * `title` is the round in a few words: "Europe, easy".
	 */
	done: (game: string, title: string) => `${game} · ${title} · complete`,
	/** The same line for a game whose rounds have no title. */
	doneBare: (game: string) => `${game} · complete`,

	/**
	 * The small line above a question: its number in the round, then the round in a few
	 * words. In `map`, `where` is the part of the world that the map shows.
	 */
	progress: {
		pair: (n: number, total: number, title: string) => `Pair ${n} of ${total} · ${title}`,
		map: (n: number, total: number, where: string) => `Map ${n} of ${total} · ${where}`,
		place: (n: number, total: number, title: string) => `Place ${n} of ${total} · ${title}`,
		route: (n: number, total: number, title: string) => `Route ${n} of ${total} · ${title}`,
		set: (n: number, total: number, title: string) => `Set ${n} of ${total} · ${title}`
	},

	/** The button that starts a round, with the number of questions in the round. */
	start: {
		pairs: (n: number) => plural(n, { one: `Start: ${n} pair`, other: `Start: ${n} pairs` }),
		maps: (n: number) => plural(n, { one: `Start: ${n} map`, other: `Start: ${n} maps` }),
		places: (n: number) => plural(n, { one: `Start: ${n} place`, other: `Start: ${n} places` }),
		routes: (n: number) => plural(n, { one: `Start: ${n} route`, other: `Start: ${n} routes` }),
		sets: (n: number) => plural(n, { one: `Start: ${n} set`, other: `Start: ${n} sets` })
	},
	/** In the position of the Start button, when the settings give no places to ask about. */
	noPlaces: 'There are no places for these settings',

	/** The heading above the lengths of a round. */
	howMany: {
		pairs: 'How many pairs',
		maps: 'How many maps',
		places: 'How many places',
		routes: 'How many routes'
	},

	/**
	 * The settings of a round in one line, under the Start button. `places` is the first
	 * part of the line: "Europe · countries only".
	 */
	summary: (places: string, level: LevelOrAll) => `${places} · ${levelInLine[level]}`,

	/** Under the box for a guess. `n` is 2 or more. */
	guessesLeft: (n: number) =>
		plural(n, { one: `You have ${n} more guess.`, other: `You have ${n} more guesses.` }),
	/** Under the box for a guess, when the visitor has 1 guess left. */
	lastGuess: 'This is your last guess.'
};

type Told = { name: string; figure: string };

const higher = {
	/** Under the name of the game: what the visitor does. */
	about:
		'The game shows 2 places and 1 figure, for example population or forest. Choose the place with the higher figure.',
	/** Under each level: the difference between the figures of the 2 places. */
	gaps: { easy: 'Far apart', medium: 'Closer', hard: 'Very close' },
	/** Under the question: the name of the figure, then the sentence that explains it. */
	figureNote: (name: string, about: string) => `${name}. ${about}`,
	/** Feedback. `more` is the place with the higher figure, `less` is the other place. */
	correct: (more: Told, less: Told) =>
		`Correct. ${more.name}: ${more.figure}. ${less.name}: ${less.figure}.`,
	notCorrect: (more: Told, less: Told) =>
		`Not correct. ${more.name}: ${more.figure}. ${less.name}: ${less.figure}.`,
	/** The settings of a round in one line, when the round uses all the figures. */
	summaryAll: (places: string, count: number, level: Level) =>
		`${places} · all ${count} figures · ${levelInLine[level]}`,
	/** The same line, when the round uses one group of figures. `group` is its name. */
	summaryGroup: (places: string, group: string, level: Level) =>
		`${places} · figures: ${group} · ${levelInLine[level]}`
};

const whichFigure = {
	/** Under the name of the game: what the visitor does. */
	about:
		'The colours of the map show 1 figure, for example rain or median age. The map does not give the name of the figure. Choose the figure from 4 names. Each map shows the world or 1 continent.',
	/** The question above the map. */
	ask: 'What does this map show?',
	/** Under the question: how to read the colours. */
	darker: 'A darker colour shows a higher figure.',
	/** Feedback. `name` is the name of a figure, and `about` is the sentence that explains it. */
	correct: (name: string, about: string) => `Correct. The map shows ${name}. ${about}`,
	notCorrect: (name: string) => `Not correct. The map does not show ${name}.`,
	/** The settings of a round in one line, when the round uses all the figures. */
	summaryAll: (count: number) => `All ${count} figures · the world and each continent`,
	/** The same line, when the round uses one group of figures. `group` is its name. */
	summaryGroup: (group: string) => `Figures: ${group} · the world and each continent`
};

/** Where the answer is from a guess. A language can write the eight sentences as it must. */
const answerIsTo = {
	north: 'The answer is to the north.',
	'north-east': 'The answer is to the north-east.',
	east: 'The answer is to the east.',
	'south-east': 'The answer is to the south-east.',
	south: 'The answer is to the south.',
	'south-west': 'The answer is to the south-west.',
	west: 'The answer is to the west.',
	'north-west': 'The answer is to the north-west.'
};

type Direction = keyof typeof answerIsTo;

const hot = {
	/** Under the name of the game: what the visitor does. `guesses` is how many guesses there are. */
	about: (guesses: number) =>
		`The game hides 1 place. Guess a place. If the guess is not correct, the game tells you its distance from the answer and the direction to the answer. The colour of the guess on the map shows the distance. You have ${guesses} guesses.`,
	/** The heading while the visitor looks for the answer. */
	ask: 'Find the hidden place.',
	/** Feedback for a correct guess. */
	foundFirst: (name: string) => `Correct. The answer is ${name}. You found it on the first try.`,
	/** `guesses` is 2 or more. */
	found: (name: string, guesses: number) =>
		plural(guesses, {
			one: `Correct. The answer is ${name}. You found it in ${guesses} guess.`,
			other: `Correct. The answer is ${name}. You found it in ${guesses} guesses.`
		}),
	/** The direction from a guess to the answer: one whole sentence for each direction. */
	answerIsTo,
	/**
	 * Feedback for a guess that is not correct. `name` is the place the visitor guessed,
	 * and `km` is the distance between the middle of that place and the middle of the answer.
	 */
	clueAway: (name: string, km: number, direction: Direction) =>
		`${name} is ${num(km)} km from the answer. ${answerIsTo[direction]}`,
	/** The same, for a guess that has a border with the answer. */
	clueNeighbour: (name: string, direction: Direction) =>
		`${name} is a neighbour of the answer. ${answerIsTo[direction]}`,
	/** Names the list of the guesses for a screen reader. */
	guesses: 'Your guesses',
	/** In the list of the guesses, under the name of a place. "It" is that place. */
	tileAway: (km: number, direction: Direction) =>
		`It is ${num(km)} km from the answer. ${answerIsTo[direction]}`,
	tileNeighbour: (direction: Direction) =>
		`It is a neighbour of the answer. ${answerIsTo[direction]}`,
	/** The heading of the key of the map. The colour of a guess shows this. */
	keyTitle: 'Distance from the answer',
	/** The five lines of the key of the map. */
	over: (km: number) => `More than ${num(km)} km`,
	between: (from: number, to: number) => `${num(from)} km to ${num(to)} km`,
	under: (km: number) => `Less than ${num(km)} km`,
	/** Beside the name of a guess on the map: its distance from the answer. */
	mapAway: (km: number) => `${num(km)} km`,
	mapNeighbour: 'A neighbour of the answer'
};

type RouteLength = 'short' | 'medium' | 'long';

const routesInLine: Record<RouteLength, string> = {
	short: 'short routes',
	medium: 'medium routes',
	long: 'long routes'
};

const route = {
	/** Under the name of the game: what the visitor does. */
	about:
		'The game gives 2 countries that have no common border. Give the names of the countries between them. Each country must be a neighbour of the next country. Use as few countries as possible. You can give the countries in any order.',
	/** The heading above the lengths of a route. */
	howFar: 'How far apart',
	/** The lengths of a route, on their buttons. */
	lengths: { short: 'Short', medium: 'Medium', long: 'Long' },
	/** Under each length: how many countries the shortest route goes through. */
	between: (fewest: number, most: number) => `${fewest} to ${most} countries between the 2 ends`,
	/** A round in a few words: where its places are, and the length of its routes. */
	title: (where: string, length: RouteLength) => `${where}, ${routesInLine[length]}`,
	/** The settings of a round in one line. `places` is "Europe · countries only". */
	summary: (places: string, length: RouteLength) => `${places} · ${routesInLine[length]}`,
	/** The heading of a question, and its name in the results: the 2 ends of the route. */
	ends: (from: string, to: string) => `${from} to ${to}`,
	/** Under the heading. `least` is how many countries the shortest route goes through. */
	instruction: (least: number) =>
		plural(least, {
			one: `Give the names of the countries between them. Each country must be a neighbour of the next country. The shortest route goes through ${least} country.`,
			other: `Give the names of the countries between them. Each country must be a neighbour of the next country. The shortest route goes through ${least} countries.`
		}),
	/** Names the list of the countries the visitor gave, for a screen reader. */
	given: 'The countries in your answer',
	/** The button that ends a question and shows one route. */
	showRoute: 'Show a route',
	/** Feedback when the route is complete. `names` are all its countries, from end to end. */
	joinedShortest: (names: readonly string[]) =>
		`Correct. The route is ${list(names)}. No route is shorter.`,
	/**
	 * The route is complete, but the visitor gave more countries than necessary. `least` is
	 * how many are necessary.
	 */
	joinedLonger: (names: readonly string[], least: number) =>
		plural(least, {
			one: `The route is complete: ${list(names)}. Only ${least} country is necessary.`,
			other: `The route is complete: ${list(names)}. Only ${least} countries are necessary.`
		}),
	/** Feedback for a country that touches one end of the route, directly or through others. */
	connected: (name: string) => `${name} is connected to the route.`,
	notConnected: (name: string) => `${name} is not connected to the route at this time.`,
	/** Feedback when the visitor asks for a route, or has no more guesses. */
	oneRoute: (names: readonly string[]) => `One possible route: ${list(names)}.`,
	/** In the results, under a route that was not correct on the first try. */
	askedForRoute: 'You asked for a route.',
	notNecessary: (names: readonly string[]) => `Not necessary: ${list(names)}.`,
	longer: 'Your route was longer than the shortest route.',
	/** The heading of the key of the map, and its three lines. */
	keyTitle: 'Route',
	keyNotConnected: 'Not connected',
	keyConnected: 'Connected',
	keyEnds: 'Start and end'
};

type SortBy = 'area' | 'population';

const sortByInLine: Record<SortBy, string> = { area: 'by area', population: 'by population' };

const sort = {
	/** Under the name of the game: what the visitor does. `count` is the number of outlines. */
	about: (count: number) =>
		`The game shows ${count} outlines. Each outline fills its frame. Choose the outlines in order, from the smallest place to the largest place. Then check the order.`,
	/** The heading above the two figures the game can sort by. */
	sortBy: 'Sort by',
	/**
	 * The two figures: `name` is on the button, `detail` is under the button, and `ask` is
	 * the heading of a question.
	 */
	by: {
		area: {
			name: 'Area',
			detail: 'The area of each place',
			ask: 'From the smallest area to the largest area'
		},
		population: {
			name: 'Population',
			detail: 'The number of people in each place',
			ask: 'From the fewest people to the most people'
		}
	},
	/** The heading above the lengths of a round. `count` is the number of places in a set. */
	howManySets: (count: number) => `How many sets of ${count}`,
	/** A round in a few words: where its places are, and the figure. */
	title: (where: string, by: SortBy) => `${where}, ${sortByInLine[by]}`,
	/** The settings of a round in one line. `places` is "Europe · countries only". */
	summary: (places: string, by: SortBy) => `${places} · ${sortByInLine[by]}`,
	/** Under the heading of a question. `count` is the number of places. */
	instruction: (count: number) =>
		`Choose the ${count} places in order. Each outline fills its frame. The size of an outline does not show the size of the place.`,
	/** Names the picture of the shape of a place. */
	outlineOf: (name: string) => `Outline of ${name}`,
	/** Under an outline the visitor chose: its position in the order. */
	position,
	/** Under an outline the visitor did not choose. */
	choose: 'Choose this place',
	/** On the button that checks the order, while the order is not complete. */
	toChoose: (n: number) =>
		plural(n, { one: `Choose ${n} more place`, other: `Choose ${n} more places` }),
	check: 'Check the order',
	/** Feedback. `count` is the number of places in a set. */
	allCorrect: (count: number) => `Correct. All ${count} are in the correct order.`,
	/** `n` is how many places are in the wrong position. */
	wrongPositions: (n: number) =>
		plural(n, {
			one: `Not correct. ${n} is in the wrong position.`,
			other: `Not correct. ${n} are in the wrong position.`
		}),
	/** Names the list of the places in the correct order, for a screen reader. */
	correctOrder: 'The correct order',
	/** A line of that list: the position of a place, then its name. */
	rank: (n: number, name: string) => `${n}. ${name}`,
	/** Under a place that was in the wrong position: its figure, then the visitor's position for it. */
	figurePutAt: (figure: string, n: number) => `${figure}. You put it in position ${n}.`,
	/** The name of a question in the results: its places in the correct order. */
	places: (names: readonly string[]) => list(names),
	/** In the results, under a set that was not correct. */
	missed: (names: readonly string[]) => `In the wrong position: ${list(names)}.`
};

/**
 * What the sizes on the map show, for each total the game can ask about. The Atlas has
 * the same sentences (`atlas.totals`): keep the two the same.
 */
const drawn = {
	people: 'The map draws each place as big as its share of the people.',
	'city-people': 'The map draws each place as big as its share of the people who live in cities.',
	'forest-area': 'The map draws each place as big as its share of the forest.',
	'farmland-area': 'The map draws each place as big as its share of the farmland.',
	'protected-area': 'The map draws each place as big as its share of the protected land.',
	earnings:
		'The map draws each place as big as its share of the value of everything made in the world in a year.',
	'co2-total': 'The map draws each place as big as its share of the CO₂ given off.',
	'fish-catch': 'The map draws each place as big as its share of the fish caught and farmed.',
	'coffee-crop': 'The map draws each place as big as its share of the coffee grown.',
	'cocoa-crop': 'The map draws each place as big as its share of the cocoa grown.',
	'rice-crop': 'The map draws each place as big as its share of the rice grown.',
	'wheat-crop': 'The map draws each place as big as its share of the wheat grown.',
	'banana-crop': 'The map draws each place as big as its share of the bananas grown.',
	'sugar-cane-crop': 'The map draws each place as big as its share of the sugar cane grown.',
	'palm-oil-crop': 'The map draws each place as big as its share of the palm oil made.'
};

type TotalId = keyof typeof drawn;

const resized = {
	/** Under the name of the game: what the visitor does. */
	about:
		'The map draws each country as big as its share of a total, for example people, forest or farmland. A country with a large share for its area stays large. A country with a small share becomes small. Choose the total from 4 names.',
	/** The question above the map. */
	ask: 'What do the sizes on this map show?',
	/** Under the question: how the map is made. */
	note: 'The map makes each country smaller until its area is equal to its share of a total.',
	/** What the sizes show, for each total: one whole sentence for each. */
	drawn,
	/** Feedback. `total` is the id of the total that the map shows. */
	correct: (total: TotalId) => `Correct. ${drawn[total]}`,
	/** The same, with the name of the one place that the map does not make smaller. */
	correctKept: (total: TotalId, kept: string) => `Correct. ${drawn[total]} ${kept} keeps its size.`,
	/** `name` is the name of a total: "Forest", "People in cities". */
	notCorrect: (name: string) => `Not correct. The sizes do not show ${name}.`,
	/** The settings of a round in one line. */
	summary: (maps: number) =>
		plural(maps, {
			one: `${maps} map · the world and each continent`,
			other: `${maps} maps · the world and each continent`
		})
};

type Way = 'north' | 'south' | 'east' | 'west';
type At = { capital: string; degrees: string };

/** The letter after a latitude or a longitude. */
const side = { N: 'N', S: 'S', E: 'E', W: 'W' };

const north = {
	/** Under the name of the game: what the visitor does. */
	about:
		'The game shows 2 capital cities and 1 direction. Choose the capital that is further in that direction. After your answer, the map shows the 2 capitals. For east and west, the 2 capitals are always in the same continent.',
	/** Under each level: the distance between the 2 capitals in the direction of the question. */
	gaps: { easy: 'Far apart', medium: 'Closer', hard: 'A few degrees apart' },
	/** The question, for each direction. */
	ask: {
		north: 'Which capital is further north?',
		south: 'Which capital is further south?',
		east: 'Which capital is further east?',
		west: 'Which capital is further west?'
	} satisfies Record<Way, string>,
	/** A capital with its country, on a button and in the results. */
	capitalOf: (capital: string, country: string) => `${capital}, ${country}`,
	/** A latitude or a longitude as a map gives it: "41.9°N", "77.0°W". */
	degrees: (value: number, letter: keyof typeof side) =>
		`${num(value, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}°${side[letter]}`,
	/** Feedback. `answer` is the capital that is further in the direction, `other` is the other one. */
	correct: (answer: At, other: At) =>
		`Correct. ${answer.capital} is at ${answer.degrees}. ${other.capital} is at ${other.degrees}.`,
	notCorrect: (answer: At, other: At) =>
		`Not correct. ${answer.capital} is at ${answer.degrees}. ${other.capital} is at ${other.degrees}.`,
	/** Beside a capital on the map: its name, then its latitude or longitude. */
	pointLabel: (capital: string, degrees: string) => `${capital} ${degrees}`
};

/** A figure clue of Mystery place. */
type FigureClue = {
	/** The name of the figure: "Forest". */
	name: string;
	/** The figure as the site writes it: "59%". */
	figure: string;
	/** The share of the world's total that the place has, as the site writes it ("12%"), or null. */
	share: string | null;
	/** Whether the position is from the highest figure or from the lowest. */
	end: 'top' | 'bottom';
	/** The position from that end: 1 for the highest or the lowest. */
	place: number;
	/** Whether one or more other places have the same figure. */
	joint: boolean;
	/** How many places have this figure. */
	of: number;
	/** Whether those places are countries only. If not, some are territories. */
	countries: boolean;
};

const mystery = {
	/** Under the name of the game: what the visitor does. */
	about:
		'The game describes a place with 1 clue at a time. The clues give its size, its most unusual figures, its continent, its neighbours and then its capital. Find the place with as few clues as possible. A guess that is not correct shows the next clue.',
	/** The heading while the visitor looks for the answer. */
	ask: 'Which place is this?',
	/** Names the list of the clues for a screen reader. */
	clues: 'Clues',
	/** Above each clue: its number. */
	clue: (n: number) => `Clue ${n}`,
	/** Under the box for a guess. `more` is how many clues the visitor did not see yet. */
	hint: (more: number) =>
		plural(more, {
			one: `Type a guess or choose a place on the map. There is ${more} more clue.`,
			other: `Type a guess or choose a place on the map. There are ${more} more clues.`
		}),
	lastClue: 'That was the last clue.',
	/** A link to the place in the Atlas, after the answer. */
	allFigures: 'All the figures of this place',
	/** The button that shows one more clue. */
	nextClue: 'Show the next clue',
	/** Feedback for a correct guess. `clues` is how many clues the visitor saw. */
	found: (name: string, clues: number) =>
		plural(clues, {
			one: `Correct. The answer is ${name}. You used ${clues} clue.`,
			other: `Correct. The answer is ${name}. You used ${clues} clues.`
		}),
	/** Feedback for a guess that is not correct. `name` is the place the visitor guessed. */
	notCorrect: (name: string) => `Not correct. The answer is not ${name}. Here is the next clue.`,
	/** In the results, under a place the visitor did not find on the first try. */
	youGuessed: (names: readonly string[]) => `You guessed ${list(names)}.`,
	askedForAnswer: 'You asked for the answer.',

	// The clues. "It" is the place the visitor must find. No clue gives its name.

	/** The first clue. `people` and `area` are figures as the site writes them: "17.2 million", "1.28 million km²". */
	sizeBoth: (people: string, area: string) =>
		`It has ${people} people. It has ${area} of land and lakes.`,
	sizePeople: (people: string) => `It has ${people} people.`,
	sizeArea: (area: string) => `It has ${area} of land and lakes.`,
	/** The first clue for a place with no figure for its people or its area. */
	northHalf: 'It is in the northern half of the world.',
	southHalf: 'It is in the southern half of the world.',
	/**
	 * A clue about one figure: "Forest: 59%. That is the 3rd highest of 197 countries." For
	 * a crop it also gives the share: "Cocoa: 2.2 million t, 38% of the total. That is the
	 * highest of 60 countries."
	 */
	figure: (clue: FigureClue) => {
		const first =
			clue.share === null
				? `${clue.name}: ${clue.figure}.`
				: `${clue.name}: ${clue.figure}, ${clue.share} of the total.`;
		const nth = clue.place === 1 ? '' : `${position(clue.place)} `;
		const end = clue.end === 'top' ? 'highest' : 'lowest';
		const among = clue.countries
			? plural(clue.of, { one: `${clue.of} country`, other: `${clue.of} countries` })
			: plural(clue.of, { one: `${clue.of} place`, other: `${clue.of} places` });
		return `${first} That is the ${clue.joint ? 'joint ' : ''}${nth}${end} of ${among}.`;
	},
	/** The clue about the continent. */
	inContinent: (continent: string) => `It is in ${continent}.`,
	/** The same, for a place with no coast. */
	inContinentNoCoast: (continent: string) => `It is in ${continent}. It has no coast.`,
	/** The same, for a place with no neighbour on land. */
	inContinentIsland: (continent: string) => `It is in ${continent}. The sea is on all sides of it.`,
	/** The clue about the neighbours. `named` is the name of one neighbour. */
	oneNeighbour: (named: string) => `It has only 1 neighbour: ${named}.`,
	oneNeighbourUnnamed: 'It has only 1 neighbour.',
	/** `count` is 2 or more. */
	neighbours: (count: number, named: string) =>
		plural(count, {
			one: `It has ${count} neighbour. One of them is ${named}.`,
			other: `It has ${count} neighbours. One of them is ${named}.`
		}),
	neighboursUnnamed: (count: number) =>
		plural(count, { one: `It has ${count} neighbour.`, other: `It has ${count} neighbours.` }),
	/** For a place with no neighbour on land. `degrees` is the latitude of its middle. */
	noNeighboursNorth: (degrees: number) =>
		`It has no land border. Its middle is ${num(degrees, { maximumFractionDigits: 0 })}° north of the equator.`,
	noNeighboursSouth: (degrees: number) =>
		`It has no land border. Its middle is ${num(degrees, { maximumFractionDigits: 0 })}° south of the equator.`,
	/** The last clue. */
	capital: (capital: string) => `Its capital is ${capital}.`,
	/**
	 * The last clue, when the name of the capital gives the answer. `letter` is the first
	 * letter of the name of the place, and `letters` is how many letters the name has.
	 */
	firstLetter: (letter: string, letters: number) =>
		plural(letters, {
			one: `Its name starts with ${letter}. Its name has ${letters} letter.`,
			other: `Its name starts with ${letter}. Its name has ${letters} letters.`
		})
};

export const games = { common, higher, whichFigure, hot, route, sort, resized, north, mystery };
