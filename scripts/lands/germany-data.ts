// Where the figures of Germany's states come from. Both sources can be read by anyone
// without a key:
//   Eurostat  its regional statistics, whose first level of regions in Germany is
//             exactly the 16 states
//   DWD       the German weather service's averages of each year's weather over each
//             state, which give none for the three city-states alone
import { regionalFigures } from '../eurostat.ts';
import { text } from '../fetching.ts';
import type { Fetch, Found } from './types.ts';

// The states by Eurostat's code for each (NUTS level 1), and by the German name the
// weather service files each under.
const STATES: Record<string, { region: string; weather?: string }> = {
	BW: { region: 'DE1', weather: 'Baden-Wuerttemberg' },
	BY: { region: 'DE2', weather: 'Bayern' },
	BE: { region: 'DE3' },
	BB: { region: 'DE4', weather: 'Brandenburg' },
	HB: { region: 'DE5' },
	HH: { region: 'DE6' },
	HE: { region: 'DE7', weather: 'Hessen' },
	MV: { region: 'DE8', weather: 'Mecklenburg-Vorpommern' },
	NI: { region: 'DE9', weather: 'Niedersachsen' },
	NW: { region: 'DEA', weather: 'Nordrhein-Westfalen' },
	RP: { region: 'DEB', weather: 'Rheinland-Pfalz' },
	SL: { region: 'DEC', weather: 'Saarland' },
	SN: { region: 'DED', weather: 'Sachsen' },
	ST: { region: 'DEE', weather: 'Sachsen-Anhalt' },
	SH: { region: 'DEF', weather: 'Schleswig-Holstein' },
	TH: { region: 'DEG', weather: 'Thueringen' }
};

const DWD = 'https://opendata.dwd.de/climate_environment/CDC/regional_averages_DE/annual';
// The thirty years the weather of a place is by custom averaged over.
const NORMAL = [1991, 2020] as const;

/** The average over the thirty years of one kind of weather, by the state's German name. */
async function weather(folder: string, file: string): Promise<Map<string, number>> {
	const lines = (await text(`${DWD}/${folder}/${file}`)).split('\n').map((line) => line.split(';'));
	const head = lines.find((cells) => cells[0].trim() === 'Jahr')?.map((cell) => cell.trim());
	if (!head) throw new Error(`DWD ${file}: no heading`);
	const years = lines.filter((cells) => {
		const year = Number(cells[0]);
		return year >= NORMAL[0] && year <= NORMAL[1];
	});
	if (years.length !== NORMAL[1] - NORMAL[0] + 1)
		throw new Error(`DWD ${file}: ${years.length} years`);
	return new Map(
		head.map((name, i) => [
			name,
			years.reduce((sum, cells) => sum + Number(cells[i]), 0) / years.length
		])
	);
}

export const figures: Fetch = async (units) => {
	const regional = await regionalFigures(
		units,
		Object.fromEntries(units.map((u) => [u.code, [STATES[u.code].region]]))
	);

	// ---------- The weather service: a state with no name there has no figure ----------
	const climate = async (folder: string, file: string): Promise<Found['values']> => {
		const found = await weather(folder, file);
		const values: Found['values'] = {};
		for (const unit of units) {
			const name = STATES[unit.code].weather;
			if (!name) continue;
			const value = found.get(name);
			if (value === undefined) throw new Error(`DWD ${file}: no ${name}`);
			values[unit.id] = value;
		}
		return values;
	};

	return {
		...regional,
		temperature: {
			year: NORMAL[1],
			values: await climate('air_temperature_mean', 'regional_averages_tm_year.txt')
		},
		rain: {
			year: NORMAL[1],
			values: await climate('precipitation', 'regional_averages_rr_year.txt')
		},
		sunshine: {
			year: NORMAL[1],
			values: await climate('sunshine_duration', 'regional_averages_sd_year.txt')
		}
	};
};
