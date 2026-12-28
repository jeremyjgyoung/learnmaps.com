import { describe, expect, it } from 'vitest';
import { COUNTRIES, COUNTRY } from './data/countries';
import packed from './data/generated/figures.json';
import { LAYER, LAYERS } from './data/layers';
import {
	endsOf,
	keyOf,
	middleOf,
	ordinal,
	ranked,
	rankOf,
	say,
	shadeBy,
	shadeOf,
	spreadOf,
	unpack,
	write
} from './figures';

const figures = unpack(packed);
const countries = COUNTRIES.filter((c) => c.kind === 'country');

describe('writing a figure', () => {
	it('says big numbers in words', () => {
		expect(say(4297449800000)).toBe('4.3 trillion');
		expect(say(1438069597)).toBe('1.44 billion');
		expect(say(55339007)).toBe('55.3 million');
		expect(say(1e6)).toBe('1 million');
		expect(say(999999)).toBe('999,999');
	});

	it('keeps a decimal place below ten', () => {
		expect(say(2.203)).toBe('2.2');
		expect(say(101.4)).toBe('101');
		expect(say(63.646, 1)).toBe('63.6');
		expect(say(0)).toBe('0');
	});

	it('uses a real minus sign', () => {
		expect(say(-18.24, 1)).toBe('−18.2');
	});

	it('adds the unit', () => {
		expect(write(LAYER['life-expectancy'], 63.646)).toBe('63.6 years');
		expect(write(LAYER.cities, 32.2)).toBe('32%');
		expect(write(LAYER.area, 588000)).toBe('588,000 km²');
		expect(write(LAYER.population, 501)).toBe('501');
	});

	it('counts in ordinals', () => {
		expect([1, 2, 3, 4, 11, 12, 13, 21, 102, 113].map(ordinal)).toEqual([
			'1st',
			'2nd',
			'3rd',
			'4th',
			'11th',
			'12th',
			'13th',
			'21st',
			'102nd',
			'113th'
		]);
	});
});

describe('shading the map', () => {
	it('puts a figure on a break in the darker shade', () => {
		const layer = LAYER['life-expectancy'];
		expect(shadeOf(layer, 54.5)).toBe(0);
		expect(shadeOf(layer, 61.99)).toBe(0);
		expect(shadeOf(layer, 62)).toBe(1);
		expect(shadeOf(layer, 86.4)).toBe(4);
	});

	it('labels the five shades', () => {
		expect(keyOf(LAYER['life-expectancy'])).toEqual([
			'Under 62',
			'62 to 68',
			'68 to 74',
			'74 to 80',
			'80 and over'
		]);
		expect(keyOf(LAYER.population)[1]).toBe('1 million to 10 million');
	});

	it('has breaks in rising order, each layer using every shade', () => {
		for (const layer of LAYERS) {
			expect(
				[...layer.breaks].sort((a, b) => a - b),
				layer.id
			).toEqual([...layer.breaks]);
			const used = new Set(Object.values(figures[layer.id].values).map((n) => shadeOf(layer, n)));
			expect(used.size, layer.id).toBe(5);
		}
	});
});

describe('ranking', () => {
	const values = { china: 3, india: 3, kenya: 2, greenland: 2.5, 'hong-kong': 1 };

	it('ranks a country among countries, ties sharing a place', () => {
		expect(rankOf(values, 'china')).toEqual({ place: 1, of: 3 });
		expect(rankOf(values, 'india')).toEqual({ place: 1, of: 3 });
		expect(rankOf(values, 'kenya')).toEqual({ place: 3, of: 3 });
	});

	it('ranks a territory among every place', () => {
		expect(rankOf(values, 'greenland')).toEqual({ place: 3, of: 5 });
		expect(rankOf(values, 'hong-kong')).toEqual({ place: 5, of: 5 });
	});

	it('has no rank without a figure', () => {
		expect(rankOf(values, 'france')).toBeNull();
	});

	it('lists the countries at each end, the extreme first, without territories', () => {
		expect(endsOf(values, 2)).toEqual({ most: ['china', 'india'], least: ['kenya', 'india'] });
	});
});

describe('the fetched figures', () => {
	it('has every layer, for places the app knows', () => {
		expect(Object.keys(figures).sort()).toEqual(LAYERS.map((l) => l.id).sort());
		expect(packed.ids).toEqual(COUNTRIES.map((c) => c.id));
		for (const layer of LAYERS) {
			for (const id of Object.keys(figures[layer.id].values)) expect(COUNTRY[id], id).toBeDefined();
		}
	});

	// What `pnpm data` found when the layers were chosen. A fall means a chart has changed.
	it.each([
		['population', 197],
		['density', 196],
		['cities', 197],
		['median-age', 197],
		['children', 197],
		['life-expectancy', 197],
		['area', 196],
		['farmland', 193],
		['forest', 195],
		['protected', 193],
		['temperature', 178],
		['rain', 178]
	])('%s covers at least %i countries', (layer, least) => {
		const have = countries.filter((c) => figures[layer].values[c.id] !== undefined);
		expect(have.length).toBeGreaterThanOrEqual(least);
	});

	it('keeps every figure inside the range its layer allows', () => {
		for (const layer of LAYERS) {
			for (const [id, n] of Object.entries(figures[layer.id].values)) {
				expect(n, `${layer.id} ${id}`).toBeGreaterThanOrEqual(layer.range[0]);
				expect(n, `${layer.id} ${id}`).toBeLessThanOrEqual(layer.range[1]);
			}
		}
	});

	it('knows the places learners would check first', () => {
		expect(endsOf(figures.population.values, 2).most).toEqual(['india', 'china']);
		expect(endsOf(figures.area.values, 2).most).toEqual(['russia', 'canada']);
		expect(endsOf(figures.area.values, 1).least).toEqual(['monaco']);
		// Greenland is measured with its ice, not as the ice-free strip the World Bank counts.
		expect(figures.area.values.greenland).toBeGreaterThan(2e6);
	});
});

describe('the Atlas list', () => {
	const values = { france: 5, germany: 9, italy: 5, spain: 1 };

	it('puts the places in order, highest first, and leaves out those with no figure', () => {
		expect(ranked(values, ['spain', 'kosovo', 'germany', 'france'])).toEqual([
			{ id: 'germany', value: 9, place: 1 },
			{ id: 'france', value: 5, place: 2 },
			{ id: 'spain', value: 1, place: 3 }
		]);
	});

	it('gives equal figures the same place', () => {
		expect(ranked(values, Object.keys(values)).map((r) => r.place)).toEqual([1, 2, 2, 4]);
	});

	it('agrees with the rank on the country card', () => {
		const { values } = figures.population;
		const rows = ranked(
			values,
			countries.map((c) => c.id)
		);
		for (const id of ['india', 'tanzania', 'monaco']) {
			expect(rows.find((r) => r.id === id)?.place, id).toBe(rankOf(values, id)?.place);
		}
	});

	it('finds the middle figure', () => {
		expect(middleOf([3, 1, 2])).toBe(2);
		expect(middleOf([4, 1, 2, 3])).toBe(2.5);
		expect(middleOf([])).toBeNull();
	});

	it('counts the figures in each shade', () => {
		const layer = LAYER['life-expectancy'];
		expect(spreadOf(layer, [50, 61.9, 62, 70, 80, 85])).toEqual([2, 1, 1, 0, 2]);
		const all = Object.values(figures[layer.id].values);
		expect(spreadOf(layer, all).reduce((a, b) => a + b)).toBe(all.length);
	});

	it('shades the map by a layer', () => {
		const shade = shadeBy(LAYER.population, figures.population);
		expect(shade.key).toHaveLength(5);
		expect(shade.shadeOf('india')).toBe(4);
		expect(shade.shadeOf('monaco')).toBe(0);
		expect(shade.shadeOf('nowhere')).toBeNull();
		expect(shade.textOf('nowhere')).toBeNull();
		expect(shade.textOf('india')).toMatch(/billion$/);
	});
});
