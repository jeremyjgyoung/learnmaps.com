// A fresh in-process Postgres, built by running the committed migrations: the same SQL
// the real database is built from. Every server test starts from one.

import { PGlite } from '@electric-sql/pglite';
import { drizzle } from 'drizzle-orm/pglite';
import { migrate } from 'drizzle-orm/pglite/migrator';
import * as schema from './schema.ts';
import { user } from './schema.ts';

export async function testDb() {
	const db = drizzle({ client: new PGlite(), schema });
	await migrate(db, { migrationsFolder: 'drizzle' });
	return db;
}

/** Someone with an account, for a test to give scores and a profile to. */
export async function testUser(db: Awaited<ReturnType<typeof testDb>>, id: string, name = id) {
	await db.insert(user).values({ id, name, email: `${id}@example.test`, emailVerified: true });
	return id;
}
