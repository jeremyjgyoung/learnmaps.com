// English: the source every other language is translated from.
//
// The messages are in a file for each part of the site. The names and sentences of the
// tables under ../../data are in those tables, in English, so `data` here is empty.
// The text follows Simplified Technical English (ASD-STE100): see ../../data/blurbs.ts.

import type { Language } from '../index.ts';
import { account } from './account.ts';
import { atlas } from './atlas.ts';
import { games } from './games.ts';
import { learn } from './learn.ts';
import { naming } from './naming.ts';
import { quiz } from './quiz.ts';
import { round } from './round.ts';
import { shell } from './shell.ts';

const messages = { shell, atlas, learn, round, quiz, games, naming, account };

/** The same shape, with any words in it: a translation does not repeat the English ones. */
type AnyWords<T> = T extends string
	? string
	: T extends (...given: infer Given) => infer Said
		? (...given: Given) => AnyWords<Said>
		: { [K in keyof T]: AnyWords<T[K]> };

/** The shape every language's messages have. */
export type Messages = AnyWords<typeof messages>;

export default { messages, data: {} } satisfies Language;
