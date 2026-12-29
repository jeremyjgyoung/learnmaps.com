// The picture a link to each page shows: one PNG per page, drawn when the site is built
// and served as a plain file. /og/home.png, /og/atlas--median-age.png.
import { error } from '@sveltejs/kit';
import { drawCard, png } from '#lib/server/card.ts';
import { useEnglish } from '#lib/server/english.ts';
import { pageSlug, pathOfSlug, shareCardFor } from '#lib/share.ts';
import { sitePaths } from '#lib/sitemap.ts';
import type { RequestHandler } from './$types';

export const prerender = true;

export const entries = () => sitePaths().map((path) => ({ page: pageSlug(path) }));

export const GET: RequestHandler = async ({ params }) => {
	const path = pathOfSlug(params.page);
	if (!sitePaths().includes(path)) error(404, 'No such page');
	useEnglish();
	return png(await drawCard(shareCardFor(path)), 86_400);
};
