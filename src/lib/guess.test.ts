import { afterEach, describe, expect, it } from 'vitest';
import { CONTINENTS, COUNTRY, quizPool } from './data/countries';
import {
	ALSO,
	EASY,
	fold,
	hintsFor,
	levelOf,
	MEDIUM,
	opening,
	otherNames,
	plain,
	shapePool,
	suggest
} from './guess';
import { squash } from './games/naming.ts';
import english from './i18n/en/index.ts';
import { loadLanguage, use } from './i18n/index.ts';
import { LOCALES } from './i18n/locales.ts';
// The tables read in the language of the page once this is loaded, as on the site.
import './i18n/tables.ts';

const countries = quizPool('world', false);
const capitals = [{ id: 'antigua-and-barbuda', name: "St. John's", also: [] }];

describe('shapePool', () => {
	const LEVELS = ['easy', 'medium', 'hard'] as const;

	it('puts every place in exactly one level', () => {
		for (const id of [...EASY, ...MEDIUM]) expect(COUNTRY, id).toHaveProperty(id);
		expect([...EASY].filter((id) => MEDIUM.has(id))).toEqual([]);
		for (const scope of ['world', ...CONTINENTS.map((c) => c.id)]) {
			for (const territories of [false, true]) {
				const pools = LEVELS.map((level) => shapePool(scope, territories, level));
				for (const pool of pools) expect(pool.length, scope).toBeGreaterThan(0);
				expect(
					pools
						.flat()
						.map((c) => c.id)
						.sort(),
					scope
				).toEqual(
					quizPool(scope, territories)
						.map((c) => c.id)
						.sort()
				);
				expect(shapePool(scope, territories, 'all')).toEqual(quizPool(scope, territories));
			}
		}
	});

	it('keeps easy to about forty countries', () => {
		expect(shapePool('world', false, 'easy')).toHaveLength(40);
		expect(shapePool('world', false, 'medium').length).toBeGreaterThan(50);
		expect(shapePool('world', false, 'hard').length).toBeGreaterThan(50);
	});

	it('grades by size and by how distinctive the shape is', () => {
		const level = Object.fromEntries(
			['russia', 'italy', 'greenland', 'chad', 'portugal', 'luxembourg', 'tuvalu'].map((id) => [
				id,
				levelOf(id)
			])
		);
		expect(level).toEqual({
			russia: 'easy',
			italy: 'easy',
			greenland: 'easy',
			chad: 'medium',
			portugal: 'medium',
			luxembourg: 'hard',
			tuvalu: 'hard'
		});
	});
});

describe('suggest', () => {
	it('ignores case, accents and punctuation', () => {
		expect(fold("Côte d'Ivoire")).toBe('cote d ivoire');
		expect(suggest('COTE D', countries)).toEqual(['cote-d-ivoire']);
		expect(suggest('sao tome', countries)).toEqual(['sao-tome-and-principe']);
	});

	it('offers nothing until something is typed', () => {
		expect(suggest('', countries)).toEqual([]);
		expect(suggest('  ', countries)).toEqual([]);
		expect(suggest('zzz', countries)).toEqual([]);
	});

	it('puts names that start with the text before names that only contain it', () => {
		expect(suggest('ni', countries).slice(0, 3)).toEqual(['nicaragua', 'niger', 'nigeria']);
		expect(suggest('congo', countries)).toEqual(['dr-congo', 'republic-of-the-congo']);
		expect(suggest('a', countries)).toHaveLength(6);
	});

	it('knows the other names people use', () => {
		for (const id of Object.keys(ALSO)) expect(COUNTRY, id).toHaveProperty(id);
		expect(suggest('usa', countries)).toEqual(['united-states']);
		expect(suggest('ivory', countries)).toEqual(['cote-d-ivoire']);
		expect(suggest('holland', countries)).toEqual(['netherlands']);
	});

	it('reads St as Saint and leaves out a "the" in front', () => {
		expect(suggest('st lucia', countries)).toEqual(['saint-lucia']);
		expect(suggest('St. Kitts', countries)).toEqual(['saint-kitts-and-nevis']);
		expect(suggest('st vincent', countries)).toEqual(['saint-vincent-and-the-grenadines']);
		expect(suggest('saint john', capitals)).toEqual(['antigua-and-barbuda']);
		expect(suggest('The Gambia', countries)).toEqual(['gambia']);
		expect(suggest('the bahamas', countries)).toEqual(['bahamas']);
		// Typed so far, "the" and "st" still find the names that hold those letters.
		expect(suggest('the', countries)).toContain('netherlands');
		expect(suggest('st', countries, 99)).toEqual(
			expect.arrayContaining(['saint-lucia', 'estonia', 'costa-rica'])
		);
	});

	it('knows the names a place has in other countries', () => {
		const places = quizPool('world', true);
		expect(suggest('Macau', places)).toEqual(['macao']);
		expect(suggest('Malvinas', places)).toEqual(['falkland-islands']);
		expect(suggest('Falklands', places)).toEqual(['falkland-islands']);
		expect(suggest('Federated States of Micronesia', places)).toEqual(['micronesia']);
		expect(suggest('Russian Federation', places)).toEqual(['russia']);
	});

	it('only offers the places it is given', () => {
		expect(suggest('greenland', countries)).toEqual([]);
		expect(suggest('greenland', quizPool('world', true))).toEqual(['greenland']);
	});
});

describe('hintsFor', () => {
	it('goes from vague to specific and ends with the capital', () => {
		expect(
			hintsFor(COUNTRY.chad, ['Libya', 'Niger', 'Sudan', 'Nigeria', 'Cameroon'], true)
		).toEqual([
			{ label: 'Continent', value: 'Africa' },
			{ label: 'Region', value: 'Central Africa' },
			{ label: 'Neighbours', value: 'Libya, Niger, Sudan and 2 more' },
			{ label: 'Capital', value: "N'Djamena" }
		]);
	});

	it('leaves out what the round already tells you or what says nothing', () => {
		const labels = (id: string, world: boolean) =>
			hintsFor(COUNTRY[id], [], world).map((h) => h.label);
		expect(labels('chad', false)).toEqual(['Region', 'Neighbours', 'Capital']);
		// South America is one region: naming it again would not help.
		expect(labels('peru', true)).toEqual(['Continent', 'Neighbours', 'Capital']);
		expect(labels('greenland', true)).toEqual(['Continent', 'Status', 'Neighbours', 'Capital']);
		expect(hintsFor(COUNTRY.iceland, [], true)[2].value).toBe('No neighbours');
	});
});

describe('folding a name in any script', () => {
	it('folds Latin names as before', () => {
		expect(fold("Côte d'Ivoire")).toBe('cote d ivoire');
		expect(fold("N'Djamena")).toBe('n djamena');
		expect(fold('St. John’s')).toBe('st john s');
		expect(fold('  São Tomé & Príncipe ')).toBe('sao tome principe');
	});

	it('reads letters with no accent to take off as people type them', () => {
		expect(fold('Øresund')).toBe('oresund');
		expect(fold('Łódź')).toBe('lodz');
		expect(fold('Straße')).toBe('strasse');
		expect(fold('İstanbul')).toBe('istanbul');
	});

	it('keeps the letters of other scripts', () => {
		expect(fold('Россия')).toBe('россия');
		expect(fold('中国')).toBe('中国');
		expect(fold('भारत')).toBe('भारत');
		expect(fold('বাংলাদেশ')).toBe('বাংলাদেশ');
		// A vowel sign is a letter of the name: without it two names would be one.
		expect(fold('भारत')).not.toBe(fold('भरत'));
	});

	it('takes two ways to type one name as the same', () => {
		expect(fold('مِصْر')).toBe(fold('مصر'));
		expect(fold('أفغانستان')).toBe(fold('افغانستان'));
		expect(fold('ایران')).toBe(fold('ايران'));
		expect(fold('फ़्रांस')).toBe(fold('फ्रांस'));
		expect(fold('ふらんす')).toBe(fold('フランス'));
		expect(fold('ＪＡＰＡＮ')).toBe('japan');
	});
});

describe('names in the language of the page', () => {
	afterEach(() => use('en', english));

	it('may have the word for "the" in front', async () => {
		use('es', await loadLanguage('es'));
		expect(suggest('la India', countries)[0]).toBe('india');
		expect(suggest('El Salvador', countries)[0]).toBe('el-salvador');
		expect(suggest('salvador', countries)[0]).toBe('el-salvador');
		use('pt', await loadLanguage('pt'));
		expect(suggest('o Brasil', countries)[0]).toBe('brazil');
	});

	it('start with the letter after "the" too in Arabic, where so many have it', async () => {
		use('ar', await loadLanguage('ar'));
		expect(['المغرب', 'مصر', 'ألمانيا'].map(opening)).toEqual(['الم', 'م', 'أ']);
	});

	it('match a Korean name while a syllable of it is still being typed', () => {
		const places = [
			{ id: 'ghana', name: '가나' },
			{ id: 'south-korea', name: '한국' },
			{ id: 'peru', name: '페루' }
		];
		const first = (typed: string) => suggest(typed, places)[0];
		expect(['ㄱ', '가', '간', '가나'].map(first)).toEqual(Array(4).fill('ghana'));
		expect(['ㅎ', '하', '한', '한구'].map(first)).toEqual(Array(4).fill('south-korea'));
		expect(first('항')).toBeUndefined();
	});

	it.each([
		['en', 'America', 'united-states'],
		['de', 'Amerika', 'united-states'],
		['de', 'Großbritannien', 'united-kingdom'],
		['es', 'Holanda', 'netherlands'],
		['ja', '米国', 'united-states'],
		['ru', 'Белоруссия', 'belarus'],
		['ur', 'انڈیا', 'india']
	])('may be what people call the country every day: %s %s', async (code, typed, id) => {
		use(code, await loadLanguage(code));
		expect(suggest(typed, countries)[0]).toBe(id);
	});

	it('may be what people call the country every day, in Korean and in English', async () => {
		use('ko', await loadLanguage('ko'));
		const first = ['한국', '남아공', '호주', '미국', 'south korea'].map(
			(t) => suggest(t, countries)[0]
		);
		expect(first).toEqual([
			'south-korea',
			'south-africa',
			'australia',
			'united-states',
			'south-korea'
		]);
	});

	it.each(LOCALES.map((l) => l.code))('are the names of one country only: %s', async (code) => {
		use(code, await loadLanguage(code));
		const pool = quizPool('world', true);
		const names = pool.flatMap(({ id, name }) =>
			[...new Set([name, ...otherNames(id)].map(squash))].map((n) => [n, id])
		);
		const shared = names.filter(([name, id]) => names.some((n) => n[0] === name && n[1] !== id));
		expect(shared).toEqual([]);
	});

	it.each(LOCALES.map((l) => l.code))('are all different without it: %s', async (code) => {
		use(code, await loadLanguage(code));
		const names = quizPool('world', true).map((c) => plain(fold(c.name)));
		expect(names.filter((name, i) => names.indexOf(name) !== i)).toEqual([]);
	});
});
