import { describe, expect, it } from 'vitest';
import { COUNTRIES, COUNTRY, quizPool } from '#lib/data/countries.ts';
import { neighboursOf } from '#lib/geo.ts';
import { mulberry32 } from '#lib/quiz.ts';
import {
	answers,
	begin,
	CAPITAL_ALSO,
	capitalItems,
	capitalNames,
	choose,
	clock,
	complete,
	countryItems,
	give,
	hint,
	hintFor,
	hintHeard,
	lettersApart,
	makeRules,
	match,
	oneOfEach,
	openTo,
	reveal,
	squash,
	stop,
	tally,
	timeFor,
	type Order,
	type Rules
} from './naming';

const countries = countryItems(quizPool('world', false));
const capitals = capitalItems(quizPool('world', true));

function rules(order: Order, pool: readonly string[], lives: number | null = null): Rules {
	return makeRules({
		order,
		pool,
		items: countries,
		lives,
		neighbours: neighboursOf,
		rng: mulberry32(7)
	});
}

describe('squash', () => {
	it('drops case, accents, spaces and punctuation', () => {
		expect(squash("N'Djamena")).toBe('ndjamena');
		expect(squash('  côte  d’ivoire ')).toBe('cotedivoire');
		expect(squash('Washington, D.C.')).toBe('washingtondc');
	});

	it('reads St as Saint and & as and', () => {
		expect(squash('St. Lucia')).toBe(squash('Saint Lucia'));
		expect(squash('Trinidad & Tobago')).toBe(squash('Trinidad and Tobago'));
		expect(squash('Estonia')).toBe('estonia');
	});

	it('leaves out a "the" in front', () => {
		expect(squash('The Gambia')).toBe('gambia');
		expect(squash('the valley')).toBe(squash('The Valley'));
		expect(squash('The')).toBe('the');
		expect(squash('Netherlands')).toBe('netherlands');
	});
});

describe('lettersApart', () => {
	it('counts letters added, dropped, changed and swapped', () => {
		expect(lettersApart('chad', 'chad')).toBe(0);
		expect(lettersApart('kyrgystan', 'kyrgyzstan')).toBe(1);
		expect(lettersApart('columbia', 'colombia')).toBe(1);
		expect(lettersApart('beligum', 'belgium')).toBe(1);
		expect(lettersApart('niger', 'nigeria')).toBe(2);
		expect(lettersApart('', 'chad')).toBe(4);
	});
});

describe('match', () => {
	it('takes a name spelt right, whatever else is near it', () => {
		expect(match('Zambia', countries)).toBe('zambia');
		expect(match('gambia', countries)).toBe('gambia');
		expect(match('niger', countries)).toBe('niger');
		expect(match('NIGERIA', countries)).toBe('nigeria');
		expect(match('ivory coast', countries)).toBe('cote-d-ivoire');
		expect(match('uk', countries)).toBe('united-kingdom');
	});

	it('takes the other names a place goes by', () => {
		const places = countryItems(quizPool('world', true));
		expect(match('The Gambia', countries)).toBe('gambia');
		expect(match('the bahamas', countries)).toBe('bahamas');
		expect(match('St Lucia', countries)).toBe('saint-lucia');
		expect(match('St. Kitts & Nevis', countries)).toBe('saint-kitts-and-nevis');
		expect(match('Russian Federation', countries)).toBe('russia');
		expect(match('Federated States of Micronesia', countries)).toBe('micronesia');
		expect(match('Macau', places)).toBe('macao');
		expect(match('Malvinas', places)).toBe('falkland-islands');
	});

	it('lets a letter or two be wrong in a long name, and none in a short one', () => {
		expect(match('Kyrgystan', countries)).toBe('kyrgyzstan');
		expect(match('Columbia', countries)).toBe('colombia');
		expect(match('Phillipines', countries)).toBe('philippines');
		expect(match('Irak', countries)).toBeNull();
		expect(match('Chat', countries)).toBeNull();
		expect(match('zzzz', countries)).toBeNull();
		expect(match('  ', countries)).toBeNull();
	});

	it('means neither of two places it is equally near, unless one is being asked about', () => {
		expect(match('Bambia', countries)).toBeNull();
		expect(match('Bambia', countries, 'gambia')).toBe('gambia');
		expect(match('Bambia', countries, 'chad')).toBeNull();
	});

	it('finds every country and capital by its own name', () => {
		for (const item of countries) expect(match(item.name, countries), item.name).toBe(item.id);
		for (const item of capitals) {
			const found = match(item.name, capitals);
			expect(found && answers(capitals, item.id, found), item.name).toBe(true);
		}
	});
});

describe('complete', () => {
	it('takes a whole name without Enter, but not the start of another', () => {
		expect(complete('chad', countries)).toBe('chad');
		expect(complete('cha', countries)).toBeNull();
		expect(complete('niger', countries)).toBeNull();
		expect(complete('nigeria', countries)).toBe('nigeria');
		expect(complete('guinea', countries)).toBeNull();
		expect(complete('dominica', countries)).toBeNull();
		expect(complete('', countries)).toBeNull();
	});

	it('takes Niger once Nigeria is named', () => {
		const left = countries.filter((c) => c.id !== 'nigeria');
		expect(complete('niger', left)).toBe('niger');
	});
});

describe('capitals as things to name', () => {
	it('reads the names out of how a capital is written', () => {
		expect(capitalNames('Paris')).toEqual(['Paris']);
		expect(capitalNames('Jerusalem (status disputed)')).toEqual(['Jerusalem']);
		expect(capitalNames('Sucre and La Paz')).toEqual(['Sucre', 'La Paz']);
		expect(capitalNames('None (each of the three atolls governs itself)')).toEqual([]);
	});

	it('gives every place with a capital one, and leaves out the place with none', () => {
		expect(capitals).toHaveLength(COUNTRIES.length - 1);
		expect(capitals.find((c) => c.id === 'tokelau')).toBeUndefined();
		for (const item of capitals) expect(item.name, item.id).toMatch(/^[\p{L}][\p{L}' .,ʻ-]+$/u);
	});

	it('takes either of two capitals and the other names in use', () => {
		for (const id of Object.keys(CAPITAL_ALSO)) expect(COUNTRY, id).toHaveProperty(id);
		expect(match('La Paz', capitals)).toBe('bolivia');
		expect(match('sucre', capitals)).toBe('bolivia');
		expect(match('Kiev', capitals)).toBe('ukraine');
		expect(match('washington dc', capitals)).toBe('united-states');
		expect(match('st johns', capitals)).toBe('antigua-and-barbuda');
		expect(match('ndjamena', capitals)).toBe('chad');
	});

	it('asks for one capital of a place and takes its others', () => {
		const name = (id: string) => capitals.find((c) => c.id === id)?.name;
		expect(name('bolivia')).toBe('Sucre');
		expect(name('south-africa')).toBe('Pretoria');
		expect(name('western-sahara')).toBe('Laayoune');
		for (const city of ['Pretoria', 'Cape Town', 'Bloemfontein']) {
			expect(match(city, capitals), city).toBe('south-africa');
		}
		// The capital of Equatorial Guinea until 2026.
		expect(match('Ciudad de la Paz', capitals)).toBe('equatorial-guinea');
		expect(match('Malabo', capitals)).toBe('equatorial-guinea');
	});

	it('counts a capital two places share as right for either', () => {
		expect(answers(capitals, 'jamaica', 'norfolk-island')).toBe(true);
		expect(answers(capitals, 'jamaica', 'jamaica')).toBe(true);
		expect(answers(capitals, 'jamaica', 'cuba')).toBe(false);
		const names = oneOfEach(capitals).map((c) => c.name);
		expect(names.filter((n) => n === 'Kingston')).toHaveLength(1);
		expect(new Set(names.map(squash)).size).toBe(names.length);
	});
});

describe('a round where the learner picks', () => {
	const r = rules('pick', ['chad', 'niger', 'mali']);

	it('names a place picked on the map', () => {
		let play = begin(r);
		expect(play.target).toBeNull();
		play = choose(r, play, 'chad');
		expect(play.target).toBe('chad');
		const out = give(r, play, 'chad');
		expect(out.verdict).toBe('right');
		expect(out.play.marks).toEqual({ chad: 'named' });
		expect(out.play.target).toBeNull();
		expect(out.play.over).toBeNull();
	});

	it('does not pick a place that is done, or outside the round', () => {
		let play = give(r, choose(r, begin(r), 'chad'), 'chad').play;
		expect(choose(r, play, 'chad')).toBe(play);
		expect(choose(r, play, 'france')).toBe(play);
		play = choose(r, play, 'mali');
		expect(play.target).toBe('mali');
	});

	it('counts a place named after a wrong name as helped, even if left and come back to', () => {
		let play = choose(r, begin(r), 'chad');
		const wrong = give(r, play, 'niger');
		expect(wrong.verdict).toBe('wrong');
		expect(wrong.play.tried).toEqual(['niger']);
		expect(give(r, wrong.play, 'niger').verdict).toBe('none');
		play = choose(r, choose(r, wrong.play, 'mali'), 'chad');
		expect(play.misses).toBe(0);
		expect(give(r, play, 'chad').play.marks).toEqual({ chad: 'helped' });
	});

	it('counts a hint the same way, and a place shown as shown', () => {
		let play = hint(choose(r, begin(r), 'chad'));
		expect(play.hinted).toBe(true);
		play = give(r, play, 'chad').play;
		play = reveal(r, choose(r, play, 'mali'));
		expect(play.marks).toEqual({ chad: 'helped', mali: 'shown' });
		expect(play.done).toEqual(['chad', 'mali']);
		expect(hint(begin(r))).toEqual(begin(r));
	});

	it('ends when every place is done, and gives the score', () => {
		let play = begin(r);
		for (const id of r.pool) play = give(r, choose(r, play, id), id).play;
		expect(play.over).toBe('done');
		expect(tally(r, play)).toMatchObject({ total: 3, named: 3, helped: 0, left: [], missed: [] });
		expect(give(r, play, 'chad').verdict).toBe('none');
	});

	it('leaves the rest unnamed when the learner stops or the clock runs out', () => {
		let play = give(r, choose(r, begin(r), 'chad'), 'chad').play;
		play = give(r, choose(r, play, 'mali'), 'niger').play;
		play = stop(play, 'time');
		expect(play.over).toBe('time');
		expect(play.target).toBeNull();
		expect(tally(r, play)).toMatchObject({ named: 1, left: ['niger', 'mali'] });
		expect(tally(r, play).missed).toEqual(['niger', 'mali']);
		expect(stop(play, 'quit').over).toBe('time');
	});

	it('ends the round on the third wrong name when there are three lives', () => {
		const three = rules('pick', ['chad', 'niger', 'mali'], 3);
		let play = choose(three, begin(three), 'chad');
		play = give(three, play, 'niger').play;
		play = give(three, play, null).play;
		expect(play.over).toBeNull();
		expect(play.strikes).toBe(2);
		play = give(three, play, 'mali').play;
		expect(play.over).toBe('lives');
	});

	it('has nothing to play with no places', () => {
		expect(begin(rules('pick', [])).over).toBe('done');
	});
});

describe('a round in any order', () => {
	const r = rules('any', ['chad', 'niger', 'mali']);

	it('fills in whatever is named, once', () => {
		const first = give(r, begin(r), 'mali');
		expect(first).toMatchObject({ verdict: 'right', id: 'mali' });
		expect(give(r, first.play, 'mali').verdict).toBe('none');
		expect(give(r, first.play, 'france').verdict).toBe('none');
		expect(give(r, first.play, null).verdict).toBe('none');
		expect(first.play.strikes).toBe(0);
	});
});

describe('a round where the game asks', () => {
	it('asks every place once, in an order the seed sets', () => {
		const pool = quizPool('africa', false).map((c) => c.id);
		const r = rules('next', pool);
		expect([...r.pool].sort()).toEqual([...pool].sort());
		expect(r.pool).not.toEqual(pool);
		expect(rules('next', pool).pool).toEqual(r.pool);
		let play = begin(r);
		const asked: string[] = [];
		while (play.target) {
			asked.push(play.target);
			play = asked.length % 2 ? give(r, play, play.target).play : reveal(r, play);
		}
		expect(asked).toEqual(r.pool);
		expect(play.over).toBe('done');
		expect(choose(r, begin(r), pool[0])).toEqual(begin(r));
	});
});

describe('a chain of neighbours', () => {
	// Spain, Portugal and France touch; Iceland and Malta are islands.
	const r = rules('chain', ['spain', 'portugal', 'france', 'germany', 'iceland', 'malta']);
	const name = (play: ReturnType<typeof begin>, id: string) =>
		give(r, choose(r, play, id), id).play;

	it('opens every place at the start', () => {
		expect(openTo(r, begin(r))).toEqual(r.pool);
	});

	it('then opens only the places that border one already done', () => {
		let play = name(begin(r), 'portugal');
		expect(openTo(r, play)).toEqual(['spain']);
		expect(choose(r, play, 'germany')).toBe(play);
		play = name(play, 'spain');
		expect(openTo(r, play)).toEqual(['france']);
		play = reveal(r, choose(r, play, 'france'));
		expect(openTo(r, play)).toEqual(['germany']);
	});

	it('opens the islands when nothing left borders the chain', () => {
		let play = begin(r);
		for (const id of ['portugal', 'spain', 'france', 'germany']) play = name(play, id);
		expect(openTo(r, play)).toEqual(['iceland', 'malta']);
		play = name(name(play, 'malta'), 'iceland');
		expect(play.over).toBe('done');
	});
});

describe('hints and the clock', () => {
	it('gives the first letter and the length', () => {
		expect(hintFor('Chad')).toBe('The name starts with C. It has 4 letters.');
		expect(hintFor('Burkina Faso')).toBe('The name starts with B. It has 11 letters in 2 words.');
		expect(hintFor("N'Djamena")).toBe('The name starts with N. It has 8 letters.');
		expect(hintFor('Åland')).toBe('The name starts with Å. It has 5 letters.');
		expect(hintHeard('Chad')).toBe('Hint. The name starts with C. It has 4 letters.');
	});

	it('counts a letter once in any script, with the marks written on it', () => {
		// "A" and a ring written apart, a name in Hindi and a name in Japanese.
		expect(hintFor('A\u030Aland')).toBe('The name starts with A\u030A. It has 5 letters.');
		expect(hintFor('दिल्ली')).toBe('The name starts with दि. It has 2 letters.');
		expect(hintFor('東京')).toBe('The name starts with 東. It has 2 letters.');
	});

	it('allows fifteen minutes for the 197 countries, and never less than one', () => {
		expect(timeFor(197)).toBe(900);
		expect(timeFor(54)).toBe(270);
		expect(timeFor(3)).toBe(60);
		expect(clock(900)).toBe('15:00');
		expect(clock(65)).toBe('1:05');
	});
});
