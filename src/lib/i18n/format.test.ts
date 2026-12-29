import { afterEach, describe, expect, it } from 'vitest';
import english from './en/index.ts';
import { list, measured } from './format.ts';
import { use } from './index.ts';

afterEach(() => use('en', english));

describe('a number with its unit', () => {
	it('is joined as it is in English', () => {
		expect(measured('17,100', '$')).toBe('$17,100');
		expect(measured('1.28 million', '', ' km²')).toBe('1.28 million km²');
	});

	it('takes "de" after a noun for millions, and only there', () => {
		use('es', english);
		expect(measured('1,28 millones', '', ' km²')).toBe('1,28 millones de km²');
		expect(measured('390.000', '', ' km²')).toBe('390.000 km²');
		expect(measured('46', '', ' %')).toBe('46 %');
	});

	it('counts years with the word that the number takes', () => {
		use('ru', english);
		expect(['81', '63,6', '85'].map((n) => measured(n, '', ' года'))).toEqual([
			'81 год',
			'63,6 года',
			'85 лет'
		]);
		expect(measured('31', '', '\u00a0года')).toBe('31\u00a0год');
		expect(['1', '1\u00a0479', '23'].map((n) => measured(n, '', '\u00a0острова'))).toEqual([
			'1\u00a0остров',
			'1\u00a0479\u00a0островов',
			'23\u00a0острова'
		]);
		use('ar', english);
		expect(['7', '63.6'].map((n) => measured(n, '', ' سنة'))).toEqual(['7 سنوات', '63.6 سنة']);
		expect(
			['3', '15', '3.5', '3,000', '3,005', '3 ملايين'].map((n) => measured(n, '', ' طن'))
		).toEqual(['3 أطنان', '15 طنًا', '3.5 طن', '3,000 طن', '3,005 أطنان', '3 ملايين طن']);
	});

	it('has the currency after the number where the language writes it there', () => {
		use('de', english);
		expect(measured('17.100', '$')).toBe('17.100\u00a0$');
		use('fr', english);
		expect(measured('4,3 billions', '$')).toBe('4,3 billions de\u00a0$');
		use('es', english);
		expect(measured('40.000', '€')).toBe('40.000\u00a0€');
		expect(measured('17.100', '$')).toBe('$17.100');
	});
});

describe('names in a row', () => {
	it('are joined as a reader of the language joins them', () => {
		expect(list(['Peru', 'Chile'])).toBe('Peru and Chile');
		use('hi', english);
		expect(list(['पेरू', 'चिली', 'जापान'])).toBe('पेरू, चिली और जापान');
		use('ko', english);
		expect(list(['페루', '칠레', '일본'])).toBe('페루, 칠레, 일본');
		expect(list(['페루', '칠레'], 'disjunction')).toBe('페루 또는 칠레');
	});
});
