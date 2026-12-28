import { existsSync } from 'node:fs';
import { beforeAll, describe, expect, it } from 'vitest';
import { unpack } from '../figures';
import { loadLand } from '../lands';
import { buildWorld, type Place } from '../profile';
import packed from './generated/lands/usa/figures.json';
import flags from './generated/lands/usa/flags.json';
import { SOURCES } from './sources';
import { STATE_GROUPS, STATE_LAYER, STATE_LAYERS, stateLayersIn } from './state-layers';
import { STATE, STATES, usRegionName } from './states';

const figures = unpack(packed);

describe('the figures of the states', () => {
	it('gives every layer its own id, a known group and known sources', () => {
		expect(new Set(STATE_LAYERS.map((l) => l.id)).size).toBe(STATE_LAYERS.length);
		for (const l of STATE_LAYERS) {
			expect(
				STATE_GROUPS.map((g) => g.id),
				l.id
			).toContain(l.group);
			expect(l.sources.length, l.id).toBeGreaterThan(0);
			for (const source of l.sources) expect(SOURCES[source], `${l.id}: ${source}`).toBeDefined();
			expect(STATE_LAYER[l.id]).toBe(l);
		}
		expect(STATE_GROUPS.flatMap((g) => stateLayersIn(g.id))).toHaveLength(STATE_LAYERS.length);
	});

	it('splits each layer into five shades with rising breaks inside its range', () => {
		for (const { id, breaks, range } of STATE_LAYERS) {
			expect(
				[...breaks].sort((a, b) => a - b),
				id
			).toEqual([...breaks]);
			expect(new Set(breaks).size, id).toBe(4);
			expect(breaks[0], id).toBeGreaterThanOrEqual(range[0]);
			expect(breaks[3], id).toBeLessThanOrEqual(range[1]);
		}
	});

	it('has a figure in range for every state in every layer, and no other layers', () => {
		expect(packed.ids).toEqual(STATES.map((s) => s.id));
		expect(Object.keys(packed.layers).sort()).toEqual(STATE_LAYERS.map((l) => l.id).sort());
		for (const l of STATE_LAYERS) {
			const { values } = figures[l.id];
			for (const s of STATES) {
				expect(values[s.id], `${l.id}: ${s.name}`).toBeGreaterThanOrEqual(l.range[0]);
				expect(values[s.id], `${l.id}: ${s.name}`).toBeLessThanOrEqual(l.range[1]);
			}
		}
	});

	it('uses every shade of every layer: the breaks split the states that are there', () => {
		for (const l of STATE_LAYERS) {
			const used = new Set(
				Object.values(figures[l.id].values).map((v) => l.breaks.filter((b) => v >= b).length)
			);
			expect(used.size, l.id).toBe(5);
		}
	});

	it('agrees with what everyone knows', () => {
		const top = (layer: string) =>
			STATES.map((s) => s.id).sort((a, b) => figures[layer].values[b] - figures[layer].values[a]);
		expect(top('population')[0]).toBe('us-california');
		expect(top('population').at(-1)).toBe('us-wyoming');
		expect(top('area').slice(0, 3)).toEqual(['us-alaska', 'us-texas', 'us-california']);
		expect(top('area').at(-1)).toBe('us-rhode-island');
		expect(top('density')[0]).toBe('us-new-jersey');
		expect(top('highest-point')[0]).toBe('us-alaska');
		expect(top('highest-point').at(-1)).toBe('us-florida');
		expect(top('temperature').at(-1)).toBe('us-alaska');
		expect(top('water')[0]).toBe('us-michigan');
		// The highest point is the one the card names.
		for (const s of STATES) expect(figures['highest-point'].values[s.id]).toBe(s.height);
	});
});

describe('a state among the states', () => {
	// Where a state is, and who its neighbours are, is known once its land is opened.
	beforeAll(async () => void (await loadLand('usa')));

	const places: Place[] = STATES.map((s) => ({
		id: s.id,
		name: s.name,
		kind: 'country',
		status: '',
		ownName: null,
		capital: s.capital,
		continent: s.region,
		region: usRegionName(s.region),
		landlocked: false
	}));
	const world = buildWorld(figures, STATE_LAYERS, places, (id) =>
		usRegionName(id as (typeof STATES)[number]['region'])
	);

	it('ranks it among the 50 and within its region', () => {
		const california = world.profile('us-california')!;
		expect(california.continentName).toBe('West');
		expect(california.facts.population.rank).toEqual({ place: 1, of: 50 });
		expect(california.facts.population.inContinent).toEqual({ place: 1, of: 13 });
		expect(california.facts.population.share).toBeGreaterThan(0.1);
		expect(california.missing).toEqual([]);
		expect(california.lat).toBeGreaterThan(30);
		expect(california.neighbours).toContain('us-nevada');
	});

	it('says what it stands out for and which states it is like', () => {
		const alaska = world.profile('us-alaska')!;
		const standouts = alaska.standouts.filter((s) => s.notable).map((s) => `${s.layer}:${s.end}`);
		expect(standouts).toContain('area:top');
		expect(standouts).toContain('density:bottom');
		expect(alaska.peers).toHaveLength(3);
		for (const peer of alaska.peers) expect(STATE[peer]).toBeDefined();
		expect(world.total('population')).toBeGreaterThan(3e8);
		expect(world.total('density')).toBeNull();
	});
});

describe('the flags of the states', () => {
	it('has a picture for every state, and its shape', () => {
		expect(Object.keys(flags).sort()).toEqual(STATES.map((s) => s.id).sort());
		for (const s of STATES) {
			const [width, height] = (flags as unknown as Record<string, [number, number]>)[s.id];
			expect(width, s.name).toBe(480);
			// From Rhode Island's, which is nearly square, to twice as wide as high.
			expect(width / height, s.name).toBeGreaterThan(1.1);
			expect(width / height, s.name).toBeLessThanOrEqual(2);
			expect(existsSync(`static/state-flags/${s.id}.webp`), s.name).toBe(true);
		}
	});
});
