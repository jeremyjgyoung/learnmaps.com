// The one Postgres connection pool. Returns null when no database is configured: the
// site is still complete without one.
//
// `attachDatabasePool` is Vercel's: it keeps a function awake just long enough for idle
// connections to close, so a suspended function never sits on connections the database
// still counts as open.

import { DATABASE_URL } from '$app/env/private';
import { attachDatabasePool } from '@vercel/functions';
import { drizzle } from 'drizzle-orm/node-postgres';
import pg from 'pg';
import * as schema from './schema.ts';
import { verifiedSsl } from './ssl.ts';

function create(connectionString: string) {
	const pool = new pg.Pool({
		connectionString: verifiedSsl(connectionString),
		idleTimeoutMillis: 5_000,
		// A database that does not answer fails the request instead of holding it open.
		connectionTimeoutMillis: 10_000
	});
	// With nothing listening, Node treats a dropped idle connection as an uncaught error.
	pool.on('error', (err) => console.error('[db] idle connection lost:', err.message));
	attachDatabasePool(pool);
	return drizzle({ client: pool, schema });
}

export type Db = ReturnType<typeof create>;

let db: Db | null | undefined;

export function getDb(): Db | null {
	if (db === undefined) db = DATABASE_URL ? create(DATABASE_URL) : null;
	return db;
}
