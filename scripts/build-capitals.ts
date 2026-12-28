// Finds where each capital is and writes its place on the map. Run with `pnpm capitals`
// (after `pnpm geo`; it needs the network). The browser never calls Natural Earth.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { geoDistance } from 'd3-geo';
import { COUNTRIES } from '../src/lib/data/countries.ts';
import { mapProjection } from './projection.ts';

// Natural Earth's towns and cities, pinned to one release so a rerun gives the same file.
const URL =
	'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_10m_populated_places_simple.geojson';
const EARTH_KM = 6371;
// A city of the right name further than this from the middle of the country is taken to
// be another city of that name, and stops the script. Only Russia is big enough, and its
// capital far enough to one side, for the real one to be further.
const TOO_FAR_KM = 2500;
const FAR_APART = ['russia'];

// Capitals Natural Earth spells differently: the app's name -> theirs.
const ALIASES: Record<string, string> = {
	'Djibouti City': 'Djibouti',
	"Sana'a": 'Sanaa',
	Copenhagen: 'København',
	'Andorra la Vella': 'Andorra',
	Macao: 'Macau',
	'South Tarawa': 'Tarawa',
	Hagåtña: 'Agana',
	// Palau's capital is in the state of Melekeok, which is how Natural Earth lists it.
	Ngerulmud: 'Melekeok',
	// Cockburn Town is the town on Grand Turk.
	'Cockburn Town': 'Grand Turk',
	// The government of the Northern Mariana Islands sits at Capitol Hill, on Saipan.
	Saipan: 'Capitol Hill'
};

// Capitals Natural Earth does not list: mostly the towns of small island territories.
// [longitude, latitude] of the town, to about a kilometre.
const BY_HAND: Record<string, [lon: number, lat: number]> = {
	'equatorial-guinea': [10.82, 1.59], // Ciudad de la Paz, the capital since 2026
	'saint-helena': [-5.72, -15.93], // Jamestown
	mayotte: [45.23, -12.78], // Mamoudzou
	reunion: [55.45, -20.88], // Saint-Denis
	'northern-cyprus': [33.36, 35.19], // North Nicosia
	guernsey: [-2.54, 49.46], // Saint Peter Port
	jersey: [-2.11, 49.19], // Saint Helier
	'saint-pierre-and-miquelon': [-56.17, 46.78], // Saint-Pierre
	'u-s-virgin-islands': [-64.93, 18.34], // Charlotte Amalie
	'british-virgin-islands': [-64.62, 18.43], // Road Town
	anguilla: [-63.05, 18.22], // The Valley
	'saint-martin': [-63.08, 18.07], // Marigot
	'sint-maarten': [-63.05, 18.02], // Philipsburg
	'saint-barthelemy': [-62.85, 17.9], // Gustavia
	montserrat: [-62.21, 16.79], // Brades
	nauru: [166.92, -0.55], // Yaren
	'norfolk-island': [167.96, -29.06], // Kingston
	'wallis-and-futuna': [-176.17, -13.28], // Mata-Utu
	'pitcairn-islands': [-130.1, -25.07] // Adamstown
};

// Places with no capital to mark: countries.ts says so in the capital's name.
const NONE = /^none\b/i;

type City = { name: string; lon: number; lat: number; capital: boolean };

/** A name with accents, case and punctuation taken out, for matching. */
const fold = (name: string) =>
	name
		.normalize('NFD')
		.replace(/[̀-ͯ]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, ' ')
		.trim()
		.replace(/^st /, 'saint ');

/** The capital to mark: the first one named, without any note in brackets. */
export const firstCapital = (capital: string) => capital.split(/ \(| and /)[0].trim();

const here = dirname(fileURLToPath(import.meta.url));
const out = resolve(here, '../src/lib/data/generated');
const centres = (
	JSON.parse(readFileSync(resolve(out, 'meta.json'), 'utf8')) as {
		points: Record<string, { lat: number; lon: number }>;
	}
).points;

const response = await fetch(URL);
if (!response.ok) throw new Error(`Natural Earth answered ${response.status}`);
const { features } = (await response.json()) as {
	features: {
		properties: { name: string; nameascii: string | null; featurecla: string };
		geometry: { coordinates: [number, number] };
	}[];
};

const cities = new Map<string, City[]>();
for (const { properties, geometry } of features) {
	const [lon, lat] = geometry.coordinates;
	// A country's capital, as opposed to a province's: St. John's in Antigua, not Newfoundland.
	const city = { name: properties.name, lon, lat, capital: /^Admin-0/.test(properties.featurecla) };
	for (const key of new Set([fold(properties.name), fold(properties.nameascii ?? '')])) {
		if (key) cities.set(key, [...(cities.get(key) ?? []), city]);
	}
}

const { place } = mapProjection();
const round = (n: number, digits = 1) => Number(n.toFixed(digits));
const km = (a: [number, number], b: [number, number]) => geoDistance(a, b) * EARTH_KM;

const capitals: Record<
	string,
	{ name: string; x: number; y: number; lat: number; lon: number; k: number }
> = {};
const missing: string[] = [];

for (const country of COUNTRIES) {
	if (NONE.test(country.capital)) continue;
	const name = firstCapital(country.capital);
	const centre = centres[country.id];
	const from: [number, number] = [centre.lon, centre.lat];
	const named = cities.get(fold(ALIASES[name] ?? name)) ?? [];
	// A capital of that name before any other city of that name; then the nearest.
	const nearest = [...named].sort(
		(a, b) =>
			Number(b.capital) - Number(a.capital) || km(from, [a.lon, a.lat]) - km(from, [b.lon, b.lat])
	)[0];
	const found =
		BY_HAND[country.id] ??
		(nearest &&
		(km(from, [nearest.lon, nearest.lat]) < TOO_FAR_KM || FAR_APART.includes(country.id))
			? ([nearest.lon, nearest.lat] as [number, number])
			: undefined);
	if (!found) {
		missing.push(`${country.id} (${name})`);
		continue;
	}
	const [lon, lat] = found;
	// The islands of Oceania east of the date line are drawn in the strip past 180°.
	const east = country.continent === 'oceania' && lon < 0 ? lon + 360 : lon;
	const [x, y] = place(east, lat);
	// Kilometres to one map unit here, so the app can turn a distance on the map into km.
	const step = 0.5;
	const [x1] = place(east + step, lat);
	const [, y1] = place(east, lat + (lat > 80 ? -step : step));
	const across = km([lon, lat], [lon + step, lat]) / Math.abs(x1 - x);
	const up = km([lon, lat], [lon, lat + (lat > 80 ? -step : step)]) / Math.abs(y1 - y);
	capitals[country.id] = {
		name,
		x: round(x),
		y: round(y),
		lat: round(lat, 2),
		lon: round(lon, 2),
		k: round((across + up) / 2)
	};
}

if (missing.length) {
	throw new Error(
		`No place found for ${missing.length} capitals. Add each to ALIASES or BY_HAND:\n${missing.join('\n')}`
	);
}

writeFileSync(resolve(out, 'capitals.json'), JSON.stringify(capitals));
console.log(`${Object.keys(capitals).length} capitals`);
