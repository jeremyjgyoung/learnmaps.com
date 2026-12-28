import { defineConfig } from 'drizzle-kit';

// Migrations run against the direct connection: on Vercel + Neon that is the unpooled
// URL. `pnpm db:generate` needs no database at all.
export default defineConfig({
	dialect: 'postgresql',
	schema: './src/lib/server/db/schema.ts',
	out: './drizzle',
	dbCredentials: { url: process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL ?? '' }
});
