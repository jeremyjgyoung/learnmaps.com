// The map projections the Atlas's Projections tool switches between, and the sums that
// let one melt into the next. Pure functions only; d3-geo supplies the projections.

/** A projection's own sum: longitude and latitude in radians to a point on the plane. */
export type Raw = (lambda: number, phi: number) => [number, number];

export type ProjectionId = 'mercator' | 'equal-earth' | 'natural-earth' | 'globe';

/**
 * The projections, in the order of their buttons. Each one's name and what it keeps and
 * stretches are in the messages (`m.atlas.projections.kinds`), by its id.
 */
export const PROJECTIONS: readonly ProjectionId[] = [
	'mercator',
	'equal-earth',
	'natural-earth',
	'globe'
];

/** A projection part way between two others: `t` is 0 for the first and 1 for the second. */
export function blend(a: Raw, b: Raw, t: number): Raw {
	if (t <= 0) return a;
	if (t >= 1) return b;
	return (lambda, phi) => {
		const [ax, ay] = a(lambda, phi);
		const [bx, by] = b(lambda, phi);
		return [ax + (bx - ax) * t, ay + (by - ay) * t];
	};
}

/**
 * A projection that cannot show the poles, kept between latitudes `south` and `north`
 * (in degrees), so that land nearer the poles is drawn on the edge instead of without end.
 */
export function clamp(raw: Raw, north: number, south = -north): Raw {
	const top = (north * Math.PI) / 180;
	const bottom = (south * Math.PI) / 180;
	return (lambda, phi) => raw(lambda, Math.max(bottom, Math.min(top, phi)));
}

/** Slow at both ends and quick in the middle, for a move that settles gently. */
export function ease(t: number): number {
	return t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
}
