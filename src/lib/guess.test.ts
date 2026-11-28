import { describe, expect, it } from 'vitest';
import { CONTINENTS, COUNTRY, quizPool } from './data/countries';
import { ALSO, EASY, fold, hintsFor, shapePool, suggest } from './guess';

const countries = quizPool('world', false);

describe('shapePool', () => {
	it('splits every pool into easy and hard, with nothing left over', () => {
		for (const id of EASY) expect(COUNTRY, id).toHaveProperty(id);
		for (const scope of ['world', ...CONTINENTS.map((c) => c.id)]) {
			for (const territories of [false, true]) {
				const easy = shapePool(scope, territories, 'easy');
				const hard = shapePool(scope, territories, 'hard');
				expect(easy.length, scope).toBeGreaterThan(0);
				expect(hard.length, scope).toBeGreaterThan(0);
				expect([...easy, ...hard].map((c) => c.id).sort(), scope).toEqual(
					quizPool(scope, territories)
						.map((c) => c.id)
						.sort()
				);
				expect(shapePool(scope, territories, 'all')).toEqual(quizPool(scope, territories));
			}
		}
	});

	it('calls big countries and well-known shapes easy, small and plain ones hard', () => {
		const ids = (level: 'easy' | 'hard') => shapePool('world', true, level).map((c) => c.id);
		for (const id of ['russia', 'brazil', 'chad', 'italy', 'japan', 'greenland']) {
			expect(ids('easy'), id).toContain(id);
		}
		for (const id of ['luxembourg', 'tuvalu', 'burkina-faso', 'vatican-city', 'hong-kong']) {
			expect(ids('hard'), id).toContain(id);
		}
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
			{ label: 'Borders', value: 'Libya, Niger, Sudan and 2 more' },
			{ label: 'Capital', value: "N'Djamena" }
		]);
	});

	it('leaves out what the round already tells you or what says nothing', () => {
		const labels = (id: string, world: boolean) =>
			hintsFor(COUNTRY[id], [], world).map((h) => h.label);
		expect(labels('chad', false)).toEqual(['Region', 'Borders', 'Capital']);
		// South America is one region: naming it again would not help.
		expect(labels('peru', true)).toEqual(['Continent', 'Borders', 'Capital']);
		expect(labels('greenland', true)).toEqual(['Continent', 'Status', 'Borders', 'Capital']);
		expect(hintsFor(COUNTRY.iceland, [], true)[2].value).toBe('No land borders');
	});
});
