import { describe, expect, it } from 'vitest';
import { CONTINENTS } from '../data/countries';
import { LAYERS } from '../data/layers';
import { mulberry32 } from '../quiz';
import { buildFigureRound, type FigureOptions } from './figure';

const base = (over: Partial<FigureOptions> = {}): FigureOptions => ({
	figures: LAYERS,
	scopes: ['world', ...CONTINENTS.map((c) => c.id)],
	usable: () => true,
	length: 20,
	rng: mulberry32(5),
	kind: 'figure',
	...over
});

describe('which figure is this', () => {
	it('offers four different figures, the right one among them', () => {
		for (const q of buildFigureRound(base())) {
			expect(new Set(q.options).size).toBe(4);
			expect(q.options).toContain(q.target);
		}
	});

	it('prefers wrong answers from the same group as the right one', () => {
		const group = (id: string) => LAYERS.find((l) => l.id === id)!.group;
		for (const q of buildFigureRound(base())) {
			expect(q.options.every((id) => group(id) === group(q.target))).toBe(true);
		}
	});

	it('gives every figure a turn before any comes round again', () => {
		const round = buildFigureRound(base({ length: LAYERS.length }));
		expect(new Set(round.map((q) => q.target)).size).toBe(LAYERS.length);
	});

	it('never shows the same figure in the same view twice', () => {
		const seen = buildFigureRound(base({ length: 60 })).map((q) => `${q.target}@${q.data!.scope}`);
		expect(new Set(seen).size).toBe(seen.length);
	});

	it('only uses a view the figure can be shown in, and stops when they run out', () => {
		const round = buildFigureRound(base({ usable: (_, scope) => scope === 'africa' }));
		expect(round).toHaveLength(LAYERS.length);
		expect(round.every((q) => q.data!.scope === 'africa')).toBe(true);
	});

	it('is the same round every time for a seed', () => {
		expect(buildFigureRound(base())).toEqual(buildFigureRound(base()));
	});
});
