// Land and water: find a river, lake, mountain range, desert, sea or ocean on the map,
// or name the one lit up from four. Pure functions only.
import { FEATURE, PHYSICAL, type PhysicalKind } from '#lib/data/physical.ts';
import type { Question, Rng } from '#lib/quiz.ts';
import { buildChoiceRound } from './choices.ts';

export type PhysicalMode = 'find' | 'name';

/** Which features a round asks about: one kind or all, everywhere or one continent. */
export type PhysicalPick = { kind: PhysicalKind | 'all'; region: string };

/**
 * The features that match. A continent leaves out the oceans, which belong to none of
 * them.
 */
export function physicalPool({ kind, region }: PhysicalPick): string[] {
	return PHYSICAL.filter(
		(p) => (kind === 'all' || p.kind === kind) && (region === 'world' || p.region === region)
	).map((p) => p.id);
}

export type PhysicalOptions = PhysicalPick & {
	mode: PhysicalMode;
	length: number;
	rng: Rng;
	/** Ask only about these, when not the whole pool: the ones missed last round. */
	only?: readonly string[];
};

/**
 * Each question targets a feature. Naming it offers four names of the same kind, from
 * the same continent first, so a river is never told apart by being the only river.
 */
export function buildPhysicalRound(o: PhysicalOptions): Question[] {
	const kindOf = (id: string) => FEATURE[id].kind;
	return buildChoiceRound({
		pool: o.only ?? physicalPool(o),
		kind: o.mode,
		choices: o.mode === 'name',
		length: o.length,
		rng: o.rng,
		all: PHYSICAL.map((p) => p.id),
		has: () => true,
		neighbours: (id) =>
			PHYSICAL.filter((p) => p.kind === kindOf(id) && p.region === FEATURE[id].region).map(
				(p) => p.id
			),
		group: kindOf
	});
}
