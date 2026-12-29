// Where the site lives: what search engines are told, and where to write to it.

/** The one address the site answers at. `www` and `http` both redirect here. */
export const SITE = 'https://learnmaps.com';

/** Where a visitor writes to us. Shown on /privacy and /terms, and Google's contact for the sign-in. */
export const CONTACT_EMAIL = 'hello@learnmaps.com';

/** The full address of a page, as search engines should know it: no query, no `www`. */
export function canonical(path: string): string {
	return SITE + path;
}
