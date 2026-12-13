// Copies each place's flag into static/flags/<id>.svg, from the country-flag-icons
// package (MIT). Run with `pnpm flags`. The flags are 3:2, the shape most flags are
// shown at, so they line up in a grid; a few flags of other shapes are fitted to it.
import { copyFileSync, mkdirSync, readdirSync, rmSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CODES } from '../src/lib/data/codes.ts';

const require = createRequire(import.meta.url);
const from = join(dirname(require.resolve('country-flag-icons/package.json')), '3x2');
const out = resolve(dirname(fileURLToPath(import.meta.url)), '../static/flags');

// Start empty, so a place that loses its flag loses its file too.
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

for (const [id, code] of Object.entries(CODES)) {
	copyFileSync(join(from, `${code}.svg`), join(out, `${id}.svg`));
}

const files = readdirSync(out);
const bytes = files.reduce((n, f) => n + statSync(join(out, f)).size, 0);
console.log(`${files.length} flags, ${Math.round(bytes / 1024)} kB`);
