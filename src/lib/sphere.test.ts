import { describe, expect, it } from 'vitest';
import { distanceKm } from './geo';
import { carry, moveLand, stretch, type LonLat } from './sphere';

const spot = ([lon, lat]: LonLat) => ({ lon, lat });

describe('carrying a shape over the globe', () => {
	const greenland = { lon: -41, lat: 74 };
	const equator = { lon: 20, lat: 0 };

	it('takes the starting spot to where it is sent', () => {
		const [lon, lat] = carry(greenland, equator)([greenland.lon, greenland.lat]);
		expect(lon).toBeCloseTo(20);
		expect(lat).toBeCloseTo(0);
	});

	it('leaves everything where it is when sent nowhere', () => {
		const [lon, lat] = carry(greenland, greenland)([-30, 60]);
		expect(lon).toBeCloseTo(-30);
		expect(lat).toBeCloseTo(60);
	});

	it('keeps the distances between points: the shape keeps its true size', () => {
		const move = carry(greenland, equator);
		const a: LonLat = [-50, 70];
		const b: LonLat = [-25, 80];
		expect(distanceKm(spot(move(a)), spot(move(b)))).toBeCloseTo(distanceKm(spot(a), spot(b)), 6);
	});

	it('keeps north up when a shape moves straight south', () => {
		const move = carry({ lon: 10, lat: 60 }, { lon: 10, lat: 0 });
		const [lon, lat] = move([10, 70]);
		expect(lon).toBeCloseTo(10);
		expect(lat).toBeCloseTo(10);
	});

	it('moves every point of a country', () => {
		const land = { type: 'Polygon' as const, coordinates: [[[0, 0] as LonLat, [1, 0] as LonLat]] };
		const moved = moveLand(land, ([lon, lat]) => [lon + 5, lat]);
		expect(moved.coordinates).toEqual([
			[
				[5, 0],
				[6, 0]
			]
		]);
	});
});

describe('how much Mercator stretches land', () => {
	it('is true on the equator and four times too big at 60°', () => {
		expect(stretch(0)).toBe(1);
		expect(stretch(60)).toBeCloseTo(4);
		expect(stretch(-60)).toBeCloseTo(4);
	});
});
