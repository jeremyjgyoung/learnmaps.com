// The server's half of sync: one call takes a browser's progress, merges it with what is
// stored for the account and answers with the result. The merge rules are #lib/sync.ts,
// the same ones the browser uses.

import { eq, sql } from 'drizzle-orm';
import { addDays } from '#lib/review.ts';
import {
	capState,
	changedKeys,
	cleanState,
	COLLECTIONS,
	mergeStates,
	withinLimit,
	type SyncResponse,
	type SyncState
} from '#lib/sync.ts';
import type { AnyDb } from './db/anyDb.ts';
import { learnerItems } from './db/schema.ts';
import { countUse, type Limit } from './limits.ts';

/** Rows per insert statement: well under Postgres's parameter limit. */
const BATCH = 500;

/** How often one account may sync. Several devices in a busy session stay far under it. */
export const SYNC_LIMIT: Limit = { max: 60, windowMs: 60_000 };

/** Everything stored for one account, as a state. */
export async function storedState(db: AnyDb, userId: string): Promise<SyncState> {
	const rows = await db
		.select({
			collection: learnerItems.collection,
			itemKey: learnerItems.itemKey,
			data: learnerItems.data
		})
		.from(learnerItems)
		.where(eq(learnerItems.userId, userId));
	const raw: Record<string, Record<string, unknown>> = {};
	for (const row of rows) (raw[row.collection] ??= {})[row.itemKey] = row.data;
	// Read through the same check as a browser's state: a row in a shape that no longer
	// fits is ignored, not served.
	return cleanState(raw);
}

/** Hold one account's rows until the transaction ends, so two requests cannot interleave. */
export function lockUser(tx: AnyDb, userId: string) {
	return tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${userId}, 0))`);
}

/**
 * Sync one account. `body` is whatever the browser posted; anything in it that is not
 * well formed is dropped, and new items past an account's limit are left out. Returns
 * the merged state. Throws TooMany past the limit.
 */
export async function syncUser(
	db: AnyDb,
	userId: string,
	body: unknown,
	now = new Date()
): Promise<SyncResponse> {
	const sent =
		typeof body === 'object' && body !== null ? (body as { state?: unknown }).state : null;
	const today = now.toISOString().slice(0, 10);
	const incoming = capState(cleanState(sent), today, addDays);

	const merged = await db.transaction(async (tx) => {
		await lockUser(tx, userId);
		await countUse(tx, userId, 'sync', SYNC_LIMIT, now);

		const stored = await storedState(tx, userId);
		const merged = mergeStates(stored, withinLimit(stored, incoming));

		for (const name of COLLECTIONS) {
			const items = merged[name] as Record<string, unknown>;
			const keys = changedKeys(stored[name], items);
			for (let i = 0; i < keys.length; i += BATCH) {
				await tx
					.insert(learnerItems)
					.values(
						keys.slice(i, i + BATCH).map((itemKey) => ({
							userId,
							collection: name,
							itemKey,
							data: items[itemKey],
							updatedAt: now
						}))
					)
					.onConflictDoUpdate({
						target: [learnerItems.userId, learnerItems.collection, learnerItems.itemKey],
						set: { data: sql`excluded.data`, updatedAt: now }
					});
			}
		}
		return merged;
	});

	return { state: merged, syncedAt: now.toISOString() };
}
