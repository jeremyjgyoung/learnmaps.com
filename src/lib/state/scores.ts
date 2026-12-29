// Scores on their way to the leaderboard, kept in this browser until the server has them.
//
// A score made signed out waits here and goes to the account at the next sign-in, and one
// that could not be sent (no connection, say) goes with the next sync. Only scores the
// server would still take are kept: a day's challenge until the day after, and a ranked
// round until its week ends, the best one of each game. So there are never more than a
// few of them.
import type { ScoreAnswer, ScoreSent } from '#lib/account.ts';
import { beats, weekOf } from '#lib/games/ranked.ts';
import { addDays } from '#lib/review.ts';

/** A score, and the week it was made in. */
export type Waiting = { score: ScoreSent; week: string };
type Saved = { v: 1; waiting: Waiting[] };

/** refused: the server will never take it. failed: it may, another time. */
export type Sent = 'kept' | 'not-best' | 'refused' | 'failed';

// Bump the version if the saved shape ever changes.
const KEY = 'learn-maps:scores';

/** What a score is for: a day, or a game. Only one is kept for each. */
const keyOf = (s: ScoreSent) => (s.kind === 'daily' ? `daily:${s.day}` : `ranked:${s.game}`);

/** The scores the server would still take (server/scores.ts has its side of the rule). */
export function stillGood(waiting: readonly Waiting[], now: Date): Waiting[] {
	const oldest = addDays(now.toISOString().slice(0, 10), -1);
	const week = weekOf(now);
	return waiting.filter((w) =>
		w.score.kind === 'daily' ? (w.score.day ?? '') >= oldest : w.week === week
	);
}

/** The waiting scores with one more: the first go of a day, and the best round of a game. */
export function withScore(waiting: readonly Waiting[], score: ScoreSent, now: Date): Waiting[] {
	const good = stillGood(waiting, now);
	const before = good.find((w) => keyOf(w.score) === keyOf(score));
	if (before && (score.kind === 'daily' || !beats(score, before.score))) return good;
	return [...good.filter((w) => w !== before), { score, week: weekOf(now) }];
}

function read(): Waiting[] {
	try {
		const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Saved | null;
		if (saved?.v === 1) return stillGood(saved.waiting, new Date());
	} catch {
		// Private mode or corrupt data: nothing is waiting.
	}
	return [];
}

function write(waiting: Waiting[]) {
	try {
		if (!waiting.length) localStorage.removeItem(KEY);
		else localStorage.setItem(KEY, JSON.stringify({ v: 1, waiting } satisfies Saved));
	} catch {
		// Without storage a score is sent now or not at all.
	}
}

/**
 * Keep a score until the server has it. Returns the one that now waits for that day or
 * game, which is the one to send: an earlier score that never got away can stand before it.
 */
export function keepScore(score: ScoreSent): ScoreSent {
	const waiting = withScore(read(), score, new Date());
	write(waiting);
	return waiting.find((w) => keyOf(w.score) === keyOf(score))?.score ?? score;
}

/** Drop every waiting score: they are someone else's. */
export function forgetScores() {
	write([]);
}

/** What is being sent now, so that nothing is sent twice at once. */
const sending = new Set<string>();

/** Send one score for whoever is signed in. It stops waiting once the server has answered. */
export async function sendScore(score: ScoreSent): Promise<Sent> {
	const key = keyOf(score);
	sending.add(key);
	try {
		const response = await fetch('/api/scores', {
			method: 'POST',
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify(score)
		});
		if (!response.ok && response.status !== 400) return 'failed';
		// A better round may have ended while this one was away: that one still waits.
		write(read().filter((w) => keyOf(w.score) !== key || beats(w.score, score)));
		if (!response.ok) return 'refused';
		return ((await response.json()) as ScoreAnswer).kept ? 'kept' : 'not-best';
	} catch {
		return 'failed';
	} finally {
		sending.delete(key);
	}
}

/** Send every waiting score, one after another, until one fails. */
export async function sendWaiting(): Promise<void> {
	for (const { score } of read()) {
		if (sending.has(keyOf(score))) continue;
		if ((await sendScore(score)) === 'failed') return;
	}
}
