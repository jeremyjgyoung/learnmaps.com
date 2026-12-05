// Which figure is this? The map shows a figure without saying which, and the learner
// picks it from four. The Resized game asks the same of a map redrawn by a total.
// Pure rules; the pages are routes/play/which-figure and routes/play/resized.
import { shuffle, type Question, type Rng } from '../quiz.ts';

/** What a question shows: the part of the world the map is zoomed to. */
export type Shown = { scope: string };

export type FigureOptions = {
	/** The figures that can be the answer, each with the group it belongs to. */
	figures: readonly { id: string; group: string }[];
	/** 'world' and the continents: the views a question can use. */
	scopes: readonly string[];
	/** Whether a figure covers enough of a view to be recognised there. */
	usable: (figure: string, scope: string) => boolean;
	length: number;
	rng: Rng;
	kind: string;
};

/** Three wrong figures, from the same group first so the choice is not obvious. */
function others(target: string, opts: FigureOptions): string[] {
	const group = opts.figures.find((f) => f.id === target)?.group;
	const same = shuffle(
		opts.figures.filter((f) => f.group === group),
		opts.rng
	);
	const rest = shuffle(opts.figures, opts.rng);
	const picked: string[] = [];
	for (const { id } of [...same, ...rest]) {
		if (id !== target && !picked.includes(id)) picked.push(id);
		if (picked.length === 3) break;
	}
	return picked;
}

export function buildFigureRound(opts: FigureOptions): Question<Shown>[] {
	// Every figure in every view it can be shown in, then dealt so that the same figure
	// does not come up twice until the others have had a turn.
	const views: Record<string, string[]> = {};
	for (const { id } of opts.figures) {
		views[id] = shuffle(
			opts.scopes.filter((scope) => opts.usable(id, scope)),
			opts.rng
		);
	}
	const questions: Question<Shown>[] = [];
	while (questions.length < opts.length) {
		const turn = shuffle(
			opts.figures.filter((f) => views[f.id].length),
			opts.rng
		);
		if (!turn.length) break;
		for (const { id } of turn) {
			if (questions.length === opts.length) break;
			const scope = views[id].pop()!;
			const options = shuffle([id, ...others(id, opts)], opts.rng);
			questions.push({ kind: opts.kind, target: id, options, data: { scope } });
		}
	}
	return questions;
}
