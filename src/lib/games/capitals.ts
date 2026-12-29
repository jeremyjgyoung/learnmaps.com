// Capitals: name a country's capital, name the country a capital belongs to, or pin the
// capital on the map. Pure functions only.
import { m } from '#lib/i18n/index.ts';
import type { Question } from '#lib/quiz.ts';
import { buildChoiceRound, type ChoiceOptions } from './choices.ts';

export type Mode = 'capital' | 'country' | 'pin';

/** A pin this close to the capital counts as right first time. */
export const NEAR_KM = 300;

export type CapitalOptions = Omit<ChoiceOptions, 'kind' | 'choices'> & { mode: Mode };

/** A round of capital questions; a pin question has no choices. */
export function buildCapitalRound(o: CapitalOptions): Question[] {
	return buildChoiceRound({ ...o, kind: o.mode, choices: o.mode !== 'pin' });
}

/** How far a pin is from the capital, in kilometres. `k` is kilometres to a map unit there. */
export function pinKm(pin: { x: number; y: number }, capital: { x: number; y: number; k: number }) {
	return Math.hypot(pin.x - capital.x, pin.y - capital.y) * capital.k;
}

/** "40 km", "1,250 km": near enough, as a distance is said. */
export function sayKm(km: number): string {
	const rounded = km < 100 ? Math.round(km / 5) * 5 : Math.round(km / 10) * 10;
	return m.quiz.capitals.km(rounded);
}
