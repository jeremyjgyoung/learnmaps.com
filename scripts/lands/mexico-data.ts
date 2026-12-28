// Where the figures of Mexico's states come from. Every source is a file anyone can
// download without a key:
//   INEGI    the Population and Housing Censuses of 2020 and 2010, each state's main
//            results by locality (ITER); gross domestic product by state
// A state's area is measured on the borders its map is drawn from. Nothing is taken from
// CONAPO, the population council (life expectancy, people at mid-year): the terms of the
// government's site let its files be used only in private.
import { parse } from '../csv.ts';
import { archive } from '../fetching.ts';
import { unzip } from '../zip.ts';
import type { Fetch, Found } from './types.ts';

const INEGI = 'https://www.inegi.org.mx/contenidos/programas';
const THIS_YEAR = new Date().getFullYear();
// The census counts a place of this many people or more as a town.
const TOWN = 2500;
// The census counts people in groups of five years of age, and all of 85 and over as one.
const AGES = [...Array.from({ length: 17 }, (_, i) => `P_${i * 5}A${i * 5 + 4}`), 'P_85YMAS'];

/** The age half the people are under, from how many are in each five years of age. */
function medianAge(counts: number[]): number {
	const half = counts.reduce((sum, n) => sum + n, 0) / 2;
	let below = 0;
	for (const [i, count] of counts.entries()) {
		// Within a group, people are taken to be spread evenly over its five years.
		if (below + count >= half) return i * 5 + ((half - below) / count) * 5;
		below += count;
	}
	throw new Error('No median age: the age groups are empty');
}

// The states in the order INEGI numbers them (01 to 32), by the code the table knows each
// by, and by the name INEGI gives each.
const ENTITIES: [code: string, name: string][] = [
	['AGU', 'Aguascalientes'],
	['BCN', 'Baja California'],
	['BCS', 'Baja California Sur'],
	['CAM', 'Campeche'],
	['COA', 'Coahuila de Zaragoza'],
	['COL', 'Colima'],
	['CHP', 'Chiapas'],
	['CHH', 'Chihuahua'],
	['CMX', 'Ciudad de México'],
	['DUR', 'Durango'],
	['GUA', 'Guanajuato'],
	['GRO', 'Guerrero'],
	['HID', 'Hidalgo'],
	['JAL', 'Jalisco'],
	['MEX', 'México'],
	['MIC', 'Michoacán de Ocampo'],
	['MOR', 'Morelos'],
	['NAY', 'Nayarit'],
	['NLE', 'Nuevo León'],
	['OAX', 'Oaxaca'],
	['PUE', 'Puebla'],
	['QUE', 'Querétaro'],
	['ROO', 'Quintana Roo'],
	['SLP', 'San Luis Potosí'],
	['SIN', 'Sinaloa'],
	['SON', 'Sonora'],
	['TAB', 'Tabasco'],
	['TAM', 'Tamaulipas'],
	['TLA', 'Tlaxcala'],
	['VER', 'Veracruz de Ignacio de la Llave'],
	['YUC', 'Yucatán'],
	['ZAC', 'Zacatecas']
];

/** A state's census file: its rows, and how to read a column of one by the column's name. */
async function census(year: 2010 | 2020, number: string) {
	const url =
		year === 2020
			? `${INEGI}/ccpv/2020/datosabiertos/iter/iter_${number}_cpv2020_csv.zip`
			: `${INEGI}/ccpv/2010/datosabiertos/iter_${number}_2010_csv.zip`;
	const files = unzip(await archive(url));
	const name = [...files.keys()].find((n) => /conjunto_de_datos\/.+\.csv$/i.test(n));
	if (!name) throw new Error(`${url}: no table of figures inside`);
	const [head, ...rows] = parse(
		files.get(name)!()
			.toString('utf8')
			.replace(/^\uFEFF/, '')
	);
	const columns = head.map((column) => column.toUpperCase());
	const at = (column: string) => {
		const i = columns.indexOf(column);
		if (i < 0) throw new Error(`${url}: no column ${column}`);
		return i;
	};
	const [mun, loc] = [at('MUN'), at('LOC')];
	const total = rows.find((row) => row[mun] === '000' && row[loc] === '0000');
	if (!total) throw new Error(`${url}: no row for the whole state`);
	return {
		named: total[at('NOM_ENT')],
		/** A figure of the whole state. */
		whole: (column: string) => Number(total[at(column)]),
		/** Its towns and villages, each with how many people live there. */
		places: rows
			.filter((row) => row[mun] !== '000' && !['0000', '9998', '9999'].includes(row[loc]))
			.map((row) => ({ name: row[at('NOM_LOC')], people: Number(row[at('POBTOT')]) }))
	};
}

export const figures: Fetch = async (units, areaOf) => {
	const idOf = new Map(units.map((u) => [u.code, u.id]));
	const column = (): Found['values'] => ({});
	const people = column();
	const before = column();
	const towns = column();
	const elsewhere = column();
	const indigenous = column();
	const schooling = column();
	const unlettered = column();
	const online = column();
	const age = column();
	const uncovered = column();

	for (const [i, [code, name]] of ENTITIES.entries()) {
		const id = idOf.get(code);
		const unit = units.find((u) => u.code === code);
		if (!id || !unit) throw new Error(`The table has no state ${code}`);
		const number = String(i + 1).padStart(2, '0');
		const now = await census(2020, number);
		if (now.named !== name) throw new Error(`Census file ${number} is ${now.named}, not ${name}`);
		const then = await census(2010, number);

		people[id] = now.whole('POBTOT');
		before[id] = then.whole('POBTOT');
		towns[id] =
			(now.places.filter((p) => p.people >= TOWN).reduce((sum, p) => sum + p.people, 0) /
				people[id]) *
			100;
		elsewhere[id] = (now.whole('PNACOE') / people[id]) * 100;
		indigenous[id] = (now.whole('P3YM_HLI') / now.whole('P_3YMAS')) * 100;
		schooling[id] = now.whole('GRAPROES');
		unlettered[id] = (now.whole('P15YM_AN') / now.whole('P_15YMAS')) * 100;
		online[id] = (now.whole('VPH_INTER') / now.whole('VIVPAR_HAB')) * 100;
		age[id] = medianAge(AGES.map((group) => now.whole(group)));
		uncovered[id] = (now.whole('PSINDER') / people[id]) * 100;

		// The table names a state's biggest city only when it is not the capital.
		const biggest = now.places.reduce((a, b) => (b.people > a.people ? b : a));
		console.log(
			`${unit.name.padEnd(20)} biggest place: ${biggest.name} (${biggest.people})` +
				`  table: ${unit.city ?? unit.capital ?? '-'}`
		);
	}

	// ---------- INEGI: gross domestic product by state, at the year's own prices ----------
	const accounts = unzip(
		await archive(`${INEGI}/pibent/2018/datosabiertos/conjunto_de_datos_pibe_csv.zip`)
	);
	const totals = [...accounts.keys()].find((n) => /pibe_actividad_pibe\d{4}_\w\.csv$/i.test(n));
	if (!totals) throw new Error('INEGI output by state: no file of totals');
	const [head, ...rows] = parse(
		accounts.get(totals)!()
			.toString('utf8')
			.replace(/^\uFEFF/, '')
	);
	const MEASURE = 'Millones de pesos|PIBPM---Producto interno bruto, a precios de mercado|';
	// The newest year is marked as revised or preliminary: "2025<P>".
	const outputYear = parseInt(head.at(-1)!, 10);
	if (!(outputYear >= THIS_YEAR - 3))
		throw new Error(`INEGI output by state: newest is ${head.at(-1)}`);
	const output = column();
	for (const [code, name] of ENTITIES) {
		const row = rows.find((r) => r[0] === `${MEASURE}${name}<C1>`);
		if (!row) throw new Error(`INEGI output by state: no row for ${name}`);
		output[idOf.get(code)!] = Number(row.at(-1)) * 1e6;
	}

	const area = Object.fromEntries(units.map((u) => [u.id, areaOf(u)]));
	const each = (f: (id: string) => number): Found['values'] =>
		Object.fromEntries(units.map((u) => [u.id, f(u.id)]));
	return {
		population: { year: 2020, values: people },
		density: { year: 2020, values: each((id) => people[id] / area[id]) },
		growth: { year: 2020, values: each((id) => (people[id] / before[id] - 1) * 100) },
		cities: { year: 2020, values: towns },
		'median-age': { year: 2020, values: age },
		'born-elsewhere': { year: 2020, values: elsewhere },
		indigenous: { year: 2020, values: indigenous },
		area: { year: null, values: area },
		gdp: { year: outputYear, values: output },
		// The newest count of the people is the census's, some years older than the output.
		'gdp-per-person': { year: outputYear, values: each((id) => output[id] / people[id]) },
		schooling: { year: 2020, values: schooling },
		illiteracy: { year: 2020, values: unlettered },
		internet: { year: 2020, values: online },
		'no-health-cover': { year: 2020, values: uncovered }
	};
};
