// A round being played: its questions, how far the learner has got and what they are
// told. The Quiz and the Shapes game each play one; the rules themselves are in quiz.ts.
import { COUNTRY } from '#lib/data/countries.ts';
import { neighboursOf } from '#lib/geo.ts';
import {
	advance,
	answer,
	buildRound,
	giveUp,
	isFirstTry,
	startRound,
	summarize,
	type Outcome,
	type Question,
	type QuizType,
	type RoundState
} from '#lib/quiz.ts';
import type { MapState } from './map.svelte.ts';
import { progress } from './progress.svelte.ts';

export type Note = { tone: 'good' | 'bad'; text: string };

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

	/** The question being asked. Undefined before a round starts and once it has ended. */
	readonly question = $derived<Question | undefined>(this.questions[this.state.index]);
	readonly finished = $derived(
		this.questions.length > 0 && this.state.index >= this.questions.length
	);
	readonly summary = $derived(summarize(this.questions, this.state));
	/** Ids of the places not answered first try, in the order they were asked. */
	readonly missed = $derived(this.summary.missed.map((r) => r.target));

	/** Start a round of `length` questions about `pool`. Wrong choices come from `choices`. */
	begin(pool: readonly string[], type: QuizType, length: number, choices: readonly string[]) {
		this.questions = buildRound({
			pool,
			type,
			length,
			rng: Math.random,
			all: choices,
			neighbours: neighboursOf,
			group: (id) => COUNTRY[id].continent
		});
		this.state = startRound();
		this.note = null;
		this.#startedAt = Date.now();
	}

	/** Drop the round: back to nothing being played. */
	clear() {
		this.questions = [];
		this.state = startRound();
		this.note = null;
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

	next() {
		this.state = advance(this.state);
		this.note = null;
		if (this.finished) this.seconds = Math.round((Date.now() - this.#startedAt) / 1000);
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
		const ended = state.results.length > this.state.results.length;
		this.state = state;
		const result = state.results[state.results.length - 1];
		if (ended) progress.record(result.target, isFirstTry(result));
	}
}

/**
 * The map for pointing one place out. On the world map it can be a speck, so the map
 * goes to its continent, and `focus` takes it closer still when that is not enough.
 */
export function pointOut(scope: string, pool: readonly string[], id: string): Partial<MapState> {
	const world = scope === 'world';
	return {
		view: world ? COUNTRY[id].continent : scope,
		scope: world ? null : pool,
		colour: 'plain',
		names: false,
		focus: id
	};
}
