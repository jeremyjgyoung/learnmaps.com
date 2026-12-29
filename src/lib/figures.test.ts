import { describe, expect, it } from 'vitest';
import { COUNTRIES, COUNTRY } from './data/countries';
import packed from './data/generated/figures.json';
import { LAYER, LAYERS } from './data/layers';
import { STATE_LAYER } from './data/state-layers';
import {
	endsOf,
	keyOf,
	labelYears,
	middleOf,
	oddYear,
	ordinal,
	ranked,
	rankOf,
	say,
	sayAll,
	sayCardYears,
	sayHolders,
	sayMiddle,
	sayMissing,
	sayNoCrop,
	sayRank,
	sayYears,
	shadeBy,
	shadeOf,
	spanOf,
	spreadOf,
	unpack,
	write,
	writeBare,
	writeIn,
	writeTotal,
	yearsOf
} from './figures';

const figures = unpack(packed);
const countries = COUNTRIES.filter((c) => c.kind === 'country');

describe('writing a figure', () => {
	it('says big numbers in words', () => {
		expect(say(4297449800000)).toBe('4.3 trillion');
		expect(say(1438069597)).toBe('1.44 billion');
		expect(say(55339007)).toBe('55.3 million');
		expect(say(1e6)).toBe('1 million');
		expect(say(999999)).toBe('1 million');
		expect(say(999_500_000)).toBe('1 billion');
	});

	it('keeps three significant figures from a thousand up', () => {
		expect(say(53993)).toBe('54,000');
		expect(say(579734)).toBe('580,000');
		expect(say(172120)).toBe('172,000');
		expect(say(1234.5, 1)).toBe('1,230');
		expect(say(999)).toBe('999');
		expect(say(-1234)).toBe('−1,230');
	});

	it('writes every digit of a number that is exact', () => {
		expect(sayAll(4421)).toBe('4,421');
		expect(write(STATE_LAYER['highest-point'], 4421)).toBe('4,421 m');
		// The limit of a shade is exact too.
		expect(keyOf({ ...LAYER.area, breaks: [1234, 5e4, 5e5, 2e6] })[0]).toBe('Under 1,234');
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
		expect(write(LAYER.income, 53993)).toBe('$54,000');
		expect(writeTotal(LAYER.population, 8.09e9)).toBe('8.09 billion people');
		expect(writeTotal(LAYER.area, 1.35e8)).toBe('135 million km²');
	});

	it('writes "under" for the lowest figure the source gives', () => {
		expect(write(LAYER.hunger, 2.5)).toBe('under 2.5%');
		expect(writeBare(LAYER.hunger, 2.5)).toBe('under 2.5');
		expect(write(LAYER.hunger, 2.6)).toBe('2.6%');
		// Every place at that figure has the same rank.
		const { values } = figures.hunger;
		const level = Object.keys(values).filter((id) => values[id] === LAYER.hunger.floor);
		expect(level.length).toBeGreaterThan(1);
		const rows = ranked(values, level);
		expect(new Set(rows.map((r) => r.place)).size).toBe(1);
	});

	it('adds the year only when it needs to be said', () => {
		expect(writeIn(LAYER.farming, 0.4, 2011)).toBe('0.4% in 2011');
		expect(writeIn(LAYER.farming, 0.4, null)).toBe('0.4%');
		const span = { from: 2023, to: 2025 };
		expect(oddYear(2011, span)).toBe(2011);
		expect(oddYear(2024, span)).toBeNull();
		expect(oddYear(null, span)).toBeNull();
		expect(oddYear(2024, null)).toBe(2024);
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
		expect(rankOf(values, 'china')).toEqual({ place: 1, of: 3, joint: true });
		expect(rankOf(values, 'india')).toEqual({ place: 1, of: 3, joint: true });
		expect(rankOf(values, 'kenya')).toEqual({ place: 3, of: 3, joint: false });
	});

	it('ranks a territory among every place', () => {
		expect(rankOf(values, 'greenland')).toEqual({ place: 3, of: 5, joint: false });
		expect(rankOf(values, 'hong-kong')).toEqual({ place: 5, of: 5, joint: false });
	});

	it('says a rank, and that it is shared', () => {
		expect(sayRank({ place: 26, of: 197 }, false)).toBe('26th of 197');
		expect(sayRank({ place: 1, of: 194 }, true)).toBe('joint 1st of 194');
		expect(sayRank({ place: 3, of: 236 }, false, 'places')).toBe('3rd of 236 places');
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

describe('the years of the figures', () => {
	const of = (year: number | null, years: Record<string, number>, count = 10) => ({
		year,
		years,
		values: Object.fromEntries(Array.from({ length: count }, (_, i) => [`p${i}`, i]))
	});

	it('gives the one year when all the figures are for it', () => {
		const years = yearsOf(of(2023, {}))!;
		expect(years).toEqual({ from: 2023, to: 2023, most: 2023 });
		expect(sayYears(years)).toBe('The figures are for 2023.');
		expect(labelYears(years)).toBe('2023');
	});

	it('gives the real range, and the year that most are from or later than', () => {
		// Ten places: one for 2010, two for 2021, three for 2023 (the layer's own), four for 2025.
		const years = yearsOf(
			of(2023, { p0: 2010, p1: 2021, p2: 2021, p3: 2025, p4: 2025, p5: 2025, p6: 2025 })
		)!;
		expect(years).toEqual({ from: 2010, to: 2025, most: 2023 });
		expect(sayYears(years)).toBe('The figures are for 2010 to 2025. Most are from 2023 or later.');
		expect(labelYears(years)).toBe('2010–2025');
		expect(sayYears(yearsOf(of(2024, { p0: 2023 }))!)).toBe(
			'The figures are for 2023 to 2024. Most are for 2024.'
		);
		// When most of the figures are for the earliest year, the range is all there is to say.
		expect(sayYears(yearsOf(of(2020, { p0: 2024 }))!)).toBe('The figures are for 2020 to 2024.');
	});

	it('has no years for a figure that is not for a year', () => {
		expect(yearsOf(of(null, {}))).toBeNull();
		expect(yearsOf(figures.area)).toBeNull();
	});

	it('does not say one year for the figures that come from surveys', () => {
		// Extreme poverty is for 2023 in the data's own words, but most of it is older.
		const years = yearsOf(figures.poverty)!;
		expect(years.from).toBeLessThan(figures.poverty.year!);
		expect(years.to).toBeGreaterThan(figures.poverty.year!);
		expect(sayYears(years)).toMatch(
			/^The figures are for \d{4} to \d{4}\. Most are from \d{4} or later\.$/
		);
	});

	it('gives the years that most figures on a card are for', () => {
		const span = spanOf({ a: of(2023, {}), b: of(null, {}), c: of(2025, { p0: 2011 }) })!;
		expect(span).toEqual({ from: 2023, to: 2025 });
		expect(sayCardYears(span)).toBe(
			'Most figures are for 2023 to 2025. A figure for another year shows its year.'
		);
		expect(sayCardYears({ from: 2024, to: 2024 })).toBe(
			'Most figures are for 2024. A figure for another year shows its year.'
		);
		expect(spanOf({ b: of(null, {}) })).toBeNull();
	});
});

describe('a crop', () => {
	it('gives no figure to a place the source lists with a harvest of 0', () => {
		const layers = {
			rice: { year: 2024, values: [5, 0, null], years: { b: 2023 } },
			fish: { year: 2024, values: [5, 0, null], years: {} }
		};
		const got = unpack({ fetched: '2026-01-01', ids: ['a', 'b', 'c'], layers });
		expect(got.rice.values).toEqual({ a: 5 });
		expect(got.rice.years).toEqual({});
		// A catch of 0 is a figure: every place could have fish.
		expect(got.fish.values).toEqual({ a: 5, b: 0 });
	});

	it('lists no place with a harvest of 0', () => {
		for (const layer of LAYERS.filter((l) => l.sparse)) {
			expect(
				Object.values(figures[layer.id].values).every((n) => n > 0),
				layer.id
			).toBe(true);
		}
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

	it('says that half are above the middle figure only when that is true', () => {
		const layer = LAYER.electricity;
		expect(sayMiddle(layer, [20, 50, 70, 90])).toBe(
			'The middle figure is 60%. Half are above it and half are below it.'
		);
		expect(sayMiddle(layer, [40, 100, 100, 100, 100])).toBe('The middle figure is 100%.');
		expect(sayMiddle(layer, [])).toBeNull();
		// As the fetched figures are: more than half the countries are at 100%.
		const all = countries.flatMap((c) => figures.electricity.values[c.id] ?? []);
		expect(sayMiddle(layer, all)).toBe('The middle figure is 100%.');
	});

	it('says who has half of the total of the places listed, and the total', () => {
		const name = (id: string) => id.toUpperCase();
		expect(sayHolders(LAYER.population, { a: 60, b: 30, c: 10 }, name)).toBe(
			'A alone has more than half of the total. All places listed together have 100 people.'
		);
		expect(sayHolders(LAYER.population, { a: 30, b: 20, c: 50 }, name)).toBe(
			'C alone has half of the total. All places listed together have 100 people.'
		);
		expect(sayHolders(LAYER.area, { a: 40, b: 35, c: 25 }, name)).toBe(
			'A and B together have more than half of the total. All places listed together have 100 km².'
		);
		const many = Object.fromEntries(Array.from({ length: 20 }, (_, i) => [`p${i}`, 5]));
		expect(sayHolders(LAYER.area, many, name)).toBe(
			'The 10 biggest together have half of the total. All places listed together have 100 km².'
		);
		expect(sayHolders(LAYER.coffee, { a: 7 }, name)).toBe(
			'A is the only place listed. It has 7 tonnes.'
		);
		expect(sayHolders(LAYER.coffee, {}, name)).toBeNull();
	});

	it('says which places have no figure, and how many do not grow a crop', () => {
		expect(sayMissing([])).toBeNull();
		expect(sayMissing(['Kosovo'])).toBe('Kosovo has no figure.');
		expect(sayMissing(['Kosovo', 'Taiwan', 'Monaco'])).toBe(
			'Kosovo, Taiwan and Monaco have no figure.'
		);
		expect(sayNoCrop(0, 'countries')).toBeNull();
		expect(sayNoCrop(1, 'countries')).toBe(
			'The other country has no recorded production. The map does not shade it.'
		);
		expect(sayNoCrop(118, 'countries')).toBe(
			'The other 118 countries have no recorded production. The map does not shade them.'
		);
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
