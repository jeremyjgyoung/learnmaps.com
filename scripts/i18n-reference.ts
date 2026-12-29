// Writes the names that standard sources give for the places in each language, for the
// people who translate the site to start from: `node scripts/i18n-reference.ts <folder>`.
//
// Countries: the Unicode CLDR names that Node has (Intl.DisplayNames), by each place's
// code in src/lib/data/codes.ts. States and provinces: the names in Natural Earth's file
// of them (name_es, name_ja), which `pnpm land` keeps in .cache. Neither is always what a
// school atlas prints, so a translator checks each name, and the files this writes are
// not part of the site.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { CODES } from '../src/lib/data/codes.ts';
import { COUNTRIES } from '../src/lib/data/countries.ts';
import { LANDS } from '../src/lib/data/lands/index.ts';
import type { LandTable } from '../src/lib/data/lands/types.ts';
import { PLANNED, SOURCE } from '../src/lib/i18n/locales.ts';
import type { LandBuild } from './lands/types.ts';

const out = resolve(process.argv[2] ?? '.cache/i18n-reference');
mkdirSync(out, { recursive: true });

type Properties = Record<string, string> & { iso_a2: string; iso_3166_2: string };
const file = new URL('../.cache/ne_10m_admin_1_states_provinces.geojson', import.meta.url);
const shapes = (
	JSON.parse(readFileSync(file, 'utf8')) as { features: { properties: Properties }[] }
).features;

const field = (code: string) => `name_${code}`;

const lands = await Promise.all(
	LANDS.map(async (land) => {
		const { TABLE } = (await import(`../src/lib/data/lands/${land.id}.ts`)) as { TABLE: LandTable };
		// The United States has a build script of its own and no file here: its states are
		// known by the two letters that end their codes ("US-OH").
		const build = await import(`./lands/${land.id}.ts`).then(
			(file: { BUILD: LandBuild }) => file.BUILD,
			() => ({
				countries: [CODES[land.country]],
				unitOf: ({ iso_3166_2 }: { iso_3166_2: string }) => iso_3166_2.slice(3)
			})
		);
		return { table: TABLE, build };
	})
);

for (const locale of PLANNED) {
	if (locale.code === SOURCE) continue;
	const names = new Intl.DisplayNames(locale.tag, { type: 'region' });
	const countries: Record<string, string> = {};
	for (const country of COUNTRIES) {
		const code = CODES[country.id];
		const name = code ? names.of(code) : undefined;
		if (name && name !== code) countries[country.id] = name;
	}
	const units: Record<string, string> = {};
	for (const { table, build } of lands) {
		const byCode = new Map(table.units.map((u) => [u.code, u.id]));
		for (const { properties } of shapes) {
			if (!build.countries.includes(properties.iso_a2)) continue;
			const id = byCode.get(build.unitOf(properties as never) ?? '');
			const name = properties[field(locale.code)];
			if (id && name && !units[id]) units[id] = name;
		}
	}
	writeFileSync(
		resolve(out, `${locale.code}.json`),
		`${JSON.stringify({ countries, units }, null, '\t')}\n`
	);
	console.log(
		`${locale.code}: ${Object.keys(countries).length} of ${COUNTRIES.length} countries, ${Object.keys(units).length} units`
	);
}
