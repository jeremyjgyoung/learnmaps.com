import { describe, expect, it } from 'vitest';
import { CHARACTERS } from './data/characters.ts';
import { COUNTRIES } from './data/countries.ts';
import { firstName, isRude, nameFault, nameProblem, tidyName } from './names.ts';

describe('display names', () => {
	it('takes ordinary names in any alphabet', () => {
		for (const name of ['Mika', 'José María', 'Zoë', '佐藤', 'Ali_99', "O'Neil", 'Dr. K']) {
			expect(nameProblem(name), name).toBeNull();
		}
	});

	it('tidies the spaces', () => {
		expect(tidyName('  Ana   Maria ')).toBe('Ana Maria');
	});

	it('refuses names too short, too long or made of marks', () => {
		expect(nameProblem('A')).toMatch(/at least 2/);
		expect(nameProblem('A'.repeat(21))).toMatch(/20 characters/);
		expect(nameProblem('<script>')).toMatch(/letters/);
		expect(nameProblem('...')).toMatch(/letter or number/);
		expect(nameProblem('hi 👋')).toMatch(/letters/);
	});

	it('says what is wrong as a code, for a page in any language', () => {
		expect(nameFault('Mika')).toBeNull();
		expect(nameFault('A')).toBe('short');
		expect(nameFault('A'.repeat(21))).toBe('long');
		expect(nameFault('<script>')).toBe('letters');
		expect(nameFault('...')).toBe('empty');
	});

	const refusedAll = (names: string[]) => {
		for (const name of names) expect(isRude(name), name).toBe(true);
	};
	const allowedAll = (names: string[]) => {
		for (const name of names) expect(isRude(name), name).toBe(false);
	};

	it('refuses swearing, slurs and sexual words', () => {
		refusedAll(['shithead', 'Bitch', 'cunt', 'asshole', 'DumbAss', 'Big Ass', 'wanker']);
		refusedAll(['faggot', 'retard', 'nigga', 'tranny', 'Paki', 'spic', 'coon']);
		refusedAll(['sex', 'porn', 'hentai', 'cum', 'boobs', 'penis', 'Mika69', 'rapist']);
		refusedAll(['puta', 'mierda', 'scheisse', 'blyat', 'chutiya', 'сука', '傻逼']);
	});

	it('sees through a word that is dressed up', () => {
		// Look-alike digits, wide letters, accents and a letter from another alphabet.
		refusedAll([
			'sh1t',
			'N4zi',
			'pen15',
			'b00bs',
			'a55',
			'f4ggot',
			'S3X',
			'Ｆｕｃｋ',
			'fück',
			'fuсk'
		]);
		// Letters set apart, repeated, or broken up with marks and digits.
		refusedAll(['F u c k', 'f.u.c.k', 'f_u_c_k', 'A S S', 'fuuuuck', 'shiiit', 'nazi4life']);
		// Other spellings, capitals in odd places, and back to front.
		refusedAll(['phuck', 'fvck', 'niqqa', 'kneegrow', 'xXNaziXx', 'FuCk', 'kcuf', 'reggin']);
	});

	it('refuses hostile phrases, codes and threats', () => {
		refusedAll(['kys', 'Kill Yourself', 'killurself', 'go die', 'GoDie', 'go2hell']);
		refusedAll(['I hate you', 'ih8u', 'h8u', 'you suck', 'stfu', 'wtf', 'idiot', 'Loser']);
		refusedAll(['1488', 'Heil Hitler', 'WhitePower', 'KKK', 'kkk fan', 'gas the', '80085']);
		refusedAll(['murderer', 'suicide', 'school shooter', 'the rapist']);
	});

	it('refuses a name passing for the site, a link or a phone number', () => {
		refusedAll(['Admin', 'Moderator', 'LearnMaps Team', 'Official']);
		refusedAll(['site.com', 'www.spam', 'discord.gg', '5551234567']);
	});

	it('leaves alone names and places with a refused word inside them', () => {
		// People.
		allowedAll(['Mika', 'Hancock', 'Peacock', 'Dickens', 'Cockburn', 'Cassandra', 'Hassan']);
		allowedAll(['Nazir', 'Benazir', 'Aryan', 'Pornchai', 'Supaporn', 'Phuc', 'Huy', 'Fu']);
		allowedAll(['Yamashita', 'Ishita', 'Harshit', 'Kshitij', 'Shital', 'Anusha', 'Kumar']);
		allowedAll(['Semenov', 'Titus', 'Homer', 'Lolita', 'Pedro', 'Mofokeng', 'Killua']);
		allowedAll(['Rodrigo Diego', 'Riki Lloyd', 'Van Dyke', 'Lynch', 'Lund', 'Michelle']);
		// Places.
		allowedAll(['Scunthorpe', 'Sussex', 'Essex', 'Middlesex', 'Fukuoka', 'Fukushima']);
		allowedAll(['Niger', 'Nigeria', 'Montenegro', 'Negros', 'Japan', 'Pakistan', 'Moroni']);
		allowedAll(['Nassau', 'Tallahassee', 'Massachusetts', 'Assisi', 'Cumbria', 'Mongolia']);
		// Everyday words.
		allowedAll(['Grape', 'Therapist', 'Skyscraper', 'Raccoon', 'Torpedo', 'Analyst', 'Canal']);
		allowedAll(['Saltwater', 'Basement', 'Cucumber', 'Shiitake', 'Shiite', 'Dumbledore']);
		allowedAll(['Arsenal', 'Titan', 'Sapsucker', 'Thorny', 'Trustful', 'Oxymoron', 'Closer']);
		// Numbers that mean nothing.
		allowedAll(['Mika1969', 'Ali_99', 'Sam 455', 'Player 7', 'Zoë88']);
	});

	it('takes every place the site itself names', () => {
		for (const c of COUNTRIES) {
			expect(isRude(c.name), c.name).toBe(false);
			// "Yaren (no official capital)": the note is not part of the name.
			const capital = c.capital.replace(/\s*\(.*\)/, '');
			if (capital) expect(isRude(capital), capital).toBe(false);
		}
		for (const c of CHARACTERS) expect(isRude(c.name), c.name).toBe(false);
	});

	it('starts someone with their first name, or a plain one', () => {
		expect(firstName('Mika Tanaka')).toBe('Mika');
		expect(firstName('')).toBe('Explorer');
		expect(firstName('X')).toBe('Explorer');
		expect(firstName('Maximilianus-Alexander-Bartholomew Smith')).toHaveLength(20);
	});
});
