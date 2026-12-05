// Size sort: five places to put in order by a figure, smallest first. Pure rules; the
// page is routes/play/size-sort.
import { shuffle, type Question, type Rng } from '../quiz.ts';

/** What a question asks: put `ids` (in the order shown) into `order` (smallest first). */
export type Sorting = { layer: string; ids: string[]; order: string[] };

/** How many places there are to put in order. */
export const GROUP = 5;

/**
 * No two places in a group are closer than this, as a ratio of their figures. Outlines
 * fill the frame whatever their size, so two places within a few per cent of each
 * other would be a coin toss.
 */
export const APART = 1.3;

export type SortOptions = {
	pool: readonly string[];
	layer: string;
	values: Readonly<Record<string, number>>;
	length: number;
	rng: Rng;
};

export function buildSorts(opts: SortOptions): Question<Sorting>[] {
	const { values } = opts;
	const far = (a: string, b: string) =>
		Math.max(values[a], values[b]) >= Math.min(values[a], values[b]) * APART;
	const left = shuffle(
		opts.pool.filter((id) => values[id] > 0),
		opts.rng
	);
	const questions: Question<Sorting>[] = [];
	while (questions.length < opts.length) {
		// Take places off the pile in turn, passing over any too close to one already taken.
		const ids: string[] = [];
		for (const id of left) {
			if (ids.every((other) => far(id, other))) ids.push(id);
			if (ids.length === GROUP) break;
		}
		if (ids.length < GROUP) break;
		for (const id of ids) left.splice(left.indexOf(id), 1);
		const order = ids.slice().sort((a, b) => values[a] - values[b]);
		questions.push({
			kind: 'sort',
			target: order.join('>'),
			options: [],
			data: { layer: opts.layer, ids, order }
		});
	}
	return questions;
}

/** The places put in the wrong position, in the order the learner gave them. */
export function misplaced(order: readonly string[], given: readonly string[]): string[] {
	return given.filter((id, i) => order[i] !== id);
}
