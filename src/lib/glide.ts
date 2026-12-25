// The path the map takes from one view to another. A straight line between the two
// (pan and zoom each changing at a steady rate) looks wrong: the land rushes past when
// zoomed in and crawls when zoomed out. This is the path of van Wijk and Nuij ("Smooth
// and efficient zooming and panning", 2003), along which what is on screen moves at one
// steady speed: a long way is covered by pulling back, crossing, and coming in again.

/** A view of the map: its centre, and how much of the map it takes in across. */
export type View = readonly [x: number, y: number, width: number];

export type Glide = {
	/** How far the eye is carried. A zoom to √2 times the width, or its like, is about 0.25. */
	length: number;
	/** The view part way along: `t` is 0 at the start and 1 at the end. */
	at: (t: number) => View;
};

// How readily the path pulls back to cover ground. √2 is what people were found to like.
const RHO = Math.SQRT2;
const RHO2 = RHO * RHO;
const RHO4 = RHO2 * RHO2;

const cosh = (x: number) => (Math.exp(x) + Math.exp(-x)) / 2;
const sinh = (x: number) => (Math.exp(x) - Math.exp(-x)) / 2;
const tanh = (x: number) => sinh(x) / cosh(x);

export function glide(from: View, to: View): Glide {
	const [x0, y0, w0] = from;
	const [x1, y1, w1] = to;
	const dx = x1 - x0;
	const dy = y1 - y0;
	const d2 = dx * dx + dy * dy;

	// Nowhere to go but in or out: the width changes by the same share at every step.
	if (d2 < 1e-12 * w0 * w0) {
		const s = Math.log(w1 / w0) / RHO;
		return {
			length: (Math.abs(s) * RHO) / Math.SQRT2,
			at: (t) => [x0 + t * dx, y0 + t * dy, w0 * Math.exp(RHO * t * s)]
		};
	}

	const d1 = Math.sqrt(d2);
	const b0 = (w1 * w1 - w0 * w0 + RHO4 * d2) / (2 * w0 * RHO2 * d1);
	const b1 = (w1 * w1 - w0 * w0 - RHO4 * d2) / (2 * w1 * RHO2 * d1);
	const r0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0);
	const r1 = Math.log(Math.sqrt(b1 * b1 + 1) - b1);
	const s = (r1 - r0) / RHO;
	const coshR0 = cosh(r0);
	const sinhR0 = sinh(r0);
	return {
		length: (s * RHO) / Math.SQRT2,
		at: (t) => {
			const r = RHO * t * s + r0;
			const u = (w0 / (RHO2 * d1)) * (coshR0 * tanh(r) - sinhR0);
			return [x0 + u * dx, y0 + u * dy, (w0 * coshR0) / cosh(r)];
		}
	};
}
