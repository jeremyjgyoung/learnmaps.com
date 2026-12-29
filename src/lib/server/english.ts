// The pictures the server draws (a page's card, a challenge's card) are in English: their
// fonts have Latin letters only, and one picture serves a page in every language.
//
// The server answers many requests at once, each in its own language, and the language
// in use is one for them all (i18n/index.ts). So a picture puts English in use itself,
// and reads all of its words before anything waits: nothing can change the language
// between the two.

import english from '#lib/i18n/en/index.ts';
import { use } from '#lib/i18n/index.ts';

/** Puts English in use. Read the words straight after, with no `await` between. */
export function useEnglish(): void {
	use('en', english);
}
