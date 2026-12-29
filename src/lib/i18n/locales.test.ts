import { describe, expect, it } from 'vitest';
import { inLocale, LOCALES, localeOf, PLANNED, split } from './locales.ts';

describe('the address of a page in a language', () => {
	it('reads the language from the start of an address', () => {
		expect(split('/id/play/flags')).toEqual({ code: 'id', path: '/play/flags' });
		expect(split('/id')).toEqual({ code: 'id', path: '/' });
		expect(split('/ja/')).toEqual({ code: 'ja', path: '/' });
	});

	it('takes an address with no language as English', () => {
		expect(split('/play/flags')).toEqual({ code: 'en', path: '/play/flags' });
		expect(split('/')).toEqual({ code: 'en', path: '/' });
	});

	it('does not take a page for a language', () => {
		// English has no code of its own, and a land or a section is not a language.
		for (const path of ['/en', '/india', '/usa/states', '/api/sync', '/s/abc']) {
			expect(split(path)).toEqual({ code: 'en', path });
		}
	});

	it('puts the code first, and leaves English as it is', () => {
		expect(inLocale('/play', 'id')).toBe('/id/play');
		expect(inLocale('/', 'id')).toBe('/id');
		expect(inLocale('/?at=peru', 'id')).toBe('/id?at=peru');
		expect(inLocale('/play', 'en')).toBe('/play');
	});

	it('gives back the page it started from', () => {
		for (const { code } of LOCALES) {
			for (const path of ['/', '/play', '/atlas/median-age', '/usa/learn']) {
				expect(split(inLocale(path, code))).toEqual({ code, path });
			}
		}
	});

	it('gives no address to a language that is not complete, or that the site does not have', () => {
		const waiting = PLANNED.filter((l) => !LOCALES.some((ready) => ready.code === l.code));
		for (const code of ['ko', ...waiting.map((l) => l.code)]) {
			expect(split(`/${code}/play`)).toEqual({ code: 'en', path: `/${code}/play` });
		}
	});

	it('is to have thirteen languages, two of them written from right to left', () => {
		expect(PLANNED).toHaveLength(13);
		expect(PLANNED.filter((l) => l.dir === 'rtl').map((l) => l.code)).toEqual(['ar', 'ur']);
		expect(localeOf('xx').code).toBe('en');
	});
});
