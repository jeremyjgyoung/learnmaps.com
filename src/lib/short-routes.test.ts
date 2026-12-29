import { describe, expect, it } from 'vitest';
import { shorten, type Route } from '../../scripts/short-routes.ts';

/** The two routes the adapter writes for a page. */
const page = (path: string): Route[] => [
	{ src: path, dest: `${path}/` },
	{ src: `${path}/`, status: 308, headers: { Location: path } }
];
const first: Route = { src: '/atlas/?', status: 308, headers: { Location: '/' } };
const last: Route = { handle: 'filesystem' };

describe('the routes for Vercel', () => {
	const everywhere = ['', '/hi', '/ja'].flatMap((l) => [
		...(l ? page(l) : []),
		...page(`${l}/play`),
		...page(`${l}/play/flags`)
	]);
	const short = shorten([first, ...everywhere, ...page('/account'), last], ['hi', 'ja']);

	it('are few, and leave the others where they were', () => {
		// The pages in all three, the two front pages, and the page in English only.
		expect(short).toHaveLength(8);
		expect(short[0]).toEqual(first);
		expect(short.at(-1)).toEqual(last);
	});

	it('match the pages there are and no others', () => {
		const served = (path: string) =>
			short.some((r) => r.dest === '$1/' && new RegExp(r.src!).test(path));
		expect(['/play', '/hi/play/flags', '/ja', '/account'].map(served)).not.toContain(false);
		expect(
			['/', '/es/play', '/ja/account', '/play/flags/x', '/hi/ja/play', '//play'].map(served)
		).not.toContain(true);
	});

	it('take the slash off the end', () => {
		const back = short.filter((r) => r.status === 308 && r !== first);
		const to = (path: string) =>
			back
				.filter((r) => new RegExp(r.src!).test(path))
				.map((r) => path.replace(new RegExp(r.src!), r.headers!.Location));
		expect(to('/ja/play/')).toEqual(['/ja/play']);
		expect(to('//evil.example/')).toEqual([]);
	});
});
