import { afterEach, describe, expect, it } from 'vitest';
import english from './i18n/en/index.ts';
import { loadLanguage, use } from './i18n/index.ts';
import { placesName, scopeName } from './scope.ts';

afterEach(() => use('en', english));

describe('where a round is played, in words', () => {
	it('is a continent, or everywhere', () => {
		expect(scopeName('europe')).toBe('Europe');
		expect(scopeName('world')).toBe('Everywhere');
	});

	it('says which places are in it', () => {
		expect(placesName('europe', false)).toBe('Europe · countries only');
		expect(placesName('world', true)).toBe('Everywhere · with territories');
	});

	it('is in the language of the page', async () => {
		use('ja', await loadLanguage('ja'));
		expect(placesName('world', false)).toBe('世界全体 · 国のみ');
	});
});
