import { describe, expect, it } from 'vitest';
import { addDays } from './review.ts';
import {
	capState,
	changedKeys,
	cleanState,
	emptyState,
	LIMITS,
	mergeCard,
	mergeStates,
	withinLimit,
	type SyncState
} from './sync.ts';

const state = (s: Partial<SyncState>): SyncState => ({ ...emptyState(), ...s });

describe('cleanState', () => {
	it('keeps what is well formed', () => {
		const good = state({
			places: {
				chad: { seen: true, right: 2, wrong: 1 },
				'us-ohio': { seen: true, right: 0, wrong: 0 }
			},
			cards: {
				'place:chad': { box: 2, due: '2026-12-30' },
				'flag:mali': { box: 0, due: '2026-12-28' }
			},
			daily: { '2026-12-28': { game: 'flags', marks: [true, false, true], seconds: 41 } },
			characters: { axolotl: { on: '2026-12-28' } }
		});
		expect(cleanState(good)).toEqual(good);
	});

	it('keeps how far a lesson got only when it could have got there', () => {
		const cleaned = cleanState({
			lessons: {
				'population:africa': { seen: 12, of: 54 },
				'size:world': { seen: 200, of: 197 },
				africa: { seen: 1, of: 54 },
				'income:asia': 7
			}
		});
		expect(cleaned.lessons).toEqual({ 'population:africa': { seen: 12, of: 54 } });
	});

	it('keeps an unlocked character only when there is one to unlock', () => {
		const cleaned = cleanState({
			characters: {
				tiger: { on: '2026-12-20' },
				// A starter is open to all, a dragon is no character, and a day must be a day.
				lion: { on: '2026-12-20' },
				dragon: { on: '2026-12-20' },
				panda: { on: 'yesterday' },
				puffin: true
			}
		});
		expect(cleaned.characters).toEqual({ tiger: { on: '2026-12-20' } });
	});

	it('drops what is not, and never throws', () => {
		expect(cleanState(null)).toEqual(emptyState());
		expect(cleanState('nonsense')).toEqual(emptyState());
		const cleaned = cleanState({
			places: {
				chad: { seen: true, right: -1, wrong: 0 },
				'Not An Id': { seen: true, right: 1, wrong: 0 },
				mali: { seen: 'yes', right: 1, wrong: 0 },
				peru: { seen: true, right: 1.5, wrong: 0 },
				fiji: { seen: true, right: 1, wrong: 0, extra: 'dropped' }
			},
			cards: {
				'place:chad': { box: 9, due: '2026-12-30' },
				'song:chad': { box: 1, due: '2026-12-30' },
				'flag:chad': { box: 1, due: 'tomorrow' }
			},
			daily: {
				'2026-13-40': { game: 'flags', marks: [true] },
				'2026-12-28': { game: 'flags', marks: ['yes'] },
				'2026-12-27': { game: 'flags', marks: [true], seconds: 'fast' }
			}
		});
		expect(cleaned.places).toEqual({ fiji: { seen: true, right: 1, wrong: 0 } });
		expect(cleaned.cards).toEqual({});
		expect(cleaned.daily).toEqual({ '2026-12-27': { game: 'flags', marks: [true] } });
	});

	it('keeps no more of a kind than its limit', () => {
		const places = Object.fromEntries(
			Array.from({ length: LIMITS.places + 50 }, (_, i) => [
				`p${i}`,
				{ seen: true, right: 0, wrong: 0 }
			])
		);
		expect(Object.keys(cleanState({ places }).places)).toHaveLength(LIMITS.places);
	});
});

describe('mergeStates', () => {
	it('keeps the furthest a lesson got on either side', () => {
		const a = state({ lessons: { 'size:asia': { seen: 5, of: 48 } } });
		const b = state({
			lessons: { 'size:asia': { seen: 20, of: 48 }, 'size:europe': { seen: 3, of: 45 } }
		});
		const both = { 'size:asia': { seen: 20, of: 48 }, 'size:europe': { seen: 3, of: 45 } };
		expect(mergeStates(a, b).lessons).toEqual(both);
		expect(mergeStates(b, a).lessons).toEqual(both);
	});

	const a = state({
		places: { chad: { seen: true, right: 3, wrong: 0 }, mali: { seen: false, right: 0, wrong: 2 } },
		cards: {
			'place:chad': { box: 1, due: '2026-12-29' },
			'flag:peru': { box: 2, due: '2026-12-30' }
		},
		daily: { '2026-12-28': { game: 'flags', marks: [true, true], seconds: 30 } }
	});
	const b = state({
		places: { chad: { seen: false, right: 1, wrong: 2 }, fiji: { seen: true, right: 0, wrong: 0 } },
		cards: {
			'place:chad': { box: 3, due: '2027-01-02' },
			'flag:peru': { box: 0, due: '2026-12-30' }
		},
		daily: {
			'2026-12-28': { game: 'flags', marks: [true, false], seconds: 12 },
			'2026-12-27': { game: 'capitals', marks: [false] }
		}
	});

	it('keeps everything answered and the card answered last', () => {
		const m = mergeStates(a, b);
		expect(m.places.chad).toEqual({ seen: true, right: 3, wrong: 2 });
		expect(m.places.mali).toEqual({ seen: false, right: 0, wrong: 2 });
		expect(m.places.fiji).toEqual({ seen: true, right: 0, wrong: 0 });
		expect(m.cards['place:chad']).toEqual({ box: 3, due: '2027-01-02' });
		expect(Object.keys(m.daily).sort()).toEqual(['2026-12-27', '2026-12-28']);
	});

	it('gives the same answer whichever way round, and again when repeated', () => {
		const m = mergeStates(a, b);
		expect(mergeStates(b, a)).toEqual(m);
		expect(mergeStates(m, a)).toEqual(m);
		expect(mergeStates(m, b)).toEqual(m);
	});

	it('keeps a character unlocked on either side, with the earlier day', () => {
		const a = state({ characters: { tiger: { on: '2026-12-20' }, panda: { on: '2026-12-25' } } });
		const b = state({ characters: { tiger: { on: '2026-12-22' }, puffin: { on: '2026-12-21' } } });
		const m = mergeStates(a, b);
		expect(m.characters).toEqual({
			tiger: { on: '2026-12-20' },
			panda: { on: '2026-12-25' },
			puffin: { on: '2026-12-21' }
		});
		expect(mergeStates(b, a)).toEqual(m);
	});

	it('lets a finished card stand against one still due that day, and a later miss replace it', () => {
		expect(mergeCard({ box: 0, due: '2026-12-30' }, { box: 2, due: '2026-12-30' }).box).toBe(0);
		expect(mergeCard({ box: 0, due: '2026-12-30' }, { box: 5, due: '2026-12-20' }).box).toBe(0);
		expect(mergeCard({ box: 0, due: '2026-12-30' }, { box: 1, due: '2026-12-31' }).box).toBe(1);
	});
});

describe('capState', () => {
	it('pulls a card due impossibly far off back, and drops a day not yet reached', () => {
		const capped = capState(
			state({
				cards: {
					'place:chad': { box: 5, due: '2099-01-01' },
					'place:mali': { box: 1, due: '2026-12-29' }
				},
				daily: {
					'2026-12-29': { game: 'flags', marks: [true] },
					'2027-06-01': { game: 'flags', marks: [true] }
				}
			}),
			'2026-12-28',
			addDays
		);
		expect(capped.cards['place:chad'].due).toBe('2027-01-14');
		expect(capped.cards['place:mali'].due).toBe('2026-12-29');
		expect(Object.keys(capped.daily)).toEqual(['2026-12-29']);
	});
});

describe('withinLimit and changedKeys', () => {
	it('lets through what is stored already, and new items only while there is room', () => {
		const stored = state({
			daily: Object.fromEntries(
				Array.from({ length: LIMITS.daily }, (_, i) => [
					addDays('2000-01-01', i),
					{ game: 'flags', marks: [true] }
				])
			)
		});
		const incoming = state({
			daily: {
				'2000-01-01': { game: 'flags', marks: [false] },
				'2026-12-28': { game: 'flags', marks: [true] }
			},
			places: { chad: { seen: true, right: 1, wrong: 0 } }
		});
		const let_ = withinLimit(stored, incoming);
		expect(Object.keys(let_.daily)).toEqual(['2000-01-01']);
		expect(Object.keys(let_.places)).toEqual(['chad']);
	});

	it('names only the items that are new or different', () => {
		expect(
			changedKeys({ a: { n: 1 }, b: { n: 2 } }, { a: { n: 1 }, b: { n: 3 }, c: { n: 4 } })
		).toEqual(['b', 'c']);
	});
});
