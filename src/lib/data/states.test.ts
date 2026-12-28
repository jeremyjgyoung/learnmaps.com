import { describe, expect, it } from 'vitest';
import { COUNTRY } from './countries';
import capitals from './generated/lands/usa/capitals.json';
import outlines from './generated/lands/usa/outlines.json';
import shapes from './generated/lands/usa/shapes.json';
import usa from './generated/lands/usa/meta.json';
import {
	STATE,
	STATES,
	stateId,
	statePool,
	statesByRegion,
	US_REGIONS,
	US_SCOPES,
	USA,
	usScopeName
} from './states';

const points = usa.points as Record<string, { x: number; y: number; a: number; nb: string[] }>;

describe('the 50 states', () => {
	it('lists 50, each with its own id, name, code and capital', () => {
		expect(STATES).toHaveLength(50);
		for (const key of ['id', 'name', 'code', 'capital'] as const) {
			expect(new Set(STATES.map((s) => s[key])).size, key).toBe(50);
		}
		for (const s of STATES) expect(s.code, s.name).toMatch(/^[A-Z]{2}$/);
	});

	it('names the biggest city and the highest point of each', () => {
		for (const s of STATES) {
			expect(s.city, s.name).toBeTruthy();
			expect(s.peak, s.name).toBeTruthy();
			expect(s.height, s.name).toBeGreaterThan(100);
		}
		// The capital is the biggest city in 17 states.
		expect(STATES.filter((s) => s.city === s.capital)).toHaveLength(17);
		expect(STATE['us-california']).toMatchObject({ city: 'Los Angeles', peak: 'Mount Whitney' });
	});

	it('never shares an id with a country', () => {
		expect(STATES.filter((s) => COUNTRY[s.id])).toEqual([]);
		expect(stateId('Georgia')).toBe('us-georgia');
		expect(stateId('New York')).toBe('us-new-york');
	});

	it('puts the states in the order they joined, with no year out of turn', () => {
		const joined = [...STATES].sort((a, b) => a.order - b.order);
		expect(joined.map((s) => s.order)).toEqual(Array.from({ length: 50 }, (_, i) => i + 1));
		expect(joined[0].name).toBe('Delaware');
		expect(joined[49].name).toBe('Hawaii');
		for (let i = 1; i < joined.length; i++) {
			expect(joined[i].joined, joined[i].name).toBeGreaterThanOrEqual(joined[i - 1].joined);
		}
	});

	it('sorts every state into one of the four regions', () => {
		const sizes = statesByRegion().map((r) => [r.name, r.states.length]);
		expect(sizes).toEqual([
			['Northeast', 9],
			['Midwest', 12],
			['South', 16],
			['West', 13]
		]);
		expect(statePool(USA)).toHaveLength(50);
		expect(usScopeName(USA)).toBe('All 50 states');
		expect(usScopeName('us-west')).toBe('West');
		expect(US_SCOPES.map((s) => s.id)).toEqual([USA, ...US_REGIONS.map((r) => r.id)]);
	});
});

describe('the map of the United States', () => {
	it('draws every state, with a place for its name, its capital and an outline', () => {
		for (const s of STATES) {
			expect(shapes, s.name).toHaveProperty(s.id);
			expect(points, s.name).toHaveProperty(s.id);
			expect(outlines.paths, s.name).toHaveProperty(s.id);
			expect((capitals as Record<string, { name: string }>)[s.id]?.name, s.name).toBe(s.capital);
		}
	});

	it('accounts for every shape on the map', () => {
		const unknown = Object.keys(shapes).filter((id) => !STATE[id] && !usa.extras.includes(id));
		expect(unknown).toEqual([]);
		expect(usa.extras).toEqual(['us-district-of-columbia']);
	});

	it('keeps every capital on the map and inside its state’s frame', () => {
		for (const [id, c] of Object.entries(capitals)) {
			expect(c.x, id).toBeGreaterThan(0);
			expect(c.x, id).toBeLessThan(usa.width);
			expect(c.y, id).toBeGreaterThan(0);
			expect(c.y, id).toBeLessThan(usa.height);
			// A capital is never further from its state's middle than the state is wide.
			const at = points[id];
			expect(Math.hypot(c.x - at.x, c.y - at.y), id).toBeLessThan(2.5 * Math.sqrt(at.a));
		}
	});

	it('has a view of the whole country and of each region', () => {
		expect(Object.keys(usa.views).sort()).toEqual([USA, ...US_REGIONS.map((r) => r.id)].sort());
		expect(usa.views[USA]).toEqual([0, 0, usa.width, usa.height]);
	});

	it('makes neighbours of states both ways round', () => {
		for (const [id, p] of Object.entries(points)) {
			for (const nb of p.nb) expect(points[nb].nb, `${nb} and ${id}`).toContain(id);
		}
	});

	it('knows which states touch', () => {
		const names = (id: string) =>
			points[id].nb.filter((nb) => STATE[nb]).map((nb) => STATE[nb].name);
		expect(names('us-alaska')).toEqual([]);
		expect(names('us-hawaii')).toEqual([]);
		expect(names('us-maine')).toEqual(['New Hampshire']);
		// The four states that meet at one corner touch only along their sides.
		expect(names('us-utah')).toEqual(['Arizona', 'Colorado', 'Idaho', 'Nevada', 'Wyoming']);
		expect(names('us-tennessee')).toHaveLength(8);
		expect(names('us-missouri')).toHaveLength(8);
	});
});
