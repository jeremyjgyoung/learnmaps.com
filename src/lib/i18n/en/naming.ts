// The two games where a visitor types every name: Name them all (countries, territories
// and capitals) and Land and water (rivers, lakes, mountain ranges, deserts and seas).
//
// In this file a "place" is a country or a territory, and a "feature" is a river, a lake,
// a mountain range, a desert, a sea or an ocean. A place or a feature is "complete" when
// the visitor named it or the game showed its name.

import { atStart, num, plural } from '../format.ts';

// English only. A sentence that starts with a name starts with a capital letter:
// "the Nile is already complete." becomes "The Nile is already complete."

// English only. The line of choices below the Start button is in small letters.
const small = (text: string) => text.toLocaleLowerCase('en-GB');

// English only. "a river", but "an ocean".
const a = (word: string) => (/^[aeiou]/i.test(word) ? `an ${word}` : `a ${word}`);

/**
 * The hint for a name. `first` is its first letter, `letters` is the number of letters
 * and `words` is the number of words. A name of 1 word does not say the number of words.
 */
const startsWith = (first: string, letters: number, words: number) => {
	const size = plural(letters, { one: `${num(letters)} letter`, other: `${num(letters)} letters` });
	return words > 1
		? `The name starts with ${first}. It has ${size} in ${num(words)} words.`
		: `The name starts with ${first}. It has ${size}.`;
};

export const naming = {
	/**
	 * The small line above the heading of a round. `game` is the name of the game, and
	 * `choices` are the choices of the round: "Land and water · Europe, Rivers".
	 */
	kicker: (game: string, choices: readonly string[]) => `${game} · ${choices.join(', ')}`,
	/** The same line above the results of a round: "Name them all · Europe · complete". */
	kickerResults: (game: string, choices: readonly string[]) =>
		`${game} · ${choices.join(', ')} · complete`,
	/**
	 * The line below the Start button: the choices as they are now. `where` says where the
	 * round is ("Europe", "Everywhere"), and `choices` are the names of the options chosen.
	 */
	summary: (where: string, choices: readonly string[]) =>
		[where, ...choices.map(small)].join(' · '),
	/** A button on the page of results. It opens the choices of the game again. */
	changeGame: 'Change the game',
	/** A time as minutes and seconds: "4:05". */
	clock: (minutes: number, seconds: number) =>
		`${num(minutes)}:${num(seconds, { minimumIntegerDigits: 2 })}`,

	/** The choices of Name them all, before a round starts. */
	setup: {
		about:
			'Type the name of every place until the map is full. Choose a place on the map, then type its name. The choices below change the order of the places, what you type and what ends the round.',
		/** The Start button. `n` is the number of places in the round. */
		start: (n: number) =>
			plural(n, { one: `Start: ${num(n)} place`, other: `Start: ${num(n)} places` }),
		/** In place of the Start button when the choices give no places. */
		noPlaces: 'This choice has no places',

		/** The heading of the first choice: which place the visitor names next. */
		order: 'Order of the places',
		orders: {
			pick: {
				name: 'You choose',
				detail: 'Choose a place on the map, then type its name.'
			},
			any: {
				name: 'Any order',
				detail: 'Type the names in any order. The map colours each place when you type its name.'
			},
			next: {
				name: 'One at a time',
				detail: 'The map highlights one place, then the next place.'
			},
			chain: {
				name: 'Neighbours',
				detail:
					'You can choose only the neighbours of the places that are complete. The islands are last.'
			},
			flag: {
				name: 'By flag',
				detail: 'The game shows a flag. When you name its place, the map colours that place.'
			}
		},

		what: 'What to type',
		whats: {
			country: { name: 'Names', detail: 'Type the name of each place.' },
			capital: { name: 'Capitals', detail: 'Type the capital of each place.' }
		},

		/** The heading of the choice between all the places and the missed places. */
		which: 'How many',
		all: 'All of them',
		/** Below "All of them": the number of places in the round. */
		allDetail: (n: number) => plural(n, { one: `${num(n)} place`, other: `${num(n)} places` }),
		/** A "missed" place is a place that the visitor did not name on the first try. */
		missed: 'Missed in the last round',
		/** `n` is the number of missed places in the continent chosen. */
		missedDetail: (n: number) =>
			plural(n, {
				one: `The ${num(n)} place here that you did not name on the first try in the last round.`,
				other: `The ${num(n)} places here that you did not name on the first try in the last round.`
			}),
		missedNone: 'There are no missed places here.',

		typing: 'How to type',
		typings: {
			list: {
				name: 'With a list',
				detail: 'Choose from a list of the names that match the letters you type.'
			},
			free: {
				name: 'Without a list',
				detail:
					'There is no list. The game accepts a long name with 1 or 2 letters that are not correct.'
			}
		},

		ends: 'What ends the round',
		endings: {
			none: {
				name: 'No limit',
				detail: 'Play until the map is full, or until you quit the round.'
			},
			clock: {
				name: 'With a time limit',
				/** `time` is minutes and seconds, "4:30". `n` is the number of places. */
				detail: (time: string, n: number) =>
					plural(n, {
						one: `You have ${time} for this ${num(n)} place.`,
						other: `You have ${time} for these ${num(n)} places.`
					})
			},
			lives: {
				/** `n` is 3. Each name that is not correct uses 1 life. */
				name: (n: number) => plural(n, { one: `${num(n)} life`, other: `${num(n)} lives` }),
				detail: (n: number) =>
					plural(n, {
						one: `The round ends after ${num(n)} name that is not correct.`,
						other: `The round ends after ${num(n)} names that are not correct.`
					}),
				/** `order` is the name of the option "Any order" above. */
				notWithAnyOrder: (order: string) => `Not available with ‘${order}’.`
			}
		}
	},

	/** A round while the visitor plays it. Both games use these. */
	play: {
		/** A button. It stops the round before its end. */
		quit: 'Quit',

		/** Headings of Name them all. */
		everyCountry: 'Name every country',
		everyPlace: 'Name every place',
		everyCapital: 'Name every capital',
		choosePlace: 'Choose a place, then type its name.',
		whichCountry: 'Which country is this?',
		whichPlace: 'Which place is this?',
		/** `place` is the name of a country or a territory, as a sentence says it. */
		capitalOf: (place: string) => `What is the capital of ${place}?`,
		flagCountry: 'Which country has this flag?',
		flagPlace: 'Which place has this flag?',
		flagCapital: 'What is the capital of the place with this flag?',
		/** Describes the picture of the flag for a screen reader. It must not name the place. */
		flagAlt: 'The flag to name',

		/** Below the heading, when the order is "Any order". */
		anyOrder: 'Type the names in any order. The map colours each place when you type its name.',
		/** Below the heading, when the order is "Neighbours". `n` is the number of places open. */
		neighboursOpen: (n: number) =>
			plural(n, {
				one: `You can choose ${num(n)} place. It is a neighbour of a place that is complete.`,
				other: `You can choose ${num(n)} places. They are neighbours of the places that are complete.`
			}),
		/** Below the heading, before a place is chosen. `n` is the number of places not complete. */
		placesRemain: (n: number) =>
			plural(n, {
				one: `${num(n)} place remains.`,
				other: `${num(n)} places remain. Start with any place.`
			}),

		/** The grey text in the empty box where the visitor types. */
		typeCountry: 'Type a country',
		typePlace: 'Type a place',
		typeCapital: 'Type a capital',

		/** After a correct answer. `name` is the name of the place or the feature. */
		correct: (name: string) => `Correct. That is ${name}.`,
		correctCapital: (capital: string, place: string) =>
			`Correct. ${capital} is the capital of ${place}.`,
		/** After an answer that is not correct. `given` is the name the visitor chose. */
		notCorrect: (given: string) => `Not correct. The answer is not ${given}. Try again.`,
		/** The same, when `typed` is the text the visitor typed and it is not a known name. */
		notCorrectTyped: (typed: string) => `Not correct. The answer is not “${typed}”. Try again.`,
		/** After the button "Show the answer". */
		answerIs: (name: string) => `That is ${name}.`,
		capitalIs: (capital: string, place: string) => `The capital of ${place} is ${capital}.`,
		/** The visitor chose or typed a place or a feature that is complete. */
		alreadyDone: (name: string) => `${atStart(name)} is already complete.`,
		capitalAlreadyDone: (capital: string, place: string) =>
			`${capital}, the capital of ${place}, is already complete.`,
		/** `typed` is the text the visitor typed. No name in the round is the same or almost the same. */
		notInRound: (typed: string) => `“${typed}” is not a name in this round.`,

		/** A button. The hint also gives the number of letters. */
		firstLetter: 'Show the first letter',
		showAnswer: 'Show the answer',

		/** The score below the box: "8 of 10 named". */
		named: (n: number, total: number) => `${num(n)} of ${num(total)} named`,
		/** The number of answers that the game showed: "2 shown". */
		shown: (n: number) => `${num(n)} shown`,
		/** `time` is minutes and seconds: "4:05 left". */
		timeLeft: (time: string) => `${time} left`,
		livesLeft: (n: number) =>
			plural(n, { one: `${num(n)} life left`, other: `${num(n)} lives left` })
	},

	/** The hint for a name, after the button "Show the first letter". */
	hints: {
		/** Shown below the box. See `startsWith` at the top of this file for the values. */
		shown: startsWith,
		/** The same hint as a screen reader says it. */
		heard: (first: string, letters: number, words: number) =>
			`Hint. ${startsWith(first, letters, words)}`
	},

	/** The key of the map in Name them all. */
	map: {
		capitals: 'Capitals',
		places: 'Places',
		/** The game showed the answer. */
		shown: 'Shown',
		/** Named after a hint, or after a name that was not correct. */
		withHelp: 'With help',
		/** Named on the first try. */
		named: 'Named',
		/** The place the visitor names now. */
		chosen: 'Chosen'
	},

	/** The page of results. Both games use these. */
	results: {
		/** The heading. It says why the round ended. */
		titles: {
			/** All named on the first try. */
			perfect: 'Perfect round',
			/** All complete, but not all on the first try. */
			complete: 'Map complete',
			/** The visitor chose "Quit". */
			quit: 'Round stopped',
			time: 'No time left',
			lives: 'No lives left'
		},
		/** The heading and the score, as a screen reader says them. */
		heard: {
			perfect: (named: number, total: number) =>
				`Perfect round. You named ${num(named)} of ${num(total)}.`,
			complete: (named: number, total: number) =>
				`Map complete. You named ${num(named)} of ${num(total)}.`,
			quit: (named: number, total: number) =>
				`Round stopped. You named ${num(named)} of ${num(total)}.`,
			time: (named: number, total: number) =>
				`No time left. You named ${num(named)} of ${num(total)}.`,
			lives: (named: number, total: number) =>
				`No lives left. You named ${num(named)} of ${num(total)}.`
		},
		/** The word below the score in the ring: "8/10 named". */
		ring: 'named',
		/** The label of a score: the number named with no hint and no name that was not correct. */
		firstTry: 'On the first try',
		/** A score: "8 of 10". */
		outOf: (n: number, total: number) => `${num(n)} of ${num(total)}`,
		/** The label of the time the round took. */
		time: 'Time',
		/** The heading of a list of names. `n` is the number of names in the list. */
		notNamed: (n: number) => `Not named: ${num(n)}`,
		/** Below that list. `n` is the number of places not named. */
		outlined: (n: number) =>
			plural(n, {
				one: 'The map shows its outline. Put the pointer on the outline to see its name.',
				other: 'The map shows their outlines. Put the pointer on an outline to see its name.'
			}),
		/** The heading of a second list: complete, but not named on the first try. */
		helped: (n: number) => `With a hint, after a name that was not correct, or shown: ${num(n)}`,
		/** In the lists of Name them all with capitals: "Paris, France". */
		capitalAndPlace: (capital: string, place: string) => `${capital}, ${place}`,
		/** A button. `n` is the number not named on the first try. */
		playMissed: (n: number) => `Play the ${num(n)} that you missed`,
		playAgain: 'Play again'
	},

	/** The game Land and water. */
	landAndWater: {
		about:
			'Find a feature on the map from its name, or name the highlighted feature. You can also type the name of every feature. The map also shows the others of the same kind, so you choose the correct river from the rivers near it.',
		/** The Start button when every feature is named by typing. */
		startFeatures: (n: number) =>
			plural(n, { one: `Start: ${num(n)} feature`, other: `Start: ${num(n)} features` }),
		/** The Start button of a round of questions. */
		startQuestions: (n: number) =>
			plural(n, { one: `Start: ${num(n)} question`, other: `Start: ${num(n)} questions` }),

		where: 'Where',
		/** All the continents and the oceans. */
		everywhere: 'Everywhere',
		what: 'What',
		/** All the kinds of feature. */
		everything: 'Everything',
		/** Below an option: the number of features it gives. */
		features: (n: number) => plural(n, { one: `${num(n)} feature`, other: `${num(n)} features` }),
		noFeatures: 'No features here',
		howMany: 'How many questions',

		mode: 'How to answer',
		modes: {
			find: {
				name: 'Find it',
				detail: 'The game gives the name of a feature. Choose the feature on the map.'
			},
			name: {
				name: 'Name it',
				detail: 'The map highlights a feature. Choose its name.'
			},
			all: {
				/** These are also the words of the name of the game "Name them all". */
				name: 'Name them all',
				detail: 'Choose a feature, then type its name. Continue until every feature has its name.'
			}
		},

		/** The small line above a question: "Question 3 of 10 · Europe, Rivers, Find it". */
		question: (n: number, total: number, choices: readonly string[]) =>
			`Question ${num(n)} of ${num(total)} · ${choices.join(', ')}`,
		/** `name` is the name of a feature, as a sentence says it: "the Nile". */
		findHeading: (name: string) => `Where is ${name}?`,
		/** `kind` is the kind of feature: "river", "mountain range", "ocean". */
		findLead: (kind: string) =>
			`Choose it on the map. With a keyboard, press Tab to move and Enter to choose. It is ${a(kind)}.`,
		nameHeading: (kind: string) => `Which ${kind} is highlighted?`,
		/** The heading when the visitor types the name of the feature chosen. */
		whichKind: (kind: string) => `Which ${kind} is this?`,
		chooseFeature: 'Choose a feature, then type its name.',
		/** Below that heading. `n` is the number of features not complete. */
		featuresRemain: (n: number) =>
			plural(n, {
				one: `${num(n)} feature remains.`,
				other: `${num(n)} features remain. Start with any feature.`
			}),
		/** The grey text in the empty box where the visitor types. */
		typeName: 'Type its name',

		/** The visitor chose a feature on the map that is not correct. `chosen` is its name. */
		findNotCorrect: (chosen: string) => `Not correct. That is ${chosen}. Try again.`,
		/** The same, when the map then highlights the correct feature, `target`. */
		findShown: (chosen: string, target: string) =>
			`Not correct. That is ${chosen}. The map now highlights ${target}.`,

		/** On the page of results, below the list of features not named. `n` is their number. */
		highlighted: (n: number) =>
			plural(n, { one: 'The map highlights it.', other: 'The map highlights them.' }),
		highlightedAndNamed: (n: number) =>
			plural(n, {
				one: 'The map highlights it and shows its name.',
				other: 'The map highlights them and shows their names.'
			}),

		/** Shown while today’s game loads. */
		preparing: 'The site prepares today’s game.'
	}
};
