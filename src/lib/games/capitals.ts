// Capitals: name a country's capital, name the country a capital belongs to, or pin the
// capital on the map. Pure functions only.
import { pickDistractors, shuffle, type Question, type Rng } from '#lib/quiz.ts';

export type Mode = 'capital' | 'country' | 'pin';

/** A pin this close to the capital counts as right first time. */
export const NEAR_KM = 300;

export type CapitalOptions = {
	/** Places that can be asked about. */
	pool: readonly string[];
	mode: Mode;
	length: number;
	rng: Rng;
	/** Every place that may appear as a wrong choice. */
	all: readonly string[];
	/** Whether a place has a capital to ask about. */
	has: (id: string) => boolean;
	neighbours: (id: string) => readonly string[];
	/** The group wrong choices are drawn from first: the continent. */
	group: (id: string) => string;
};

/**
 * A round of capital questions. Each targets a place; a choice question's options are
 * places too, written as their capitals or their names as the mode asks. Wrong choices
 * come from next door first, then the same continent, so they are not given away.
 */
export function buildCapitalRound(o: CapitalOptions): Question[] {
	const pool = o.pool.filter(o.has);
	const all = o.all.filter(o.has);
	const targets = shuffle(pool, o.rng).slice(0, Math.max(1, o.length));
	return targets.map((target) => ({
		kind: o.mode,
		target,
		options:
			o.mode === 'pin'
				? []
				: shuffle(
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
	}));
}

/** How far a pin is from the capital, in kilometres. `k` is kilometres to a map unit there. */
export function pinKm(pin: { x: number; y: number }, capital: { x: number; y: number; k: number }) {
	return Math.hypot(pin.x - capital.x, pin.y - capital.y) * capital.k;
}

/** "40 km", "1,250 km": near enough, as a distance is said. */
export function sayKm(km: number): string {
	const rounded = km < 100 ? Math.round(km / 5) * 5 : Math.round(km / 10) * 10;
	return `${rounded.toLocaleString('en-GB')} km`;
}
