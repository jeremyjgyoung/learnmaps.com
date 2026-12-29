import { afterEach, describe, expect, it } from 'vitest';
import english from '../i18n/en/index.ts';
import { loadLanguage, use } from '../i18n/index.ts';
import capitals from '../data/generated/capitals.json';
import { inPageLanguage } from './capitals.svelte.ts';

afterEach(() => use('en', english));

describe('the names of the capitals', () => {
	it('are the English ones of the file on an English page', () => {
		const all = inPageLanguage(capitals);
		expect(all.algeria.name).toBe('Algiers');
		expect(all.bolivia.name).toBe('Sucre');
	});

	it('are in the language of the page, with no note', async () => {
		const all = inPageLanguage(capitals);
		use('ja', await loadLanguage('ja'));
		expect(all.algeria.name).toBe('アルジェ');
		expect(all.bolivia.name).toBe('スクレ');
		// Not one is left in English ("ワシントンD.C." is Japanese).
		const left = Object.values(all).filter((c) => !/[\u3040-\u30ff\u4e00-\u9fff]/.test(c.name));
		expect(left).toEqual([]);
	});
});
