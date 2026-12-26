// Where the site lives: what search engines are told.

/** The one address the site answers at. `www` and `http` both redirect here. */
export const SITE = 'https://learnmaps.com';

/** The full address of a page, as search engines should know it: no query, no `www`. */
export function canonical(path: string): string {
	return SITE + path;
}
