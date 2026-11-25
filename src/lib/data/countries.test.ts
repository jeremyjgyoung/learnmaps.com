import { describe, expect, it } from 'vitest';
import { CONTINENTS, COUNTRIES, COUNTRY, countriesIn, regionsIn, slug } from './countries';
import meta from './generated/meta.json';
import shapes from './generated/shapes.json';

describe('country data', () => {
	it('has unique ids', () => {
		expect(new Set(COUNTRIES.map((c) => c.id)).size).toBe(COUNTRIES.length);
	});

	it('gives every country a capital and a map shape', () => {
		for (const c of COUNTRIES) {
			expect(c.capital, c.name).not.toBe('');
			expect(shapes, c.name).toHaveProperty(c.id);
			expect(meta.points, c.name).toHaveProperty(c.id);
		}
	});

	it('accounts for every shape on the map', () => {
		const unknown = Object.keys(shapes).filter((id) => !COUNTRY[id] && !meta.extras.includes(id));
		expect(unknown).toEqual([]);
		expect(Object.keys(shapes)).toHaveLength(COUNTRIES.length + meta.extras.length);
	});

	it('has enough countries per continent for four answer choices', () => {
		for (const { id } of CONTINENTS) expect(countriesIn(id).length).toBeGreaterThanOrEqual(4);
	});

	it('groups a continent by region without losing anyone', () => {
		for (const { id } of CONTINENTS) {
			const grouped = regionsIn(id).flatMap((g) => g.countries);
			expect(grouped).toEqual(countriesIn(id));
		}
	});

	it('only lists neighbours that exist on the map', () => {
		const points = meta.points as Record<string, { nb: string[] }>;
		for (const [id, p] of Object.entries(points)) {
			for (const nb of p.nb) expect(points, `${id} -> ${nb}`).toHaveProperty(nb);
		}
	});

	it('follows the stated convention for transcontinental countries', () => {
		expect(COUNTRY.russia.continent).toBe('europe');
		expect(COUNTRY.turkey.continent).toBe('asia');
		expect(COUNTRY.kazakhstan.continent).toBe('asia');
		expect(COUNTRY.greenland.continent).toBe('north-america');
	});

	it('makes url-safe ids', () => {
		expect(slug("Côte d'Ivoire")).toBe('cote-d-ivoire');
		expect(slug('São Tomé and Príncipe')).toBe('sao-tome-and-principe');
	});
});
