// Every table. Better Auth's own tables live in auth-schema.ts, which is generated
// (`pnpm db:auth-schema`) and never edited by hand; the app's tables are below. Every
// one hangs off `user` with `on delete cascade`, so deleting an account deletes it all.

import {
	boolean,
	index,
	integer,
	jsonb,
	pgTable,
	primaryKey,
	text,
	timestamp
} from 'drizzle-orm/pg-core';
import { user } from './auth-schema.ts';

export * from './auth-schema.ts';

/**
 * Every piece of synced progress, one row per item. The browser owns the shape of
 * `data`; the server checks it and merges it (#lib/sync.ts), so syncing something new
 * needs no migration.
 */
export const learnerItems = pgTable(
	'learner_items',
	{
		userId: text('user_id')
			.notNull()
			.references(() => user.id, { onDelete: 'cascade' }),
		collection: text('collection').notNull(),
		itemKey: text('item_key').notNull(),
		data: jsonb('data').$type<unknown>().notNull(),
		/** When the server last wrote the row. A record for people; the merge does not read it. */
		updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow()
	},
	(t) => [primaryKey({ columns: [t.userId, t.collection, t.itemKey] })]
);

/**
 * How many times someone has done a thing in the current window: synced, sent a score,
 * changed their profile. One row per person and thing.
 */
export const rateCounts = pgTable(
	'rate_counts',
	{
		userId: text('user_id')
			.notNull()
			.references(() => user.id, { onDelete: 'cascade' }),
		what: text('what').notNull(),
		windowStart: timestamp('window_start', { withTimezone: true }).notNull(),
		count: integer('count').notNull()
	},
	(t) => [primaryKey({ columns: [t.userId, t.what] })]
);

/** How someone appears on the leaderboards, and whether they do. */
export const profiles = pgTable('profiles', {
	userId: text('user_id')
		.primaryKey()
		.references(() => user.id, { onDelete: 'cascade' }),
	displayName: text('display_name').notNull(),
	/** "photo" (their Google picture) or "character". */
	picture: text('picture').notNull().default('character'),
	character: text('character').notNull(),
	/** Off until they say yes. */
	onBoard: boolean('on_board').notNull().default(false),
	/** Whether they have answered "Join the leaderboard?", so it is asked once. */
	asked: boolean('asked').notNull().default(false),
	/** Set by hand in the database to take a cheat or a rude name off every board. */
	hidden: boolean('hidden').notNull().default(false),
	/** Days in a row of the daily challenge, as of `streakDay`. */
	streak: integer('streak').notNull().default(0),
	streakDay: text('streak_day'),
	updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow()
});

/** One go at a day's challenge. The first of a day stands. */
export const dailyScores = pgTable(
	'daily_scores',
	{
		userId: text('user_id')
			.notNull()
			.references(() => user.id, { onDelete: 'cascade' }),
		/** "2026-12-28", in the player's own time. */
		day: text('day').notNull(),
		game: text('game').notNull(),
		right: integer('right').notNull(),
		total: integer('total').notNull(),
		seconds: integer('seconds').notNull(),
		createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
	},
	(t) => [primaryKey({ columns: [t.userId, t.day] }), index('daily_scores_day_idx').on(t.day)]
);

/** Someone's best ranked round of a game in one week. All-time is the best of the weeks. */
export const gameScores = pgTable(
	'game_scores',
	{
		userId: text('user_id')
			.notNull()
			.references(() => user.id, { onDelete: 'cascade' }),
		game: text('game').notNull(),
		/** "2026-W53": the ISO week, by the server's clock. */
		week: text('week').notNull(),
		right: integer('right').notNull(),
		total: integer('total').notNull(),
		seconds: integer('seconds').notNull(),
		updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow()
	},
	(t) => [
		primaryKey({ columns: [t.userId, t.game, t.week] }),
		index('game_scores_game_week_idx').on(t.game, t.week)
	]
);
