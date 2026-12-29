// What every game shares: the setup of a round, the round and its results, today's game,
// the links a visitor shares, Review and the Play page.
//
// Four words have one meaning each in this file:
//   - "today's game" is the one game of the day, the same round for every visitor.
//   - a "challenge" is a link that a friend sends, to play the same round as the friend.
//   - a "leaderboard round" is a round whose score goes on the leaderboard.
//   - a "streak" is the number of days, one after the other, with today's game played.

import { atStart, list, num, plural } from '../format.ts';

/** A score, written the same way everywhere: "3 of 5". */
const outOf = (right: number, total: number) => `${num(right)} of ${num(total)}`;

/** The score of a round, as a label with no full stop: "3 of 5 correct on the first try". */
const firstTry = (right: number, total: number) =>
	`${outOf(right, total)} correct on the first try`;

/** How long the streak is, as a sentence. */
const streakIs = (days: number) =>
	plural(days, {
		one: `Your streak is ${num(days)} day.`,
		other: `Your streak is ${num(days)} days.`
	});

const games = (n: number) => plural(n, { one: `${num(n)} game`, other: `${num(n)} games` });

const countries = (n: number) =>
	plural(n, { one: `${num(n)} country`, other: `${num(n)} countries` });

/** What Review asks about, with a count: "3 places", "1 capital". */
const counted = {
	place: (n: number) => plural(n, { one: `${num(n)} place`, other: `${num(n)} places` }),
	capital: (n: number) => plural(n, { one: `${num(n)} capital`, other: `${num(n)} capitals` }),
	flag: (n: number) => plural(n, { one: `${num(n)} flag`, other: `${num(n)} flags` })
};

/** How many of each kind Review has for today. */
type Due = readonly { skill: keyof typeof counted; n: number }[];

/** "3 places and 2 capitals" */
const dueList = (due: Due) => list(due.map((d) => counted[d.skill](d.n)));

/** Added to the feedback when the map starts to show where the answer is. */
const withOutline = (feedback: string, outline: boolean) =>
	outline ? `${feedback} Find the outline that pulses.` : feedback;

export const round = {
	/** A status line while a round is set up: today's game, a leaderboard round or a challenge. */
	settingUp: 'Setting up your round…',

	score: {
		/** A label with no full stop: "3 of 5 correct on the first try". */
		firstTry,
		/**
		 * The score drawn large in the middle of a ring: "3/5". Keep it this short: the ring
		 * has room for about 7 characters.
		 */
		ring: (value: number, total: number) => `${num(value)}/${num(total)}`,
		/** Under the score in the ring: "3/5 first try". The ring has room for about 12 letters. */
		ringCaption: 'first try',
		/**
		 * What a screen reader says for a ring with a caption from another page: "8 of 10
		 * named". `caption` is that page's word.
		 */
		ringLabel: (value: number, total: number, caption: string) =>
			`${outOf(value, total)} ${caption}`
	},

	play: {
		/** The button after the last question of a round. */
		seeResults: 'See the results',
		/** The button that goes to the next question. */
		next: 'Next',
		/** What a screen reader says for the row of dots, one dot for each question. */
		progress: (answered: number, total: number, right: number) =>
			`${outOf(answered, total)} questions answered. ${firstTry(right, answered)}.`
	},

	results: {
		/** The heading of the results when 1 or more answers were not correct on the first try. */
		complete: 'Round complete',
		/** The heading of the results when every answer was correct on the first try. */
		perfect: 'Perfect round',
		accuracy: 'Accuracy',
		/** The accuracy as a number: "80%". `share` is from 0 to 1. */
		percent: (share: number) => num(share, { style: 'percent', maximumFractionDigits: 0 }),
		time: 'Time',
		/** The heading above the answers that were not correct on the first try. */
		missed: 'Look at these again',
		/** Under an answer in that list: the answers the visitor chose that were not correct. */
		chose: (names: readonly string[]) => `You chose ${list(names)}.`,
		/** Under an answer in that list: the visitor chose the button that shows the answer. */
		askedForAnswer: 'You asked for the answer.',
		notFirstTry: 'Not correct on the first try.',
		/** A button. It starts a round with only the answers that were not correct on the first try. */
		replayMissed: (n: number) =>
			plural(n, {
				one: `Play again with only the ${num(n)} that was not correct`,
				other: `Play again with only the ${num(n)} that were not correct`
			}),
		again: 'Play again'
	},

	setup: {
		/** A link back to the list of games. */
		games: 'Games',
		/** The heading above the choices for a round. */
		change: 'Change the round',
		/** A note beside that heading: the choices are the same the next time. */
		kept: 'The site keeps your choices.',
		/** The heading of the choice of a continent or the whole world. */
		where: 'Where',
		everywhere: 'Everywhere',
		/** How many places a choice gives: "54 places". */
		places: counted.place,
		/** The heading of the choice between the two options below. */
		whichPlaces: 'Which places',
		countriesOnly: 'Countries only',
		/** What "Countries only" includes. */
		countriesOnlyDetail: 'UN members, UN observers, Taiwan and Kosovo',
		withTerritories: 'With territories',
		/** What "With territories" adds. `examples` has the names of 2 of the territories. */
		addsSuchAs: (n: number, examples: readonly string[]) =>
			`Adds ${num(n)} territories, for example ${list(examples)}.`,
		/** What "With territories" adds, when there are only 1 or 2. `names` has them all. */
		adds: (n: number, names: readonly string[]) =>
			plural(n, {
				one: `Adds ${num(n)} territory: ${list(names)}.`,
				other: `Adds ${num(n)} territories: ${list(names)}.`
			}),
		noTerritories: 'There are no territories here.',
		/** A number of questions to choose: "10". */
		length: (n: number) => num(n),
		/** The option that asks about every place. */
		all: 'All',
		/** What a screen reader says after the name of an option: what the option gives. */
		detail: (detail: string) => `: ${detail}`
	},

	after: {
		/** A button after an ordinary round. It starts a leaderboard round. */
		playLeaderboardRound: 'Play the leaderboard round',
		/** Under that button, for a visitor who is signed in. */
		countsForLeaderboard: 'Your score counts for the leaderboard.',
		leaderboardRound: 'Leaderboard round',
		/** A score and a time: "4 of 5 in 0:52." */
		score: (right: number, total: number, time: string) => `${outOf(right, total)} in ${time}.`,
		sendToFriend: 'Send the link to a friend. Your friend gets the same questions.',
		/** A button. It copies a link to this round, with the visitor's score in it. */
		challengeFriend: 'Challenge a friend',
		anotherLeaderboardRound: 'Play another leaderboard round',
		/** The heading of the result of a challenge. */
		challenge: 'Challenge',
		/** The friend's score. `name` is empty when the friend gave no name. */
		friendScore: (name: string, right: number, total: number, time: string) =>
			name
				? `${name} had a score of ${outOf(right, total)} in ${time}.`
				: `Your friend had a score of ${outOf(right, total)} in ${time}.`,
		yourScore: (right: number, total: number, time: string) =>
			`You had a score of ${outOf(right, total)} in ${time}.`,
		youWin: 'You win.',
		/** The friend has the better score. */
		theyWin: 'They win this one.',
		tie: 'A tie.',
		/** A button. It copies a link with the visitor's score, to send to the friend. */
		sendScoreBack: 'Send your score to your friend',
		/**
		 * The text that goes with a shared link to a round. `game` is the name of the game.
		 * "Learn Maps" is the name of the site: do not translate it.
		 */
		shareWords: (right: number, total: number, game: string) =>
			`My score in ${game} on Learn Maps is ${outOf(right, total)}. Can you get a better score?`,
		/** The score of today's game is on the leaderboard. */
		todayKept: 'Your score for today is on the leaderboard.',
		/** The score of a leaderboard round is the visitor's best of the week. */
		bestThisWeek: 'This is your best score this week.',
		seeLeaderboard: 'See the leaderboard',
		/** The visitor played today's game before, and that earlier score stays. */
		firstTryCounts: 'Only your first try today counts.',
		notBest: 'This is not your best score this week. Your earlier score stays on the leaderboard.',
		notSent: 'The site could not send this score to the leaderboard.',
		/** A link to the account page, for a visitor who is not signed in. */
		signIn: 'Sign in to put your scores on the leaderboard'
	},

	daily: {
		/** Above the name of today's game. `day` counts the days from the first one: "day 28". */
		kicker: (day: number) => `Today’s game · day ${num(day)}`,
		streak: streakIs,
		/** `game` is the name of a game. */
		tomorrow: (game: string) => `Tomorrow’s game is ${game}.`,
		share: 'Share',
		linkCopied: 'The link is copied. Paste it where you want.',
		resultCopied: 'The result is copied.',
		notCopied: 'This browser cannot copy the result.',
		/** On the card of today's game, after the visitor played it. */
		done: (right: number, total: number, days: number) =>
			`Done. ${firstTry(right, total)}. ${streakIs(days)}`,
		/**
		 * On the card of today's game, before the visitor played it today. `about` is the
		 * sentence that says what the game is.
		 */
		continueStreak: (about: string, days: number) =>
			plural(days, {
				one: `${about} Continue your streak of ${num(days)} day.`,
				other: `${about} Continue your streak of ${num(days)} days.`
			}),
		/**
		 * The result of today's game as text, which the visitor copies and sends: 3 lines.
		 * `squares` has a square for each answer. "Learn Maps" is the name of the site: do not
		 * translate it.
		 */
		result: (o: {
			day: number;
			game: string;
			squares: string;
			right: number;
			total: number;
			streak: number;
		}) =>
			[
				`Learn Maps · day ${num(o.day)} · ${o.game}`,
				`${o.squares} ${firstTry(o.right, o.total)}`,
				plural(o.streak, {
					one: `Streak: ${num(o.streak)} day`,
					other: `Streak: ${num(o.streak)} days`
				})
			].join('\n'),
		/** A mark on today's game in the list of games. */
		today: 'Today',
		todayDone: 'Today · done'
	},

	share: {
		button: 'Share',
		copied: 'The link is copied.',
		notCopied: 'This browser cannot copy the link.',

		/**
		 * What a link to a page shows where a visitor pastes it: a few words above (`kicker`),
		 * a title and one line. "Atlas", "Learn", "Play" and "Review" are the names of the
		 * parts of the site. "Learn Maps" is the name of the site: do not translate it.
		 * A picture of the page shows the same words, and has one row for the line: keep each
		 * `line` to about 65 characters.
		 */
		cards: {
			site: {
				kicker: (n: number) => `Atlas · lessons · ${games(n)}`,
				title: 'Learn the world on a map',
				line: 'See each country, its flag, capital and figures. Then test yourself.'
			},
			play: {
				kicker: (n: number) => `Play · ${games(n)}`,
				title: 'Choose a game',
				line: 'Flags, capitals, borders and shapes, and a new game each day.'
			},
			pages: {
				learn: {
					kicker: 'Learn',
					title: 'Learn the countries',
					line: 'Learn one continent at a time, and one country at a time.'
				},
				review: {
					kicker: 'Play',
					title: 'Review',
					line: 'Review asks again what was not correct, until you know it.'
				},
				leaderboard: {
					kicker: 'Play',
					title: 'Leaderboard',
					line: 'Today’s game, the longest streaks and the best round of each game.'
				},
				compare: {
					kicker: 'Atlas',
					title: 'Two figures',
					line: 'Each country is a dot. Two figures give its position.'
				},
				trueSize: {
					kicker: 'Atlas',
					title: 'True size',
					line: 'Drag a country north or south. See how much the map stretches it.'
				},
				projections: {
					kicker: 'Atlas',
					title: 'Projections',
					line: 'Four ways to draw the same world, and what each way stretches.'
				},
				sources: {
					kicker: 'Learn Maps',
					title: 'Sources and licences',
					line: 'The sources of the maps and the figures.'
				},
				privacy: {
					kicker: 'Learn Maps',
					title: 'Privacy',
					line: 'What the site keeps, and how you can delete it.'
				},
				terms: {
					kicker: 'Learn Maps',
					title: 'Terms',
					line: 'The terms for the use of the site, in plain words.'
				}
			},
			/** A map of one figure. `group` is the name of the group the figure is in. */
			atlasKicker: (group: string) => `Atlas · ${group}`,
			/** The lesson of a continent. */
			learnKicker: (n: number) => `Learn · ${countries(n)}`,
			learnLine: 'See its countries one at a time. Then test yourself.',
			/** The Quiz of a continent. `quiz` is the name of the game. */
			quizKicker: (quiz: string, n: number) => `${quiz} · ${countries(n)}`,
			quizLine: 'Find each country on the map, or name the highlighted country.',
			/** A game. `group` is the name of the group of games, or of the country the game is about. */
			gameKicker: (group: string) => `Play · ${group}`,
			/**
			 * The lesson of one country's parts. `many` is what the parts are called, with their
			 * count before it: "50 states".
			 */
			landLearnKicker: (count: number, many: string) => `Learn · ${num(count)} ${many}`,
			/** "The states of the United States". `the` is the country's name as a sentence has it. */
			landLearnTitle: (many: string, the: string) => `The ${many} of ${the}`,
			landLearnLine: (many: string) => `See the ${many} one at a time.`,
			/** The page of one country. `tagline` is a line about it with no full stop. */
			landLine: (tagline: string) => `${tagline}.`,
			/** A link to one country. `continent` is the name of its continent. */
			countryKicker: (continent: string) => `${continent} · country`,
			territoryKicker: (continent: string) => `${continent} · territory`,
			/** `capital` is the name of the capital, or empty for a place that has none. */
			placeLine: (capital: string) =>
				capital
					? `Capital: ${capital}. Its flag, neighbours and figures are on the map.`
					: 'Its flag, neighbours and figures are on the map.',
			/** A challenge. `game` is the name of the game, or empty when the link names no game. */
			scoreKicker: (game: string) => `${game || 'Learn Maps'} · challenge`,
			/**
			 * The title on the picture of a challenge: can the visitor get a better score than
			 * the friend's? Keep it short. About 22 characters fit on the one line it has.
			 */
			scoreTitle: (right: number, total: number) => `Can you beat ${outOf(right, total)}?`,
			/** `game` is the name of the game, or empty. */
			scoreTitleAt: (right: number, total: number, game: string) =>
				`Can you get a better score than ${outOf(right, total)} in ${game || 'Learn Maps'}?`,
			/**
			 * On the picture of a challenge, in one row: keep it short. `name` is empty when the
			 * friend gave no name.
			 */
			scoreLine: (name: string, right: number, total: number, time: string) =>
				name
					? `${name} got ${outOf(right, total)} in ${time}. Play the same questions.`
					: `A friend got ${outOf(right, total)} in ${time}. Play the same questions.`,
			/** In the tags of a challenge page. `name` is empty when the friend gave no name. */
			scoreLinePlay: (name: string, right: number, total: number, time: string) =>
				name
					? `${name} had a score of ${outOf(right, total)} in ${time}. Play the same round.`
					: `A friend had a score of ${outOf(right, total)} in ${time}. Play the same round.`
		}
	},

	review: {
		/** The name of this part of the site. */
		title: 'Review',
		/** "3 places", "1 capital", "2 flags". */
		count: counted,
		/** On the link to Review: what Review has for today. */
		link: (due: Due) => `${dueList(due)} to look at again`,
		/** The heading of Review: "3 places and 2 capitals to look at again today". */
		dueToday: (due: Due) => `${dueList(due)} to look at again today`,
		nothingDue: 'Nothing to look at again today',
		loading: 'Looking for what to ask again today…',
		/** How Review works. `gaps` has the numbers of days: 2, 4, 8 and 16. */
		how: (gaps: readonly number[]) =>
			'What you do not answer correctly on the first try in a game is asked again in Review the next day. ' +
			`Each time you answer it correctly on the first try, it is asked again later: after ${list(gaps.map((g) => num(g)))} days. ` +
			'After that, you know it.',
		/**
		 * The button that starts a review of one kind. `n` is how many it asks; `total` is how
		 * many are due, which can be more.
		 */
		start: (skill: keyof typeof counted, n: number, total: number) =>
			n < total
				? `Start: ${num(n)} of the ${counted[skill](total)}`
				: `Start: ${counted[skill](n)}`,
		playGame: 'Play a game',
		/** The heading of the list of what Review asks on later days. */
		later: 'Asked again later',
		tomorrow: (n: number) =>
			plural(n, { one: `${num(n)} question tomorrow`, other: `${num(n)} questions tomorrow` }),
		thisWeek: (n: number) =>
			plural(n, {
				one: `${num(n)} question later this week`,
				other: `${num(n)} questions later this week`
			}),
		afterThisWeek: (n: number) =>
			plural(n, {
				one: `${num(n)} question after this week`,
				other: `${num(n)} questions after this week`
			}),
		/** Above the results of a review. */
		doneKicker: 'Review · done',
		/** A link to the Play page. "Play" is the name of that page. */
		backToPlay: 'Go back to Play',
		/** Above a question: which question it is, "Review · 3 of 10". */
		progress: (n: number, total: number) => `Review · ${outOf(n, total)}`,
		/** The button that stops the round. */
		quit: 'Quit',
		/** A question. `name` is the name of a place. */
		find: (name: string) => `Find ${name}`,
		/** `one` is what the place is: "country", "state". */
		findHow: (one: string) =>
			`Choose the ${one} on the map. With a keyboard, press Tab to move and Enter to choose.`,
		capitalOf: (name: string) => `What is the capital of ${name}?`,
		whoseFlag: 'Whose flag is this?',
		/** What a screen reader says for the picture of the flag. Do not name the flag. */
		flagAlt: 'The flag to name',
		/** `one` is what the place is: "country", "state". */
		whichHighlighted: (one: string) => `Which ${one} is highlighted?`,

		/** What the visitor is told about an answer. */
		feedback: {
			capital: (city: string, name: string) => `Correct. ${city} is the capital of ${name}.`,
			flag: (name: string) => `Correct. That is the flag of ${name}.`,
			placeWithCapital: (name: string, capital: string) =>
				`Correct. That is ${name}. Capital: ${capital}.`,
			place: (name: string) => `Correct. That is ${name}.`,
			/** The visitor chose one answer from a list. `name` is that answer. */
			notThat: (name: string) => `${name} is not correct. Try again.`,
			/**
			 * The visitor chose a place on the map that is a neighbour of the correct place.
			 * `outline` is true when the map starts to show where the correct place is.
			 */
			close: (chosen: string, target: string, outline: boolean) =>
				withOutline(`Close. That is ${chosen}. ${atStart(target)} is its neighbour.`, outline),
			/** The visitor chose a place on the map that is not correct. */
			notCorrect: (chosen: string, outline: boolean) =>
				withOutline(`Not correct. That is ${chosen}.`, outline)
		}
	},

	playPage: {
		title: 'Play',
		/** Above the heading: how many games the site has. */
		games,
		leaderboard: 'Leaderboard',
		heading: 'Choose a game',
		/** Above the game the visitor played last. */
		again: 'Play again',
		/**
		 * Under the name of a country that has games of its own: "50 states · 4 games". `many`
		 * is what the parts of the country are called.
		 */
		land: (count: number, many: string, n: number) => `${num(count)} ${many} · ${games(n)}`
	},

	/** The choice of how the map moves. */
	motion: {
		label: 'Motion',
		levels: { smooth: 'Smooth', slow: 'Very slow', off: 'Off' }
	},

	/** The cards on the Learn page, one for each continent. */
	picker: {
		world: 'The world',
		/** How much of a lesson the visitor has seen. */
		seen: (seen: number, total: number) => `${outOf(seen, total)} seen`,
		/** The lesson on the whole world has only the countries at the top of a figure. */
		topSeen: (top: number, seen: number, total: number) =>
			`The top ${num(top)} · ${outOf(seen, total)} seen`
	},

	related: {
		/** The heading above the games that go with a lesson. */
		heading: 'Try it in a game'
	}
};
