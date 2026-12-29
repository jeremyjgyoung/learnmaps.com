// Accounts and what goes with them: the account button, the profile page, the leaderboard,
// the animals, the Privacy page, the Terms page, the Sources page and the pages that a
// shared link opens.
//
// Words to keep the same in every message:
//   "profile"      the page where a signed-in visitor sets a name and a picture
//   "leaderboard"  the page that lists players; a "board" is one list on that page
//   "animal"       one of the 24 pictures that a player can use; its name comes from a table
//   "today's game" the game of the day; "leaderboard round" is a round that counts there
//   "challenge"    a link that a friend sends, with a score in it
//   "Learn Maps" is the name of the site, and "Google" is the name of a company: do not
//   translate them.
//
// A sentence with a link in it has parts: `before` is the text before the link, `link` is
// the text of the link and `after` is the text after the link. The parts together are one
// sentence. Put the words in the order of your language; a part can be empty (''). Keep the
// space at the end of `before` and at the start of `after` if your language puts one there.
// Where a message has no `link`, the text of the link is a name that is not translated.
// A message with two such links has `before`, `between` and `after`.

import { num, plural } from '../format.ts';

export const account = {
	/** Words that more than one page uses. */
	common: {
		/** The name of the profile page: its title, its heading and every link to it. */
		profile: 'Your profile',
		/** A link or a button. */
		signIn: 'Sign in',
		/** A button. */
		signOut: 'Sign out',
		/** A link to the leaderboard. */
		leaderboard: 'Leaderboard',
		/** A button or a link that closes a question with no change. */
		notNow: 'Not now',
		/** A number alone, as the language writes it: a count in a box, a rank. */
		number: (n: number) => num(n)
	},

	/** The account button in the header. */
	button: {
		/** What a screen reader calls the button. `name` is the visitor's name on the leaderboard. */
		label: (name: string) => `Your profile: ${name}`
	},

	/** The profile page (/account). */
	page: {
		/** A small label above a heading. */
		kicker: 'Account',
		/** The heading on a site that has no accounts. */
		offTitle: 'Accounts are not available yet',
		offText:
			'Accounts are not set up on this site yet. The site saves your progress in this browser, as it always did.',
		/** A link to the home page, which is the map. */
		backToMap: 'Go back to the map',
		/** Shown while the site asks its server who is signed in. */
		checking: 'The site checks who is signed in…',
		/** The heading when the server does not answer. */
		noConnection: 'No connection',
		unreachable: 'The site cannot connect to your account. Your progress is safe in this browser.',
		/** A button. */
		tryAgain: 'Try again',
		/** A small label above the heading. `email` is the visitor's email address. */
		signedInAs: (email: string) => `Signed in as ${email}`,
		/** The state of the copy of the progress in the account. */
		saveFailed: 'The site could not save your progress this time. It tries again automatically.',
		/** `time` is a time of day, written by the browser: "14:05". */
		savedAt: (time: string) => `The site saved your progress to your account at ${time}.`,
		saving: 'The site saves your progress to your account…',
		/** The label of a box that the visitor ticks to be on the leaderboard. */
		onBoard: 'On the leaderboard',
		/** Below that label, when the box is ticked. */
		onBoardYes: 'The leaderboard shows your name, your picture and your scores.',
		/** Below that label, when the box is not ticked. */
		onBoardNo: 'Off. Other people do not see your name or your scores.',
		/** A button: saves the profile. */
		save: 'Save',
		/** Shown after the profile is saved. */
		saved: 'Saved.',
		/** A link. */
		seeLeaderboard: 'See the leaderboard',
		/** A heading. */
		deleteTitle: 'Delete your account',
		deleteText:
			'This deletes your sign-in, your profile, all your scores and the copy of your progress in your account. You cannot undo this. The progress in this browser stays in this browser.',
		/** The question after the button "Delete account…". */
		deleteAsk: 'Do you want to delete all of it permanently?',
		/** The two answers to that question. */
		deleteYes: 'Yes, delete',
		deleteNo: 'Keep it',
		/** A button. The three dots show that a question comes next. */
		deleteButton: 'Delete account…',
		/** A small label above the heading, for a visitor who is not signed in. */
		free: 'Free · optional',
		/** The heading for a visitor who is not signed in. */
		saveTitle: 'Save your progress',
		saveText:
			'Sign in to keep what you learnt on all your devices. If you want, you can also put your scores on the leaderboard. No part of the site needs an account.',
		/** Three labels, each above a number: the places seen, the questions in Review, the streak in days. */
		places: 'Places',
		inReview: 'In Review',
		streak: 'Streak',
		/** Below the three numbers. */
		holds: 'This is the progress in this browser now. When you sign in, it goes into your account.',
		/** Shown when the visitor comes back from Google and is not signed in. */
		signInFailed: 'The sign-in did not finish. Try again.',
		/** The button that starts the sign-in. Google asks for these words. */
		withGoogle: 'Continue with Google',
		/** Small print below the sign-in button, then two links. */
		keeps:
			'When you sign in, the site keeps your Google name, your email address, your picture and your progress.',
		/** A link to the Privacy page. */
		whatIsKept: 'What the site keeps and how to delete it',
		/** A link to the Terms page. */
		terms: 'Terms'
	},

	/** The name and the picture for the leaderboard: on the profile page and in "Join the leaderboard?". */
	profile: {
		/** The label of the box for the name. */
		nameLabel: 'Name on the leaderboard',
		/** Below the box for the name. */
		nameNote: 'Use a first name or a nickname. Other people see it.',
		/** Why a name cannot be used. `n` is a number of characters. */
		name: {
			short: (n: number) => `Use at least ${num(n)} characters.`,
			long: (n: number) => `Use a maximum of ${num(n)} characters.`,
			letters: 'Use only letters, numbers and spaces.',
			empty: 'Use at least 1 letter or 1 number.',
			rude: 'Choose a different name.'
		},
		/** The label of the choice between an animal and a photo. */
		picture: 'Picture',
		/** The two choices. The photo is the one from the visitor's Google account. */
		animal: 'Animal',
		photo: 'Photo',
		fromGoogle: 'From Google',
		/** Below the locked animals. It tells what "Learn Mexico" asks for. */
		learntMeans:
			'A place is learnt when your correct answers for it are as many as your answers that are not correct, or more.'
	},

	/** The question after the first sign-in. */
	join: {
		/** A small label above the question. */
		kicker: 'Signed in · your progress is saved',
		title: 'Join the leaderboard?',
		text: 'If you join, the leaderboard shows your score in today’s game, your streak and your best leaderboard rounds. It shows them with this name and this picture. It shows nothing else about you.',
		/** A button: the answer "yes". */
		yes: 'Join the leaderboard',
		/** A sentence with a link to the profile page in it. */
		change: { before: 'You can change this at any time in ', link: 'Your profile', after: '.' }
	},

	/**
	 * The animals. `animal` is the name of an animal and `home` is the name of the country
	 * where it lives; both come from a table.
	 */
	animals: {
		/** A heading: how many of all the animals the visitor has. */
		yours: (n: number, total: number) => `Your animals · ${num(n)} of ${num(total)}`,
		/** A small heading above the animals that are not unlocked. */
		locked: (n: number) => `Locked · ${num(n)} to unlock`,
		/** A tooltip on an animal: "Axolotl, Mexico". */
		titled: (animal: string, home: string) => `${animal}, ${home}`,
		/** What a screen reader calls an animal: "Axolotl, from Mexico". */
		from: (animal: string, home: string) => `${animal}, from ${home}`,
		/** What a screen reader calls an animal that is locked. */
		lockedLabel: (animal: string) => `${animal}, locked`,
		/** A heading above the sentence about the chosen animal: "Axolotl · Mexico." */
		heading: (animal: string, home: string) => `${animal} · ${home}.`,
		/**
		 * How to unlock an animal. Each is an instruction below the name of the animal, with
		 * no full stop. `n` is a number.
		 */
		how: {
			start: 'Open from the start',
			learn: (home: string) => `Learn ${home}`,
			/** One for each group of games. */
			play: {
				places: 'Finish a game about where places are',
				looks: 'Finish a game about shapes or flags',
				capitals: 'Finish a game about capitals',
				figures: 'Finish a game about figures',
				lands: 'Finish a game about the parts of one country'
			},
			daily: 'Play today’s game',
			streak: (n: number) => `Play today’s game ${num(n)} days in a row`,
			perfect: (n: number) =>
				`Get all answers correct on the first try in a round of ${num(n)} questions or more`,
			/** "Review" is the name of a part of the site. */
			review: 'Finish a Review round',
			night: 'Finish a round at night',
			december: 'Finish a round in December',
			known: (n: number) => `Learn ${num(n)} places`
		},
		/** What the visitor did to unlock an animal. Each is a sentence. `n` is a number. */
		why: {
			start: 'It is open from the start.',
			learn: (home: string) => `You learnt ${home}.`,
			play: {
				places: 'You finished a game about where places are.',
				looks: 'You finished a game about shapes or flags.',
				capitals: 'You finished a game about capitals.',
				figures: 'You finished a game about figures.',
				lands: 'You finished a game about the parts of one country.'
			},
			daily: 'You played today’s game.',
			streak: (n: number) => `You played today’s game ${num(n)} days in a row.`,
			perfect: 'All your answers in a round were correct on the first try.',
			review: 'You finished a Review round.',
			night: 'You finished a round at night.',
			december: 'You finished a round in December.',
			known: (n: number) => `You learnt ${num(n)} places.`
		},
		/** A small label above the name of an animal that the visitor unlocked a moment ago. */
		unlocked: 'Animal unlocked',
		/** The same label when more unlocked animals come after this one. */
		unlockedMore: (n: number) => `Animal unlocked · ${num(n)} more to see`,
		/** A button: the animal becomes the visitor's picture on the leaderboard. */
		use: (animal: string) => `Use the ${animal} as your picture`,
		/** A button: shows the next unlocked animal. */
		next: 'Next animal',
		/** A button: closes the window. */
		continue: 'Continue',
		/** A sentence above the button "Sign in". Its three parts show as one. "it" is the animal. */
		signInToUse: {
			before: '',
			link: 'Sign in',
			after: ' to use it as your picture on the leaderboard.'
		},
		/** A link to the profile page. */
		seeAll: 'See all your animals'
	},

	/** The leaderboard page. */
	leaderboard: {
		title: 'Leaderboard',
		/** A small label above the heading. "Play" is the name of a part of the site. */
		kicker: 'Play · leaderboard',
		/** The title of the page when the visitor shares it. */
		shareTitle: 'Learn Maps leaderboard',
		/** The name of the share button, for a screen reader. */
		share: 'Share',
		/** Shown on a site that has no accounts. */
		off: 'This site does not have a leaderboard yet. The site keeps your scores and your streak in this browser.',
		/** A link to the list of games. */
		chooseGame: 'Choose a game',
		/** Names the three buttons below it, for a screen reader. */
		whichBoard: 'Which board',
		/** The three boards. */
		tabs: { today: 'Today', streaks: 'Streaks', game: 'Games' },
		/** The number of today's game and its name: "Day 28 · Capitals." */
		dayGame: (day: number, game: string) => `Day ${num(day)} · ${game}.`,
		sameRound: 'All players get the same round. Your first try counts.',
		/** A link to today's game. */
		playToday: 'Play today’s game',
		/** Below the buttons, on the Streaks board. */
		streaksNote:
			'A streak is the number of days in a row that a player played today’s game. This board shows only the streaks that continue now.',
		/** The label of the menu of games. */
		game: 'Game',
		/** Names the two buttons below it, for a screen reader. */
		whichScores: 'Which scores',
		thisWeek: 'This week',
		allTime: 'All time',
		/** A link to a round of the chosen game that counts on the leaderboard. */
		playRound: 'Play a leaderboard round',
		/** Shown while the board is fetched. */
		loading: 'The board loads…',
		failed: 'The site could not load the board. Check your connection. Then try again.',
		empty: 'No one is on this board yet. Be the first.',
		/** A rank on the board, as a number alone. */
		rank: (n: number) => num(n),
		/** The visitor's own name on the board. */
		you: (name: string) => `${name} (you)`,
		/** A score in a column: correct answers and questions, "8/10". */
		score: (correct: number, total: number) => `${num(correct)}/${num(total)}`,
		/** A streak in a column. */
		days: (n: number) => plural(n, { one: `${num(n)} day`, other: `${num(n)} days` }),
		/** Below the board. */
		players: (n: number) =>
			plural(n, {
				one: `${num(n)} player is on this board.`,
				other: `${num(n)} players are on this board.`
			}),
		/** A sentence with a link to the sign-in in it. "here" is the leaderboard. */
		signInNote: {
			before: '',
			link: 'Sign in',
			after: ' to save your progress and to put your scores here.'
		},
		/** For a visitor who is signed in and is not on the leaderboard. A link comes after it. */
		notOn: 'You are not on the leaderboard, so other people do not see your scores.',
		/** That link. It goes to the profile page. */
		joinIt: 'Join the leaderboard',
		/** Small print at the end of the page. */
		rules:
			'The order is by the number of correct answers on the first try, then by time. The browser of each player sends the scores of that player.'
	},

	/**
	 * What the Privacy page and the Terms page share. These two pages are legal text: keep
	 * the meaning of each sentence exactly. Add nothing, remove nothing and promise nothing.
	 */
	policy: {
		/** The label before the email address of the site. */
		contact: 'Contact:',
		mayUpdate: 'We can update this page. The date at the top is the date of the latest version.'
	},

	/** The Privacy page. "We" is the people who operate Learn Maps. */
	privacy: {
		title: 'Privacy',
		/** `date` is a date, written by the browser: "28 December 2026". */
		intro: (date: string) =>
			`This page tells you what Learn Maps collects, how we use it and how to delete it. Last update: ${date}.`,
		collectTitle: 'What we collect',
		/** A list of five items. */
		collect: {
			browser:
				'If you have no account, the site saves your progress and your settings in your browser, on your device.',
			google:
				'When you sign in with Google, we receive your name, your email address and your profile picture.',
			progress:
				'If you have an account, we also store your learning progress and your scores in today’s game and in leaderboard rounds. We store them so that you can use them on more than one device.',
			board:
				'If you join the leaderboard, we store the name and the picture that you choose for it.',
			technical:
				'We record basic technical data and usage data, for example the IP address, the browser and the pages that you view.'
		},
		useTitle: 'How we use it',
		/** "it" is what we collect. In the last sentence, "it" is your personal information. */
		use: 'We use it to operate your account, to keep your progress the same on your devices, to show the leaderboard and to improve the site. We do not sell your personal information. Service providers that help us to operate the site process it for us.',
		board:
			'You are on the leaderboard only if you choose to be on it. Then other people see the name and the picture that you chose, and your scores.',
		challenge:
			'When you share a challenge link, the link itself contains the score, and the name and the animal that you used. Each person who has the link can read them.',
		cookies:
			'The site uses cookies and the storage of your browser, for example to keep you signed in and to save your progress.',
		choicesTitle: 'Your choices',
		/**
		 * A paragraph that starts with a link to the profile page. "Delete account" is the name
		 * of a button on that page. "It" is that button.
		 */
		choices: {
			before: '',
			link: 'Your profile',
			after:
				' has a “Delete account” button. It removes your account, your scores and your synced progress from our database. You can also leave the leaderboard on that page. To remove the data that a browser saved, clear the data of this site in that browser.'
		}
	},

	/** The Terms page. "We" is the people who operate Learn Maps. */
	terms: {
		title: 'Terms',
		/** `date` is a date, written by the browser: "28 December 2026". */
		intro: (date: string) =>
			`This page gives the terms for the use of Learn Maps. Last update: ${date}.`,
		usingTitle: 'Use of the site',
		about:
			'Learn Maps is a free site where you learn the countries of the world. It has lessons and games. An account is optional. If you use the site, you agree to these terms.',
		doNot:
			'Do not try to break the site or to overload it. Do not try to get access to the account of a different person. Do not try to collect the names and the scores of other people in large quantities.',
		accountsTitle: 'Accounts and the leaderboard',
		/** A paragraph with a link to the Privacy page in it. */
		yours: {
			before: 'You sign in with Google. The account is only yours. ',
			link: 'Privacy',
			after: ' tells you what we store and how to delete it.'
		},
		board:
			'You choose if you join the leaderboard. Send only scores from rounds that you played yourself. We can hide a name or a score, or remove an account.',
		dataTitle: 'The maps and the figures',
		/** A paragraph with a link to the Sources page in it. "They" is the maps and the figures. */
		data: {
			before: 'They come from the sources on the page ',
			link: 'Sources and licences',
			after:
				'. Each source has its own licence. The site is for learning. It can be out of date or not correct. Thus, do not depend on it for travel, for navigation or for official matters. The site shows borders and names as those sources give them.'
		},
		asIsTitle: 'As it is',
		asIs: 'We provide the site as it is, without a guarantee. The site can change, can be unavailable for some time, or can close. You can lose saved progress and saved scores.'
	},

	/**
	 * The Sources page. Do not translate the names of datasets, organisations and licences:
	 * "Natural Earth", "Our World in Data", "United Nations", "Census Bureau", "CC BY 4.0".
	 * Most of them come from a table as values (`owner`, `intro`); where one is in the text,
	 * keep it as it is.
	 */
	sources: {
		/** The title of the page in the browser's tab, and a small label above the heading. */
		title: 'Sources',
		heading: 'The sources of the data',
		intro:
			'Learn Maps does not collect data itself. This page gives credit to the people who collected the data. It also gives the licence of each source.',
		mapTitle: 'The map',
		mapChanges:
			'Learn Maps draws the map again in one projection and does not show Antarctica. It also separates some territories from the country that the source draws them in. Learn Maps measures the areas from this map.',
		/** Crimea, the Golan Heights and Western Sahara are names of areas. */
		borders:
			'A border on the map shows who controls the land, not who has the right to it. Thus the map shows Crimea in Russia, the Golan Heights in Israel and most of Western Sahara in Morocco.',
		countries:
			'The 197 countries are the 193 member states of the United Nations, its 2 observer states, Taiwan and Kosovo. Taiwan is a country on the world map, so the map of the provinces of China does not include it.',
		usaTitle: 'The United States',
		/** "Census Bureau" is the name of an office of the United States: do not translate it. */
		usaMap:
			'The map of the states shows Alaska and Hawaii below the south-west, as most maps of the United States do. It shows Alaska smaller than the other states. The 4 regions are those of the Census Bureau.',
		/** Rivers, seas, lakes, mountains and deserts. */
		physicalTitle: 'Land and water',
		physical:
			'Learn Maps keeps approximately 100 of the best-known features. It makes their outlines simpler and draws them again in the projection of the map.',
		flagsTitle: 'Flags',
		figuresTitle: 'The figures',
		/**
		 * A paragraph with two links in it. The text of the first link is "Our World in Data"
		 * and the text of the second is the name of a licence: neither is translated. `count`
		 * is the number of figures.
		 */
		downloaded: (count: number) => ({
			before: `Learn Maps downloaded all ${num(count)} figures from `,
			between:
				'. Our World in Data collects them from the publishers below and shares its own work under the licence ',
			after: '.'
		}),
		/** The same with the date of the download: "29 November 2026". */
		downloadedOn: (count: number, date: string) => ({
			before: `Learn Maps downloaded all ${num(count)} figures from `,
			between: ` on ${date}. Our World in Data collects them from the publishers below and shares its own work under the licence `,
			after: '.'
		}),
		/**
		 * The credit of one figure, in the words that Our World in Data asks for. `cite` is the
		 * publisher and the year: "World Bank (2025)". The link after `before` is "Our World in
		 * Data". The three messages are for three quantities of work by Our World in Data.
		 */
		credit: {
			some: (cite: string) => ({ before: `${cite} – processed by `, after: '' }),
			minor: (cite: string) => ({ before: `${cite} – with minor processing by `, after: '' }),
			major: (cite: string) => ({ before: `${cite} – with major processing by `, after: '' })
		},
		firstTitle: 'The first publishers of the figures',
		first:
			'Our World in Data lists all the works that a chart used at any time. The list below has only the works that the figures on this site come from. All these figures are from 2010 or later.',
		/** `owner` is the name of an organisation: do not translate it. */
		protectedLand: (owner: string) =>
			`The share of land that is protected comes from the data of ${owner}. No person can use this data commercially without the permission of ${owner}.`,
		/**
		 * Starts the text about the figures of one country's states or provinces. `count` is
		 * the number of figures. Sentences from a table follow it: "The figures come from …".
		 */
		landFigures: (count: number) =>
			plural(count, {
				one: `The site shows ${num(count)} figure.`,
				other: `The site shows ${num(count)} figures.`
			}),
		/** Follows the sentences from the table. `date` is the date of the download. */
		landFiguresOn: (date: string) => `Learn Maps downloaded them on ${date}.`,
		/** The credit of one figure of a state or a province. `cite` is the publisher. */
		cited: (cite: string) => `${cite}.`,
		/** The same with the year of the figure. Do not write the year with a separator. */
		citedYear: (cite: string, year: number) => `${cite}, ${year}.`,
		changesTitle: 'What Learn Maps changes',
		changes:
			'Learn Maps keeps the latest figure for each place and rounds it. It ranks the places and sorts them into 5 shades. The publishers did not check or approve the result. Each mistake in the result is a mistake of Learn Maps.'
	},

	/** The pages that a shared link opens. */
	shared: {
		/**
		 * The title of a challenge, for the browser's tab and for the preview of the link.
		 * `game` is the name of a game. The score is correct answers of questions: "8 of 10".
		 */
		title: (correct: number, total: number, game: string) =>
			`Can you get a better score than ${num(correct)} of ${num(total)} in ${game}?`,
		/** The heading of the page of a challenge. */
		heading: (correct: number, total: number) =>
			`Can you get a better score than ${num(correct)} of ${num(total)}?`,
		/** The sentence in the preview of the link. `name` is the friend's name; `time` is "0:52". */
		line: (name: string, correct: number, total: number, time: string) =>
			`${name} had a score of ${num(correct)} of ${num(total)} in ${time}. Play the same round.`,
		/** The same when the friend gave no name. */
		lineFriend: (correct: number, total: number, time: string) =>
			`A friend had a score of ${num(correct)} of ${num(total)} in ${time}. Play the same round.`,
		/** A small label above the heading. `game` is the name of a game. */
		kicker: (game: string) => `Challenge · ${game}`,
		/** Used as the name of a friend who gave no name. */
		friend: 'A friend',
		/** The friend's name and score. */
		score: (name: string, correct: number, total: number) =>
			`${name} · ${num(correct)} of ${num(total)}`,
		/** Below the score: the time of the round, "0:52". Each answer counted on the first try only. */
		inTime: (time: string) => `in ${time}, on the first try`,
		/** `blurb` is a sentence from a table that tells what the game is. `total` is the number of questions. */
		same: (blurb: string, total: number) =>
			`${blurb} You get the same ${num(total)} questions. You do not need an account.`,
		/** A button: starts the same round. */
		play: 'Play the round',
		/** A link to the list of games. */
		allGames: 'See all the games',
		aboutSite:
			'Learn Maps is a free map of the world for learning. It shows each country with its flag, its capital and its figures. It also has lessons and games.',
		/** The page of a shared place. A small label: the continent and what the place is. */
		countryIn: (continent: string) => `${continent} · country`,
		territoryIn: (continent: string) => `${continent} · territory`,
		/** The sentence in the preview of a link to a place. `capital` is the name of its capital. */
		placeLine: (capital: string) =>
			`Capital: ${capital}. Its flag, neighbours and figures are on the map.`,
		/** A button: shows the place on the map. */
		openOnMap: 'Open it on the map'
	},

	/** What the site says when a sign-in or a save fails. */
	errors: {
		failed: 'That did not work. Try again.',
		offline: 'There is no connection. Try again when you are online.',
		signedOut: 'You are signed out. Sign in. Then try again.',
		tooMany: 'There were too many requests. Try again in a short time.',
		/** The server did not accept the name. */
		name: 'Choose a different name.',
		/** `animal` is the name of an animal. `how` is one of the instructions under `animals.how`. */
		locked: (animal: string, how: string) => `The ${animal} is locked. To unlock it: ${how}.`
	}
};
