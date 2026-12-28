import { describe, expect, it } from 'vitest';
import { compass, directionOnMap, distanceKm, nameInSentence, POINTS } from './geo';

const london = { lat: 51.5, lon: -0.1 };
const paris = { lat: 48.9, lon: 2.3 };
const tokyo = { lat: 35.7, lon: 139.7 };

describe('a name in a sentence', () => {
	it('takes "the" where the name needs it', () => {
		expect(nameInSentence('netherlands')).toBe('the Netherlands');
		expect(nameInSentence('united-states')).toBe('the United States');
		expect(nameInSentence('japan')).toBe('Japan');
	});
});

describe('distance over the ground', () => {
	it('measures between two cities', () => {
		expect(distanceKm(london, paris)).toBeGreaterThan(330);
		expect(distanceKm(london, paris)).toBeLessThan(350);
		expect(Math.round(distanceKm(london, tokyo) / 100)).toBe(96);
	});

	it('is the same both ways, and nothing from a spot to itself', () => {
		expect(distanceKm(tokyo, london)).toBeCloseTo(distanceKm(london, tokyo));
		expect(distanceKm(paris, paris)).toBe(0);
	});
});

describe('which way to go', () => {
	const at = (id: string) => POINTS[id];

	it('points across the map as drawn: up is north and right is east', () => {
		expect(compass(directionOnMap({ x: 0, y: 10 }, { x: 0, y: 0 })).name).toBe('north');
		expect(compass(directionOnMap({ x: 0, y: 0 }, { x: 10, y: 0 })).name).toBe('east');
		expect(compass(directionOnMap(at('united-kingdom'), at('italy'))).name).toBe('south-east');
		expect(compass(directionOnMap(at('italy'), at('united-kingdom'))).name).toBe('north-west');
	});

	it('goes the way the map shows, not the short way round the world', () => {
		expect(compass(directionOnMap(at('japan'), at('chile'))).name).toBe('south-west');
		// Samoa is drawn past the right-hand edge, with the rest of Oceania.
		expect(compass(directionOnMap(at('new-zealand'), at('samoa'))).name).toBe('north-east');
	});

	it('names the eight points with an arrow each', () => {
		expect(compass(0)).toEqual({ name: 'north', arrow: '↑' });
		expect(compass(359).name).toBe('north');
		expect(compass(-90).name).toBe('west');
		expect(compass(202).name).toBe('south');
		expect(compass(225).arrow).toBe('↙');
	});
});
