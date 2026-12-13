// A round of questions about places, each with four choices that are places too: the
// Capitals and Flags games, and Review. Pure functions only.
import { pickDistractors, shuffle, type Question, type Rng } from '#lib/quiz.ts';

export type ChoiceOptions = {
	/** Places that can be asked about. */
	pool: readonly string[];
	/** What sort of question, as the page names it ('capital', 'flag' and so on). */
	kind: string;
	/** Whether the question has choices to pick from, or is answered some other way. */
	choices: boolean;
	length: number;
	rng: Rng;
	/** Every place that may appear as a wrong choice. */
	all: readonly string[];
	/** Whether a place has what the question asks about (a capital, a flag). */
	has: (id: string) => boolean;
	neighbours: (id: string) => readonly string[];
	/** The group wrong choices are drawn from first: the continent. */
	group: (id: string) => string;
};

/**
 * Each question targets a place, and its choices are places too, which the page writes
 * as their capitals, names or flags. Wrong choices come from next door first, then the
 * same continent, so that the answer is not given away by being the odd one out.
 */
export function buildChoiceRound(o: ChoiceOptions): Question[] {
	const pool = o.pool.filter(o.has);
	const all = o.all.filter(o.has);
	const targets = shuffle(pool, o.rng).slice(0, Math.max(1, o.length));
	return targets.map((target) => ({
		kind: o.kind,
		target,
		options: o.choices
			? shuffle(
					[
						target,
						...pickDistractors(target, {
							pool,
							all,
							type: 'name',
							length: 0,
							rng: o.rng,
							neighbours: o.neighbours,
							group: o.group
						})
					],
					o.rng
				)
			: []
	}));
}
