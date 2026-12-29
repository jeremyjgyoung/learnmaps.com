// What a screen reader is told where the page shows a figure, a colour, a symbol or a
// picture. Each function here chooses the sentence and gives it its values; the words
// are in the language's own file (i18n/en/quiz.ts), each sentence whole. Nothing here
// names a place a question asks for.
import { COUNTRY, continentName } from './data/countries.ts';
import { neighboursOf } from './geo.ts';
import { m } from './i18n/index.ts';
import { landHolding, regionName } from './lands.ts';

// ---------- times and scores ----------

/** A length of time: "1 min 5 s", where the page shows "1:05". */
export function timeHeard(seconds: number): string {
	const minutes = Math.floor(seconds / 60);
	const rest = seconds % 60;
	if (!minutes) return m.quiz.spoken.seconds(rest);
	return rest ? m.quiz.spoken.minutesSeconds(minutes, rest) : m.quiz.spoken.minutes(minutes);
}

/** The clock of a round against time: "45 s left". */
export function timeLeft(seconds: number): string {
	return m.quiz.spoken.timeLeft(timeHeard(seconds));
}

/** A warning from the clock: "30 seconds left." */
export function secondsLeft(seconds: number): string {
	return m.quiz.spoken.secondsLeft(seconds);
}

/** A score: "3 of 5", where the page shows "3/5". */
export function outOf(right: number, total: number): string {
	return m.quiz.spoken.outOf(right, total);
}

/** The score while a round is played: "3 of 5 correct on the first try". */
export function firstTryHeard(right: number, total: number): string {
	return m.quiz.spoken.firstTry(right, total);
}

/** The end of a round, with its heading: "Round complete. 8 of 10 correct on the first try." */
export function roundOver(heading: string, right: number, total: number): string {
	return m.quiz.spoken.roundOver(heading, right, total);
}

/** The end of a round of naming them all: "Out of time. You named 8 of 10." */
export function namingOver(heading: string, named: number, total: number): string {
	return m.quiz.spoken.namingOver(heading, named, total);
}

// ---------- places the map may not name ----------

/** What a place is and the part of its map it is in. `group` tells two parts apart. */
export type Where = { one: string; region: string | null; group: string };

/** Null for a shape with no lesson, of which nothing is known. */
export function whereOf(id: string): Where | null {
	const country = COUNTRY[id];
	if (country) {
		// Each continent lists its territories under the same heading, so the continent's
		// own name stands for them.
		const territory = country.kind === 'territory';
		return {
			one: territory ? m.quiz.noun.territory : m.quiz.noun.country,
			region: territory ? continentName(country.continent) : country.region,
			group: `${country.continent}/${territory ? 'territories' : country.region}`
		};
	}
	const land = landHolding(id);
	const unit = land?.unit[id];
	if (!land || !unit) return null;
	return {
		one: land.one,
		region: land.regions.length ? regionName(land, unit.region) : null,
		group: unit.region
	};
}

/**
 * One of many things on the map that may not be named: "West Africa: country 3 of 16,
 * from west to east". Its place in the order tells it from the others in its region.
 */
export function unnamed(one: string, region: string | null, n: number, total: number): string {
	return region
		? m.quiz.spoken.unnamedInRegion(region, one, n, total)
		: m.quiz.spoken.unnamed(one, n, total);
}

/** The same for the place a game points out after wrong answers: its outline pulses. */
export function unnamedPulsing(
	one: string,
	region: string | null,
	n: number,
	total: number
): string {
	return region
		? m.quiz.spoken.unnamedInRegionPulses(region, one, n, total)
		: m.quiz.spoken.unnamedPulses(one, n, total);
}

/**
 * The place a question highlights, without its name: "The highlighted country is in this
 * region: South America. It has 5 neighbours." Null for a shape with no lesson.
 */
export function highlightedPlace(id: string): string | null {
	const where = whereOf(id);
	if (!where) return null;
	const n = neighboursOf(id).length;
	return where.region
		? m.quiz.spoken.highlightedInRegion(where.one, where.region, n)
		: m.quiz.spoken.highlighted(where.one, n);
}

/** A river or a sea the map may name: "Nile, river". */
export function namedFeature(name: string, kind: string): string {
	return m.quiz.spoken.namedFeature(name, kind);
}

/** The river or sea a question highlights, without its name. */
export function highlightedFeature(
	kind: string,
	region: string | null,
	n: number,
	total: number
): string {
	return region
		? m.quiz.spoken.highlightedFeatureInRegion(kind, region)
		: m.quiz.spoken.highlightedFeature(kind, n, total);
}

/** What the map is and what to do on it: "World map. Choose a country." */
export function mapTask(title: string, task: 'place' | 'feature' | 'point', one: string): string {
	if (task === 'feature') return m.quiz.spoken.mapChooseFeature(title);
	if (task === 'point') return m.quiz.spoken.mapChoosePosition(title);
	return m.quiz.spoken.mapChoosePlace(title, one);
}

// ---------- what a game says after an answer ----------

/** A hint that has just come up: "Hint. Region: South America." */
export function hintHeard(label: string, value: string): string {
	return m.quiz.spoken.hint(label, value);
}

/** A hint that has just come up, and the guesses left: "Hint. Region: Asia. 2 guesses left." */
export function hintAndGuesses(label: string, value: string, left: number): string {
	return m.quiz.spoken.hintAndGuesses(label, value, left);
}

/** A hint about a name: "Hint. Starts with B, 7 letters." */
export function letterHint(hint: string): string {
	return m.quiz.spoken.letterHint(hint);
}

export function guessesHeard(left: number): string {
	return m.quiz.spoken.guessesLeft(left);
}

export function livesHeard(left: number): string {
	return m.quiz.spoken.livesLeft(left);
}

/** Where a jigsaw piece goes from where it was dropped. `heading` is a compass point. */
export function towards(heading: string): string {
	return m.quiz.jigsaw.towards[heading as keyof typeof m.quiz.jigsaw.towards];
}

// ---------- controls ----------

/** What a box for a typed guess is called: "Your guess: the name of a country". */
export function guessLabel(one: string): string {
	return m.quiz.guessBox.guessLabel(one);
}

/** How many names match what has been typed. */
export function matchesHeard(count: number): string {
	return m.quiz.guessBox.matchCount(count);
}

/** An outline to put in order: "France, not placed" or "France, position 2". */
export function sortPiece(name: string, at: number): string {
	return at < 0 ? m.quiz.spoken.sortPieceOut(name) : m.quiz.spoken.sortPieceAt(name, at + 1);
}

// ---------- the leaderboard ----------

/** Which board is shown: today's, the streaks, or one game's for a week or for all time. */
export type BoardShown =
	{ kind: 'today' } | { kind: 'streaks' } | { kind: 'game'; game: string; span: 'week' | 'all' };

/** A board that has loaded: "Today’s board: 50 players." */
export function boardHeard(board: BoardShown, count: number): string {
	if (board.kind === 'today') return m.quiz.spoken.boardToday(count);
	if (board.kind === 'streaks') return m.quiz.spoken.boardStreaks(count);
	return board.span === 'week'
		? m.quiz.spoken.boardWeek(board.game, count)
		: m.quiz.spoken.boardAllTime(board.game, count);
}

/** One line of a board: "Rank 3: Ana. Score: 8 of 10. Time: 1 min 5 s." */
export function rowHeard(row: {
	rank: number;
	name: string;
	/** The line is the reader's own. */
	mine?: boolean;
	right?: number;
	total?: number;
	seconds?: number;
	streak?: number;
}): string {
	const say = m.quiz.spoken;
	const { rank, name, mine } = row;
	if (row.streak !== undefined) {
		return (mine ? say.rowStreakMine : say.rowStreak)(rank, name, row.streak);
	}
	const right = row.right ?? 0;
	const total = row.total ?? 0;
	if (row.seconds === undefined) {
		return (mine ? say.rowScoreMine : say.rowScore)(rank, name, right, total);
	}
	return (mine ? say.rowTimedMine : say.rowTimed)(rank, name, right, total, timeHeard(row.seconds));
}
