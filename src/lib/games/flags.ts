// Flags: name the country a flag belongs to, or pick a country's flag from four.
import { hasFlag } from '#lib/data/codes.ts';
import type { Question } from '#lib/quiz.ts';
import { buildChoiceRound, type ChoiceOptions } from './choices.ts';

/** 'flag': a flag is shown, name its country. 'country': a country is named, pick its flag. */
export type FlagMode = 'flag' | 'country';

export function buildFlagRound(
	o: Omit<ChoiceOptions, 'kind' | 'choices' | 'has'> & { mode: FlagMode }
): Question[] {
	return buildChoiceRound({ ...o, kind: o.mode, choices: true, has: hasFlag });
}
