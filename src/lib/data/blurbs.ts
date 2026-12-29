// A short description of every place, by place id.
//
// The text follows Simplified Technical English (ASD-STE100) as far as a text about geography
// can: no sentence is longer than 25 words, the verbs are active and in the simple present or
// the simple past, a sentence has one idea, and the text has no idioms. Names of places and
// terms of geography ("savanna", "atoll") stay as they are. blurbs.test.ts checks the rules a
// program can check.
//
// A blurb says what the country card does not already show, so it does not repeat the capital,
// the continent or the ranked figures. Facts that change from year to year have "about".
//
// The text of each continent is a file of its own in blurbs/, and each file is its own chunk:
// a page fetches only the continents whose places it shows. Each land's units (the 50
// states of the United States) have a file of their own in blurbs/lands/, written to the
// same rules.

import type { ContinentId } from '#lib/data/countries.ts';
import { lang } from '#lib/i18n/index.ts';

export type Blurbs = Record<string, string>;

// The same text in each other language: i18n/es/blurbs/africa.json, by place id. A
// language that has no file for a continent or a land shows the English.
const translated = import.meta.glob<Blurbs>('../i18n/*/blurbs/**/*.json', { import: 'default' });

function inLanguage(file: string, english: () => Promise<Blurbs>): Promise<Blurbs> {
	const read = translated[`../i18n/${lang().code}/blurbs/${file}.json`];
	return read ? read() : english();
}

/** The blurbs of the places in one continent. North and South America share a file. */
export function blurbsIn(continent: ContinentId): Promise<Blurbs> {
	const file =
		continent === 'north-america' || continent === 'south-america' ? 'americas' : continent;
	return inLanguage(file, () => englishIn(continent));
}

function englishIn(continent: ContinentId): Promise<Blurbs> {
	switch (continent) {
		case 'africa':
			return import('#lib/data/blurbs/africa.ts').then((m) => m.AFRICA);
		case 'asia':
			return import('#lib/data/blurbs/asia.ts').then((m) => m.ASIA);
		case 'europe':
			return import('#lib/data/blurbs/europe.ts').then((m) => m.EUROPE);
		case 'north-america':
		case 'south-america':
			return import('#lib/data/blurbs/americas.ts').then((m) => m.AMERICAS);
		case 'oceania':
			return import('#lib/data/blurbs/oceania.ts').then((m) => m.OCEANIA);
	}
}

// Each land's text is a file of its own in blurbs/lands/, named for the land.
const lands = import.meta.glob<Blurbs>('./blurbs/lands/*.ts', { import: 'BLURBS' });

/** The blurbs of a land's units: the 50 states of the United States, say. */
export function blurbsOfLand(id: string): Promise<Blurbs> {
	const read = lands[`./blurbs/lands/${id}.ts`];
	return inLanguage(`lands/${id}`, () => (read ? read() : Promise.resolve({})));
}
