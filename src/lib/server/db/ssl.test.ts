import pg from 'pg';
import { describe, expect, it } from 'vitest';
import { verifiedSsl } from './ssl.ts';

const at = (query: string) => `postgresql://me:p%40ss@db.example.test/main${query}`;

describe('the SSL mode of a connection string', () => {
	it('becomes the full check, and nothing else in the string changes', () => {
		for (const mode of ['prefer', 'require', 'verify-ca']) {
			expect(verifiedSsl(at(`?sslmode=${mode}&channel_binding=require`))).toBe(
				at('?sslmode=verify-full&channel_binding=require')
			);
			expect(verifiedSsl(at(`?channel_binding=require&sslmode=${mode}`))).toBe(
				at('?channel_binding=require&sslmode=verify-full')
			);
		}
	});

	it('is left alone when it is already full, off, absent, or asked for in the weaker meaning', () => {
		for (const query of [
			'?sslmode=verify-full',
			'?sslmode=disable',
			'',
			'?uselibpqcompat=true&sslmode=require'
		]) {
			expect(verifiedSsl(at(query))).toBe(at(query));
		}
	});

	it('is one that pg checks the certificate for', () => {
		const client = new pg.Client(verifiedSsl(at('?sslmode=require')));
		expect(client.ssl).toEqual({});
	});
});
