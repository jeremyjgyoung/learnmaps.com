// A score packed into a few letters of a link, so a challenge needs no database: the
// game, the round's seed, how it went and who played. /s/<code> unpacks it, shows it,
// and deals the same round to whoever opens it.
//
// Anyone can write a code by hand, so what one says is a friend's claim, not a record:
// nothing from a code goes on a leaderboard.
// Keep this file free of imports bar the lists it indexes: the server reads it too.

import { CHARACTERS } from './data/characters.ts';
import { RANKED_GAMES } from './games/ranked.ts';
import { nameProblem, tidyName } from './names.ts';

export type Shared = {
	game: string;
	/** The seed the round was dealt from. */
	seed: number;
	right: number;
	total: number;
	seconds: number;
	/** Who played. Empty when they gave no name, or one that will not do. */
	name: string;
	/** The character they wear, or null. */
	character: string | null;
};

const VERSION = 1;
const NO_CHARACTER = 255;
const MAX_SECONDS = 0xffff;

const encoder = new TextEncoder();
const decoder = new TextDecoder('utf-8', { fatal: true });

function toBase64Url(bytes: Uint8Array): string {
	let text = '';
	for (const b of bytes) text += String.fromCharCode(b);
	return btoa(text).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(code: string): Uint8Array | null {
	if (!/^[A-Za-z0-9_-]+$/.test(code)) return null;
	try {
		const text = atob(code.replace(/-/g, '+').replace(/_/g, '/'));
		return Uint8Array.from(text, (c) => c.charCodeAt(0));
	} catch {
		return null;
	}
}

/** One byte that changes when any other does, so a mistyped code is not read as a score. */
function check(bytes: Uint8Array): number {
	let sum = 0x5a;
	for (const b of bytes) sum = (Math.imul(sum, 31) + b) & 0xff;
	return sum;
}

/** Pack a score. Null when it is not one a round could have: an unknown game, say. */
export function encodeShare(s: Shared): string | null {
	const game = RANKED_GAMES.findIndex((g) => g.id === s.game);
	if (game < 0) return null;
	if (!Number.isInteger(s.total) || s.total < 1 || s.total > 255) return null;
	if (!Number.isInteger(s.right) || s.right < 0 || s.right > s.total) return null;
	const character = s.character ? CHARACTERS.findIndex((c) => c.id === s.character) : -1;
	const seconds = Math.max(0, Math.min(MAX_SECONDS, Math.round(s.seconds)));
	const name = encoder.encode(nameProblem(s.name) ? '' : tidyName(s.name));
	const bytes = new Uint8Array(11 + name.length + 1);
	const view = new DataView(bytes.buffer);
	view.setUint8(0, VERSION);
	view.setUint8(1, game);
	view.setUint32(2, s.seed >>> 0);
	view.setUint8(6, s.right);
	view.setUint8(7, s.total);
	view.setUint16(8, seconds);
	view.setUint8(10, character < 0 ? NO_CHARACTER : character);
	bytes.set(name, 11);
	bytes[bytes.length - 1] = check(bytes.subarray(0, bytes.length - 1));
	return toBase64Url(bytes);
}

/** Unpack a code. Null for anything that is not one. */
export function decodeShare(code: string): Shared | null {
	if (code.length > 120) return null;
	const bytes = fromBase64Url(code);
	if (!bytes || bytes.length < 12) return null;
	const body = bytes.subarray(0, bytes.length - 1);
	if (check(body) !== bytes[bytes.length - 1]) return null;
	const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
	if (view.getUint8(0) !== VERSION) return null;
	const game = RANKED_GAMES[view.getUint8(1)];
	if (!game) return null;
	const right = view.getUint8(6);
	const total = view.getUint8(7);
	if (total !== game.length || right > total) return null;
	let name: string;
	try {
		name = decoder.decode(body.subarray(11));
	} catch {
		return null;
	}
	const character = CHARACTERS[view.getUint8(10)]?.id ?? null;
	return {
		game: game.id,
		seed: view.getUint32(2),
		right,
		total,
		seconds: view.getUint16(8),
		// A name is shown on the page: one that would not be allowed on a profile is left off.
		name: nameProblem(name) ? '' : tidyName(name),
		character
	};
}
