// Checks one language's translated files against the English that scripts/i18n-source.ts
// wrote out: `node scripts/i18n-check.ts es`, or with some files' names to check only
// those: `node scripts/i18n-check.ts es data.json blurbs/africa.json`.
//
// For each file it says what the language does not have, what it has that English has
// not, and what it left in English. A language's messages (es/atlas.ts) are not checked
// here: their types are, by `pnpm check`.

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { OWN_FIELDS } from '../src/lib/i18n/overlay.ts';

const [code, ...only] = process.argv.slice(2);
if (!code) throw new Error('Which language? node scripts/i18n-check.ts es');

const root = resolve(import.meta.dirname, '..');
const source = join(root, '.cache/i18n/source');
const theirs = join(root, 'src/lib/i18n', code);
if (!existsSync(source)) throw new Error('Run node scripts/i18n-source.ts first');

/** Every .json file under a folder, by its path from the folder. */
function files(folder: string, from = folder): string[] {
	return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
		const path = join(folder, entry.name);
		if (entry.isDirectory()) return files(path, from);
		return entry.name.endsWith('.json') ? [relative(from, path)] : [];
	});
}

type Tree = { [key: string]: Tree | string };

/** Every piece of text in a file, by the path of keys to it. */
function leaves(tree: Tree, path: string[] = []): [string, string][] {
	return Object.entries(tree).flatMap(([key, value]) =>
		typeof value === 'string'
			? [[[...path, key].join(' / '), value]]
			: leaves(value, [...path, key])
	);
}

let faults = 0;
const say = (file: string, lines: string[]) => {
	if (!lines.length) return;
	faults += lines.length;
	console.log(`\n${file}: ${lines.length}`);
	for (const line of lines.slice(0, 40)) console.log(`  ${line}`);
	if (lines.length > 40) console.log(`  … and ${lines.length - 40} more`);
};

for (const file of files(source)) {
	if (only.length && !only.includes(file)) continue;
	const path = join(theirs, file);
	if (!existsSync(path)) {
		say(file, ['no such file']);
		continue;
	}
	let translated: Tree;
	try {
		translated = JSON.parse(readFileSync(path, 'utf8')) as Tree;
	} catch (error) {
		say(file, [`not JSON: ${(error as Error).message}`]);
		continue;
	}
	const english = new Map(leaves(JSON.parse(readFileSync(join(source, file), 'utf8')) as Tree));
	const got = new Map(leaves(translated));
	const lines: string[] = [];
	for (const [key, text] of english) {
		const mine = got.get(key);
		if (mine === undefined) lines.push(`missing: ${key}`);
		else if (!mine.trim() && text.trim()) lines.push(`empty: ${key}`);
		// A sentence of some length that is the same as the English was not translated. A
		// name can be the same in two languages, so short text is not counted.
		else if (mine === text && text.split(/\s+/).length > 5) lines.push(`still English: ${key}`);
	}
	// A language may add fields of its own to a row that English has: see OWN_FIELDS.
	const rows = new Set([...english.keys()].map((key) => key.slice(0, key.lastIndexOf(' / '))));
	for (const key of got.keys()) {
		const cut = key.lastIndexOf(' / ');
		const added = OWN_FIELDS.includes(key.slice(cut + 3)) && rows.has(key.slice(0, cut));
		if (!english.has(key) && !added) lines.push(`not in English: ${key}`);
	}
	say(file, lines);
}

console.log(faults ? `\n${faults} to put right.` : 'Nothing to put right.');
process.exitCode = faults ? 1 : 0;
