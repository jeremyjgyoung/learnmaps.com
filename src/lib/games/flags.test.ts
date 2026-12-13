import { describe, expect, it } from 'vitest';
import { COUNTRY, quizPool } from '#lib/data/countries.ts';
import { hasFlag } from '#lib/data/codes.ts';
import { neighboursOf } from '#lib/geo.ts';
import { mulberry32 } from '#lib/quiz.ts';
import { buildFlagRound } from './flags';

describe('a round of flags', () => {
	const africa = quizPool('africa', true).map((c) => c.id);

	it('never asks about, or offers, a place without a flag', () => {
		for (let seed = 1; seed < 30; seed++) {
			const questions = buildFlagRound({
				pool: africa,
				mode: 'flag',
				length: 20,
				rng: mulberry32(seed),
				all: africa,
				neighbours: neighboursOf,
				group: (id) => COUNTRY[id].continent
			});
			for (const q of questions) {
				expect(q.kind).toBe('flag');
				expect(q.options).toHaveLength(4);
				expect([q.target, ...q.options].every(hasFlag)).toBe(true);
			}
		}
	});
});
