// The picture a link to one place shows: the map zoomed to it, with the place picked out.
// Drawn the first time it is asked for, then kept by Vercel's network. If it cannot be
// drawn, the site's own picture is shown instead: a link never has a broken one.
import { error, redirect } from '@sveltejs/kit';
import { drawCard, png } from '#lib/server/card.ts';
import { useEnglish } from '#lib/server/english.ts';
import { placeCard, shareImageFor } from '#lib/share.ts';
import type { RequestHandler } from './$types';

export const prerender = false;

const YEAR = 365 * 86_400;

export const GET: RequestHandler = async ({ params }) => {
	useEnglish();
	const card = placeCard(params.id);
	if (!card) error(404, 'No such place');
	let image: Uint8Array;
	try {
		image = await drawCard(card);
	} catch (err) {
		console.error('[card] place', params.id, err);
		redirect(302, shareImageFor('/'));
	}
	return png(image, YEAR);
};
