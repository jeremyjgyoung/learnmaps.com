import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { makeRules, type Mark, type Order } from '#lib/games/naming.ts';
import { Naming } from './naming.svelte.ts';

const ITEMS = [
	{ id: 'chad', name: 'Chad' },
	{ id: 'niger', name: 'Niger' },
	{ id: 'nigeria', name: 'Nigeria' },
	{ id: 'mali', name: 'Mali' }
];

function rules(order: Order, lives: number | null = null) {
	return makeRules({
		order,
		pool: ['chad', 'niger', 'nigeria'],
		items: ITEMS,
		lives,
		neighbours: () => [],
		rng: () => 0.5
	});
}

describe('a round of naming being played', () => {
	beforeEach(() => vi.useFakeTimers());
	afterEach(() => vi.useRealTimers());

	it('passes on each place as it is finished, and the end of the round once', () => {
		const marks: [string, Mark][] = [];
		const over = vi.fn();
		const naming = new Naming();
		naming.start(rules('pick'), { onmark: (id, mark) => marks.push([id, mark]), onover: over });
		expect(naming.playing).toBe(true);
		naming.choose('chad');
		naming.give('chad');
		naming.choose('niger');
		naming.hint();
		naming.give('niger');
		naming.choose('nigeria');
		expect(naming.reveal()).toBe('nigeria');
		expect(marks).toEqual([
			['chad', 'named'],
			['niger', 'helped'],
			['nigeria', 'shown']
		]);
		expect(naming.over).toBe('done');
		expect(over).toHaveBeenCalledTimes(1);
		expect(naming.tally).toMatchObject({ named: 1, helped: 1, shown: 1, left: [] });
	});

	it('starts each round afresh', () => {
		const marks: string[] = [];
		const naming = new Naming();
		naming.start(rules('any'), { onmark: (id) => marks.push(id) });
		naming.give('chad');
		naming.start(rules('any'), { onmark: (id) => marks.push(id) });
		expect(naming.tally.named).toBe(0);
		naming.give('niger');
		expect(marks).toEqual(['chad', 'niger']);
	});

	it('reads a typed name as the place it could be now', () => {
		const naming = new Naming();
		naming.start(rules('any'));
		expect(naming.finished('chad')).toBe('chad');
		expect(naming.finished('niger')).toBeNull();
		expect(naming.read('niger')).toBe('niger');
		expect(naming.read('mali')).toBeNull();
		naming.give('nigeria');
		expect(naming.finished('niger')).toBe('niger');
		expect(naming.already('Nigeria')).toBe('nigeria');
		expect(naming.already('Chad')).toBeNull();

		naming.start(rules('next'));
		const target = naming.target!;
		expect(naming.finished(target)).toBe(target);
		expect(naming.read('mali')).toBe('mali');
		expect(naming.give('mali').verdict).toBe('wrong');
	});

	it('counts the clock down and ends the round when it runs out', () => {
		const over = vi.fn();
		const naming = new Naming();
		naming.start(rules('any'), { clock: 60, onover: over });
		expect(naming.left).toBe(60);
		naming.give('chad');
		vi.advanceTimersByTime(20_000);
		expect(naming.left).toBe(40);
		expect(naming.over).toBeNull();
		vi.advanceTimersByTime(40_000);
		expect(naming.left).toBe(0);
		expect(naming.over).toBe('time');
		expect(naming.seconds).toBe(60);
		expect(naming.tally.left).toEqual(['niger', 'nigeria']);
		expect(over).toHaveBeenCalledTimes(1);
		expect(vi.getTimerCount()).toBe(0);
	});

	it('stops the clock when the round ends first, or is dropped', () => {
		const naming = new Naming();
		naming.start(rules('any'), { clock: 60 });
		for (const id of ['chad', 'niger', 'nigeria']) naming.give(id);
		expect(naming.over).toBe('done');
		expect(vi.getTimerCount()).toBe(0);
		naming.start(rules('any'), { clock: 60 });
		naming.clear();
		expect(vi.getTimerCount()).toBe(0);
		expect(naming.rules).toBeNull();
		expect(naming.over).toBeNull();
	});

	it('counts the lives left, and ends on the last', () => {
		const naming = new Naming();
		naming.start(rules('pick', 2));
		expect(naming.lives).toBe(2);
		naming.choose('chad');
		naming.give('mali');
		expect(naming.lives).toBe(1);
		naming.give(null);
		expect(naming.over).toBe('lives');
		naming.start(rules('pick'));
		expect(naming.lives).toBeNull();
	});
});
