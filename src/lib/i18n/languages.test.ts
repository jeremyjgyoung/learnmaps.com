// Every language has every word. A sentence that a language does not have is shown in
// English, with no error, so nothing but these checks would tell of it.

import { describe, expect, it } from 'vitest';
import { LANDS } from '../data/lands/index.ts';
import type { LandTable } from '../data/lands/types.ts';
import english from './en/index.ts';
import { loadLandWords, loadLanguage, use, type Language, type Overlay } from './index.ts';
import { LOCALES, SOURCE } from './locales.ts';
import { OWN_FIELDS, sourceText } from './overlay.ts';
import { localizeLand } from './tables.ts';

type Blurbs = Record<string, string>;

const languages = import.meta.glob<Language>('./*/index.ts', { import: 'default', eager: true });
const landWords = import.meta.glob<Overlay>('./*/lands/*.json', { import: 'default', eager: true });
const blurbs = import.meta.glob<Blurbs>('./*/blurbs/**/*.json', { import: 'default', eager: true });

// The English of the tables: what the whole site uses, then each land's own.
const tables = import.meta.glob<LandTable>(
	['../data/lands/*.ts', '!../data/lands/index.ts', '!../data/lands/types.ts'],
	{ import: 'TABLE', eager: true }
);
const copy = () => JSON.parse(JSON.stringify(sourceText())) as Overlay;
const shared = copy();
const ofLand: Record<string, Overlay> = {};
for (const land of LANDS) {
	const before = copy();
	localizeLand(tables[`../data/lands/${land.id}.ts`]);
	const own: Record<string, Record<string, Record<string, string>>> = {};
	for (const [table, rows] of Object.entries(copy())) {
		for (const [id, fields] of Object.entries(rows)) {
			if (!before[table]?.[id]) (own[table] ??= {})[id] = fields;
		}
	}
	ofLand[land.id] = own;
	// Words that two lands share are each land's own ("State", in Brazil and in Mexico).
	for (const [table, rows] of Object.entries(own)) {
		for (const id of Object.keys(rows)) {
			delete (sourceText() as Record<string, Record<string, unknown>>)[table][id];
		}
	}
}

// The English descriptions, by the file each is in.
const englishBlurbs = import.meta.glob<Record<string, Blurbs>>('../data/blurbs/**/*.ts', {
	eager: true
});
const descriptions: Record<string, Blurbs> = {};
for (const [path, file] of Object.entries(englishBlurbs)) {
	if (path.includes('.test.')) continue;
	const name = path.replace('../data/blurbs/', '').replace(/\.ts$/, '');
	descriptions[name] = Object.values(file)[0];
}

/** Every message of a part, by its path: "round.results.score". A function is "()". */
function shape(value: unknown, path = ''): string[] {
	if (typeof value === 'string') return [path];
	if (typeof value === 'function') return [`${path}()`];
	if (Array.isArray(value)) return [`${path}[${value.length}]`];
	if (value && typeof value === 'object') {
		return Object.entries(value).flatMap(([key, inner]) =>
			shape(inner, path ? `${path}.${key}` : key)
		);
	}
	return [`${path} (${typeof value})`];
}

/** What of `source` a language's words do not have, and what they have that it has not. */
function gaps(source: Overlay, words: Overlay): string[] {
	const found: string[] = [];
	for (const [table, rows] of Object.entries(source)) {
		for (const [id, fields] of Object.entries(rows)) {
			for (const field of Object.keys(fields)) {
				const given = words[table]?.[id]?.[field];
				// What is empty in English, such as the unit of a count, may be empty.
				if (given === undefined || (!given.trim() && fields[field].trim()))
					found.push(`no ${table} / ${id} / ${field}`);
			}
		}
	}
	for (const [table, rows] of Object.entries(words)) {
		for (const [id, fields] of Object.entries(rows)) {
			for (const field of Object.keys(fields)) {
				// A language may add a name as a sentence takes it, to a row that English has.
				if (OWN_FIELDS.includes(field) && source[table]?.[id]) continue;
				if (source[table]?.[id]?.[field] === undefined) {
					found.push(`not in English: ${table} / ${id} / ${field}`);
				}
			}
		}
	}
	return found;
}

describe('the languages', () => {
	it('each have a folder', () => {
		const without = LOCALES.filter((l) => !languages[`./${l.code}/index.ts`]).map((l) => l.name);
		expect(without).toEqual([]);
	});

	it('have descriptions for the same files in English', () => {
		expect(Object.keys(descriptions).sort()).toEqual(
			[
				...['africa', 'americas', 'asia', 'europe', 'oceania'],
				...LANDS.map((l) => `lands/${l.id}`)
			].sort()
		);
	});
});

const others = LOCALES.filter((l) => l.code !== SOURCE && languages[`./${l.code}/index.ts`]);

describe('a word that two lands share', () => {
	it('is each land’s own, whichever was opened last', async () => {
		use('ja', await loadLanguage('ja'));
		const kindIn = (land: string, id: string) =>
			tables[`../data/lands/${land}.ts`].units.find((u) => u.id === id)?.kind;
		await loadLandWords('canada', 'ja');
		await loadLandWords('china', 'ja');
		await loadLandWords('brazil', 'ja');
		expect(kindIn('canada', 'ca-ontario')).toBe('州');
		expect(kindIn('china', 'cn-sichuan')).toBe('省');
		expect(kindIn('brazil', 'br-acre')).toBe('州');
		use('en', english);
	});
});

describe.each(others)('$name', ({ code }) => {
	const language = languages[`./${code}/index.ts`];

	it('has every message, and no other', () => {
		expect(shape(language.messages)).toEqual(shape(english.messages));
	});

	it('has every name and sentence of the tables', () => {
		expect(gaps(shared, language.data)).toEqual([]);
	});

	it.each(LANDS.map((l) => l.id))('has every name and sentence of %s', (id) => {
		expect(gaps(ofLand[id], landWords[`./${code}/lands/${id}.json`] ?? {})).toEqual([]);
	});

	it.each(Object.keys(descriptions))('has every description of %s', (file) => {
		const theirs = blurbs[`./${code}/blurbs/${file}.json`] ?? {};
		const ours = descriptions[file];
		expect(Object.keys(ours).filter((id) => !theirs[id]?.trim())).toEqual([]);
		expect(Object.keys(theirs).filter((id) => !(id in ours))).toEqual([]);
	});
});
