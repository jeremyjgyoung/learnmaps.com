// Brings the database up to the committed migrations (/drizzle) before a
// release goes out.
//
//   node scripts/migrate-deploy.mjs           on a Vercel production build only
//   node scripts/migrate-deploy.mjs --force   anywhere (`pnpm db:deploy`)
//
// `pnpm build` runs the first form, so on Vercel a production deploy migrates
// first and a failed migration fails the build: the old release stays up.
// Preview builds and builds on a laptop or in CI never touch a database. On
// Railway, set `pnpm db:deploy` as the pre-deploy command.
//
// It uses the direct connection when there is one (DATABASE_URL_UNPOOLED on
// Vercel with Neon), because a pooled connection cannot hold the lock a
// migration takes. With no database configured it does nothing.
//
// drizzle-orm's own migrator, not drizzle-kit: it is a runtime dependency, so
// this also runs where development packages are not installed.

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import pg from 'pg';
import { verifiedSsl } from '../src/lib/server/db/ssl.ts';

const HERE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const forced = process.argv.includes('--force');
const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;

if (!forced && process.env.VERCEL_ENV !== 'production') {
	process.exit(0);
}
if (!url) {
	console.log('[migrate] no database configured, nothing to do');
	process.exit(0);
}

const pool = new pg.Pool({
	connectionString: verifiedSsl(url),
	max: 1,
	connectionTimeoutMillis: 15_000
});
try {
	await migrate(drizzle({ client: pool }), { migrationsFolder: path.join(HERE, 'drizzle') });
	console.log('[migrate] database is up to date');
} catch (err) {
	console.error(
		'[migrate] failed, so this release must not go out:',
		err instanceof Error ? err.message : err
	);
	process.exitCode = 1;
} finally {
	await pool.end();
}
