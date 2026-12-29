// A model of each place: everything the app knows about it, in one shape. Its facts
// (name, capital, where it is, what it borders) and, for each figure it has, where that
// puts it among the others, what share of the whole it holds, what it stands out for and
// which places it is most like. Pure functions over plain data: the figures are handed
// in, so this is easy to test and nothing here loads anything.
import { CONTINENTS, COUNTRIES, type Country } from './data/countries.ts';
import { LAYERS, type Measure } from './data/layers.ts';
import { shadeOf, totalOf, type Figures } from './figures.ts';
import { neighboursOf, pointOf } from './geo.ts';
import { m } from '#lib/i18n/index.ts';

/**
 * What the model needs to know of a place. A country is one as it stands; a state of the
 * United States is made into one, with its region for a continent (see `ofStates`).
 */
export type Place = Omit<Country, 'continent'> & { continent: string };

/** Where a place comes among others: 3rd of 197. Places with the same figure share a place. */
export type Standing = { place: number; of: number };

/** One figure of one place, with where it puts the place among the others. */
export type Fact = {
	layer: string;
	value: number;
	/** The year it is for, when that is not the year most of the layer's figures are for. */
	year: number | null;
	/** Counted from the highest. A country among the countries; a territory among every place. */
	rank: Standing;
	/** The same, counted from the lowest. */
	fromLowest: Standing;
	/** Counted from the highest among the places of its continent, in the same way. */
	inContinent: Standing;
	/**
	 * The share of the others it is above, from 0 to 1, a place level with it counting as
	 * half: 0.5 is the middle of the pack.
	 */
	percentile: number;
	/** How many of those places have exactly this figure, itself included: 1 when it stands alone. */
	level: number;
	/** Which of the layer's five shades it gets: 0 is the lightest. */
	shade: number;
	/** Its share of the total for every place on the map; null unless the figure adds up. */
	share: number | null;
};

/** A figure that puts a place near the top or the bottom. */
export type Standout = {
	layer: string;
	end: 'top' | 'bottom';
	/** Among whom: the world's places, or only those of its own continent. */
	within: 'world' | 'continent';
	/** Counted from that end: 1 is the highest, or the lowest. */
	place: number;
	of: number;
	/** Others have exactly the same figure, so the place is shared. */
	joint: boolean;
	/** Near enough to the end to be worth saying: see NOTABLE and LOCAL. */
	notable: boolean;
};

export type Profile = {
	id: string;
	name: string;
	kind: Country['kind'];
	status: string;
	ownName: string | null;
	capital: string;
	/** The group it is compared within: a country's continent, a state's region. */
	continent: string;
	continentName: string;
	region: string;
	/** The middle of its main landmass, in degrees. */
	lat: number;
	lon: number;
	/** Which halves of the world that middle is in. */
	north: boolean;
	east: boolean;
	/** The places it shares a land border with. */
	neighbours: readonly string[];
	landlocked: boolean;
	/** It shares no land border with anywhere. */
	alone: boolean;
	/** Its figures by layer id. A layer it has no figure for is absent. */
	facts: Readonly<Record<string, Fact>>;
	/** The layers it has no figure for, in the layers' order. */
	missing: readonly string[];
	/** The figures furthest from the middle, the most extreme first. */
	standouts: readonly Standout[];
	/**
	 * The places most like it, the nearest first: those with the nearest ranks on the
	 * figures that both have, the crops left out.
	 */
	peers: readonly string[];
};

/**
 * A figure is worth remarking on when no more than this share of the places are at
 * least as extreme, and never fewer than FEW places: the top ten of 197.
 */
export const NOTABLE = 0.05;
const FEW = 5;
/** Within its continent a place stands out only at the very end: first or second. */
export const LOCAL = 2;
/** A continent needs this many places with a figure for its ends to mean anything. */
const LOCAL_ENOUGH = 10;
/** Fewer places than this with a figure and being first among them says nothing. */
const ENOUGH = 30;
/** How many places a profile is likened to. */
export const PEERS = 3;
/** Two places are compared only on the figures both have, and need this share of them. */
const SHARED = 0.6;

type Values = Readonly<Record<string, number>>;

export type World = {
	/** The model of one place; undefined for an id that is not a place. */
	profile: (id: string) => Profile | undefined;
	/** Every place's model, in teaching order. */
	profiles: () => Profile[];
	/** The total for every place on the map; null unless the figure adds up. */
	total: (layer: string) => number | null;
};

const count = (numbers: readonly number[], test: (n: number) => boolean) =>
	numbers.reduce((sum, n) => sum + (test(n) ? 1 : 0), 0);

/** The share of `pool` that `n` is above, a figure level with it counting as half. */
export function percentileOf(pool: readonly number[], n: number): number {
	if (pool.length < 2) return 0.5;
	const below = count(pool, (other) => other < n);
	const level = count(pool, (other) => other === n);
	// Itself aside: the lowest of the pool is at 0 and the highest at 1.
	return (below + (level - 1) / 2) / (pool.length - 1);
}

const continentName = (id: string) => CONTINENTS.find((c) => c.id === id)?.name ?? id;

/**
 * Build the model from the figures. `layers` and `places` are the world's own unless a
 * test says otherwise, or the places are the states: then `groupName` names their
 * regions. Profiles are worked out when first asked for and kept.
 */
export function buildWorld(
	figures: Readonly<Record<string, Figures>>,
	layers: readonly Measure[] = LAYERS,
	places: readonly Place[] = COUNTRIES,
	groupName: (id: string) => string = continentName
): World {
	const byId = new Map(places.map((p) => [p.id, p]));
	const valuesOf = (layer: string): Values => figures[layer]?.values ?? {};

	// A country is placed among the countries; a territory among every place, since the
	// question for it is where it would fit in.
	const pools = new Map<string, number[]>();
	function pool(layer: string, who: 'country' | 'all', continent?: string): number[] {
		const key = `${layer}:${who}:${continent ?? ''}`;
		let numbers = pools.get(key);
		if (!numbers) {
			const values = valuesOf(layer);
			numbers = places
				.filter((p) => p.id in values)
				.filter((p) => who === 'all' || p.kind === 'country')
				.filter((p) => !continent || p.continent === continent)
				.map((p) => values[p.id]);
			pools.set(key, numbers);
		}
		return numbers;
	}

	const totals = new Map<string, number | null>();
	function total(layer: string): number | null {
		if (!totals.has(layer)) {
			const sums = layers.find((l) => l.id === layer)?.sum;
			totals.set(layer, sums ? totalOf(valuesOf(layer)) : null);
		}
		return totals.get(layer) ?? null;
	}

	function factOf(place: Place, layer: Measure): Fact | null {
		const data = figures[layer.id];
		const value = data?.values[place.id];
		if (value === undefined) return null;
		const who = place.kind === 'country' ? 'country' : 'all';
		const among = pool(layer.id, who);
		const near = pool(layer.id, who, place.continent);
		const whole = total(layer.id);
		return {
			layer: layer.id,
			value,
			year: data.years[place.id] ?? null,
			rank: { place: 1 + count(among, (n) => n > value), of: among.length },
			fromLowest: { place: 1 + count(among, (n) => n < value), of: among.length },
			inContinent: { place: 1 + count(near, (n) => n > value), of: near.length },
			percentile: percentileOf(among, value),
			level: count(among, (n) => n === value),
			shade: shadeOf(layer, value),
			share: whole ? value / whole : null
		};
	}

	function standoutsOf(place: Place, facts: Record<string, Fact>): Standout[] {
		const who = place.kind === 'country' ? 'country' : 'all';
		const found: (Standout & { reach: number })[] = [];
		for (const layer of layers) {
			const fact = facts[layer.id];
			if (!fact) continue;
			// How many are at least as extreme, itself included: a place level with a
			// hundred others at the top is not at the top.
			const reachIn = (among: readonly number[]) => {
				const atLeast = count(among, (n) => n >= fact.value);
				const atMost = count(among, (n) => n <= fact.value);
				// A crop lists only its growers, so the smallest grower is not the least of anyone.
				const end: Standout['end'] = layer.sparse || atLeast <= atMost ? 'top' : 'bottom';
				return { end, reach: end === 'top' ? atLeast : atMost };
			};
			const world = reachIn(pool(layer.id, who));
			const notable =
				fact.rank.of >= ENOUGH && world.reach <= Math.max(FEW, Math.round(fact.rank.of * NOTABLE));
			const near = pool(layer.id, who, place.continent);
			const local = reachIn(near);
			if (!notable && near.length >= LOCAL_ENOUGH && local.reach <= LOCAL) {
				// Not among the world's ends, but at the end of its own continent.
				found.push({
					layer: layer.id,
					end: local.end,
					within: 'continent',
					place:
						local.end === 'top' ? fact.inContinent.place : 1 + count(near, (n) => n < fact.value),
					of: near.length,
					joint: count(near, (n) => n === fact.value) > 1,
					notable: true,
					reach: 1 + local.reach / near.length
				});
			} else if (fact.rank.of >= ENOUGH) {
				found.push({
					layer: layer.id,
					end: world.end,
					within: 'world',
					place: world.end === 'top' ? fact.rank.place : fact.fromLowest.place,
					of: fact.rank.of,
					joint: fact.level > 1,
					notable,
					reach: (notable ? 0 : 2) + world.reach / fact.rank.of
				});
			}
		}
		// The world's ends first, then a continent's, then the rest by how far from the
		// middle they are. The sort keeps the layers' order among the equally extreme.
		return found
			.sort((a, b) => a.reach - b.reach)
			.map(({ layer, end, within, place, of, joint, notable }) => ({
				layer,
				end,
				within,
				place,
				of,
				joint,
				notable
			}));
	}

	// Likeness is judged on where a place stands and not on the figures themselves, so
	// that people in millions weigh no more than a share in per cent, and one runaway
	// figure does not drown the rest. A crop says little about a place that does not
	// grow it, so those are left out.
	const dense = layers.filter((l) => !l.sparse);
	const standings = new Map<string, Map<string, number>>();
	function standing(id: string): Map<string, number> {
		let at = standings.get(id);
		if (!at) {
			at = new Map();
			for (const layer of dense) {
				const value = valuesOf(layer.id)[id];
				if (value !== undefined) at.set(layer.id, percentileOf(pool(layer.id, 'all'), value));
			}
			standings.set(id, at);
		}
		return at;
	}

	function peersOf(place: Place): string[] {
		const mine = standing(place.id);
		const scored: { id: string; apart: number }[] = [];
		for (const other of places) {
			// A country is likened to countries; a territory to any place.
			if (other.id === place.id || (place.kind === 'country' && other.kind !== 'country')) continue;
			const theirs = standing(other.id);
			let sum = 0;
			let shared = 0;
			for (const [layer, at] of mine) {
				const there = theirs.get(layer);
				if (there === undefined) continue;
				sum += (at - there) ** 2;
				shared++;
			}
			if (shared && shared >= dense.length * SHARED)
				scored.push({ id: other.id, apart: sum / shared });
		}
		return scored
			.sort((a, b) => a.apart - b.apart)
			.slice(0, PEERS)
			.map((s) => s.id);
	}

	const made = new Map<string, Profile>();
	function profile(id: string): Profile | undefined {
		const place = byId.get(id);
		if (!place) return undefined;
		let built = made.get(id);
		if (!built) {
			const facts: Record<string, Fact> = {};
			for (const layer of layers) {
				const fact = factOf(place, layer);
				if (fact) facts[layer.id] = fact;
			}
			const point = pointOf(id);
			const neighbours = neighboursOf(id);
			built = {
				id,
				name: place.name,
				kind: place.kind,
				status: place.status,
				ownName: place.ownName,
				capital: place.capital,
				continent: place.continent,
				continentName: groupName(place.continent),
				region: place.region,
				lat: point?.lat ?? 0,
				lon: point?.lon ?? 0,
				north: (point?.lat ?? 0) >= 0,
				east: (point?.lon ?? 0) >= 0,
				neighbours,
				landlocked: place.landlocked,
				alone: neighbours.length === 0,
				facts,
				missing: layers.filter((l) => !(l.id in facts)).map((l) => l.id),
				standouts: standoutsOf(place, facts),
				peers: peersOf(place)
			};
			made.set(id, built);
		}
		return built;
	}

	return { profile, profiles: () => places.map((p) => profile(p.id)!), total };
}

/**
 * "the highest", "the 3rd lowest", "the joint highest": where a standout comes, in words.
 * The message counts for itself, so a second argument (once the `ordinal` function) is
 * taken and not used.
 */
export function sayStandout(
	standout: Pick<Standout, 'end' | 'place'> & { joint?: boolean },
	// eslint-disable-next-line @typescript-eslint/no-unused-vars -- games/mystery.ts still hands it over
	_ordinal?: (n: number) => string
): string {
	return m.atlas.numbers.standout(standout.end, standout.place, standout.joint ?? false);
}

/**
 * The group a place stands out in when that is not all the places: its continent, a
 * region of its land ("the Midwest"), or its land when the land has no regions. `name`
 * is the group's name; for a land, as it reads in a sentence ("the United States").
 */
export type Nearby = { kind: 'continent' | 'region' | 'land'; name: string };

/**
 * A standout with how many places it is among: "the 2nd highest of 197", "the joint
 * lowest of 38 in Africa". `nearby` is the continent or region that a local one is in.
 */
export function sayAmong(
	standout: Pick<Standout, 'end' | 'place' | 'of' | 'within'> & { joint?: boolean },
	nearby: Nearby
): string {
	const words = m.atlas.numbers;
	const which = sayStandout(standout);
	if (standout.within === 'world') return words.standoutInWorld(which, standout.of);
	if (nearby.kind === 'continent') {
		return words.standoutInContinent(which, standout.of, nearby.name);
	}
	return nearby.kind === 'region'
		? words.standoutInRegion(which, standout.of, nearby.name)
		: words.standoutInLand(which, standout.of, nearby.name);
}

/** One figure of two places side by side. */
export type Versus = {
	layer: string;
	a: number;
	b: number;
	/** Which has more; null when they are level. */
	more: 'a' | 'b' | null;
	/** How many times the bigger is of the smaller; null when the smaller is zero or less. */
	times: number | null;
};

/** Every figure both places have, in the layers' order. */
export function versus(a: Profile, b: Profile): Versus[] {
	return Object.values(a.facts).flatMap((fact) => {
		const other = b.facts[fact.layer];
		if (!other) return [];
		const [high, low] =
			fact.value >= other.value ? [fact.value, other.value] : [other.value, fact.value];
		return [
			{
				layer: fact.layer,
				a: fact.value,
				b: other.value,
				more:
					fact.value === other.value
						? null
						: fact.value > other.value
							? ('a' as const)
							: ('b' as const),
				times: low > 0 ? high / low : null
			}
		];
	});
}
