import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { CODES, NO_FLAG } from './codes.ts';
import { COUNTRIES } from './countries.ts';

const require = createRequire(import.meta.url);
const flags = join(dirname(require.resolve('country-flag-icons/package.json')), '3x2');

describe('two-letter codes', () => {
	it('cover every place but the few listed without a flag', () => {
		const missing = COUNTRIES.filter((c) => !(c.id in CODES)).map((c) => c.id);
		expect(missing.sort()).toEqual([...NO_FLAG].sort());
	});

	it('name only places the app knows, each with a code of its own', () => {
		const ids = new Set(COUNTRIES.map((c) => c.id));
		expect(Object.keys(CODES).filter((id) => !ids.has(id))).toEqual([]);
		const codes = Object.values(CODES);
		expect(new Set(codes).size).toBe(codes.length);
	});

	it('each have a flag in the flag package', () => {
		const none = Object.entries(CODES).filter(
			([, code]) => !existsSync(join(flags, `${code}.svg`))
		);
		expect(none).toEqual([]);
	});
});
