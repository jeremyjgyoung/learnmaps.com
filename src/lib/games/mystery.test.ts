import { describe, expect, it } from 'vitest';
import { COUNTRY } from '../data/countries';
import packed from '../data/generated/figures.json';
import { LAYER } from '../data/layers';
import { unpack } from '../figures';
import { nameOf } from '../geo';
import { buildWorld } from '../profile';
import { mulberry32 } from '../quiz';
import { buildMystery, cluesFor, describable, firstLetter, tellingFacts } from './mystery';

const world = buildWorld(unpack(packed));
const layer = (id: string) => LAYER[id];
const clues = (id: string) => cluesFor(world.profile(id)!, layer, nameOf);

describe('cluesFor', () => {
	it('goes from the vaguest clue to the plainest', () => {
		expect(clues('chad').map((c) => c.kind)).toEqual([
			'size',
			'figure',
			'figure',
			'where',
			'borders',
			'name'
		]);
	});

	it('starts with how big the place is', () => {
		expect(clues('chad')[0].text).toMatch(
			/^It has .+ million people\. It has .+ km² of land and lakes\.$/
		);
	});

	it('says where a figure puts the place among the others', () => {
		const [, first] = clues('chad');
		expect(first.text).toMatch(
			/That is the (joint )?(\d+(st|nd|rd|th) )?(highest|lowest) of \d+ countries\.$/
		);
	});

	it('gives the share of the total for a crop', () => {
		const cocoa = clues('cote-d-ivoire').find((c) => c.text.startsWith('Cocoa'));
		expect(cocoa?.text).toMatch(/of the total\. That is the highest of \d+ countries\.$/);
	});

	it('says what is special about where it is', () => {
		expect(clues('chad')[3].text).toBe('It is in Africa. It has no coast.');
		expect(clues('iceland')[3].text).toBe('It is in Europe. The sea is on all sides of it.');
		expect(clues('france')[3].text).toBe('It is in Europe.');
	});

	it('names a neighbour, but never one that gives the place away', () => {
		expect(clues('chad')[4].text).toMatch(/^It has 5 neighbours\. One of them is .+\.$/);
		expect(clues('niger')[4].text).not.toMatch(/Nigeria/);
		expect(clues('portugal')[4].text).toBe('It has only 1 neighbour: Spain.');
		expect(clues('iceland')[4].text).toBe(
			'It has no land border. Its middle is 65° north of the equator.'
		);
	});

	it('ends on the capital, or on a letter when the capital would say the name', () => {
		expect(clues('chad')[5].text).toBe("Its capital is N'Djamena.");
		expect(clues('mexico')[5].text).toBe('Its name starts with M. Its name has 6 letters.');
		expect(clues('cote-d-ivoire')[5].text).toBe('Its capital is Yamoussoukro.');
	});

	it('takes the first letter of a name whole, in any script', () => {
		expect(firstLetter('Mexico')).toBe('M');
		expect(firstLetter('Åland')).toBe('Å');
		expect(firstLetter('A\u030aland')).toBe('A\u030a');
		expect(firstLetter('मेक्सिको')).toBe('मे');
		expect(firstLetter('멕시코')).toBe('멕');
		expect(firstLetter('')).toBe('');
	});

	it('never says the place’s own name', () => {
		for (const profile of world.profiles()) {
			for (const clue of cluesFor(profile, layer, nameOf)) {
				expect(clue.text.toLowerCase(), profile.name).not.toContain(profile.name.toLowerCase());
			}
		}
	});
});

describe('tellingFacts', () => {
	it('picks figures of different kinds, the most extreme first', () => {
		const picked = tellingFacts(world.profile('chad')!, layer);
		expect(picked).toHaveLength(2);
		const groups = picked.map((p) => LAYER[p.fact.layer].group);
		expect(new Set(groups).size).toBe(2);
	});

	it('passes over a figure that many places share', () => {
		// Nearly half the world has electricity for everyone: it tells Sweden from no one.
		for (const id of ['sweden', 'germany', 'japan']) {
			const layers = tellingFacts(world.profile(id)!, layer).map((p) => p.fact.layer);
			expect(layers, id).not.toContain('electricity');
		}
	});

	it('leaves the place’s size to its own clue', () => {
		for (const id of ['china', 'india', 'russia', 'vatican-city']) {
			const layers = tellingFacts(world.profile(id)!, layer, 4).map((p) => p.fact.layer);
			expect(layers).not.toContain('population');
			expect(layers).not.toContain('area');
		}
	});

	it('never counts a crop from the bottom', () => {
		for (const profile of world.profiles()) {
			for (const { fact, end } of tellingFacts(profile, layer, 6)) {
				if (LAYER[fact.layer].sparse) expect(end).toBe('top');
			}
		}
	});
});

describe('describable', () => {
	it('takes every country that has figures to go on', () => {
		expect(describable(world.profile('chad')!)).toBe(true);
		expect(describable(world.profile('pitcairn-islands')!)).toBe(false);
		const countries = world.profiles().filter((p) => COUNTRY[p.id].kind === 'country');
		expect(countries.filter(describable).length).toBeGreaterThan(190);
	});
});

describe('buildMystery', () => {
	it('asks about each place once, the same way for the same seed', () => {
		const pool = ['a', 'b', 'c', 'd'];
		const round = buildMystery(pool, 3, mulberry32(7));
		expect(round).toHaveLength(3);
		expect(new Set(round.map((q) => q.target)).size).toBe(3);
		expect(buildMystery(pool, 3, mulberry32(7))).toEqual(round);
		expect(round[0]).toMatchObject({ kind: 'mystery', options: [] });
	});
});
