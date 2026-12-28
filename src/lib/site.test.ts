import { describe, expect, it } from 'vitest';
import { CONTINENTS } from './data/countries.ts';
import { LAYERS } from './data/layers.ts';
import { ALL_GAMES } from './games/registry.ts';
import { canonical } from './site.ts';
import { sitePaths } from './sitemap.ts';

describe('sitePaths', () => {
	const paths = sitePaths();

	it('lists the home page and every plain page', () => {
		expect(paths).toContain('/');
		expect(paths).toContain('/learn');
		expect(paths).toContain('/sources');
	});

	it('lists a page for every continent, quiz and figure', () => {
		for (const c of CONTINENTS) {
			expect(paths).toContain(`/learn/${c.id}`);
			expect(paths).toContain(`/quiz/${c.id}`);
		}
		expect(paths).toContain('/quiz/world');
		for (const l of LAYERS) expect(paths).toContain(`/atlas/${l.id}`);
	});

	it('lists every game', () => {
		for (const g of ALL_GAMES) expect(paths).toContain(g.path);
	});

	it('leaves out the address that only redirects', () => {
		expect(paths).not.toContain('/atlas');
	});

	it('gives each address once, with no parameter left unfilled', () => {
		expect(new Set(paths).size).toBe(paths.length);
		for (const p of paths) expect(p).toMatch(/^\/[a-z0-9/-]*$/);
	});
});

describe('canonical', () => {
	it('puts the site in front of the path', () => {
		expect(canonical('/')).toBe('https://learnmaps.com/');
		expect(canonical('/learn/africa')).toBe('https://learnmaps.com/learn/africa');
	});
});
