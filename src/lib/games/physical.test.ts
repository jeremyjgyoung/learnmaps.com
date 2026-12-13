import { describe, expect, it } from 'vitest';
import { FEATURE } from '#lib/data/physical.ts';
import { mulberry32 } from '#lib/quiz.ts';
import { buildPhysicalRound, physicalPool } from './physical.ts';

describe('land and water', () => {
	it('picks features by kind and by continent', () => {
		const rivers = physicalPool({ kind: 'river', region: 'africa' });
		expect(rivers).toContain('nile');
		expect(
			rivers.every((id) => FEATURE[id].kind === 'river' && FEATURE[id].region === 'africa')
		).toBe(true);
	});

	it('leaves the oceans out of a continent, and keeps them everywhere', () => {
		expect(physicalPool({ kind: 'ocean', region: 'asia' })).toEqual([]);
		expect(physicalPool({ kind: 'ocean', region: 'world' })).toContain('pacific-ocean');
	});

	it('asks about features in the pool, each once', () => {
		const questions = buildPhysicalRound({
			kind: 'lake',
			region: 'north-america',
			mode: 'find',
			length: 5,
			rng: mulberry32(3)
		});
		expect(questions).toHaveLength(5);
		expect(new Set(questions.map((q) => q.target)).size).toBe(5);
		for (const q of questions) {
			expect(FEATURE[q.target].kind).toBe('lake');
			expect(q.kind).toBe('find');
			expect(q.options).toEqual([]);
		}
	});

	it('offers four names of the same kind when naming', () => {
		const questions = buildPhysicalRound({
			kind: 'all',
			region: 'world',
			mode: 'name',
			length: 20,
			rng: mulberry32(8)
		});
		for (const q of questions) {
			expect(q.options).toHaveLength(4);
			expect(q.options).toContain(q.target);
			for (const id of q.options) expect(FEATURE[id].kind).toBe(FEATURE[q.target].kind);
		}
	});

	it('fills a small pool’s choices from further afield', () => {
		const [q] = buildPhysicalRound({
			kind: 'desert',
			region: 'south-america',
			mode: 'name',
			length: 1,
			rng: mulberry32(1)
		});
		expect(q.target).toBe('atacama');
		expect(q.options).toHaveLength(4);
	});

	it('asks only about the ones given, when given', () => {
		const questions = buildPhysicalRound({
			kind: 'all',
			region: 'world',
			mode: 'name',
			length: 2,
			rng: mulberry32(5),
			only: ['alps', 'nile']
		});
		expect(questions.map((q) => q.target).sort()).toEqual(['alps', 'nile']);
	});
});
