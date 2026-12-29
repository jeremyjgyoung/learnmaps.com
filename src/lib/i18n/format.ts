// Numbers, plurals, lists and order in the language of the page. The browser has the
// rules of every language (Intl), so none of them is shipped.

import { lang } from './index.ts';

type Forms = { other: string } & Partial<Record<Intl.LDMLPluralRule, string>>;

const made = new Map<string, unknown>();

/** One formatter for each language and set of options, made the first time it is asked for. */
function once<T>(kind: string, options: object | undefined, make: (tag: string) => T): T {
	const tag = lang().tag;
	const key = `${kind}|${tag}|${options ? JSON.stringify(options) : ''}`;
	let thing = made.get(key) as T | undefined;
	if (!thing) made.set(key, (thing = make(tag)));
	return thing;
}

/**
 * The form of a word for a count. English has two forms and uses `one` and `other`;
 * Russian also has `few` and `many`, Arabic has all six, Japanese has only `other`.
 *
 *   plural(n, { one: `${n} place`, other: `${n} places` })
 */
export function plural(n: number, forms: Forms): string {
	const rules = once('plural', undefined, (tag) => new Intl.PluralRules(tag));
	return forms[rules.select(n)] ?? forms.other;
}

/** The form of a word for a position in an order: English "1st", "2nd", "3rd", "4th". */
export function ordinalForm(n: number, forms: Forms): string {
	const options = { type: 'ordinal' } as const;
	const rules = once('ordinal', options, (tag) => new Intl.PluralRules(tag, options));
	return forms[rules.select(n)] ?? forms.other;
}

/** A number as the language writes it: "1,234.5", "1.234,5", "1 234,5". */
export function num(n: number, options?: Intl.NumberFormatOptions): string {
	return once('number', options, (tag) => new Intl.NumberFormat(tag, options)).format(n);
}

// These write the sign of a currency after the number: "17.100 $". Spanish does so with
// the euro only: "40.000 €", but "$17.100", as in the Americas.
const CURRENCY_LAST: readonly string[] = ['de', 'fr', 'ru'];
const EURO_LAST: readonly string[] = [...CURRENCY_LAST, 'es'];

// "millones", "millions", "milhões" and their like are nouns, and take "de" before what
// they count: "1,28 millones de km²", but "390.000 km²".
const TAKES_DE: readonly string[] = ['es', 'fr', 'pt'];

// Some words change with the number in front of them: a year is a different word after 1,
// after 3 and after 7 in Russian. The tables give one form of the word, the `other` form
// here, and these are the rest.
const COUNTED: Record<string, readonly Forms[]> = {
	ru: [
		{ one: 'год', few: 'года', many: 'лет', other: 'года' },
		{ one: 'остров', few: 'острова', many: 'островов', other: 'острова' }
	],
	ar: [
		{ few: 'سنوات', other: 'سنة' },
		{ few: 'أطنان', many: 'طنًا', other: 'طن' },
		{ few: 'ساعات', other: 'ساعة' },
		{ few: 'جزر', other: 'جزيرة' },
		{ few: 'أفراد', many: 'فردًا', other: 'فرد' }
	]
};

/** What a written number is worth. "3,000" is 3000 in Arabic, and "63,6" is 63.6 in Russian. */
function worth(number: string): number {
	const decimal = num(1.5).replace(/\d/g, '');
	return Number(
		number
			.replace(/[^\d.,]/g, (c) => (/\s/.test(c) ? '' : c))
			.split(decimal)
			.map((part) => part.replace(/[.,]/g, ''))
			.join('.')
	);
}

function counted(number: string, suffix: string): string {
	const word = suffix.trimStart();
	const forms = COUNTED[lang().code]?.find((f) => Object.values(f).includes(word));
	// The space before the word stays as it is: it may be one that does not break.
	return forms ? suffix.slice(0, -word.length) + plural(worth(number), forms) : suffix;
}

/**
 * A number, already written, with what goes before and after it: "$17,100", "46%",
 * "1.28 million km²". A language has its own rules for how the two are joined.
 */
export function measured(number: string, prefix = '', suffix = ''): string {
	const { code } = lang();
	const last = prefix && (prefix.includes('€') ? EURO_LAST : CURRENCY_LAST).includes(code);
	const after = last ? `\u00a0${prefix.trim()}${suffix}` : counted(number, suffix);
	const de = TAKES_DE.includes(code) && /\p{L}$/u.test(number) && /^\s*[\p{L}\p{Sc}]/u.test(after);
	return (
		(last ? '' : prefix) + number + (de ? ` de${last ? after : ` ${after.trimStart()}`}` : after)
	);
}

/** The text with a capital letter, for a name that starts a sentence: "The Netherlands is…". */
export function atStart(text: string): string {
	return text.charAt(0).toLocaleUpperCase(lang().tag) + text.slice(1);
}

/** Sentences one after the other. Chinese and Japanese put no space between them. */
export function sentences(...all: string[]): string {
	return all.join(['zh', 'ja'].includes(lang().code) ? '' : ' ');
}

/** Names in a row, joined as the language joins them: "A, B and C", "A、B、C". */
export function list(
	items: readonly string[],
	type: 'conjunction' | 'disjunction' = 'conjunction'
) {
	const options = { type, style: 'long' } as const;
	const text = once('list', options, (tag) => new Intl.ListFormat(tag, options)).format(items);
	// Good Hindi has no comma before its "and"; the browser's rules put one there.
	if (lang().code === 'hi') return text.replace(/, (?=और |या )/, ' ');
	// The browser's "and" in Korean is the word of a law. Text for a reader has a comma.
	if (lang().code === 'ko' && type === 'conjunction') return items.join(', ');
	return text;
}

/** Puts names in the order the language's own dictionaries use. */
export function byName(a: string, b: string): number {
	const options = { sensitivity: 'base', numeric: true } as const;
	return once('order', options, (tag) => new Intl.Collator(tag, options)).compare(a, b);
}
