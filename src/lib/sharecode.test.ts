import { describe, expect, it } from 'vitest';
import { decodeShare, encodeShare, type Shared } from './sharecode.ts';

const score: Shared = {
	game: 'flags',
	seed: 3_456_789_012,
	right: 4,
	total: 5,
	seconds: 52,
	name: 'Mika',
	character: 'red-panda'
};

describe('challenge codes', () => {
	it('come back as they went in', () => {
		const code = encodeShare(score)!;
		expect(code).toMatch(/^[A-Za-z0-9_-]+$/);
		expect(code.length).toBeLessThan(30);
		expect(decodeShare(code)).toEqual(score);
	});

	it('carry a name in any alphabet, or none', () => {
		expect(decodeShare(encodeShare({ ...score, name: '佐藤 Zoë' })!)?.name).toBe('佐藤 Zoë');
		const bare = decodeShare(encodeShare({ ...score, name: '', character: null })!);
		expect(bare).toEqual({ ...score, name: '', character: null });
	});

	it('leave off a name that would not be allowed on a profile', () => {
		expect(decodeShare(encodeShare({ ...score, name: 'sh1thead' })!)?.name).toBe('');
		expect(decodeShare(encodeShare({ ...score, name: '<b>x</b>' })!)?.name).toBe('');
	});

	it('refuse a score no round could have', () => {
		expect(encodeShare({ ...score, game: 'quiz' })).toBeNull();
		expect(encodeShare({ ...score, right: 6 })).toBeNull();
		expect(encodeShare({ ...score, total: 0 })).toBeNull();
	});

	it('read nothing from a code that is damaged or made up', () => {
		const code = encodeShare(score)!;
		const swapped = code.slice(0, 5) + (code[5] === 'A' ? 'B' : 'A') + code.slice(6);
		expect(decodeShare(swapped)).toBeNull();
		expect(decodeShare('')).toBeNull();
		expect(decodeShare('hello')).toBeNull();
		expect(decodeShare('not a code!')).toBeNull();
		expect(decodeShare('A'.repeat(500))).toBeNull();
	});

	it('refuse a round of the wrong length for its game', () => {
		// Built by hand: flags is 5 questions, so 10 is not a round of it.
		expect(encodeShare({ ...score, right: 8, total: 10 })).not.toBeNull();
		expect(decodeShare(encodeShare({ ...score, right: 8, total: 10 })!)).toBeNull();
	});
});
