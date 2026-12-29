// The Shapes game's own rules: which outlines are easy, matching what was typed to a
// country, and the hints given after a wrong guess. Pure functions, like quiz.ts.
import { continentName, COUNTRY, quizPool, type Country } from './data/countries.ts';
import { byName } from './i18n/format.ts';
import { lang, m } from './i18n/index.ts';
import { english, own } from './i18n/overlay.ts';

export type Level = 'easy' | 'medium' | 'hard';

// How hard an outline is to name comes down to two things: how big the country is and
// how distinctive its shape is. The lists are a judgement, so edit them freely.

/**
 * The easy outlines: the very biggest countries (about 1.5 million km² or more) and the
 * shapes nearly everyone knows, such as Italy or Japan.
 */
export const EASY: ReadonlySet<string> = new Set([
	// Africa
	...['algeria', 'dr-congo', 'sudan', 'libya', 'egypt', 'south-africa', 'madagascar', 'somalia'],
	// Asia
	...['china', 'india', 'kazakhstan', 'saudi-arabia', 'indonesia', 'iran', 'mongolia'],
	...['japan', 'turkey', 'thailand', 'vietnam', 'philippines'],
	// Europe
	...['russia', 'italy', 'united-kingdom', 'france', 'spain', 'germany', 'norway', 'sweden'],
	...['greece', 'iceland', 'ireland'],
	// North America
	...['canada', 'united-states', 'mexico', 'cuba', 'greenland'],
	// South America
	...['brazil', 'argentina', 'chile'],
	// Oceania
	...['australia', 'new-zealand']
]);

/**
 * The medium outlines: the other big countries (about half a million km² or more) and
 * smaller ones with a shape that stands out, such as Portugal or Nepal.
 */
export const MEDIUM: ReadonlySet<string> = new Set([
	// Africa
	...['chad', 'niger', 'angola', 'mali', 'ethiopia', 'mauritania', 'tanzania', 'nigeria'],
	...['namibia', 'mozambique', 'zambia', 'south-sudan', 'central-african-republic'],
	...['botswana', 'kenya', 'morocco', 'tunisia', 'cameroon', 'senegal', 'gambia'],
	...['western-sahara'],
	// Asia
	...['pakistan', 'myanmar', 'afghanistan', 'yemen', 'iraq', 'uzbekistan', 'oman', 'malaysia'],
	...['south-korea', 'north-korea', 'taiwan', 'sri-lanka', 'nepal', 'bangladesh', 'israel'],
	...['laos'],
	// Europe
	...['ukraine', 'finland', 'poland', 'romania', 'portugal', 'denmark', 'netherlands'],
	...['switzerland', 'austria', 'czechia', 'croatia', 'cyprus'],
	// North America
	...['panama', 'guatemala', 'honduras', 'nicaragua', 'costa-rica', 'haiti'],
	...['dominican-republic', 'jamaica', 'puerto-rico'],
	// South America
	...['peru', 'colombia', 'bolivia', 'venezuela', 'ecuador', 'paraguay', 'uruguay'],
	// Oceania
	...['papua-new-guinea', 'fiji', 'new-caledonia']
]);

/** Everything not listed is hard: small countries, scattered islands and plain shapes. */
export function levelOf(id: string): Level {
	return EASY.has(id) ? 'easy' : MEDIUM.has(id) ? 'medium' : 'hard';
}

/** The places a Shapes round can show: a quiz pool, narrowed to one level unless 'all'. */
export function shapePool(scope: string, territories: boolean, level: Level | 'all'): Country[] {
	const places = quizPool(scope, territories);
	return level === 'all' ? places : places.filter((c) => levelOf(c.id) === level);
}

/** Other names people type, by country id. */
export const ALSO: Record<string, string[]> = {
	'united-states': ['USA', 'US', 'United States of America', 'America'],
	'united-kingdom': ['UK', 'Great Britain', 'Britain'],
	'united-arab-emirates': ['UAE'],
	'dr-congo': ['Democratic Republic of the Congo', 'DRC', 'Congo-Kinshasa'],
	'republic-of-the-congo': ['Congo-Brazzaville'],
	'cote-d-ivoire': ['Ivory Coast'],
	'cabo-verde': ['Cape Verde'],
	czechia: ['Czech Republic'],
	eswatini: ['Swaziland'],
	myanmar: ['Burma'],
	'timor-leste': ['East Timor'],
	turkey: ['Türkiye'],
	netherlands: ['Holland'],
	'north-macedonia': ['Macedonia'],
	'vatican-city': ['Holy See', 'Vatican'],
	russia: ['Russian Federation'],
	micronesia: ['Federated States of Micronesia', 'FSM'],
	macao: ['Macau'],
	'falkland-islands': ['Falklands', 'Malvinas', 'Islas Malvinas']
};

// Letters that are typed in more than one way, each as the one it is compared as. An
// accent on a Latin letter is taken off by rule; these have no accent to take off. The
// Arabic and Urdu letters are the ones that two keyboards write differently.
const SAME: Record<string, string> = {
	ø: 'o',
	đ: 'd',
	ð: 'd',
	ł: 'l',
	ı: 'i',
	ß: 'ss',
	æ: 'ae',
	œ: 'oe',
	þ: 'th',
	ى: 'ي',
	ی: 'ي',
	ے: 'ي',
	ئ: 'ي',
	ة: 'ه',
	ۃ: 'ه',
	ہ: 'ه',
	ھ: 'ه',
	ک: 'ك',
	ؤ: 'و'
};
const SAME_LETTERS = new RegExp(`[${Object.keys(SAME).join('')}]`, 'g');

// Marks that a name is often typed without: the accents of Latin, Greek and Cyrillic
// letters, the short vowels and the lengthening stroke of Arabic, and the dot under a
// Devanagari or Bengali letter. The vowel signs of the Indian scripts are letters of the
// name and stay.
// eslint-disable-next-line no-misleading-character-class -- the marks are meant one by one
const LOOSE_MARKS = /[\u0300-\u036f\u064b-\u065f\u0670\u0640\u093c\u09bc]/g;

// The consonants that end a Korean syllable, each as the one or two that start one. While
// "가나" is typed the box has "간" for a moment: it is to be the start of the name.
const LEADS =
	'\u1100 \u1101 \u1100\u1109 \u1102 \u1102\u110c \u1102\u1112 \u1103 \u1105 \u1105\u1100 \u1105\u1106 \u1105\u1107 \u1105\u1109 \u1105\u1110 \u1105\u1111 \u1105\u1112 \u1106 \u1107 \u1107\u1109 \u1109 \u110a \u110b \u110c \u110e \u110f \u1110 \u1111 \u1112'.split(
		' '
	);

/**
 * "Côte d'Ivoire" -> "cote d ivoire": what is compared, so accents, case and punctuation
 * never matter. It works in every script: a name in Arabic, Hindi or Japanese is folded
 * by the same rule, and Japanese typed in hiragana matches a name written in katakana.
 */
export function fold(text: string): string {
	return text
		.normalize('NFKD')
		.replace(LOOSE_MARKS, '')
		.toLowerCase()
		.replace(SAME_LETTERS, (letter) => SAME[letter])
		.replace(/[\u11a8-\u11c2]/g, (end) => LEADS[end.charCodeAt(0) - 0x11a8])
		.replace(/[\u3041-\u3096]/g, (kana) => String.fromCharCode(kana.charCodeAt(0) + 0x60))
		.replace(/[^\p{L}\p{N}\p{M}]+/gu, ' ')
		.trim();
}

/** The words for "the" in front of a name, as `fold` leaves them. Arabic joins its own on. */
const THE: Record<string, RegExp> = {
	es: /^(?:el|la|los|las) (?=.)/,
	fr: /^(?:le|la|les|l) (?=.)/,
	pt: /^(?:o|a|os|as) (?=.)/,
	de: /^(?:der|die|das) (?=.)/,
	ar: /^ال(?=..)/
};

/**
 * A folded name read as people write it: "st" is "saint", and a "the" in front is left
 * out, so that "st lucia" is "saint lucia" and "the gambia" is "gambia". So is the word
 * for "the" in the language of the page: "la France" is "France".
 */
export function plain(folded: string): string {
	const name = folded.replace(/\bst\b/g, 'saint').replace(/^the (?=.)/, '');
	const the = THE[lang().code];
	return the ? name.replace(the, '') : name;
}

// A letter as a reader counts it, in any script: an accent or a vowel sign is part of the
// letter it is written on, and a syllable block is one letter.
const graphemes = new Intl.Segmenter(undefined, { granularity: 'grapheme' });

/** The letters of a name, without its spaces and marks. */
export function lettersOf(name: string): string[] {
	return Array.from(graphemes.segment(name), (g) => g.segment).filter((g) => /\p{L}/u.test(g));
}

/**
 * What a name starts with, for a hint. That is its first letter; but many Arabic names
 * start with the word for "the", which says nothing, so the letter after it comes too.
 */
export function opening(name: string): string {
	const letters = lettersOf(name);
	const the = lang().code === 'ar' && /^ال(?=..)/.test(name);
	return letters
		.slice(0, the ? 3 : 1)
		.join('')
		.toLocaleUpperCase(lang().tag);
}

/** A country's other names: the ones in `ALSO`, and its name in English. */
export function otherNames(id: string): string[] {
	const country = COUNTRY[id];
	const here = own('countries', id, 'also')?.split(', ') ?? [];
	return [...here, ...(ALSO[id] ?? []), ...(country ? [english(country, 'name')] : [])];
}

/**
 * Ids of the places that match what has been typed so far, best first: a name that is
 * all of it ("America", before American Samoa), then a name that starts with it, then a
 * word in a name that starts with it, then a name containing it. The text counts as it
 * was typed and as `plain` reads it. A place's other names count too: its own `also` when
 * it has one (a capital's, say), or else the country's, which `otherNames` gives.
 */
export function suggest(
	typed: string,
	places: readonly { id: string; name: string; also?: readonly string[] }[],
	limit = 6
): string[] {
	const typedAs = fold(typed);
	if (!typedAs) return [];
	const near = (folded: string, query: string) => {
		// "ndj" starts "N'Djamena": a gap the name has and the typing has not is no matter.
		const run = query.replaceAll(' ', '');
		if (folded.replaceAll(' ', '') === run) return -1;
		if (folded.startsWith(query) || folded.replaceAll(' ', '').startsWith(run)) return 0;
		if (folded.includes(` ${query}`)) return 1;
		return folded.includes(query) ? 2 : 3;
	};
	const rank = (name: string) => {
		const folded = fold(name);
		// As it was typed comes first: "la p" is La Paz, before all that starts with a P.
		return Math.min(near(folded, typedAs), near(plain(folded), plain(typedAs)) + 0.5);
	};
	return places
		.map((place) => ({
			place,
			rank: Math.min(...[place.name, ...(place.also ?? otherNames(place.id))].map(rank))
		}))
		.filter((match) => match.rank < 3)
		.sort((a, b) => a.rank - b.rank || byName(a.place.name, b.place.name))
		.slice(0, limit)
		.map((match) => match.place.id);
}

export type Hint = { label: string; value: string };

/**
 * Hints for a country, vaguest first; each wrong guess shows the next one.
 * `world` is false when the round is about one continent, which is then no hint at all.
 */
export function hintsFor(country: Country, neighbours: readonly string[], world: boolean): Hint[] {
	const continent = continentName(country.continent);
	const say = m.quiz.shapes;
	const hints: Hint[] = [];
	if (world) hints.push({ label: say.hintContinent, value: continent });
	if (country.kind === 'territory') hints.push({ label: say.hintStatus, value: country.status });
	else if (country.region !== continent) {
		hints.push({ label: say.hintRegion, value: country.region });
	}
	hints.push({ label: say.hintNeighbours, value: neighbourHint(neighbours) ?? say.noNeighbours });
	hints.push({ label: say.hintCapital, value: country.capital });
	return hints;
}

/**
 * The neighbours of a place as a hint: the first three by name, and how many more there
 * are. Null for a place with none.
 */
export function neighbourHint(neighbours: readonly string[]): string | null {
	if (!neighbours.length) return null;
	const more = neighbours.length - 3;
	return more > 0
		? m.quiz.shapes.neighboursAndMore(neighbours.slice(0, 3), more)
		: m.quiz.shapes.neighbours(neighbours);
}
