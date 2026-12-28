import { describe, expect, it } from 'vitest';
import { blurbsIn, blurbsOfLand } from '#lib/data/blurbs.ts';
import { AFRICA } from '#lib/data/blurbs/africa.ts';
import { AMERICAS } from '#lib/data/blurbs/americas.ts';
import { ASIA } from '#lib/data/blurbs/asia.ts';
import { EUROPE } from '#lib/data/blurbs/europe.ts';
import { OCEANIA } from '#lib/data/blurbs/oceania.ts';
import { BLURBS as UNITED_STATES } from '#lib/data/blurbs/lands/usa.ts';
import { CONTINENTS, COUNTRIES, countriesIn, type ContinentId } from '#lib/data/countries.ts';
import { STATES } from '#lib/data/states.ts';

// The sentences of a blurb. The full stops in "U.S." do not end one.
function sentencesOf(blurb: string): string[] {
	return blurb.split(/(?<=[.!?])(?<!\bU\.S\.)\s+(?=[A-ZÀ-Þ‘])/);
}

function wordsOf(text: string): string[] {
	return text.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word));
}

const BLURBS: Record<string, string> = { ...AFRICA, ...ASIA, ...EUROPE, ...AMERICAS, ...OCEANIA };
// The states' blurbs are held to the same rules as the countries'.
// Every land's text is held to the same rules as the countries'.
const LAND_BLURBS = import.meta.glob<Record<string, string>>('./blurbs/lands/*.ts', {
	import: 'BLURBS',
	eager: true
});
const entries = [
	...Object.entries(BLURBS),
	...Object.values(LAND_BLURBS).flatMap((blurbs) => Object.entries(blurbs))
];

describe('blurbs', () => {
	it('has one for every place and for nothing else', () => {
		expect(Object.keys(BLURBS).sort()).toEqual(COUNTRIES.map((c) => c.id).sort());
	});

	it('has one for every state of the United States and for nothing else', async () => {
		expect(Object.keys(UNITED_STATES).sort()).toEqual(STATES.map((s) => s.id).sort());
		expect(await blurbsOfLand('usa')).toBe(UNITED_STATES);
	});

	it('keeps each place in the file of its continent', () => {
		const files: [Record<string, string>, ContinentId[]][] = [
			[AFRICA, ['africa']],
			[ASIA, ['asia']],
			[EUROPE, ['europe']],
			[AMERICAS, ['north-america', 'south-america']],
			[OCEANIA, ['oceania']]
		];
		for (const [file, continents] of files) {
			const ids = COUNTRIES.filter((c) => continents.includes(c.continent)).map((c) => c.id);
			expect(Object.keys(file).sort()).toEqual(ids.sort());
		}
	});

	it('fetches the blurb of every place with its continent', async () => {
		for (const { id } of CONTINENTS) {
			const blurbs = await blurbsIn(id);
			for (const country of countriesIn(id)) {
				expect(blurbs[country.id], country.id).toBe(BLURBS[country.id]);
			}
		}
	});

	it('is five to nine sentences and 55 to 95 words long', () => {
		for (const [id, blurb] of entries) {
			const sentences = sentencesOf(blurb).length;
			const words = wordsOf(blurb).length;
			expect(sentences, id).toBeGreaterThanOrEqual(5);
			expect(sentences, id).toBeLessThanOrEqual(9);
			expect(words, id).toBeGreaterThanOrEqual(55);
			expect(words, id).toBeLessThanOrEqual(95);
		}
	});

	it('has no sentence longer than 25 words', () => {
		for (const [id, blurb] of entries) {
			for (const sentence of sentencesOf(blurb)) {
				expect(wordsOf(sentence).length, `${id}: ${sentence}`).toBeLessThanOrEqual(25);
			}
		}
	});

	it('uses the simple tenses, with no contractions', () => {
		const perfect = /\b(has|have|had)\s+(\w+ly\s+)?(been|\w+ed)\b/i;
		const contraction = /\b\w+’(t|re|ve|ll|d|m)\b|\b(it|that|there|who|what)’s\b/i;
		for (const [id, blurb] of entries) {
			expect(blurb, id).not.toMatch(perfect);
			expect(blurb, id).not.toMatch(contraction);
		}
	});

	it('is typeset like the rest of the app', () => {
		for (const [id, blurb] of entries) {
			// Curly quotes, one space between words, and a full stop to finish.
			expect(blurb, id).not.toMatch(/["']| {2}|^\s|\s$/);
			expect(blurb, id).toMatch(/\.$/);
		}
	});
});
