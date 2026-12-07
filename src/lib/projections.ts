// The map projections the Atlas's Projections tool switches between, and the sums that
// let one melt into the next. Pure functions only; d3-geo supplies the projections.

/** A projection's own sum: longitude and latitude in radians to a point on the plane. */
export type Raw = (lambda: number, phi: number) => [number, number];

export type ProjectionId = 'mercator' | 'equal-earth' | 'natural-earth' | 'globe';

export type Projection = {
	id: ProjectionId;
	name: string;
	/** A few words for the button. */
	short: string;
	keeps: string;
	stretches: string;
};

export const PROJECTIONS: readonly Projection[] = [
	{
		id: 'mercator',
		name: 'Mercator',
		short: 'For steering a ship',
		keeps:
			'Angles, so small places keep their shapes and a course steered on one compass bearing is a straight line.',
		stretches:
			'Land far from the equator, more and more towards the poles, which it cannot show at all. Greenland looks as big as Africa, which is fourteen times bigger.'
	},
	{
		id: 'equal-earth',
		name: 'Equal Earth',
		short: 'Every area true',
		keeps: 'The area of every place, so sizes can be compared fairly anywhere on the map.',
		stretches: 'Shapes, which are squashed and slanted towards the edges.'
	},
	{
		id: 'natural-earth',
		name: 'Natural Earth',
		short: 'The map in this app',
		keeps:
			'Nothing exactly. It bends everything a little so that the world looks about right as a whole.',
		stretches: 'Areas and shapes alike, but neither by much except near the poles.'
	},
	{
		id: 'globe',
		name: 'Globe',
		short: 'No stretching at all',
		keeps: 'Everything: areas, shapes, distances and directions, as on a real globe.',
		stretches:
			'Nothing, but it shows only half the world at once, and the edges are seen side on. Drag it to turn it.'
	}
];

export const PROJECTION = Object.fromEntries(PROJECTIONS.map((p) => [p.id, p])) as Record<
	ProjectionId,
	Projection
>;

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
