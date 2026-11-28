import { describe, expect, it } from 'vitest';
import {
	CONTINENTS,
	COUNTRIES,
	COUNTRY,
	countriesIn,
	MEMBER,
	quizPool,
	regionsIn,
	slug,
	type ContinentId
} from './countries';
import meta from './generated/meta.json';
import outlines from './generated/outlines.json';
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

	it('lists every UN member state, both observer states, Taiwan and Kosovo as countries', () => {
		const countries = COUNTRIES.filter((c) => c.kind === 'country');
		expect(countries.filter((c) => c.status === MEMBER)).toHaveLength(193);
		const others = countries.filter((c) => c.status !== MEMBER).map((c) => c.id);
		expect(others.sort()).toEqual(['kosovo', 'palestine', 'taiwan', 'vatican-city']);

		// Per continent, as the UN geoscheme groups them (see countries.ts for where
		// transcontinental countries go).
		const count = (id: ContinentId) => quizPool(id, false).length;
		expect(count('africa')).toBe(54);
		expect(count('asia')).toBe(49); // 47 members, Palestine and Taiwan
		expect(count('europe')).toBe(45); // 43 members, Vatican City and Kosovo
		expect(count('north-america')).toBe(23);
		expect(count('south-america')).toBe(12);
		expect(count('oceania')).toBe(14);
		expect(quizPool('world', false)).toHaveLength(197);
	});

	it('gives each state whose standing is disputed the name it uses for itself', () => {
		const named = COUNTRIES.filter((c) => c.ownName).map((c) => c.id);
		expect(named.sort()).toEqual([
			'kosovo',
			'northern-cyprus',
			'palestine',
			'somaliland',
			'taiwan',
			'vatican-city',
			'western-sahara'
		]);
		expect(COUNTRY.taiwan.ownName).toBe('Republic of China (Taiwan)');
		expect(COUNTRY.france.ownName).toBeNull();
	});

	it('keeps territories apart from countries', () => {
		for (const id of ['greenland', 'hong-kong', 'western-sahara', 'french-guiana']) {
			expect(COUNTRY[id].kind, id).toBe('territory');
		}
		for (const c of COUNTRIES.filter((c) => c.kind === 'territory')) {
			expect(c.status, c.name).not.toBe(MEMBER);
			expect(c.status, c.name).not.toBe('');
		}
		// A continent teaches its territories after all of its countries.
		for (const { id } of CONTINENTS) {
			const kinds = countriesIn(id).map((c) => c.kind);
			expect(kinds.lastIndexOf('country'), id).toBeLessThan(kinds.indexOf('territory'));
		}
		expect(quizPool('world', true)).toEqual(COUNTRIES);
	});

	it('draws a territory as its own shape, not as part of its country', () => {
		const points = meta.points as Record<string, { nb: string[] }>;
		expect(points.france.nb).not.toContain('brazil');
		expect(points['french-guiana'].nb).toEqual(['brazil', 'suriname']);
	});

	it('puts the Pacific islands east of 180° beside the rest of Oceania', () => {
		const points = meta.points as Record<string, { x: number }>;
		for (const id of ['samoa', 'tonga', 'cook-islands', 'french-polynesia']) {
			expect(points[id].x, id).toBeGreaterThan(points.fiji.x);
		}
		expect(points.kiribati.x).toBeGreaterThan(points.nauru.x);
	});

	it('has an outline of its own for every place, for the Shapes game', () => {
		const paths: Record<string, string> = outlines.paths;
		expect(Object.keys(paths).sort()).toEqual(COUNTRIES.map((c) => c.id).sort());
		for (const [id, d] of Object.entries(paths)) expect(d, id).toMatch(/^M\d+,\d+l[-\d ]+z/);
	});

	it('leaves far-off islands out of an outline so the mainland fills the frame', () => {
		// Height of the largest piece, which is drawn first, as a share of the square.
		const mainHeight = (id: string) => {
			const d = (outlines.paths as Record<string, string>)[id];
			const [start, steps] = d.slice(1, d.indexOf('z')).split('l');
			let y = Number(start.split(',')[1]);
			const ys = [y];
			(steps.match(/-?\d+/g) ?? []).forEach((n, i) => i % 2 && ys.push((y += Number(n))));
			return (Math.max(...ys) - Math.min(...ys)) / outlines.size;
		};
		// With Svalbard, Easter Island or the Azores in the frame these would be far smaller.
		for (const id of ['norway', 'chile', 'portugal'])
			expect(mainHeight(id), id).toBeGreaterThan(0.8);
	});

	it('has enough countries per continent for four answer choices', () => {
		for (const { id } of CONTINENTS) expect(quizPool(id, false).length).toBeGreaterThanOrEqual(4);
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
