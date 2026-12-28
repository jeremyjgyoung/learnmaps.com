// Read only by the Better Auth schema generator (`pnpm db:auth-schema`), which needs an
// `auth` export to learn which tables are used. It never connects to a database and is
// not imported by the app.

import { createAuth } from './auth-core.ts';

export const auth = createAuth();
