// Writes out the English of every name and sentence the tables under src/lib/data hold,
// and of every description, for the people who translate the site:
// `node scripts/i18n-source.ts`. The files go in .cache/i18n/source, which git does not
// track: they are a copy, made new each time.
//
// src/lib/i18n/tables.ts says which fields of the tables are translated. This script
// reads the same list, so the two cannot disagree. A language's own files have the same
// names and the same shape:
//
//   data.json            src/lib/i18n/es/data.json            table, id, field
//   lands/usa.json       src/lib/i18n/es/lands/usa.json       table, id, field
//   blurbs/africa.json   src/lib/i18n/es/blurbs/africa.json   place id
//
// src/lib/i18n/languages.test.ts checks each language against the English.
//
// Run it again after any change to the text of a table, and translate what changed.

import { mkdirSync, writeFileSync } from 'node:fs';
import { LANDS } from '../src/lib/data/lands/index.ts';
import type { LandTable } from '../src/lib/data/lands/types.ts';
import { sourceText } from '../src/lib/i18n/overlay.ts';
import { localizeLand } from '../src/lib/i18n/tables.ts';

const out = new URL('../.cache/i18n/source/', import.meta.url);
mkdirSync(new URL('lands/', out), { recursive: true });
mkdirSync(new URL('blurbs/lands/', out), { recursive: true });

/** A copy of the tables so far, to tell a land's own rows from what was there before it. */
const snapshot = () => JSON.parse(JSON.stringify(sourceText())) as Record<string, Rows>;
type Rows = Record<string, Record<string, string>>;

const write = (file: string, tables: Record<string, Rows>) => {
	writeFileSync(new URL(file, out), `${JSON.stringify(tables, null, '\t')}\n`);
	const rows = Object.values(tables).flatMap((t) => Object.values(t));
	const words = rows
		.flatMap((r) => Object.values(r))
		.join(' ')
		.split(/\s+/).length;
	console.log(`${file}: ${rows.length} rows, ${words} words`);
};

// Loading tables.ts has already done the tables the whole site uses.
write('data.json', snapshot());

for (const land of LANDS) {
	const before = snapshot();
	const { TABLE } = (await import(`../src/lib/data/lands/${land.id}.ts`)) as { TABLE: LandTable };
	localizeLand(TABLE);
	const after = snapshot();
	// What this land added: new tables, and new rows of the tables that were there.
	const own: Record<string, Rows> = {};
	for (const [table, rows] of Object.entries(after)) {
		for (const [id, fields] of Object.entries(rows)) {
			if (before[table]?.[id]) continue;
			(own[table] ??= {})[id] = fields;
		}
	}
	write(`lands/${land.id}.json`, own);
	// The next land may have some of the same words ("State", in Brazil and in Mexico).
	// They go in its file too: a page of Brazil never reads the words of Mexico.
	const source = sourceText() as Record<string, Rows>;
	for (const [table, rows] of Object.entries(own)) {
		for (const id of Object.keys(rows)) delete source[table][id];
	}
}

// The descriptions: a file for each continent (the Americas share one) and for each land.
const text = (file: string, blurbs: Record<string, string>) => {
	writeFileSync(new URL(file, out), `${JSON.stringify(blurbs, null, '\t')}\n`);
	const words = Object.values(blurbs).join(' ').split(/\s+/).length;
	console.log(`${file}: ${Object.keys(blurbs).length} descriptions, ${words} words`);
};
for (const [file, name] of Object.entries({
	africa: 'AFRICA',
	americas: 'AMERICAS',
	asia: 'ASIA',
	europe: 'EUROPE',
	oceania: 'OCEANIA'
})) {
	const blurbs = (await import(`../src/lib/data/blurbs/${file}.ts`)) as Record<
		string,
		Record<string, string>
	>;
	text(`blurbs/${file}.json`, blurbs[name]);
}
for (const land of LANDS) {
	const { BLURBS } = (await import(`../src/lib/data/blurbs/lands/${land.id}.ts`)) as {
		BLURBS: Record<string, string>;
	};
	text(`blurbs/lands/${land.id}.json`, BLURBS);
}
