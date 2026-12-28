// Rings of points, as an outline is drawn from: thinning them out and writing them as
// an SVG path. Shared by the build scripts that draw a place on its own.

export type Ring = [number, number][];

/** Douglas–Peucker: drop points that lie within `tolerance` of the line through their neighbours. */
export function simplify(ring: Ring, tolerance: number): Ring {
	if (ring.length < 4) return ring;
	// A ring has no ends, so cut it at the point farthest from the start and do each half.
	let far = 0;
	let farthest = 0;
	ring.forEach(([x, y], i) => {
		const d = Math.hypot(x - ring[0][0], y - ring[0][1]);
		if (d > farthest) [far, farthest] = [i, d];
	});
	const keep = new Uint8Array(ring.length + 1);
	const closed = [...ring, ring[0]];
	keep[0] = keep[far] = keep[ring.length] = 1;
	const todo: [number, number][] = [
		[0, far],
		[far, ring.length]
	];
	while (todo.length) {
		const [a, b] = todo.pop()!;
		const [ax, ay] = closed[a];
		const [bx, by] = closed[b];
		const length = Math.hypot(bx - ax, by - ay) || 1;
		let worst = -1;
		let distance = tolerance;
		for (let i = a + 1; i < b; i++) {
			const d =
				Math.abs((bx - ax) * (ay - closed[i][1]) - (ax - closed[i][0]) * (by - ay)) / length;
			if (d > distance) [worst, distance] = [i, d];
		}
		if (worst > 0) {
			keep[worst] = 1;
			todo.push([a, worst], [worst, b]);
		}
	}
	return ring.filter((_, i) => keep[i]);
}

export function ringArea(ring: Ring): number {
	let sum = 0;
	for (let i = 0; i < ring.length; i++) {
		const [x0, y0] = ring[i];
		const [x1, y1] = ring[(i + 1) % ring.length];
		sum += x0 * y1 - x1 * y0;
	}
	return sum / 2;
}

/**
 * Rings as one SVG path in whole numbers, each thinned to `tolerance` and written as
 * steps from its first point. A ring too small to have a shape is drawn as a dot.
 */
export function ringsToPath(rings: readonly Ring[], tolerance: number): string {
	return rings
		.map((ring) => {
			const points = simplify(ring, tolerance)
				.map(([x, y]) => [Math.round(x), Math.round(y)])
				.filter(([x, y], i, all) => i === 0 || x !== all[i - 1][0] || y !== all[i - 1][1]);
			if (points.length > 1 && String(points[0]) === String(points[points.length - 1]))
				points.pop();
			if (points.length < 3) {
				const [x, y] = points[0];
				return `M${x},${y - 1}l1 1-1 1-1-1z`;
			}
			const steps = points.slice(1).flatMap(([x, y], i) => [x - points[i][0], y - points[i][1]]);
			return `M${points[0].join(',')}l${steps.join(' ').replaceAll(' -', '-')}z`;
		})
		.join('');
}
