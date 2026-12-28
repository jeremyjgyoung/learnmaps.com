// How someone appears on the leaderboards: read, made the first time it is needed, and
// changed. Deleting an account is here too.

import { createHash } from 'node:crypto';
import { and, eq } from 'drizzle-orm';
import type { Picture, Profile } from '#lib/account.ts';
import { CHARACTER, starterFor } from '#lib/data/characters.ts';
import { firstName, nameProblem, tidyName } from '#lib/names.ts';
import type { AnyDb } from './db/anyDb.ts';
import { learnerItems, profiles, user } from './db/schema.ts';
import { countUse, type Limit } from './limits.ts';

/** How often one account may change its profile. */
export const PROFILE_LIMIT: Limit = { max: 30, windowMs: 60 * 60_000 };

/** Thrown when a profile cannot be saved as asked. The message is for the person. */
export class BadProfile extends Error {}

/**
 * The id a player is known by outside their own account: on the leaderboards, and to
 * their own browser so it can find its line. Not the account's id, and not reversible.
 */
export function publicId(userId: string): string {
	return createHash('sha256').update(userId).digest('base64url').slice(0, 12);
}

type Row = typeof profiles.$inferSelect;

const shown = (row: Row): Profile => ({
	name: row.displayName,
	picture: row.picture === 'photo' ? 'photo' : 'character',
	character: row.character,
	onBoard: row.onBoard,
	asked: row.asked
});

/**
 * Someone's profile row, made if they have none: named after their first name, wearing
 * a starter character, and off the boards until they say otherwise.
 */
export async function ensureProfile(db: AnyDb, who: { id: string; name: string }): Promise<Row> {
	const [have] = await db.select().from(profiles).where(eq(profiles.userId, who.id));
	if (have) return have;
	await db
		.insert(profiles)
		.values({
			userId: who.id,
			displayName: firstName(who.name),
			character: starterFor(who.id).id
		})
		.onConflictDoNothing();
	const [made] = await db.select().from(profiles).where(eq(profiles.userId, who.id));
	return made;
}

export async function profileOf(db: AnyDb, who: { id: string; name: string }): Promise<Profile> {
	return shown(await ensureProfile(db, who));
}

/** Whether an account's synced progress says a place is known: right more often than wrong. */
async function knows(db: AnyDb, userId: string, place: string): Promise<boolean> {
	const [row] = await db
		.select({ data: learnerItems.data })
		.from(learnerItems)
		.where(
			and(
				eq(learnerItems.userId, userId),
				eq(learnerItems.collection, 'places'),
				eq(learnerItems.itemKey, place)
			)
		);
	const tally = row?.data as { right?: unknown; wrong?: unknown } | undefined;
	const right = typeof tally?.right === 'number' ? tally.right : 0;
	const wrong = typeof tally?.wrong === 'number' ? tally.wrong : 0;
	return right > 0 && right >= wrong;
}

/**
 * Save a profile as the person asked. `change` is whatever was posted. Saving at all
 * counts as having answered "Join the leaderboard?". Throws BadProfile with what is
 * wrong, or TooMany.
 */
export async function changeProfile(
	db: AnyDb,
	who: { id: string; name: string },
	change: unknown,
	now = new Date()
): Promise<Profile> {
	const c = (typeof change === 'object' && change !== null ? change : {}) as Record<
		string,
		unknown
	>;
	if (typeof c.name !== 'string') throw new BadProfile('Give a name.');
	const problem = nameProblem(c.name);
	if (problem) throw new BadProfile(problem);
	if (c.picture !== 'photo' && c.picture !== 'character') throw new BadProfile('Pick a picture.');
	const character = typeof c.character === 'string' ? CHARACTER[c.character] : undefined;
	if (!character) throw new BadProfile('Pick a character.');
	if (typeof c.onBoard !== 'boolean') throw new BadProfile('Say whether to join the leaderboard.');
	const picture: Picture = c.picture;
	const onBoard = c.onBoard;

	return db.transaction(async (tx) => {
		await countUse(tx, who.id, 'profile', PROFILE_LIMIT, now);
		const have = await ensureProfile(tx, who);
		// A rare character is worn only by someone who knows its home. One they already
		// wear stays theirs.
		if (!character.starter && character.id !== have.character) {
			if (!(await knows(tx, who.id, character.home))) {
				throw new BadProfile(`Learn ${character.homeName} to unlock the ${character.name}.`);
			}
		}
		const [saved] = await tx
			.update(profiles)
			.set({
				displayName: tidyName(c.name as string),
				picture,
				character: character.id,
				onBoard,
				asked: true,
				updatedAt: now
			})
			.where(eq(profiles.userId, who.id))
			.returning();
		return shown(saved);
	});
}

/**
 * Delete one account: the sign-in, every session, the link to Google with its stored
 * tokens, the profile, every score and every synced item. One row is deleted here; the
 * rest follow it, because each of those tables refers to `user` with `on delete cascade`.
 */
export async function deleteAccount(db: AnyDb, userId: string): Promise<void> {
	await db.delete(user).where(eq(user.id, userId));
}
