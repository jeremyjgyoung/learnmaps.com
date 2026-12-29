// The names and sentences of the tables under ../data, in the language of the page.
//
// The tables are written in English, and stay so: the build scripts read them, and an id
// is made from an English name. A language has its own words for them in its `data`,
// by table, id and field. `localize` makes a field of a row read from there, and from
// the English where a language has nothing. The call sites do not change: `game.name`
// is the name in the language in use.
//
// Keep this file free of anything only the site's bundler knows: the script that writes
// out the English for the translators (scripts/i18n-source.ts) loads it with Node.

type Fields = { readonly [field: string]: string };

/** One language's words for the tables: table, id, field. */
export type Overlay = { readonly [table: string]: { readonly [id: string]: Fields } };

let data: Overlay = {};

/** Puts a language's words in use. Called by `use` in ./index.ts. */
export function setOverlay(overlay: Overlay): void {
	data = overlay;
}

/** Two sets of words as one. A land's words are fetched with the land and added so. */
export function joined(a: Overlay, b: Overlay): Overlay {
	const whole: Record<string, Overlay[string]> = { ...a };
	for (const [table, rows] of Object.entries(b)) whole[table] = { ...whole[table], ...rows };
	return whole;
}

// The English of every field made to read in the language of the page, for the people who
// translate it and for the test that every language has every one.
const catalogue: Record<string, Record<string, Record<string, string>>> = {};
const sources = new WeakMap<object, Record<string, string>>();

/** The English of every localized field so far: table, id, field. */
export function sourceText(): Overlay {
	return catalogue;
}

/**
 * Makes the named fields of each row read in the language of the page. A row is known by
 * its `id`, or by what `key` gives. A field that a row does not have is left alone.
 */
export function localize<T extends object>(
	table: string,
	rows: Iterable<T>,
	fields: readonly (keyof T & string)[],
	key: (row: T) => string = (row) => (row as { id: string }).id
): void {
	const known = (catalogue[table] ??= {});
	for (const row of rows) {
		const id = key(row);
		const english = sources.get(row) ?? {};
		for (const field of fields) {
			const text = row[field];
			// A field already made to read in the language of the page is left as it is.
			if (typeof text !== 'string' || field in english) continue;
			english[field] = text;
			Object.defineProperty(row, field, {
				get: () => data[table]?.[id]?.[field] ?? text,
				enumerable: true,
				configurable: true
			});
		}
		sources.set(row, english);
		known[id] = { ...known[id], ...english };
	}
}

/**
 * Makes one field of each row read in the language of the page, where many rows have the
 * same words: a country's status ("UN member state"), a region ("West Africa"). The
 * words are known by their English, so each is translated once and not once for a row.
 * `land` is the land the rows are of, when they are one land's: see `wordsOfLand`.
 */
export function localizeShared<T extends object>(
	table: string,
	rows: Iterable<T>,
	field: keyof T & string,
	land?: string
): void {
	const known = (catalogue[table] ??= {});
	for (const row of rows) {
		const text = row[field];
		const english = sources.get(row) ?? {};
		if (typeof text !== 'string' || field in english) continue;
		english[field] = text;
		sources.set(row, english);
		known[text] = { name: text };
		Object.defineProperty(row, field, {
			get: () => data[table]?.[land ? `${land}/${text}` : text]?.name ?? text,
			enumerable: true,
			configurable: true
		});
	}
}

/** The tables of words that the rows of one land share, known by their English. */
const SHARED_IN_LAND = ['unit-kinds', 'unit-languages'];

/**
 * One land's words, with the land's id before those its rows share. The same English is
 * not the same word in two lands: a province is 州 in Canada and 省 in China.
 */
export function wordsOfLand(land: string, words: Overlay): Overlay {
	return Object.fromEntries(
		Object.entries(words).map(([table, rows]) => [
			table,
			SHARED_IN_LAND.includes(table)
				? Object.fromEntries(Object.entries(rows).map(([id, row]) => [`${land}/${id}`, row]))
				: rows
		])
	);
}

/**
 * A copy of some rows put together as one, that still reads in the language of the page.
 * `{ ...a, ...b }` reads every field once, there and then, and keeps that language for
 * good; this keeps each field as it is, to be read when it is drawn.
 */
export function merged<A extends object, B extends object>(a: A, b: B): A & B;
export function merged<A extends object, B extends object, C extends object>(
	a: A,
	b: B,
	c: C
): A & B & C;
export function merged(...parts: object[]): object {
	const whole = {};
	for (const part of parts) {
		Object.defineProperties(whole, Object.getOwnPropertyDescriptors(part));
	}
	return whole;
}

/**
 * The fields a language may add to a row, that English does not have. `inSentence` is a
 * name as a sentence takes it, where that is not the plain name: French "la France",
 * Portuguese "o Brasil". `also` is what else people call a country, with a comma between
 * two names: Korean "한국, 남한" for 대한민국. A typed answer may be any of them. A language
 * gives a field for the rows that need it and no others.
 */
export const OWN_FIELDS: readonly string[] = ['inSentence', 'also'];

/** A field that a language added to a row, or undefined: `own('countries', id, 'inSentence')`. */
export function own(table: string, id: string, field: string): string | undefined {
	return data[table]?.[id]?.[field];
}

/**
 * A row's field in English, whatever the language of the page: for an id made from a
 * name, and for a typed answer, which may be the English name in any language.
 */
export function english<T extends object>(row: T, field: keyof T & string): string {
	return sources.get(row)?.[field] ?? (row[field] as string);
}

/**
 * A sentence of a table that is a plain map of ids to text, with no rows to hold a
 * field: `textOf('extra-names', id, 'name', english)`.
 */
export function textOf(table: string, id: string, field: string, fallback: string): string {
	((catalogue[table] ??= {})[id] ??= {})[field] = fallback;
	return data[table]?.[id]?.[field] ?? fallback;
}
