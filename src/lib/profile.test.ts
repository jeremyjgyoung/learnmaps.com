import { describe, expect, it } from 'vitest';
import { COUNTRIES, type Country } from './data/countries';
import packed from './data/generated/figures.json';
import { LAYERS, type Layer } from './data/layers';
import { ordinal, unpack, type Figures } from './figures';
import { buildWorld, percentileOf, PEERS, sayAmong, sayStandout, versus } from './profile';

const layer = (id: string, extra: Partial<Layer> = {}): Layer => ({
	id,
	group: 'people',
	name: id,
	unit: '',
	suffix: '',
	about: '',
	most: '',
	least: '',
	digits: 0,
	breaks: [10, 20, 30, 40],
	chart: '',
	cite: '',
	processing: 'some',
	sources: [],
	range: [0, 100],
	question: '',
	...extra
});

const place = (id: string, extra: Partial<Country> = {}): Country => ({
	id,
	name: id,
	capital: 'Capital',
	continent: 'africa',
	region: 'Region',
	kind: 'country',
	status: '',
	ownName: null,
	landlocked: false,
	...extra
});

const figures = (values: Record<string, number>, years: Record<string, number> = {}): Figures => ({
	year: 2024,
	values,
	years
});

describe('percentileOf', () => {
	it('puts the lowest at 0, the highest at 1 and the middle at a half', () => {
		expect(percentileOf([1, 2, 3], 1)).toBe(0);
		expect(percentileOf([1, 2, 3], 2)).toBe(0.5);
		expect(percentileOf([1, 2, 3], 3)).toBe(1);
	});

	it('counts a figure level with it as half above and half below', () => {
		expect(percentileOf([5, 5, 5], 5)).toBe(0.5);
		expect(percentileOf([1, 5, 5, 9], 5)).toBe(0.5);
	});

	it('has nothing to say about a pool of one', () => {
		expect(percentileOf([7], 7)).toBe(0.5);
	});
});

describe('a small world', () => {
	const places = [
		place('a'),
		place('b'),
		place('c'),
		place('d', { continent: 'asia' }),
		place('t', { kind: 'territory' })
	];
	const layers = [layer('size', { sum: true }), layer('heat'), layer('crop', { sparse: true })];
	const world = buildWorld(
		{
			size: figures({ a: 10, b: 30, c: 30, d: 50, t: 80 }, { d: 2019 }),
			heat: figures({ a: 5, b: 15, c: 25 }),
			crop: figures({ a: 1, b: 9 })
		},
		layers,
		places
	);

	it('knows nothing of an id that is not a place', () => {
		expect(world.profile('nowhere')).toBeUndefined();
	});

	it('ranks a country among the countries and shares a place between equals', () => {
		const { facts } = world.profile('b')!;
		expect(facts.size.rank).toEqual({ place: 2, of: 4 });
		expect(world.profile('c')!.facts.size.rank).toEqual({ place: 2, of: 4 });
		expect(facts.size.fromLowest).toEqual({ place: 2, of: 4 });
		expect(world.profile('a')!.facts.size.rank).toEqual({ place: 4, of: 4 });
	});

	it('ranks a territory among every place', () => {
		expect(world.profile('t')!.facts.size.rank).toEqual({ place: 1, of: 5 });
	});

	it('ranks within the continent too', () => {
		expect(world.profile('b')!.facts.size.inContinent).toEqual({ place: 1, of: 3 });
		expect(world.profile('d')!.facts.size.inContinent).toEqual({ place: 1, of: 1 });
	});

	it('gives a share of the total only for a figure that adds up', () => {
		expect(world.total('size')).toBe(200);
		expect(world.profile('d')!.facts.size.share).toBe(0.25);
		expect(world.total('heat')).toBeNull();
		expect(world.profile('a')!.facts.heat.share).toBeNull();
	});

	it('carries the year only when it is not the year most are for', () => {
		expect(world.profile('d')!.facts.size.year).toBe(2019);
		expect(world.profile('a')!.facts.size.year).toBeNull();
	});

	it('lists what a place has no figure for and leaves it out of the facts', () => {
		const d = world.profile('d')!;
		expect(d.missing).toEqual(['heat', 'crop']);
		expect(Object.keys(d.facts)).toEqual(['size']);
	});

	it('shades a fact by its layer', () => {
		expect(world.profile('a')!.facts.size.shade).toBe(1);
		expect(world.profile('d')!.facts.size.shade).toBe(4);
	});

	it('builds a profile once', () => {
		expect(world.profile('a')).toBe(world.profile('a'));
		expect(world.profiles()).toHaveLength(places.length);
	});

	it('has no standouts where there are too few places to stand out among', () => {
		expect(world.profile('a')!.standouts).toEqual([]);
	});
});

describe('standouts', () => {
	// Forty countries in two continents, with figures 1 to 40.
	const places = Array.from({ length: 40 }, (_, i) =>
		place(`p${i + 1}`, { continent: i < 20 ? 'africa' : 'asia' })
	);
	const rising = Object.fromEntries(places.map((p, i) => [p.id, i + 1]));
	const level = Object.fromEntries(places.map((p, i) => [p.id, i < 30 ? 100 : i]));
	const world = buildWorld(
		{
			rising: figures(rising),
			level: figures(level),
			crop: figures(Object.fromEntries(places.slice(0, 35).map((p, i) => [p.id, i + 1])))
		},
		[layer('rising'), layer('level'), layer('crop', { sparse: true })],
		places
	);
	const of = (id: string, which: string) =>
		world.profile(id)!.standouts.find((s) => s.layer === which);

	it('remarks on the top and the bottom few of the world', () => {
		expect(of('p40', 'rising')).toMatchObject({ end: 'top', within: 'world', place: 1, of: 40 });
		expect(of('p40', 'rising')!.notable).toBe(true);
		expect(of('p36', 'rising')).toMatchObject({ end: 'top', place: 5, notable: true });
		expect(of('p1', 'rising')).toMatchObject({ end: 'bottom', place: 1, notable: true });
		expect(of('p35', 'rising')).toMatchObject({ end: 'top', place: 6, notable: false });
	});

	it('remarks on the end of a continent when the world has more extreme places', () => {
		expect(of('p20', 'rising')).toMatchObject({
			end: 'top',
			within: 'continent',
			place: 1,
			of: 20,
			notable: true
		});
		expect(of('p21', 'rising')).toMatchObject({ end: 'bottom', within: 'continent', place: 1 });
		expect(of('p12', 'rising')).toMatchObject({ within: 'world', notable: false });
	});

	it('does not call a place first when many are level with it', () => {
		expect(of('p5', 'level')).toMatchObject({ end: 'top', place: 1, notable: false });
		expect(of('p31', 'level')).toMatchObject({ end: 'bottom', place: 1, notable: true });
	});

	it('never remarks on the smallest grower of a crop', () => {
		expect(of('p1', 'crop')).toMatchObject({ end: 'top', notable: false });
		expect(of('p35', 'crop')).toMatchObject({ end: 'top', place: 1, notable: true });
	});

	it('puts the world’s ends first, then a continent’s, then the rest', () => {
		const order = world.profile('p20')!.standouts.map((s) => `${s.within}:${s.notable}`);
		expect(order).toEqual([...order].sort((a, b) => rankOf(a) - rankOf(b)));
		function rankOf(key: string): number {
			return ['world:true', 'continent:true', 'world:false'].indexOf(key);
		}
	});

	it('says when a place is shared', () => {
		expect(of('p31', 'level')).toMatchObject({ joint: false });
		expect(of('p5', 'level')).toMatchObject({ joint: true });
		expect(world.profile('p5')!.facts.level.level).toBe(30);
		expect(sayStandout({ end: 'top', place: 1, joint: true }, ordinal)).toBe('the joint highest');
		expect(sayStandout({ end: 'bottom', place: 2, joint: true }, ordinal)).toBe(
			'the joint 2nd lowest'
		);
	});

	it('says where a standout comes', () => {
		expect(sayStandout({ end: 'top', place: 1 }, ordinal)).toBe('the highest');
		expect(sayStandout({ end: 'bottom', place: 3 }, ordinal)).toBe('the 3rd lowest');
	});

	it('says how many places a standout is among, in a continent as in the world', () => {
		const asia = { kind: 'continent', name: 'Asia' } as const;
		const top = { end: 'top', place: 2, of: 197, within: 'world' } as const;
		expect(sayAmong(top, asia)).toBe('the 2nd highest of 197');
		// "The highest in Asia" can be the highest of the 38 countries of 49 that have a figure.
		const local = { end: 'top', place: 1, of: 38, within: 'continent' } as const;
		expect(sayAmong(local, asia)).toBe('the highest of 38 in Asia');
		expect(sayAmong({ ...local, end: 'bottom', joint: true }, asia)).toBe(
			'the joint lowest of 38 in Asia'
		);
	});
});

describe('peers', () => {
	const places = ['a', 'b', 'g', 'c', 'd', 'e'].map((id) => place(id));
	places.push(place('t', { kind: 'territory' }));
	const layers = [layer('one'), layer('two'), layer('crop', { sparse: true })];
	const world = buildWorld(
		{
			// `g` stands next to `c` on the first figure and far from it on the second.
			one: figures({ a: 1, b: 2, g: 49, c: 50, d: 51, e: 99, t: 1 }),
			two: figures({ a: 1, b: 2, g: 0, c: 50, d: 51, t: 1 }),
			crop: figures({ a: 1, e: 1 })
		},
		layers,
		places
	);

	it('likens a place to the ones that stand where it does', () => {
		expect(world.profile('a')!.peers[0]).toBe('b');
		expect(world.profile('c')!.peers[0]).toBe('d');
	});

	it('likens a country to countries only, and a territory to any place', () => {
		expect(world.profile('a')!.peers).not.toContain('t');
		expect(world.profile('t')!.peers[0]).toBe('a');
	});

	it('leaves out a place that shares too few figures to compare', () => {
		expect(world.profile('a')!.peers).not.toContain('e');
		expect(world.profile('e')!.peers).toEqual([]);
	});
});

describe('versus', () => {
	const world = buildWorld(
		{
			one: figures({ a: 10, b: 40 }),
			two: figures({ a: 5, b: 5 }),
			three: figures({ a: 0, b: 2 })
		},
		[layer('one'), layer('two'), layer('three'), layer('four')],
		[place('a'), place('b')]
	);

	it('sets two places side by side on the figures both have', () => {
		const rows = versus(world.profile('a')!, world.profile('b')!);
		expect(rows.map((r) => r.layer)).toEqual(['one', 'two', 'three']);
		expect(rows[0]).toMatchObject({ a: 10, b: 40, more: 'b', times: 4 });
		expect(rows[1]).toMatchObject({ more: null, times: 1 });
		expect(rows[2]).toMatchObject({ more: 'b', times: null });
	});
});

describe('the real world', () => {
	const world = buildWorld(unpack(packed));

	it('has a profile for every place, with the facts about where it is', () => {
		expect(world.profiles()).toHaveLength(COUNTRIES.length);
		const chad = world.profile('chad')!;
		expect(chad).toMatchObject({
			name: 'Chad',
			continentName: 'Africa',
			landlocked: true,
			alone: false,
			north: true,
			east: true
		});
		expect(chad.neighbours).toContain('niger');
		expect(world.profile('iceland')).toMatchObject({ alone: true, landlocked: false });
	});

	it('accounts for every layer in every profile', () => {
		for (const profile of world.profiles()) {
			expect(Object.keys(profile.facts).length + profile.missing.length).toBe(LAYERS.length);
		}
	});

	it('gives every country with enough figures its full set of peers', () => {
		for (const profile of world.profiles()) {
			if (profile.kind === 'country' && profile.missing.length < 8) {
				expect(profile.peers, profile.name).toHaveLength(PEERS);
			}
			expect(profile.peers).not.toContain(profile.id);
		}
	});

	it('gives nearly every country something to stand out for', () => {
		const plain = world
			.profiles()
			.filter((p) => p.kind === 'country' && !p.standouts.some((s) => s.notable));
		expect(plain.length).toBeLessThan(20);
	});

	it('shares out a figure that adds up', () => {
		const shares = world.profiles().map((p) => p.facts.population?.share ?? 0);
		expect(shares.reduce((sum, n) => sum + n, 0)).toBeCloseTo(1);
	});
});
