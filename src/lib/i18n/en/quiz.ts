// The map itself and the games played on it: the Quiz (find a place, or name the
// highlighted place), Shapes, Capitals, Flags and Jigsaw. Also what a screen reader is
// told about the map, a score and a leaderboard (`spoken`).
//
// Many sentences take a noun as a value: "country", "territory", or the noun of a land
// for one of its parts ("state", "province or territory", "prefecture"). The noun is
// translated by itself and is in lower case in English. Such a value is called `one`
// here, and `many` when it is the plural ("states").

import { atStart, list, num, plural } from '../format.ts';

/** English only: a noun with a capital letter, to start a sentence. */
const upper = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
/** English only: the name of a choice in lower case, for the line that sums up a setup. */
const lower = (text: string) => text.toLowerCase();

/** The end of what a screen reader is told about a highlighted place. */
const neighbours = (n: number) =>
	n === 0
		? 'It has no neighbours.'
		: plural(n, { one: `It has ${num(n)} neighbour.`, other: `It has ${num(n)} neighbours.` });

/** A number of days of play in a row, on the leaderboard. */
const days = (n: number) => plural(n, { one: `${num(n)} day`, other: `${num(n)} days` });

/** A number of players on a leaderboard. */
const players = (n: number) => plural(n, { one: `${num(n)} player`, other: `${num(n)} players` });

export const quiz = {
	/**
	 * The noun for one thing a game asks about. It goes into the sentences below as the
	 * value `one`: "Choose a country." Lower case in English.
	 */
	noun: {
		country: 'country',
		territory: 'territory',
		/** A country or a territory. */
		place: 'place'
	},

	/** The choices before a round, and the Start button. */
	setup: {
		/** Headings of the choices. */
		where: 'Where',
		questionType: 'Type of question',
		howToAnswer: 'How to answer',
		level: 'Level',
		questionCount: 'Number of questions',
		shapeCount: 'Number of shapes',
		pieceCount: 'Number of pieces',
		/** The Start button. `count` is the number of questions in the round. */
		startQuestions: (count: number) =>
			plural(count, {
				one: `Start: ${num(count)} question`,
				other: `Start: ${num(count)} questions`
			}),
		/** The Start button of Shapes. Each question shows one shape. */
		startShapes: (count: number) =>
			plural(count, { one: `Start: ${num(count)} shape`, other: `Start: ${num(count)} shapes` }),
		/** In place of the Start button of Shapes, when the choices give no shape to show. */
		noShapes: 'This choice has no shapes',
		/** The Start button of Jigsaw. Each question gives one piece. */
		startPieces: (count: number) =>
			plural(count, { one: `Start: ${num(count)} piece`, other: `Start: ${num(count)} pieces` }),
		/**
		 * One line below the Start button: the choices in use. `where` is the part of the map
		 * and the kind of place ("Europe · countries only"); `choice` is the name of a type of
		 * question, a mode or a level. Example: "Europe · countries only · find on the map".
		 */
		summary: (where: string, choice: string) => `${where} · ${lower(choice)}`,
		/** The same line for Shapes, which has a level and a mode: "Europe · countries only · easy · type the name". */
		summaryWithLevel: (where: string, level: string, mode: string) =>
			`${where} · ${lower(level)} · ${lower(mode)}`
	},

	/** What the five games have in common while a round is played and after it. */
	play: {
		/**
		 * The small heading above a question. `where` is the part of the map the round uses,
		 * and sometimes the mode or the level too: "Question 3 of 10 · Europe".
		 */
		question: (n: number, total: number, where: string) =>
			`Question ${num(n)} of ${num(total)} · ${where}`,
		/** A part of the map with the mode or the level of the round: "Europe, Easy". */
		whereAndChoice: (where: string, choice: string) => `${where}, ${choice}`,
		/** The small heading above the results. `game` is the name of the game: "Shapes · Europe, Easy · complete". */
		complete: (game: string, where: string) => `${game} · ${where} · complete`,
		/** A button that stops the round and goes back to the setup. */
		quit: 'Quit',
		/** A button after a round: go back to the setup of the game. */
		changeGame: 'Change the game',
		/** A button: stop the question and show its answer. */
		showAnswer: 'Show the answer',
		/** Shown while today's game loads. */
		preparingToday: 'The site prepares today’s game.',
		/** A link to the lesson of a land. `many` is the land's plural noun: "Learn the states". */
		learnUnits: (many: string) => `Learn the ${many}`
	},

	/** The Quiz: find a place on the map, or name the highlighted place. */
	find: {
		/** The page title of a round. `game` is the name of the game, `where` a continent or "Everywhere". */
		title: (game: string, where: string) => `${game}: ${where}`,
		/** What the game is, on its setup page. "Review" is the name of a page of the site. */
		about:
			'You find each country on the map, or you name the highlighted country. If your answer is not correct, the country is asked again in Review.',
		/**
		 * The same for a land. `one` is the land's noun ("state"); `land` is the land's name
		 * as it is in a sentence ("the United States", "Mexico").
		 */
		aboutLand: (one: string, land: string) =>
			`You find each ${one} on the map of ${land}, or you name the highlighted ${one}. If your answer is not correct, the ${one} is asked again in Review.`,
		/** The types of question. */
		types: {
			find: 'Find on the map',
			name: 'Name the country',
			/** The two types of question in one round. */
			mix: 'Mix'
		},
		/** The type "Name the country" for a land. `one` is the land's noun: "Name the state". */
		nameUnit: (one: string) => `Name the ${one}`,
		/** Explains the type "Find on the map". `example` is the name of a country. */
		findDetail: (example: string) =>
			`An example is "Find ${example}". Choose the country on the map.`,
		/** The same for a land. `example` is the name of one of its parts, `one` its noun. */
		findDetailLand: (example: string, one: string) =>
			`An example is "Find ${example}". Choose the ${one} on the map.`,
		/** Explains the type "Name the country". */
		nameDetail: 'One country is highlighted. Choose its name.',
		nameDetailLand: (one: string) => `One ${one} is highlighted. Choose its name.`,
		/** Explains the type "Mix". */
		mixDetail: 'The game asks the two types of question in turn.',
		/** The question of the type "Find on the map". `name` is the name of a place. */
		findPlace: (name: string) => `Find ${name}`,
		/** The instruction below "Find Peru". It is for a mouse, a touch screen and a keyboard. */
		chooseOnMap:
			'Choose the country on the map. With a keyboard, press Tab to move and Enter to choose.',
		chooseOnMapLand: (one: string) =>
			`Choose the ${one} on the map. With a keyboard, press Tab to move and Enter to choose.`,
		/** The question of the type "Name the country". The map shows one country in another colour. */
		whichHighlighted: 'Which country is highlighted?',
		whichHighlightedLand: (one: string) => `Which ${one} is highlighted?`,
		/** After a correct answer. `name` is the place, `capital` its capital. */
		correct: (name: string, capital: string) => `Correct. That is ${name}. Capital: ${capital}.`,
		/** After a correct answer, for a place with no capital. */
		correctNoCapital: (name: string) => `Correct. That is ${name}.`,
		/** After the visitor chose a name that is not correct. `name` is the name they chose. */
		notCorrectName: (name: string) => `${name} is not correct. Try again.`,
		/** After the visitor chose a place on the map that is not correct. `chosen` is its name. */
		notCorrect: (chosen: string) => `Not correct. That is ${chosen}.`,
		/** The same, after 3 answers that were not correct: the map now shows the answer. */
		notCorrectShown: (chosen: string) =>
			`Not correct. That is ${chosen}. Find the outline that pulses.`,
		/** The visitor chose a neighbour of the correct place. `target` is the correct place. */
		close: (chosen: string, target: string) =>
			`Close. That is ${chosen}. ${atStart(target)} is its neighbour.`,
		closeShown: (chosen: string, target: string) =>
			`Close. That is ${chosen}. ${atStart(target)} is its neighbour. Find the outline that pulses.`,
		/** A link after a round to the lesson of a continent: "Learn Europe". */
		learnContinent: (continent: string) => `Learn ${continent}`,
		/** A link after a round: go back to the setup of the Quiz. */
		changeQuiz: 'Change the quiz',
		/** Shown while a round loads. */
		preparing: 'The site prepares your quiz.'
	},

	/** Shapes: the outline of one place with no map around it, to name. */
	shapes: {
		about:
			'The game shows one outline with no map around it. Nothing shows its size. Name it. Then the map shows where it is.',
		/** The same for a land. `one` is the land's noun ("state"). */
		aboutLand: (one: string) =>
			`The game shows the outline of one ${one} with no map around it. Nothing shows its size. Name it. Then the map shows where it is.`,
		/** How to answer. */
		modes: {
			type: 'Type the name',
			pick: 'Choose from 4'
		},
		modeDetails: {
			type: 'You get a hint after each guess that is not correct.',
			pick: 'This is easier. One of 4 names is correct.'
		},
		/** How hard the outlines are to name. */
		levels: {
			easy: 'Easy',
			medium: 'Medium',
			hard: 'Hard',
			/** The outlines of all 3 levels. */
			all: 'All'
		},
		levelDetails: {
			easy: 'The largest countries and the shapes that most people know.',
			medium: 'Countries of medium size and shapes that are easy to recognise.',
			hard: 'Small countries and shapes that are not easy to recognise.',
			all: 'All the shapes.'
		},
		/** The level "All" in the line that sums up the setup: "Europe · countries only · all levels · type the name". */
		allLevels: 'all levels',
		/** The small heading above a question: "Shape 3 of 10 · Europe, Easy". */
		shape: (n: number, total: number, where: string) =>
			`Shape ${num(n)} of ${num(total)} · ${where}`,
		/** The question, above the outline. */
		whichCountry: 'Which country is this?',
		/** The same when the round has territories too. */
		whichPlace: 'Which place is this?',
		whichUnit: (one: string) => `Which ${one} is this?`,
		/** Below the text box: the visitor has 1 guess before the game shows the answer. */
		lastGuess: 'Last guess',
		guessesLeft: (n: number) =>
			plural(n, { one: `${num(n)} guess left`, other: `${num(n)} guesses left` }),
		/** Names the list of the guesses that were not correct, for a screen reader. */
		wrongGuesses: 'Guesses that were not correct',
		/** Names the list of hints, for a screen reader. */
		hints: 'Hints',
		/** After a correct answer. `name` is the place, `capital` its capital. */
		correct: (name: string, capital: string) => `Correct. That is ${name}. Capital: ${capital}.`,
		correctNoCapital: (name: string) => `Correct. That is ${name}.`,
		/** After the last guess, or after "Show the answer". */
		answer: (name: string, capital: string) => `The answer is ${name}. Capital: ${capital}.`,
		answerNoCapital: (name: string) => `The answer is ${name}.`,
		/** After a guess that is not correct. `name` is the name the visitor chose. */
		notCorrect: (name: string) => `${name} is not correct.`,
		/** The same, when the guess is a neighbour of the answer. */
		close: (name: string) => `Close. ${name} is not correct. It is a neighbour of the answer.`,
		/** The labels of the hints. Each has a value after it: "Continent: Africa". */
		hintContinent: 'Continent',
		/** What a territory is, for example "Territory of Denmark". */
		hintStatus: 'Status',
		hintRegion: 'Region',
		hintNeighbours: 'Neighbours',
		hintCapital: 'Capital',
		/** The value of the hint "Neighbours" for a place with no neighbour. */
		noNeighbours: 'No neighbours',
		/** The same for a part of a land that touches no other part: "No other state". */
		noOtherUnit: (one: string) => `No other ${one}`,
		/** The value of the hint "Neighbours": 1, 2 or 3 names. */
		neighbours: (names: readonly string[]) => list(names),
		/** The same for a place with more than 3 neighbours: 3 names, and how many are not named. */
		neighboursAndMore: (names: readonly string[], more: number) =>
			`${names.join(', ')} and ${num(more)} more`
	},

	/** Capitals: name a capital, name the place of a capital, or put a pin on a capital. */
	capitals: {
		/** "Review" is the name of a page of the site. */
		about:
			'This game has 3 modes. You name the capital of a country, you name the country of a capital, or you put a pin on a capital on the map. If your answer is not correct, the capital is asked again in Review.',
		/** The same for a land. `one` is the land's noun ("state"). */
		aboutLand: (one: string) =>
			`This game has 3 modes. You name the capital of a ${one}, you name the ${one} of a capital, or you put a pin on a capital on the map. If your answer is not correct, the capital is asked again in Review.`,
		modes: {
			capital: 'Name the capital',
			country: 'Name the country',
			pin: 'Put a pin on the capital'
		},
		/** The same two modes for a land. `one` is its noun ("state"): some languages have another word for the capital of a state. */
		// eslint-disable-next-line @typescript-eslint/no-unused-vars -- other languages use it
		modesLand: (one: string) => ({ capital: 'Name the capital', pin: 'Put a pin on the capital' }),
		/** The mode "Name the country" for a land: "Name the state". */
		nameUnit: (one: string) => `Name the ${one}`,
		/** Explains the mode "Name the capital". */
		capitalDetail: 'A country is highlighted. Choose its capital.',
		capitalDetailLand: (one: string) => `A ${one} is highlighted. Choose its capital.`,
		/** Explains the mode "Name the country". */
		countryDetail: 'The question gives a capital. Choose its country.',
		countryDetailLand: (one: string) => `The question gives a capital. Choose its ${one}.`,
		/** Explains the mode "Put a pin on the capital". `km` is a distance in kilometres. */
		pinDetail: (km: number) => `Put a pin on the map within ${num(km)} km of the capital.`,
		// eslint-disable-next-line @typescript-eslint/no-unused-vars -- other languages use it
		pinDetailLand: (km: number, one: string) =>
			`Put a pin on the map within ${num(km)} km of the capital.`,
		/** A question. `place` is the name of a country or of a part of a land. */
		whatCapital: (place: string) => `What is the capital of ${place}?`,
		/** A question. `city` is the name of a capital. */
		whichCountry: (city: string) => `${city} is the capital of which country?`,
		whichUnit: (city: string, one: string) => `${city} is the capital of which ${one}?`,
		/** The question of the pin mode. */
		whereIs: (city: string) => `Where is ${city}?`,
		/** Below "Where is Paris?". `place` is the place the city is the capital of. */
		pinHelp: (place: string, km: number) =>
			`It is the capital of ${place}. The map shows ${place} with an outline. Choose the position of the capital on the map. A pin within ${num(km)} km is correct. This mode needs a mouse or a touch screen.`,
		/** After a correct answer. */
		correct: (city: string, place: string) => `Correct. ${city} is the capital of ${place}.`,
		/** After an answer that is not correct. `choice` is the name the visitor chose. */
		notCorrect: (choice: string) => `${choice} is not correct. Try again.`,
		/** After a pin. `distance` is a distance such as "40 km"; `city` is the capital. */
		pinCorrect: (distance: string, city: string) =>
			`Correct. Your pin is ${distance} from ${city}.`,
		pinNotCorrect: (distance: string, city: string) =>
			`Not correct. Your pin is ${distance} from ${city}.`,
		/** A distance in kilometres: "1,250 km". */
		km: (km: number) => `${num(km)} km`,
		/** After "Show the answer" in the pin mode. */
		shown: (city: string) => `The map shows the position of ${city}.`,
		/** A capital and its place in the list of results: "Paris, France". */
		cityAndPlace: (city: string, place: string) => `${city}, ${place}`,
		/** In the list of results, after the correct answer: the names the visitor chose. */
		youChose: (names: readonly string[]) => `You chose ${list(names)}.`,
		askedForAnswer: 'You asked for the answer.',
		pinTooFar: 'Your pin was too far away.'
	},

	/** Flags: name the country of a flag, or choose the flag of a country. */
	flags: {
		/** "Review" is the name of a page of the site. */
		about:
			'This game has 2 modes. You name the country of a flag, or you choose the flag of a country from 4 flags. The other choices are from the neighbours of the country, so some choices look similar. If your answer is not correct, the flag is asked again in Review.',
		modes: {
			flag: 'Name the country',
			country: 'Choose the flag'
		},
		modeDetails: {
			flag: 'The game shows a flag. Choose its country.',
			country: 'A country is highlighted. Choose its flag.'
		},
		/** The question above a flag. */
		whoseFlag: 'Whose flag is this?',
		/** The question above 4 flags. */
		whichFlag: (place: string) => `Which is the flag of ${place}?`,
		/** What a screen reader is told about the flag in the question. It must not give the name. */
		flagToName: 'The flag to name',
		/** What a screen reader calls one of the 4 flags: "Flag 2". */
		flagNumber: (n: number) => `Flag ${num(n)}`,
		/** What a screen reader is told about a flag when its name is not a secret. */
		flagOf: (place: string) => `Flag of ${place}`,
		correct: (place: string) => `Correct. That is the flag of ${place}.`,
		/** The visitor chose a name that is not correct. */
		notCorrectName: (name: string) => `${name} is not correct. Try again.`,
		/** The visitor chose a flag that is not correct. `place` is the place that flag is of. */
		notCorrectFlag: (place: string) => `Not correct. That is the flag of ${place}. Try again.`
	},

	/** Jigsaw: a board with no pieces in position, and one piece at a time to drag to its position. */
	jigsaw: {
		about:
			'The board shows a continent with no countries in position. The game gives you the countries one at a time, each at its true size. Drag each country to its position. The game does not use countries that are too small to drag.',
		/**
		 * The same for a land. `land` is the land's name as it is in a sentence ("the United
		 * States", "Mexico"); `many` is the plural of the land's noun ("states").
		 */
		aboutLand: (land: string, many: string) =>
			`The board shows ${land} with no ${many} in position. The game gives you the ${many} one at a time, each at its true size on the map. Drag each one to its position.`,
		levels: {
			easy: 'Easy',
			hard: 'Hard'
		},
		levelDetails: {
			easy: 'The board shows the borders.',
			hard: 'The board is one shape with no borders.'
		},
		/** The small heading above a question: "Piece 3 of 10 · Europe, Easy". */
		piece: (n: number, total: number, where: string) =>
			`Piece ${num(n)} of ${num(total)} · ${where}`,
		/** The question. `name` is the name of the piece. */
		whereGoes: (name: string) => `Where does ${name} go?`,
		/** The same for a name that is a plural, such as "the Canary Islands". */
		whereGo: (name: string) => `Where do ${name} go?`,
		/** The instruction below the question. */
		how: 'Drag the piece to its position on the board. With a keyboard, press the arrow keys to move the piece and Enter to release it.',
		/** A button: the game puts the piece in its position. */
		putForMe: 'Put the piece in its position',
		/** Names the board for a screen reader. */
		board: 'Jigsaw board',
		/** What a screen reader calls the piece to move. `name` is its name. */
		loosePiece: (name: string) =>
			`${name}, a piece that is not in position. Drag it to its position. With a keyboard, press the arrow keys to move it and Enter to release it.`,
		loading: 'The site prepares the board.',
		failed: 'The board did not load. Load the page again.',
		/** The piece is in its position. */
		correct: (name: string) => `Correct. ${name} is in position.`,
		/** The piece is not in its position. */
		notCorrect: 'Not correct. Try again.',
		/** The same, after 2 tries: a broken line now shows where the piece goes. */
		notCorrectOutlined: 'Not correct. The outline shows the correct position.',
		/** After 4 tries, or after "Put the piece in its position". */
		positionOf: (name: string) => `This is the position of ${name}.`,
		/** In the list of results, after the name of a piece. */
		putForYou: 'The game put the piece in its position.',
		notFirstTry: 'Not correct on the first try.',
		/**
		 * Where the correct position is from the piece, for a screen reader. Each is a point
		 * of the compass.
		 */
		towards: {
			north: 'The correct position is north of the piece.',
			'north-east': 'The correct position is north-east of the piece.',
			east: 'The correct position is east of the piece.',
			'south-east': 'The correct position is south-east of the piece.',
			south: 'The correct position is south of the piece.',
			'south-west': 'The correct position is south-west of the piece.',
			west: 'The correct position is west of the piece.',
			'north-west': 'The correct position is north-west of the piece.'
		}
	},

	/** The map and the pictures the games show in its position. */
	map: {
		/** The labels of the buttons on the map. */
		zoomIn: 'Zoom in',
		zoomOut: 'Zoom out',
		/** A button: go back to the view the page gave the map. */
		reset: 'Reset',
		loading: 'The site draws the map.',
		failed: 'The map did not load. Load the page again.',
		/** In the position of a figure, for a place that has none. */
		noData: 'No data',
		/** A name on the map with its figure: "Chad · 17 million". */
		nameAndFigure: (name: string, figure: string) => `${name} · ${figure}`,
		/** The same for a screen reader. */
		nameAndFigureHeard: (name: string, figure: string) => `${name}, ${figure}`,
		/** What a screen reader calls a part of the map of which nothing is known. `one` is the noun of the map: "A state". */
		aUnit: (one: string) => `A ${one}`,
		/** The same for a river, a lake, a sea or a mountain range. */
		aFeature: 'A feature',
		/** What a screen reader is told about the outline in Shapes. `one` is a noun: "Outline of the state to name". */
		outlineToName: (one: string) => `Outline of the ${one} to name`,
		outlineLoading: 'The site draws the outline.',
		outlineFailed: 'The outline did not load. Load the page again.'
	},

	/** The text boxes for a typed answer. */
	guessBox: {
		/** The grey text in an empty box. */
		typeCountry: 'Type the name of a country',
		typeUnit: (one: string) => `Type the name of a ${one}`,
		/** What a screen reader calls the box. */
		yourGuess: 'Your guess',
		yourAnswer: 'Your answer',
		/** What a screen reader calls a box in which a name is typed. `one` is a noun. */
		guessLabel: (one: string) => `Your guess: the name of a ${one}`,
		/** Names the list of names below the box, for a screen reader. */
		matches: 'Names that match',
		/** In the list, when no name has the typed letters. */
		noMatch: 'No name matches.',
		/** How many names the list has, for a screen reader. */
		matchCount: (count: number) =>
			count === 0
				? 'No name matches.'
				: plural(count, {
						one: `${num(count)} name matches.`,
						other: `${num(count)} names match.`
					})
	},

	/**
	 * What a screen reader is told where the page shows a figure, a colour, a symbol or a
	 * picture. None of these may give the name of a place that a question asks for.
	 */
	spoken: {
		/** A length of time: "45 s", "2 min", "1 min 5 s". The page shows "1:05". */
		seconds: (s: number) => `${num(s)} s`,
		minutes: (min: number) => `${num(min)} min`,
		minutesSeconds: (min: number, s: number) => `${num(min)} min ${num(s)} s`,
		/** The clock of a round with a time limit. `time` is a length of time: "45 s left". */
		timeLeft: (time: string) => `${time} left`,
		/** A warning from the clock. */
		secondsLeft: (s: number) =>
			plural(s, { one: `${num(s)} second left.`, other: `${num(s)} seconds left.` }),
		/** A score: "3 of 5", where the page shows "3/5". */
		outOf: (correct: number, total: number) => `${num(correct)} of ${num(total)}`,
		/** The score while a round is played. */
		firstTry: (correct: number, total: number) =>
			`${num(correct)} of ${num(total)} correct on the first try`,
		/** The end of a round. `heading` is the heading of the results: "Round complete". */
		roundOver: (heading: string, correct: number, total: number) =>
			`${heading}. ${num(correct)} of ${num(total)} correct on the first try.`,
		/** The end of a round of the game "Name them all". `heading` is the heading of the results. */
		namingOver: (heading: string, named: number, total: number) =>
			`${heading}. You named ${num(named)} of ${num(total)}.`,
		/**
		 * One of many places on the map that may not be named. `region` is the name of its
		 * region, `one` is a noun. Example: "West Africa: country 3 of 16, from west to east".
		 */
		unnamedInRegion: (region: string, one: string, n: number, total: number) =>
			`${region}: ${one} ${num(n)} of ${num(total)}, from west to east`,
		/** The same on a map with no regions: "State 3 of 16, from west to east". */
		unnamed: (one: string, n: number, total: number) =>
			`${upper(one)} ${num(n)} of ${num(total)}, from west to east`,
		/** The same for the place a game shows as the answer: its outline moves in and out. */
		unnamedInRegionPulses: (region: string, one: string, n: number, total: number) =>
			`${region}: ${one} ${num(n)} of ${num(total)}, from west to east. The outline of this ${one} pulses.`,
		unnamedPulses: (one: string, n: number, total: number) =>
			`${upper(one)} ${num(n)} of ${num(total)}, from west to east. The outline of this ${one} pulses.`,
		/**
		 * The place a question highlights, without its name. `one` is a noun, `region` the
		 * name of a region, `count` the number of its neighbours.
		 */
		highlightedInRegion: (one: string, region: string, count: number) =>
			`The highlighted ${one} is in this region: ${region}. ${neighbours(count)}`,
		highlighted: (one: string, count: number) =>
			`This is the highlighted ${one}. ${neighbours(count)}`,
		/** A river or a sea the map may name. `kind` is what it is: "Nile, river". */
		namedFeature: (name: string, kind: string) => `${name}, ${kind}`,
		/** The river or sea a question highlights, without its name. `kind` is what it is ("river"). */
		highlightedFeatureInRegion: (kind: string, region: string) =>
			`The highlighted ${kind} is in this region: ${region}.`,
		highlightedFeature: (kind: string, n: number, total: number) =>
			`The highlighted ${kind} is number ${num(n)} of ${num(total)}, from west to east.`,
		/** What the map is and what to do on it. `title` is the name of the map: "World map. Choose a country." */
		mapChoosePlace: (title: string, one: string) => `${title}. Choose a ${one}.`,
		/** The same when the answer is a river, a lake, a sea or a mountain range. */
		mapChooseFeature: (title: string) => `${title}. Choose a feature.`,
		/** The same when the answer is a position on the map. */
		mapChoosePosition: (title: string) =>
			`${title}. Choose a position with a mouse or a touch screen.`,
		/** A hint that the page now shows. `label` is its label, `value` its text: "Hint. Region: South America." */
		hint: (label: string, value: string) => `Hint. ${label}: ${value}.`,
		/** The same with the number of guesses the visitor has before the game shows the answer. */
		hintAndGuesses: (label: string, value: string, left: number) =>
			plural(left, {
				one: `Hint. ${label}: ${value}. ${num(left)} guess left.`,
				other: `Hint. ${label}: ${value}. ${num(left)} guesses left.`
			}),
		/** A hint about a name. `hint` is its text, with no full stop: "Hint. Starts with B, 7 letters." */
		letterHint: (hint: string) => `Hint. ${hint}.`,
		guessesLeft: (left: number) =>
			plural(left, { one: `${num(left)} guess left.`, other: `${num(left)} guesses left.` }),
		/** A life is one answer that may be not correct before the round ends. */
		livesLeft: (left: number) =>
			plural(left, { one: `${num(left)} life left.`, other: `${num(left)} lives left.` }),
		/** An outline in the game "Size sort" that is not in the row yet: "France, not in a position". */
		sortPieceOut: (name: string) => `${name}, not in a position`,
		/** An outline in the row. `position` is counted from 1: "France, position 2". */
		sortPieceAt: (name: string, position: number) => `${name}, position ${num(position)}`,
		/** A leaderboard that has loaded. `count` is the number of players on it. */
		boardToday: (count: number) => `Today’s leaderboard: ${players(count)}.`,
		/** The leaderboard of the longest rows of days played. */
		boardStreaks: (count: number) => `Streaks leaderboard: ${players(count)}.`,
		/** The leaderboard of one game. `game` is the name of the game. */
		boardWeek: (game: string, count: number) => `${game}, this week: ${players(count)}.`,
		boardAllTime: (game: string, count: number) => `${game}, all time: ${players(count)}.`,
		/**
		 * One line of a leaderboard. `name` is the name of a player. `streak` is a number of
		 * days played in a row. The lines with "(you)" are for the visitor's own line.
		 */
		rowStreak: (rank: number, name: string, streak: number) =>
			`Rank ${num(rank)}: ${name}. Streak: ${days(streak)}.`,
		rowStreakMine: (rank: number, name: string, streak: number) =>
			`Rank ${num(rank)}: ${name} (you). Streak: ${days(streak)}.`,
		rowScore: (rank: number, name: string, correct: number, total: number) =>
			`Rank ${num(rank)}: ${name}. Score: ${num(correct)} of ${num(total)}.`,
		rowScoreMine: (rank: number, name: string, correct: number, total: number) =>
			`Rank ${num(rank)}: ${name} (you). Score: ${num(correct)} of ${num(total)}.`,
		/** `time` is a length of time: "1 min 5 s". */
		rowTimed: (rank: number, name: string, correct: number, total: number, time: string) =>
			`Rank ${num(rank)}: ${name}. Score: ${num(correct)} of ${num(total)}. Time: ${time}.`,
		rowTimedMine: (rank: number, name: string, correct: number, total: number, time: string) =>
			`Rank ${num(rank)}: ${name} (you). Score: ${num(correct)} of ${num(total)}. Time: ${time}.`
	}
};
