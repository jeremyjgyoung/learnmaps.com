// How often one person may do a thing: sync, send a score, change their profile. Counted
// in the database, because a serverless function remembers nothing between requests.

import { and, eq } from 'drizzle-orm';
import type { AnyDb } from './db/anyDb.ts';
import { rateCounts } from './db/schema.ts';

export type Limit = { max: number; windowMs: number };

/** Thrown when someone is over a limit. Nothing was read or written. */
export class TooMany extends Error {
	/** Seconds until the window ends. */
	readonly retryAfter: number;
	constructor(retryAfter: number) {
		super('Too many requests. Try again shortly.');
		this.retryAfter = retryAfter;
	}
}

/** Count one use against someone's window, or throw. Call inside a transaction. */
export async function countUse(
	tx: AnyDb,
	userId: string,
	what: string,
	limit: Limit,
	now: Date
): Promise<void> {
	const [seen] = await tx
		.select()
		.from(rateCounts)
		.where(and(eq(rateCounts.userId, userId), eq(rateCounts.what, what)));
	const age = seen ? now.getTime() - seen.windowStart.getTime() : Infinity;
	// A window also ends if the clock is behind it, so a clock set back locks nobody out.
	const fresh = age >= limit.windowMs || age < 0;
	if (seen && !fresh && seen.count >= limit.max) {
		throw new TooMany(Math.ceil((limit.windowMs - age) / 1000));
	}
	const next =
		fresh || !seen
			? { windowStart: now, count: 1 }
			: { windowStart: seen.windowStart, count: seen.count + 1 };
	await tx
		.insert(rateCounts)
		.values({ userId, what, ...next })
		.onConflictDoUpdate({ target: [rateCounts.userId, rateCounts.what], set: next });
}
