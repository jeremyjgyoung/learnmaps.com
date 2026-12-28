// Reads figures of the regions of Europe from Eurostat, the statistics office of the
// European Union, whose data service anyone can ask without a key. Shared by the lands
// whose units are Eurostat's regions: Germany, Italy and Spain.
import type { Unit } from '../src/lib/data/lands/types.ts';
import { text } from './fetching.ts';
import type { Found } from './lands/types.ts';

const API = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data';

/** An answer in JSON-stat: the values lie in one row, counted through the dimensions. */
type Answer = {
	id: string[];
	size: number[];
	dimension: Record<string, { category: { index: Record<string, number> } }>;
	value: Record<string, number | null>;
};

/** Where each value of an answer lies in its row. */
function reader(found: Answer) {
	const step = (name: string) =>
		found.size.slice(found.id.indexOf(name) + 1).reduce((all, n) => all * n, 1);
	return (where: Record<string, string>) => {
		let at = 0;
		for (const [name, key] of Object.entries(where)) {
			const index = found.dimension[name].category.index[key];
			if (index === undefined) return null;
			at += index * step(name);
		}
		return found.value[String(at)] ?? null;
	};
}

/**
 * The number of people of each age in one region on 1 January of a year, from the
 * newborn (0) to those of 100 and over (100): what a median age is worked out from.
 */
export async function ages(region: string, year: number): Promise<number[]> {
	const query = new URLSearchParams({ format: 'JSON', sex: 'T', geo: region, time: String(year) });
	const found = JSON.parse(await text(`${API}/demo_r_d2jan?${query}`)) as Answer;
	const at = reader(found);
	const keys = ['Y_LT1', ...Array.from({ length: 99 }, (_, i) => `Y${i + 1}`), 'Y_OPEN'];
	return keys.map((age) => {
		const count = at({ age, geo: region, time: String(year) });
		if (typeof count !== 'number') throw new Error(`Eurostat ages: ${region} has no ${age}`);
		return count;
	});
}

/** The age half of the people are under, from the count at each age: as Eurostat works it out. */
export function medianAge(counts: readonly number[]): number {
	const half = counts.reduce((sum, n) => sum + n, 0) / 2;
	let below = 0;
	for (const [age, count] of counts.entries()) {
		if (below + count >= half) return age + (half - below) / count;
		below += count;
	}
	throw new Error('No median');
}

/** A figure for each region, by Eurostat's code for it, and the year it is of. */
export type Regional = { year: number; values: Map<string, number> };

/**
 * One figure of one dataset for each region: at the year asked for, or else at the
 * newest of the last few years in which every region has one (bar those in `without`,
 * which Eurostat is known to have none for).
 * `only` narrows each of the dataset's other dimensions to one value: { sex: 'T' }.
 */
export async function eurostat(
	dataset: string,
	regions: readonly string[],
	only: Record<string, string>,
	{ year, without = [] }: { year?: number; without?: readonly string[] } = {}
): Promise<Regional> {
	const query = new URLSearchParams({ format: 'JSON', ...only });
	for (const region of regions) query.append('geo', region);
	if (year) query.set('time', String(year));
	else query.set('lastTimePeriod', '5');
	const found = JSON.parse(await text(`${API}/${dataset}?${query}`)) as Answer;

	// Every dimension but the place and the time must be down to one value.
	const wide = found.id.filter((name, i) => name !== 'geo' && name !== 'time' && found.size[i] > 1);
	if (wide.length) throw new Error(`Eurostat ${dataset}: more than one ${wide.join(', ')}`);
	const places = found.dimension.geo.category.index;
	const times = found.dimension.time.category.index;
	const step = (name: string) =>
		found.size.slice(found.id.indexOf(name) + 1).reduce((all, n) => all * n, 1);
	const at = (place: string, time: string) =>
		found.value[String(places[place] * step('geo') + times[time] * step('time'))];

	const wanted = regions.filter((region) => !without.includes(region));
	for (const time of Object.keys(times).sort().reverse()) {
		const values = new Map<string, number>();
		for (const region of wanted) {
			const value = region in places ? at(region, time) : null;
			if (typeof value === 'number') values.set(region, value);
		}
		if (values.size === wanted.length) return { year: Number(time), values };
	}
	throw new Error(`Eurostat ${dataset}: no year has a figure for every region`);
}

/**
 * The figures every land of Eurostat's regions has, for each of its units. `regionsOf`
 * gives the regions (NUTS) a unit is: one, or more where Eurostat splits it (Italy's
 * Trentino-Alto Adige is two). A unit of one region takes Eurostat's own figure. A unit
 * of more takes what follows exactly from its parts (a sum, or a share of a sum), and
 * has no figure where nothing does: the caller lists it among the layer's gaps.
 */
export async function regionalFigures(
	units: readonly Unit[],
	regionsOf: Record<string, readonly string[]>
): Promise<Record<string, Found>> {
	const all = units.flatMap((u) => regionsOf[u.code]);
	const split = units.some((u) => regionsOf[u.code].length > 1);
	const ask = (dataset: string, only: Record<string, string>, year?: number) =>
		eurostat(dataset, all, only, { year });
	const parts = (u: Unit) => regionsOf[u.code];
	const sum = (u: Unit, of: (region: string) => number) =>
		parts(u).reduce((total, region) => total + of(region), 0);
	const get = ({ values }: Regional, region: string) => {
		const value = values.get(region);
		if (value === undefined) throw new Error(`Eurostat: no figure for ${region}`);
		return value;
	};

	/** A count: a unit of several regions is their sum. */
	const total = (count: Regional, times = 1): Found['values'] =>
		Object.fromEntries(units.map((u) => [u.id, sum(u, (r) => get(count, r)) * times]));
	/** One count over another: the sums of each. */
	const ratio = (over: Regional, under: Regional, times = 1): Found['values'] =>
		Object.fromEntries(
			units.map((u) => [u.id, (sum(u, (r) => get(over, r)) / sum(u, (r) => get(under, r))) * times])
		);
	/** Eurostat's own figure, and for a unit of several regions what `joined` makes of them. */
	const own = (published: Regional, joined?: (u: Unit) => number): Found['values'] => {
		const values: Found['values'] = {};
		for (const unit of units) {
			if (parts(unit).length === 1) values[unit.id] = get(published, parts(unit)[0]);
			else if (joined) values[unit.id] = joined(unit);
		}
		return values;
	};
	/** A figure for each of some count, over several regions: weighted by that count. */
	const weighted = (each: Regional, among: Regional) => (u: Unit) =>
		sum(u, (r) => get(each, r) * get(among, r)) / sum(u, (r) => get(among, r));
	/** The people a total is shared among: the total over the figure for each person. */
	const sharers = (totals: Regional, each: Regional): Regional => ({
		year: totals.year,
		values: new Map(all.map((r) => [r, get(totals, r) / get(each, r)]))
	});

	const people = await ask('demo_r_d2jan', { sex: 'T', age: 'TOTAL' });
	if (!(people.year >= new Date().getFullYear() - 2))
		throw new Error(`Eurostat people: newest is ${people.year}`);
	const before = await ask('demo_r_d2jan', { sex: 'T', age: 'TOTAL' }, people.year - 10);
	const area = await ask('reg_area3', { landuse: 'TOTAL' });
	const age = await ask('demo_r_pjanind2', { indic_de: 'MEDAGEPOP', unit: 'YR' });
	const then = await ask('demo_r_d2jan', { sex: 'T', age: 'TOTAL' }, age.year);
	const old = await ask('demo_r_pjanind2', { indic_de: 'PC_Y65_MAX', unit: 'PC' }, age.year);
	const output = await ask('nama_10r_2gdp', { unit: 'MIO_EUR' });
	const outputEach = await ask('nama_10r_2gdp', { unit: 'EUR_HAB' }, output.year);
	const hhinc = { direct: 'BAL', na_item: 'B6N' };
	const incomeEach = await ask('nama_10r_2hhinc', { unit: 'EUR_HAB', ...hhinc });
	const work = { sex: 'T', age: 'Y15-74' };
	const jobless = await ask('lfst_r_lfu3rt', { ...work, isced11: 'TOTAL' });
	const life = await ask('demo_r_mlifexp', { sex: 'T', age: 'Y_LT1' });
	const degree = await ask('edat_lfse_04', { sex: 'T', age: 'Y25-64', isced11: 'ED5-8' });
	const online = await ask('isoc_r_iacc_h', { unit: 'PC_HH' });

	// Only a land with a split unit needs the counts its shares are put together from.
	let joinedIncome: ((u: Unit) => number) | undefined;
	let joinedJobless: ((u: Unit) => number) | undefined;
	const joinedAge = new Map<string, number>();
	if (split) {
		const income = await ask('nama_10r_2hhinc', { unit: 'MIO_EUR', ...hhinc }, incomeEach.year);
		const among = sharers(income, incomeEach);
		joinedIncome = (u) => sum(u, (r) => get(income, r)) / sum(u, (r) => get(among, r));
		const out = await ask('lfst_r_lfu3pers', { ...work, isced11: 'TOTAL' }, jobless.year);
		const active = await ask('lfst_r_lfp2act', { ...work, unit: 'THS_PER' }, jobless.year);
		joinedJobless = (u) => (sum(u, (r) => get(out, r)) / sum(u, (r) => get(active, r))) * 100;
		// The age that halves the people of all the parts, counted age by age.
		for (const unit of units) {
			if (parts(unit).length === 1) continue;
			const counts = await Promise.all(parts(unit).map((region) => ages(region, age.year)));
			joinedAge.set(
				unit.id,
				medianAge(counts[0].map((_, i) => counts.reduce((n, c) => n + c[i], 0)))
			);
		}
	}
	const outputAmong = sharers(output, outputEach);

	return {
		population: { year: people.year, values: total(people) },
		density: { year: people.year, values: ratio(people, area) },
		growth: {
			year: people.year,
			values: Object.fromEntries(
				Object.entries(ratio(people, before)).map(([id, times]) => [id, (times - 1) * 100])
			)
		},
		'median-age': { year: age.year, values: own(age, (u) => joinedAge.get(u.id)!) },
		'over-65': { year: old.year, values: own(old, weighted(old, then)) },
		area: { year: area.year, values: total(area) },
		// Eurostat counts output in millions of euros.
		gdp: { year: output.year, values: total(output, 1e6) },
		'gdp-per-person': {
			year: output.year,
			values: own(
				outputEach,
				(u) => sum(u, (r) => get(output, r)) / sum(u, (r) => get(outputAmong, r))
			)
		},
		income: { year: incomeEach.year, values: own(incomeEach, joinedIncome) },
		unemployment: { year: jobless.year, values: own(jobless, joinedJobless) },
		'life-expectancy': { year: life.year, values: own(life) },
		degree: { year: degree.year, values: own(degree) },
		internet: { year: online.year, values: own(online) }
	};
}
