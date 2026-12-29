import { describe, expect, it } from 'vitest';
import { COUNTRIES } from './data/countries.ts';
import { LAYERS } from './data/layers.ts';
import { ALL_GAMES } from './games/registry.ts';
import {
	pageSlug,
	pathOfSlug,
	placeCard,
	scoreCard,
	shareCardFor,
	shareImageFor,
	siteCard
} from './share.ts';
import { sitePaths } from './sitemap.ts';

describe('share cards', () => {
	it('gives every page of the site a title, a line and a map', () => {
		for (const path of sitePaths()) {
			const card = shareCardFor(path);
			expect(card.title.length, path).toBeGreaterThan(2);
			expect(card.title.length, path).toBeLessThan(40);
			expect(card.line.length, path).toBeGreaterThan(10);
			expect(card.map.sheet, path).toBeTruthy();
		}
	});

	it('shades a figure’s page by the figure', () => {
		for (const layer of LAYERS) {
			const card = shareCardFor(`/atlas/${layer.id}`);
			expect(card.title).toBe(layer.name);
			expect(card.map).toEqual({ sheet: 'world', shade: layer.id });
		}
	});

	it('lights up a continent on its lesson and its quiz', () => {
		expect(shareCardFor('/learn/africa')).toMatchObject({
			title: 'Africa',
			kicker: 'Learn · 54 countries',
			map: { sheet: 'world', continent: 'africa' }
		});
		expect(shareCardFor('/quiz/africa').map.continent).toBe('africa');
		expect(shareCardFor('/quiz/world').title).toBe('Quiz');
	});

	it('names every game, and draws a land’s games on the land’s own map', () => {
		for (const game of ALL_GAMES) {
			const card = shareCardFor(game.path);
			expect(card.title, game.id).toBe(game.name);
			// A land's game lives at the land's address: /usa/capitals is drawn on "usa".
			expect(card.map.sheet, game.id).toBe(game.land ? game.path.split('/')[1] : 'world');
		}
		expect(shareCardFor('/usa')).toMatchObject({ title: 'United States', map: { sheet: 'usa' } });
		expect(shareCardFor('/usa/learn').map.sheet).toBe('usa');
	});

	it('falls back to the site’s own card', () => {
		expect(shareCardFor('/')).toEqual(siteCard());
		expect(shareCardFor('/no/such/page')).toEqual(siteCard());
	});

	it('names each page’s picture, and reads the name back', () => {
		expect(shareImageFor('/')).toBe('/og/home.png');
		expect(shareImageFor('/atlas/median-age')).toBe('/og/atlas--median-age.png');
		for (const path of sitePaths()) expect(pathOfSlug(pageSlug(path)), path).toBe(path);
	});

	it('picks a place out for a link to it', () => {
		for (const c of COUNTRIES) expect(placeCard(c.id)?.title, c.id).toBe(c.name);
		expect(placeCard('japan')).toMatchObject({
			kicker: 'Asia · country',
			map: { sheet: 'world', pick: 'japan' }
		});
		expect(placeCard('atlantis')).toBeNull();
		expect(placeCard('constructor')).toBeNull();
	});

	it('writes a score to beat, leaving off a name the picture cannot draw', () => {
		const score = { game: 'flags', seed: 1, right: 4, total: 5, seconds: 52, character: 'lion' };
		const card = scoreCard({ ...score, name: 'Mika' });
		expect(card.title).toBe('Can you beat 4 of 5?');
		expect(card.line).toBe('Mika got 4 of 5 in 0:52. Play the same questions.');
		expect(card.face).toBe('lion');
		expect(scoreCard({ ...score, name: '佐藤' }).line).toMatch(/^A friend got/);
		expect(scoreCard({ ...score, name: '' }).line).toMatch(/^A friend got/);
	});
});
