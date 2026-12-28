// Where the figures of Brazil's states come from: the tables of IBGE, the statistics
// office, read through its data service, which anyone can ask without a key.
//   6579  the people on 1 July of each year, as IBGE estimates them
//   5938  gross domestic product
//   4709, 4714, 6805, 9514, 9515, 9543, 9605, 9923  the Demographic Census 2022: people
//         and growth since 2010, area, sewers, ages, median age, literacy, colour or race,
//         urban and rural homes
// Nothing is taken from IBGE's projection of life expectancy: the one its service gives
// by state was made in 2018, before the years of COVID-19.
import { text } from '../fetching.ts';
import type { Fetch, Found } from './types.ts';

const API = 'https://servicodados.ibge.gov.br/api/v3/agregados';
const THIS_YEAR = new Date().getFullYear();

// The states by the number IBGE knows each by, and the code the table knows each by.
const STATES: Record<string, string> = {
	11: 'RO',
	12: 'AC',
	13: 'AM',
	14: 'RR',
	15: 'PA',
	16: 'AP',
	17: 'TO',
	21: 'MA',
	22: 'PI',
	23: 'CE',
	24: 'RN',
	25: 'PB',
	26: 'PE',
	27: 'AL',
	28: 'SE',
	29: 'BA',
	31: 'MG',
	32: 'ES',
	33: 'RJ',
	35: 'SP',
	41: 'PR',
	42: 'SC',
	43: 'RS',
	50: 'MS',
	51: 'MT',
	52: 'GO',
	53: 'DF'
};

type Answer = {
	resultados: {
		classificacoes: { categoria: Record<string, string> }[];
		series: { localidade: { id: string }; serie: Record<string, string> }[];
	}[];
}[];

/** A figure for each state, by the state's code, and the year it is of. */
type Read = { year: number; values: Map<string, number> };

/**
 * One variable of one table for every state, at its newest time or the one named. With
 * `classes` ("1[1]": of classification 1, category 1) there is an answer for each
 * category asked for, in the order IBGE lists them.
 */
async function ask(table: number, variable: number, classes = '', time = '-1'): Promise<Read[]> {
	const query = `localidades=N3[all]${classes && `&classificacao=${classes}`}`;
	const found = JSON.parse(
		await text(`${API}/${table}/periodos/${time}/variaveis/${variable}?${query}`)
	) as Answer;
	if (found.length !== 1) throw new Error(`IBGE ${table}: ${found.length} variables answered`);
	return found[0].resultados.map(({ series }) => {
		const years = new Set(series.flatMap((s) => Object.keys(s.serie)));
		if (years.size !== 1) throw new Error(`IBGE ${table}: ${years.size} times answered`);
		const [year] = years;
		const values = new Map<string, number>();
		for (const { localidade, serie } of series) {
			const code = STATES[localidade.id];
			if (!code) throw new Error(`IBGE ${table}: no state ${localidade.id}`);
			values.set(code, Number(serie[year]));
		}
		return { year: Number(year), values };
	});
}

async function one(table: number, variable: number, classes = '', time = '-1'): Promise<Read> {
	const found = await ask(table, variable, classes, time);
	if (found.length !== 1) throw new Error(`IBGE ${table}: ${found.length} answers, not one`);
	return found[0];
}

// The ages of 65 and over, in the groups the census counts them by.
const OLD = [93096, 93097, 93098, 49108, 49109, 60040, 60041, 6653];

export const figures: Fetch = async (units) => {
	const each = (f: (code: string) => number): Found['values'] =>
		Object.fromEntries(units.map((u) => [u.id, f(u.code)]));
	const of = (read: Read) => each((code) => read.values.get(code)!);

	// ---------- People on 1 July ----------
	const people = await one(6579, 9324);
	if (!(people.year >= THIS_YEAR - 1)) throw new Error(`IBGE estimates: newest is ${people.year}`);

	// ---------- The census of 2022 ----------
	const counted = await one(4714, 93);
	if (counted.year !== 2022) throw new Error(`IBGE census: it is of ${counted.year}`);
	const area = await one(4714, 6318);
	// How many more people than in 2010.
	const more = await one(4709, 5936);
	const urban = await one(9923, 1000093, '1[1]');
	const age = await one(9515, 10613);
	const indigenous = await one(9605, 1000093, '86[2780]', '2022');
	const lettered = await one(9543, 2513, '2[6794]|86[95251]|287[100362]');
	const sewers = await one(6805, 1000381, '11558[46290]');
	// The first answer is everyone; the rest are the groups of 65 and over.
	const [everyone, ...old] = await ask(
		9514,
		93,
		`2[6794]|287[100362,${OLD.join(',')}]|286[113635]`
	);
	if (old.length !== OLD.length) throw new Error(`IBGE ages: ${old.length} groups of 65 and over`);

	// ---------- The economy: in thousands of reais ----------
	const output = await one(5938, 37);
	if (!(output.year >= THIS_YEAR - 4)) throw new Error(`IBGE output: newest is ${output.year}`);

	const get = (read: Read, code: string) => read.values.get(code)!;
	return {
		population: { year: people.year, values: of(people) },
		density: { year: people.year, values: each((c) => get(people, c) / get(area, c)) },
		growth: {
			year: 2022,
			values: each((c) => (get(more, c) / (get(counted, c) - get(more, c))) * 100)
		},
		cities: { year: 2022, values: of(urban) },
		'median-age': { year: 2022, values: of(age) },
		'over-65': {
			year: 2022,
			values: each(
				(c) => (old.reduce((sum, group) => sum + get(group, c), 0) / get(everyone, c)) * 100
			)
		},
		indigenous: { year: 2022, values: of(indigenous) },
		area: { year: 2022, values: of(area) },
		gdp: { year: output.year, values: each((c) => get(output, c) * 1000) },
		// IBGE has no count or estimate of the people of 2023: the census is the nearest.
		'gdp-per-person': {
			year: output.year,
			values: each((c) => (get(output, c) * 1000) / get(counted, c))
		},
		illiteracy: { year: 2022, values: each((c) => 100 - get(lettered, c)) },
		sewers: { year: 2022, values: of(sewers) }
	};
};
