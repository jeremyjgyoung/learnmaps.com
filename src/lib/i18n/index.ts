// The words of the site in the language of the page.
//
// How it fits together:
//   - Each language is a folder beside this file (./en, ./es). Its index.ts has two parts:
//     `messages`, the sentences the pages and components write, and `data`, the names
//     and sentences of the tables under ../data (games, figures, places), by id.
//     Beside it, ./es/lands/usa.json has the words of one land's own table, fetched with
//     the land, and ./es/blurbs/ has the descriptions of the places (../data/blurbs.ts).
//   - English is the source. ./en/*.ts has the English messages, and the tables under
//     ../data have the English names (./overlay.ts). Every other language is translated
//     from those.
//   - A page is in one language from start to end: the root layout calls `use` before
//     anything is drawn, and a change of language loads the page again. So nothing here
//     is reactive, and nothing needs to be.
//   - Text is read when it is drawn, never when a module loads. A module that keeps a
//     sentence in a constant at its top keeps it in the wrong language: on the server one
//     module serves the pages of every language. Write `m.play.start` in the markup, or
//     in a function the markup calls.
//
// Messages: `m.<part>.<name>` is a string, or a function when the sentence has values in
// it: `m.round.score(8, 10)`. The whole sentence is one message, so that each language
// can put its words in its own order. ./format.ts has the plural, number and list forms.

import { localeOf, SOURCE, type Locale } from './locales.ts';
import { joined, setOverlay, wordsOfLand, type Overlay } from './overlay.ts';
import type { Messages } from './en/index.ts';

export type { Messages, Overlay };

/** Everything one language has. */
export type Language = { messages: Messages; data: Overlay };

let locale: Locale = localeOf(SOURCE);
let messages: Messages | null = null;

// The words of each language's tables so far: what its index.ts has, and what each land
// opened since has added.
const words: Record<string, Overlay> = {};

// Each language is a file of its own, fetched when a page in that language opens.
const languages = import.meta.glob<Language>('./*/index.ts', { import: 'default' });

/** Fetches a language. The root layout's `load` waits for it before a page is drawn. */
export async function loadLanguage(code: string): Promise<Language> {
	const fetchIt = languages[`./${localeOf(code).code}/index.ts`];
	if (!fetchIt) throw new Error(`The site has no language "${code}"`);
	return fetchIt();
}

/** Whether a language has its folder yet. ./languages.test.ts checks that every one has. */
export function hasLanguage(code: string): boolean {
	return `./${code}/index.ts` in languages;
}

/** Puts a language in use. Called by the root layout as it starts to draw a page. */
export function use(code: string, language: Language): void {
	locale = localeOf(code);
	messages = language.messages;
	setOverlay((words[locale.code] ??= language.data));
}

// A land's own table (its states, their capitals and figures) in each language.
const lands = import.meta.glob<Overlay>('./*/lands/*.json', { import: 'default' });
const landsAsked: Record<string, Promise<void>> = {};

/**
 * Fetches the words of one land's table in a language, and adds them to the language's
 * own. Safe to call more than once. A language with no file for the land shows the land
 * in English.
 */
export function loadLandWords(id: string, code: string = locale.code): Promise<void> {
	const fetchIt = lands[`./${code}/lands/${id}.json`];
	if (!fetchIt) return Promise.resolve();
	return (landsAsked[`${code}/${id}`] ??= fetchIt().then((more) => {
		words[code] = joined(words[code] ?? {}, wordsOfLand(id, more));
		if (locale.code === code) setOverlay(words[code]);
	}));
}

/** The language in use: its code, its `Intl` tag and the way its lines run. */
export function lang(): Locale {
	return locale;
}

/** The messages of the language in use: `m.play.start`, `m.round.score(8, 10)`. */
export const m: Messages = new Proxy({} as Messages, {
	get(_, part: string) {
		if (!messages) {
			throw new Error(`m.${part} was read before a language was in use (see i18n/index.ts)`);
		}
		return messages[part as keyof Messages];
	}
});
