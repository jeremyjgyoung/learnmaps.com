// Jigsaw: a continent is drawn blank and its countries are dealt one at a time, to be
// dragged into place. Pure rules; the page is routes/play/jigsaw and the board itself
// is components/Jigsaw.svelte.
import type { Box } from '../geo.ts';

export type Level = 'easy' | 'hard';

/** After this many wrong drops, the place the piece goes is outlined. */
export const HINT_AFTER = 2;
/** After this many, the piece is put in place for the learner. */
export const DROPS = 4;

/** A piece smaller than this share of the board is too small to see where it fits. */
const SMALLEST = 1 / 8000;
/** A piece bigger than this share of the board would be most of the puzzle. */
const BIGGEST = 0.45;

/**
 * The places that make good pieces on a board: their middle is on it, and they are
 * neither a speck nor most of the picture. Russia is not a piece of Europe.
 */
export function piecesFor(
	ids: readonly string[],
	[x, y, width, height]: Box,
	at: (id: string) => { x: number; y: number; a: number }
): string[] {
	const board = width * height;
	return ids.filter((id) => {
		const p = at(id);
		const on = p.x >= x && p.x <= x + width && p.y >= y && p.y <= y + height;
		return on && p.a >= board * SMALLEST && p.a <= board * BIGGEST;
	});
}

/**
 * How far from its true place a piece may be dropped and still count, in map units.
 * It grows with the piece: Brazil cannot be placed to the nearest pixel, Belgium must
 * be nearly so. The hard level, with no borders to aim for, asks for more care.
 */
export function tolerance(area: number, boardWidth: number, level: Level): number {
	return (level === 'easy' ? 0.32 : 0.2) * Math.sqrt(area) + boardWidth * 0.012;
}

/** Whether a piece moved by (dx, dy) from its true place is close enough to count. */
export function isHome(dx: number, dy: number, within: number): boolean {
	return Math.hypot(dx, dy) <= within;
}
