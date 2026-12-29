// The small words that Korean joins to a name change with the sound the name ends in:
// "페루는" but "일본은". A message that puts one after a name from the tables uses this.

/** Each pair is the form after a consonant, then the form after a vowel. */
type Pair = '은/는' | '이/가' | '을/를' | '과/와' | '으로/로' | '이라고/라고' | '이에요/예요';

type Ending = 'vowel' | 'consonant' | 'l';

// How a digit or a Latin letter at the end is read: 1 is "일", and L is "엘".
const DIGITS: readonly Ending[] = [
	'consonant',
	'l',
	'vowel',
	'consonant',
	'vowel',
	'vowel',
	'consonant',
	'l',
	'l',
	'vowel'
];
const LATIN: Record<string, Ending> = { l: 'l', r: 'l', m: 'consonant', n: 'consonant' };

function ending(name: string): Ending {
	// A note in brackets after a capital is not read with it, and a quote mark has no sound.
	const said = name.normalize('NFC').replace(/\s*\([^)]*\)\s*$/, '');
	const last = said.match(/[\p{L}\p{N}](?=[^\p{L}\p{N}]*$)/u)?.[0].toLowerCase() ?? '';
	if (/[가-힣]/.test(last)) {
		// The syllables stand in rows of 28: the first of a row ends in a vowel, the ninth in ㄹ.
		const final = (last.charCodeAt(0) - 0xac00) % 28;
		return final === 0 ? 'vowel' : final === 8 ? 'l' : 'consonant';
	}
	if (/\d/.test(last)) return /%\s*$/.test(said) ? 'vowel' : DIGITS[Number(last)];
	return LATIN[last] ?? 'vowel';
}

/** A name with its particle: `join('일본', '은/는')` is "일본은". */
export function join(name: string, pair: Pair): string {
	const [consonant, vowel] = pair.split('/');
	const end = ending(name);
	// "서울로": after ㄹ this one has the form for a vowel.
	const open = end === 'vowel' || (end === 'l' && pair === '으로/로');
	return name + (open ? vowel : consonant);
}
