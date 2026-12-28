// The type a function takes when it only needs "a Postgres database through Drizzle":
// node-postgres in the app, PGlite in tests, or a transaction on either.

import type { PgDatabase } from 'drizzle-orm/pg-core';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type AnyDb = PgDatabase<any, any, any>;
