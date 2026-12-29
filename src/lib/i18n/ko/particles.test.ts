import { describe, expect, it } from 'vitest';
import { join } from './particles.ts';

describe('a Korean particle', () => {
	it('follows the last sound of the name', () => {
		expect(['일본', '페루'].map((n) => join(n, '은/는'))).toEqual(['일본은', '페루는']);
		expect(['일본', '페루'].map((n) => join(n, '이/가'))).toEqual(['일본이', '페루가']);
		expect(['일본', '페루'].map((n) => join(n, '을/를'))).toEqual(['일본을', '페루를']);
		expect(['일본', '페루'].map((n) => join(n, '과/와'))).toEqual(['일본과', '페루와']);
	});

	it('takes ㄹ as a vowel before "로" only', () => {
		expect(['서울', '도쿄', '런던'].map((n) => join(n, '으로/로'))).toEqual([
			'서울로',
			'도쿄로',
			'런던으로'
		]);
		expect(join('서울', '은/는')).toBe('서울은');
	});

	it('reads past a note in brackets and a quote mark, and reads digits and letters', () => {
		expect(join('수크레 (정부는 라파스)', '은/는')).toBe('수크레 (정부는 라파스)는');
		expect(join('‘세계 여행’', '을/를')).toBe('‘세계 여행’을');
		expect(['10', '2', '7', '46%', 'GDP'].map((n) => join(n, '이/가'))).toEqual([
			'10이',
			'2가',
			'7이',
			'46%가',
			'GDP가'
		]);
	});
});
