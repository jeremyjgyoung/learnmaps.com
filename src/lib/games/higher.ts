// Higher or lower: two places and one figure, and the learner picks the place with more.
// Pure rules; the page is routes/play/higher-or-lower.
import { m } from '../i18n/index.ts';
import { shuffle, type Question, type Rng } from '../quiz.ts';

export type Level = 'easy' | 'medium' | 'hard';

/** What a question compares. The question's `target` is whichever of the two has more. */
export type Pair = { layer: string; a: string; b: string };

/**
 * How far apart the two places stand when the pool is put in order, as a share of the
 * pool: [at least, less than]. Ranks and not sizes, so the levels mean the same for
 * people in millions as for degrees or per cent.
 */
export const GAPS: Record<Level, readonly [number, number]> = {
	easy: [0.4, 1],
	medium: [0.2, 0.4],
	hard: [0.05, 0.2]
};

/** Fewer places than this with a figure and there is nothing worth comparing. */
const FEWEST = 6;

export type PairOptions = {
	/** Place ids that can be asked about. */
	pool: readonly string[];
	/** Layer ids to draw the figure from; a round goes through them in turn. */
	layers: readonly string[];
	/** A layer's figures by place id, or undefined when it has none. */
	values: (layer: string) => Readonly<Record<string, number>> | undefined;
	/**
	 * A figure as the page writes it: "100%", "$54,000". Two places whose figures are
	 * written alike are never asked about: the answer would show no difference.
	 */
	written?: (layer: string, n: number) => string;
	level: Level;
	length: number;
	rng: Rng;
};

/** The places of the pool that have a figure, lowest first. */
function inOrder(pool: readonly string[], values: Readonly<Record<string, number>>): string[] {
	return pool.filter((id) => id in values).sort((x, y) => values[x] - values[y]);
}

export function buildPairs(opts: PairOptions): Question<Pair>[] {
	const [least, most] = GAPS[opts.level];
	const usable = opts.layers
		.map((layer) => ({ layer, values: opts.values(layer) }))
		.flatMap(({ layer, values }) => {
			const order = values ? inOrder(opts.pool, values) : [];
			return values && order.length >= FEWEST ? [{ layer, values, order }] : [];
		});
	if (!usable.length) return [];

	const layers = shuffle(usable, opts.rng);
	const asked = new Set<string>();
	const questions: Question<Pair>[] = [];
	// A figure that keeps failing (most of its places are level, as for electricity in
	// Europe) gives its turn to the next one after this many tries in a row.
	const PATIENCE = 20;
	let failed = 0;
	let passed = 0;
	// A small pool can run out of fresh pairs, so give up after a fair number of tries.
	for (let tries = 0; questions.length < opts.length && tries < opts.length * 40; tries++) {
		if (failed === PATIENCE) {
			failed = 0;
			passed++;
		}
		failed++;
		const { layer, values, order } = layers[(questions.length + passed) % layers.length];
		const from = Math.max(1, Math.round(least * order.length));
		const to = Math.max(from + 1, Math.round(most * order.length));
		const i = Math.floor(opts.rng() * order.length);
		const step = from + Math.floor(opts.rng() * (to - from));
		// Step up the order from `i`, or down when that runs off the end.
		const j = i + step < order.length ? i + step : i - step;
		if (j < 0) continue;
		const [low, high] = i < j ? [order[i], order[j]] : [order[j], order[i]];
		const key = `${layer}:${low}:${high}`;
		if (values[low] === values[high] || asked.has(key)) continue;
		if (opts.written && opts.written(layer, values[low]) === opts.written(layer, values[high]))
			continue;
		asked.add(key);
		failed = 0;
		const [a, b] = shuffle([low, high], opts.rng);
		questions.push({ kind: 'higher', target: high, options: [a, b], data: { layer, a, b } });
	}
	return questions;
}

/** The answer with both figures: "Correct. India: 1.44 billion. China: 1.42 billion." */
export function sayResult(
	right: boolean,
	more: { name: string; figure: string },
	less: { name: string; figure: string }
): string {
	return right ? m.games.higher.correct(more, less) : m.games.higher.notCorrect(more, less);
}
