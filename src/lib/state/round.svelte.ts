// A round being played: its questions, how far the learner has got and what they are
// told. Every game plays one; the rules themselves are in quiz.ts and in games/.
import { groupOf, neighboursOf } from '#lib/geo.ts';
import {
	advance,
	answer,
	buildRound,
	giveUp,
	isFirstTry,
	settle,
	startRound,
	summarize,
	type Outcome,
	type Question,
	type QuizType,
	type Rng,
	type RoundState
} from '#lib/quiz.ts';
import type { Skill } from '#lib/review.ts';
import { isSheet, sheetOf } from '#lib/sheets.ts';
import type { MapState } from './map.svelte.ts';
import { progress } from './progress.svelte.ts';
import { unlocks } from './unlocks.svelte.ts';

export type Note = {
	tone: 'good' | 'bad';
	text: string;
	/**
	 * Said after the text to a screen reader only: what a sighted learner sees elsewhere
	 * on the page as the answer is judged, such as a new hint or the guesses left.
	 */
	heard?: string;
};

// More missed places than this are outlined on the map but not named: too many to read.
const NAMED_MISSES = 6;

export class Round {
	questions = $state.raw<Question[]>([]);
	state = $state.raw<RoundState>(startRound());
	/** What the learner is told about their last answer. The page writes it. */
	note = $state<Note | null>(null);
	/** How long the round took. Set when it ends. */
	seconds = $state(0);

	#startedAt = 0;
	/** The place a question counts towards in the learner's progress, or null for none. */
	#record: (question: Question) => string | null = () => null;
	/** What the answers test: a place's whereabouts, its capital or its flag. */
	#skill: Skill = 'place';

	/** The question being asked. Undefined before a round starts and once it has ended. */
	readonly question = $derived<Question | undefined>(this.questions[this.state.index]);
	readonly finished = $derived(
		this.questions.length > 0 && this.state.index >= this.questions.length
	);
	readonly summary = $derived(summarize(this.questions, this.state));
	/** Ids of the places not answered first try, in the order they were asked. */
	readonly missed = $derived(this.summary.missed.map((r) => r.target));

	/**
	 * Start a round of questions a game has made itself. `record` names the place each
	 * one counts towards in the learner's progress; left out, the round leaves no mark.
	 * `skill` says what about that place is tested; only places count towards how well
	 * the map is known, while capitals and flags have review cards of their own.
	 */
	start(
		questions: Question[],
		{ record, skill }: { record?: (question: Question) => string | null; skill?: Skill } = {}
	) {
		this.questions = questions;
		this.state = startRound();
		this.note = null;
		this.#record = record ?? (() => null);
		this.#skill = skill ?? 'place';
		this.#startedAt = Date.now();
		// A character unlocked from here on is shown when the round has ended.
		unlocks.busy = questions.length > 0;
	}

	/**
	 * Start a round of `length` find-it and name-it questions about `pool`. Wrong choices
	 * come from `choices`. A seeded `rng` gives the same round every time.
	 */
	begin(
		pool: readonly string[],
		type: QuizType,
		length: number,
		choices: readonly string[],
		rng: Rng = Math.random
	) {
		const questions = buildRound({
			pool,
			type,
			length,
			rng,
			all: choices,
			neighbours: neighboursOf,
			group: groupOf
		});
		this.start(questions, { record: (question) => question.target });
	}

	/** Drop the round: back to nothing being played. */
	clear() {
		this.questions = [];
		this.state = startRound();
		this.note = null;
		unlocks.busy = false;
	}

	/** Take a pick as the answer. Null when it changes nothing: no question, or tried before. */
	answer(pick: string): Outcome | null {
		if (!this.question) return null;
		const outcome = answer(this.question, this.state, pick, neighboursOf);
		if (outcome.state === this.state) return null;
		this.#set(outcome.state);
		return outcome;
	}

	/** End the question by showing the answer. */
	giveUp() {
		if (this.question) this.#set(giveUp(this.question, this.state));
	}

	/** End a question the game judged itself. `wrong` lists what was tried and was wrong. */
	settle(firstTry: boolean, wrong: readonly string[] = []) {
		if (this.question) this.#set(settle(this.question, this.state, firstTry, wrong));
	}

	next() {
		this.state = advance(this.state);
		this.note = null;
		if (this.finished) {
			this.seconds = Math.round((Date.now() - this.#startedAt) / 1000);
			unlocks.busy = false;
		}
	}

	/** What was missed, marked on the map between rounds. */
	get missedOnMap(): Pick<MapState, 'outline' | 'labels'> {
		return {
			outline: this.missed,
			labels: this.missed.length <= NAMED_MISSES ? this.missed : []
		};
	}

	/** Move to a new state; a question that has just ended goes into the learner's progress. */
	#set(state: RoundState) {
		const question = this.question;
		const ended = state.results.length > this.state.results.length;
		this.state = state;
		if (!ended || !question) return;
		const id = this.#record(question);
		if (!id) return;
		const firstTry = isFirstTry(state.results[state.results.length - 1]);
		if (this.#skill === 'place') progress.record(id, firstTry);
		else progress.review(this.#skill, id, firstTry);
	}
}

/**
 * The map for pointing one place out. On the world map it can be a speck, so the map
 * goes to its continent, and `focus` takes it closer still when that is not enough. A
 * state is pointed out the same way on its own sheet, in its region.
 */
export function pointOut(scope: string, pool: readonly string[], id: string): Partial<MapState> {
	// A round about a whole sheet: the world, or all of a land.
	const world = isSheet(scope);
	return {
		sheet: sheetOf(id),
		view: world ? groupOf(id) : scope,
		scope: world ? null : pool,
		colour: 'plain',
		names: false,
		focus: id
	};
}
