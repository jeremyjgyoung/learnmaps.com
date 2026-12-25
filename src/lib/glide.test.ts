import { describe, expect, it } from 'vitest';
import { glide, type View } from './glide';

const world: View = [500, 250, 1000];
const africa: View = [540, 290, 300];
const america: View = [240, 290, 300];

function near(got: View, want: View) {
	got.forEach((n, i) => expect(n).toBeCloseTo(want[i], 6));
}

describe('gliding from one view of the map to another', () => {
	it('starts where it is and ends where it is going', () => {
		for (const [from, to] of [
			[world, africa],
			[africa, world],
			[africa, america]
		]) {
			const path = glide(from, to);
			near(path.at(0), from);
			near(path.at(1), to);
		}
	});

	it('zooms by the same share at every step when there is nowhere to pan', () => {
		const path = glide([0, 0, 800], [0, 0, 200]);
		near(path.at(0.5), [0, 0, 400]);
		expect(path.length).toBeGreaterThan(0);
	});

	it('pulls back to cross a long way, and comes in again', () => {
		const half = glide(africa, america).at(0.5);
		expect(half[0]).toBeCloseTo(390, 6);
		expect(half[2]).toBeGreaterThan(300);
	});

	it('never takes in more than it needs to on the way in to a place', () => {
		const path = glide(world, africa);
		for (let t = 0; t <= 1; t += 0.1) expect(path.at(t)[2]).toBeLessThanOrEqual(1000 + 1e-6);
	});

	it('is longer the further there is to go', () => {
		expect(glide(africa, africa).length).toBe(0);
		expect(glide(africa, america).length).toBeGreaterThan(glide(africa, [500, 290, 300]).length);
		expect(glide(world, africa).length).toBeCloseTo(glide(africa, world).length, 6);
	});
});
