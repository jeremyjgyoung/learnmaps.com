// Quiz rules. Pure functions only: no DOM, no storage, no Svelte, so they are easy to test.

export type QuestionKind = 'find' | 'name';
export type QuizType = QuestionKind | 'mix';

export type Question<D = unknown> = {
	/** What sort of question it is. The Quiz asks 'find' and 'name'; other games name their own. */
	kind: string;
	/** Id of the right answer: a country in the Quiz, whatever a game picks from elsewhere. */
	target: string;
	/** Answer choices to pick from (includes the target); empty when there are none. */
	options: string[];
	/** Whatever else a game needs to ask the question, such as the two places to compare. */
	data?: D;
};

export type Result = {
	target: string;
	kind: string;
	wrong: string[];
	/** The learner asked for the answer, or ran out of guesses, instead of finding it. */
	shown?: boolean;
	/** The game judged the answer itself and it was not right first time. */
	missed?: boolean;
};

export type RoundState = {
	index: number;
	/** Wrong picks on the current question, in order. */
	wrong: string[];
	/** True once the current question has been answered correctly. */
	answered: boolean;
	results: Result[];
};

export type Rng = () => number;

/** After this many wrong picks the target is shown. */
export const REVEAL_AFTER = 2;

/** Small seeded random generator, so rounds can be reproduced in tests. */
export function mulberry32(seed: number): Rng {
	let a = seed | 0;
	return () => {
		a = (a + 0x6d2b79f5) | 0;
		let t = Math.imul(a ^ (a >>> 15), 1 | a);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

export function shuffle<T>(items: readonly T[], rng: Rng): T[] {
	const out = items.slice();
	for (let i = out.length - 1; i > 0; i--) {
		const j = Math.floor(rng() * (i + 1));
		[out[i], out[j]] = [out[j], out[i]];
	}
	return out;
}

export type RoundOptions = {
	/** Country ids that can be asked about. */
	pool: readonly string[];
	type: QuizType;
	/** Number of questions; capped at the pool size. */
	length: number;
	rng: Rng;
	/** Every country id that may appear as a wrong option. */
	all: readonly string[];
	neighbours: (id: string) => readonly string[];
	/** Group used for plausible wrong options (the continent). */
	group: (id: string) => string;
};

/**
 * Three wrong options for a `name` question. Neighbours come first, then the same
 * continent, then anywhere, so the choices are plausible rather than obvious.
 */
export function pickDistractors(target: string, opts: RoundOptions, count = 3): string[] {
	const valid = new Set(opts.all);
	const near = shuffle(
		opts.neighbours(target).filter((id) => valid.has(id)),
		opts.rng
	);
	const same = shuffle(
		opts.all.filter((id) => opts.group(id) === opts.group(target)),
		opts.rng
	);
	const rest = shuffle(opts.all, opts.rng);
	const picked: string[] = [];
	for (const id of [...near, ...same, ...rest]) {
		if (id !== target && !picked.includes(id)) picked.push(id);
		if (picked.length === count) break;
	}
	return picked;
}

export function buildRound(opts: RoundOptions): Question[] {
	const targets = shuffle(opts.pool, opts.rng).slice(0, Math.max(1, opts.length));
	// A mixed round alternates, starting on a random kind, so both always appear.
	const offset = opts.rng() < 0.5 ? 0 : 1;
	return targets.map((target, i) => {
		const kind: QuestionKind =
			opts.type === 'mix' ? ((i + offset) % 2 === 0 ? 'find' : 'name') : opts.type;
		const options =
			kind === 'name' ? shuffle([target, ...pickDistractors(target, opts)], opts.rng) : [];
		return { kind, target, options };
	});
}

/**
 * How many questions a round gets. `choice` is what the learner chose ("10", "20" or
 * "all") or what the address says; anything that is not a number counts as ten.
 */
export function roundLength(choice: string | null, available: number): number {
	return choice === 'all' ? available : Math.min(Number(choice) || 10, available);
}

export function startRound(): RoundState {
	return { index: 0, wrong: [], answered: false, results: [] };
}

export type Outcome = {
	state: RoundState;
	correct: boolean;
	/** The wrong pick borders the target ("so close"). */
	neighbour: boolean;
	/** Enough misses that the target should now be shown. */
	reveal: boolean;
};

export function answer(
	question: Question,
	state: RoundState,
	pick: string,
	neighbours: (id: string) => readonly string[] = () => []
): Outcome {
	const reveal = state.wrong.length >= REVEAL_AFTER;
	if (state.answered || state.wrong.includes(pick)) {
		return { state, correct: false, neighbour: false, reveal };
	}
	if (pick === question.target) {
		const result: Result = { target: question.target, kind: question.kind, wrong: state.wrong };
		return {
			state: { ...state, answered: true, results: [...state.results, result] },
			correct: true,
			neighbour: false,
			reveal: false
		};
	}
	const wrong = [...state.wrong, pick];
	return {
		state: { ...state, wrong },
		correct: false,
		neighbour: neighbours(question.target).includes(pick),
		reveal: wrong.length >= REVEAL_AFTER
	};
}

/** End the question by showing the answer. It counts as missed, even with no wrong picks. */
export function giveUp(question: Question, state: RoundState): RoundState {
	if (state.answered) return state;
	const result: Result = {
		target: question.target,
		kind: question.kind,
		wrong: state.wrong,
		shown: true
	};
	return { ...state, answered: true, results: [...state.results, result] };
}

/**
 * End a question the game has judged itself: an ordering, a route, a piece dropped on
 * the map. `wrong` lists what was tried and turned out wrong, when there is such a list.
 */
export function settle(
	question: Question,
	state: RoundState,
	firstTry: boolean,
	wrong: readonly string[] = []
): RoundState {
	if (state.answered) return state;
	const result: Result = { target: question.target, kind: question.kind, wrong: [...wrong] };
	if (!firstTry) result.missed = true;
	return { ...state, wrong: [...wrong], answered: true, results: [...state.results, result] };
}

export function isFirstTry(result: Result): boolean {
	return !result.shown && !result.missed && result.wrong.length === 0;
}

/** Move to the next question. Call only after the current one is answered. */
export function advance(state: RoundState): RoundState {
	if (!state.answered) return state;
	return { ...state, index: state.index + 1, wrong: [], answered: false };
}

export function isFinished(questions: readonly Question[], state: RoundState): boolean {
	return state.results.length >= questions.length;
}

export function summarize(questions: readonly Question[], state: RoundState) {
	const missed = state.results.filter((r) => !isFirstTry(r));
	const firstTry = state.results.length - missed.length;
	return {
		total: questions.length,
		firstTry,
		accuracy: questions.length ? firstTry / questions.length : 0,
		missed
	};
}
