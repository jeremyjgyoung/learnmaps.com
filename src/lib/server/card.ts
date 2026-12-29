// Draws the picture a pasted link shows: 1200 by 630, the words on the left or on top and
// a map drawn from the same shapes the site's own map uses. No screenshot, no browser:
// the words are laid out and turned into shapes by satori, the map is added as SVG, and
// resvg makes the PNG. A page's picture is drawn when the site is built; a place's and a
// score's are drawn the first time their link is opened.

import { read } from '$app/server';
import archivo400 from '@fontsource/archivo/files/archivo-latin-400-normal.woff?url';
import archivo700 from '@fontsource/archivo/files/archivo-latin-700-normal.woff?url';
import archivo900 from '@fontsource/archivo/files/archivo-latin-900-normal.woff?url';
import mono400 from '@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff?url';
import satori from 'satori';
import { CHARACTER, runsOf, SIZE } from '#lib/data/characters.ts';
import { COUNTRY } from '#lib/data/countries.ts';
import packedFigures from '#lib/data/generated/figures.json';
import worldMeta from '#lib/data/generated/meta.json';
import worldShapes from '#lib/data/generated/shapes.json';
import { LAYER } from '#lib/data/layers.ts';
import { useEnglish } from './english.ts';
import { keyOf, shadeOf, unpack } from '#lib/figures.ts';
import type { MapSpec, ShareCard } from '#lib/share.ts';

export const CARD_WIDTH = 1200;
export const CARD_HEIGHT = 630;

// The app's own colours (app.css).
const C = {
	paper: '#f3ede0',
	card: '#fbf8f0',
	ink: '#23211c',
	ink2: '#645c4c',
	line: '#b3a88d',
	ocean: '#dee6e5',
	land: '#efe8d7',
	off: '#e7e0ce',
	stroke: '#a99d82',
	primary: '#27476e',
	select: '#c2593a',
	lo: '#d5dce3',
	hatch: '#c9bea4',
	shades: ['#e2e0d5', '#adbdca', '#7391b1', '#445f7f', '#1c3554']
};

type Box = [x: number, y: number, w: number, h: number];
type Sheet = {
	box: Box;
	shapes: Record<string, string>;
	points: Record<string, { x: number; y: number; a: number }>;
	views: Record<string, Box>;
};

const WORLD: Sheet = {
	box: [0, 0, worldMeta.width, worldMeta.height],
	shapes: worldShapes,
	points: worldMeta.points,
	views: worldMeta.views as unknown as Record<string, Box>
};

// A land's map is read when one of its pictures is first drawn.
const landShapes = import.meta.glob<{ default: Record<string, string> }>(
	'/src/lib/data/generated/lands/*/shapes.json'
);
const landMeta = import.meta.glob<{
	default: { width: number; height: number; points: Sheet['points']; views: Record<string, Box> };
}>('/src/lib/data/generated/lands/*/meta.json');

async function sheetOf(id: string): Promise<Sheet> {
	const shapes = landShapes[`/src/lib/data/generated/lands/${id}/shapes.json`];
	const meta = landMeta[`/src/lib/data/generated/lands/${id}/meta.json`];
	if (id === 'world' || !shapes || !meta) return WORLD;
	const [{ default: paths }, { default: m }] = await Promise.all([shapes(), meta()]);
	return { box: [0, 0, m.width, m.height], shapes: paths, points: m.points, views: m.views };
}

let figures: ReturnType<typeof unpack> | undefined;
const valuesOf = (layer: string) => (figures ??= unpack(packedFigures))[layer]?.values ?? {};

/** The smallest box of a given shape (width over height) that holds `box`, with a margin. */
function fit([x, y, w, h]: Box, ratio: number, pad: number): Box {
	const cx = x + w / 2;
	const cy = y + h / 2;
	let bw = w * (1 + pad * 2);
	let bh = h * (1 + pad * 2);
	if (bw / bh < ratio) bw = bh * ratio;
	else bh = bw / ratio;
	return [cx - bw / 2, cy - bh / 2, bw, bh];
}

const round = (n: number) => Math.round(n * 100) / 100;

/**
 * A card's map as SVG, to sit in a window `w` by `h` at (`x`, `y`). Stroke widths are
 * given in the picture's pixels and worked back into the map's own units, since the
 * renderer has no way to say "one pixel whatever the zoom".
 */
function mapSvg(sheet: Sheet, spec: MapSpec, x: number, y: number, w: number, h: number): string {
	const ratio = w / h;
	let view = sheet.box;
	if (spec.continent && sheet.views[spec.continent]) view = sheet.views[spec.continent];
	const picked = spec.pick ? sheet.points[spec.pick] : undefined;
	if (picked) {
		// Close enough to see the place's shape, far enough to see where it is.
		const half = Math.min(280, Math.max(26, Math.sqrt(picked.a) * 2.4));
		view = [picked.x - half * ratio, picked.y - half, half * 2 * ratio, half * 2];
	}
	const [vx, vy, vw, vh] = fit(view, ratio, picked ? 0 : spec.continent ? 0.05 : 0.01);
	const px = vw / w;

	const layer = spec.shade ? LAYER[spec.shade] : undefined;
	const values = layer ? valuesOf(layer.id) : {};
	const world = sheet === WORLD;

	let below = '';
	let above = '';
	for (const [id, d] of Object.entries(sheet.shapes)) {
		let fill = C.land;
		let stroke = C.stroke;
		let width = 1;
		let top = false;
		if (world && !Object.hasOwn(COUNTRY, id)) fill = C.off;
		else if (!world) [fill, stroke] = [C.lo, C.card];
		else if (layer) {
			if (id in values) [fill, stroke] = [C.shades[shadeOf(layer, values[id])], C.card];
			else if (!layer.sparse) fill = C.hatch;
		} else if (spec.continent && COUNTRY[id].continent === spec.continent) {
			[fill, stroke] = [C.primary, C.card];
		}
		if (id === spec.pick) [fill, stroke, width, top] = [C.select, C.ink, 2.5, true];
		const path = `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${round(width * px)}" stroke-linejoin="round"/>`;
		if (top) above += path;
		else below += path;
	}
	// A place too small to see at any zoom gets a ring round it.
	if (picked && picked.a < 6) {
		above += `<circle cx="${picked.x}" cy="${picked.y}" r="${round(22 * px)}" fill="none" stroke="${C.select}" stroke-width="${round(4 * px)}"/>`;
	}
	return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${round(vx)} ${round(vy)} ${round(vw)} ${round(vh)}">${below}${above}</svg>`;
}

/** A character as SVG, `size` pixels square at (`x`, `y`). */
function faceSvg(id: string, x: number, y: number, size: number): string {
	const character = CHARACTER[id];
	if (!character) return '';
	const rects = runsOf(character)
		.map((r) => `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="1" fill="${r.fill}"/>`)
		.join('');
	const clip = `<clipPath id="face"><rect width="${SIZE}" height="${SIZE}" rx="3.5"/></clipPath>`;
	return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 ${SIZE} ${SIZE}" shape-rendering="crispEdges">${clip}<g clip-path="url(#face)"><rect width="${SIZE}" height="${SIZE}" fill="${character.bg}"/>${rects}</g></svg>`;
}

// What satori lays out: boxes and words, written as plain objects.
type Style = Record<string, string | number>;
type Node = { type: string; props: { style: Style; children?: (Node | string)[] | string } };
const box = (style: Style, ...children: (Node | string)[]): Node => ({
	type: 'div',
	props: { style: { display: 'flex', ...style }, children }
});

const MONO: Style = { fontFamily: 'IBM Plex Mono', textTransform: 'uppercase', color: C.ink2 };

const wordmark = (size: number) =>
	box(
		{ fontSize: size, fontWeight: 900, letterSpacing: size * 0.04 },
		'LEARN',
		box({ color: C.primary, marginLeft: size * 0.3 }, 'MAPS')
	);

const titleSize = (title: string, sizes: [number, number, number]) =>
	title.length <= 12 ? sizes[0] : title.length <= 22 ? sizes[1] : sizes[2];

type Fonts = Parameters<typeof satori>[1]['fonts'];
let fonts: Promise<Fonts> | undefined;

function loadFonts(): Promise<Fonts> {
	const font = async (name: string, url: string, weight: 400 | 700 | 900) => ({
		name,
		data: await read(url).arrayBuffer(),
		weight,
		style: 'normal' as const
	});
	return (fonts ??= Promise.all([
		font('Archivo', archivo400, 400),
		font('Archivo', archivo700, 700),
		font('Archivo', archivo900, 900),
		font('IBM Plex Mono', mono400, 400)
	]));
}

const PAD = 44;

/**
 * The card itself, with its margin. The margin is the inner box's, not padding on the
 * outer one, so the two sizes below are the whole picture whatever padding is counted in.
 */
const frame = (style: Style, ...children: Node[]): Node =>
	box(
		{
			width: CARD_WIDTH,
			height: CARD_HEIGHT,
			background: C.card,
			color: C.ink,
			fontFamily: 'Archivo'
		},
		box(
			{ margin: PAD, width: CARD_WIDTH - PAD * 2, height: CARD_HEIGHT - PAD * 2, ...style },
			...children
		)
	);

/** Draw a card. Returns the PNG. */
export async function drawCard(card: ShareCard): Promise<Uint8Array> {
	const sheet = await sheetOf(card.map.sheet);
	// The legend's words are read below, before anything else waits.
	useEnglish();
	const zoomed = Boolean(card.map.continent || card.map.pick);
	// A whole sheet is much wider than tall: it goes under the words. A continent or a
	// place sits beside them.
	const wide = !zoomed && sheet.box[2] / sheet.box[3] > 1.5;
	const layer = card.map.shade ? LAYER[card.map.shade] : undefined;
	const face = card.face && CHARACTER[card.face] ? card.face : null;

	const kicker = box({ ...MONO, fontSize: 21, letterSpacing: 2 }, card.kicker);
	const site = box(
		{ ...MONO, fontSize: 19, letterSpacing: 1.5, textTransform: 'none' },
		'learnmaps.com'
	);
	const legend = layer
		? box(
				{ flexDirection: 'column', alignItems: 'flex-end', gap: 6 },
				box(
					{},
					...C.shades.map((shade) =>
						box({ width: 44, height: 16, background: shade, border: `1px solid ${C.line}` })
					)
				),
				box(
					{ ...MONO, fontSize: 16, textTransform: 'none' },
					`${keyOf(layer)[0]} · ${keyOf(layer)[4]} ${layer.unit}`.toLowerCase()
				)
			)
		: null;

	let tree: Node;
	// Where the map's window is, in the picture's pixels.
	let win: Box;
	let faceAt: [number, number, number] | null = null;

	if (wide) {
		const top = 152;
		win = [PAD, PAD + top, CARD_WIDTH - PAD * 2, CARD_HEIGHT - PAD * 2 - top];
		if (face) faceAt = [PAD, PAD + 18, 96];
		tree = frame(
			{ flexDirection: 'column' },
			box(
				{ height: top, justifyContent: 'space-between', alignItems: 'flex-start' },
				box(
					{ flexDirection: 'column', gap: 8, maxWidth: 780, paddingLeft: face ? 120 : 0 },
					kicker,
					box(
						{
							fontSize: titleSize(card.title, [68, 62, 52]),
							fontWeight: 900,
							lineHeight: 1.02,
							letterSpacing: -1
						},
						card.title
					),
					box({ fontSize: 24, color: C.ink2, lineHeight: 1.25 }, card.line)
				),
				box(
					{ flexDirection: 'column', alignItems: 'flex-end', gap: 14 },
					wordmark(28),
					legend ?? site
				)
			),
			box({ flex: 1, background: C.ocean, border: `2px solid ${C.line}`, borderRadius: 26 })
		);
	} else {
		const left = 470;
		win = [PAD + left + 26, PAD, CARD_WIDTH - PAD * 2 - left - 26, CARD_HEIGHT - PAD * 2];
		tree = frame(
			{},
			box(
				{ width: left, flexDirection: 'column', justifyContent: 'space-between' },
				wordmark(28),
				box(
					{ flexDirection: 'column', gap: 14 },
					kicker,
					box(
						{
							fontSize: titleSize(card.title, [92, 70, 54]),
							fontWeight: 900,
							lineHeight: 1.0,
							letterSpacing: -1.5
						},
						card.title
					),
					box({ fontSize: 27, color: C.ink2, lineHeight: 1.25 }, card.line)
				),
				site
			),
			box({
				marginLeft: 26,
				flex: 1,
				background: C.ocean,
				border: `2px solid ${C.line}`,
				borderRadius: 26
			})
		);
	}

	const words = await satori(tree, {
		width: CARD_WIDTH,
		height: CARD_HEIGHT,
		fonts: await loadFonts()
	});

	// The map goes inside its window, clear of the window's border and round corners.
	const inset = 12;
	const map = mapSvg(
		sheet,
		card.map,
		win[0] + inset,
		win[1] + inset,
		win[2] - inset * 2,
		win[3] - inset * 2
	);
	const drawnFace = face && faceAt ? faceSvg(face, ...faceAt) : '';
	const svg = words.replace(/<\/svg>\s*$/, `${map}${drawnFace}</svg>`);

	const { Resvg } = await import('@resvg/resvg-js');
	return new Resvg(svg, {
		fitTo: { mode: 'width', value: CARD_WIDTH },
		font: { loadSystemFonts: false }
	})
		.render()
		.asPng();
}

/** A PNG as a response a browser, and Vercel's network, may keep for `seconds`. */
export function png(image: Uint8Array, seconds: number): Response {
	return new Response(image as unknown as BodyInit, {
		headers: {
			'content-type': 'image/png',
			'cache-control': `public, max-age=3600, s-maxage=${seconds}, stale-while-revalidate=86400`
		}
	});
}
