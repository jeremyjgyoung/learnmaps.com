// The name someone goes by on the leaderboards: what is allowed, and the name to start
// with. Names are not unique. Used by the profile form and checked again by the server.
// Keep this file free of imports: the server reads it too.

export const NAME_MIN = 2;
export const NAME_MAX = 20;

// What a name may not say. The filter is strict on purpose: the name is shown to
// strangers, some of them children, so a doubtful name is refused and the person picks
// another. Five lists, read four ways:
//
//   ANYWHERE  refused wherever the letters turn up, across spaces and dots too
//   PHRASES   several words, together or apart, from the start of a word
//   WORDS     refused only as a word of their own ("ass", not "Cassandra")
//   BACKWARDS the worst of them, spelt back to front
//   SCRIPTS   words in other alphabets, as written
//
// and a name is read with its look-alike letters undone (sh1t, pen15, a Cyrillic "с" in
// a Latin word), with its digits taken as gaps, and with text-speak spelt out (h8, 2).
// A letter repeated is the same letter ("fuuuck"). What still gets past is taken off the
// boards by hand (`profiles.hidden`).

/** `=word` is matched letter for letter; any other word also with its letters repeated. */
const ANYWHERE = [
	// Swearing
	'fuck fvck fxck fcuk phuck phuk fuq fuker fukin fukk fuking shit shyt cunt bitch',
	'biatch bytch bastard asshole asshat asswipe assface assclown asslick dumbass jackass',
	'fatass badass smartass lardass kickass arsehole arsewipe bollock bellend wank twat',
	'goddamn douche bullcrap pisshead pissoff motherf mothafu muthafu',
	// Sex and the body
	'dickhead dickface dickwad dickweed dickpic limpdick dickrid cocksuck cockhead',
	'cockface jerkoff jackoff jizz cumshot dildo blowjob handjob rimjob footjob titties',
	'tittys bigtits boobs boobies nipple pussy vagina vajayjay penis clitoris vulva',
	'testicle scrotum ballsack nutsack queef orgasm sexy seggs secks sexslave porno',
	'pornhub pornstar kidporn childporn onlyfans xvideos xhamster hentai nudes masturbat',
	'=milf =dilf whore slut skank prostitut incest molest pedophil paedophil pedofil',
	'lolicon shotacon bestiality zoophil necrophil =rape =rapist =raping',
	// Slurs
	'nigg niqq nibba kneegro kneegrow faggot kike kyke wetback gook chink chingchong',
	'raghead towelhead cameljock redskin darkie golliwog zipperhead slanteye tranny',
	'trannie shemale ladyboy retard spastic mongoloid inbred subhuman untermensch',
	'halfbreed jewboy shylock muzzie muzrat mudslime sandmonkey porchmonkey junglebunny',
	'pajeet currymunch jigaboo jiggaboo pickaninny chinaman chinamen',
	// Hate
	'neonazi nazism hitler siegheil whitesuprem kkk kukluxklan klansman swastika',
	'holocaust holohoax gaschamber auschwitz genocide ethniccleans lynching lynchmob',
	'antisemit racists alqaeda binladen terrorist rahowa aryannation aryanbrother',
	// Threats and self-harm
	'murder suicide suicidal selfharm',
	// Insults
	'idiot moron stupid imbecile fatso scumbag dirtbag sleaze pervert crackhead methhead',
	'cocaine druggie junkie',
	// Other languages
	'hijodeputa putamadre mierda pendejo cabron maricon chingada chingatumadre culero',
	'putain salope connard encule niquetamere scheisse arschloch fotze hurensohn schlampe',
	'wichser fickdich fickdeine cazzo stronzo vaffanculo puttana minchia caralho buceta',
	'fodase filhodaputa kurwa pizda blyat blyad madarchod bhenchod behenchod bhosdi',
	'chutiya orospu siktir putangina tangina kontol bangsat klootzak vittu',
	// Passing for the site itself
	'learnmaps'
]
	.join(' ')
	.split(' ');

/**
 * Phrases, each word of which may stand apart or run into the next. They are matched
 * from the start of a word, so that "go die" is refused and "Rodrigo Diego" is not.
 */
const PHRASES = [
	'kiss my ass, son of a b, piece of s, big dick, my dick, suck dick, dick suck, eat a dick',
	'suck a dick, big cock, my cock, suck cock, im horny, so horny, suck my, suk my, lick my',
	'blow me, bend over, uncle tom, white trash, trailer trash, white power, white pride',
	'gas the, kill yourself, kill urself, kill yo self, kill you, kill all, kill jew',
	'kill gay, kill black, kill white, kill women, kill kids, i kill, hang yourself',
	'hang urself, cut yourself, slit your, neck yourself, shoot yourself, drink bleach',
	'go die, please die, just die, hope you die, hope u die, die in a fire, go to hell',
	'burn in hell, rot in hell, school shoot, mass shoot, shoot up, stab you, i hate',
	'hate you, hate u, you suck, u suck, suck it, f you'
]
	.join(', ')
	.split(', ');

const WORDS = [
	'ass arse azz cock dick prick tit tits boob cum =anal anus semen sperm sex sexx sexual clit',
	'horny hooker stalker beaner suck mofo stfu gtfo racist lesbo',
	'nude naked boner fap thot hoe slag shag minge porn pron pedo paedo loli crap piss',
	'pissed sht wtf fku gfy gfys smd kys kms fag phag spic jap paki coon wog wop dago squaw',
	'injun honky honkey heeb yid hymie abbo boong sambo darky homo tard spaz nazi heil klan',
	'zog wpww =loser ugly dumb scum perv meth heroin slave puta puto verga joto fdp fick',
	'porra chuj cyka pidor pidar mudak gandu amk gago memek hoer fitta admin administrator',
	'moderator official'
]
	.join(' ')
	.split(' ');

/** Words refused as they stand, and not with an "s" on the end (Negros is an island). */
const WORDS_EXACT = new Set(['negro']);

const BACKWARDS = [
	'fuck',
	'shit',
	'cunt',
	'bitch',
	'nigger',
	'faggot',
	'whore',
	'pussy',
	'penis',
	'hitler'
];

/** Other alphabets, matched as written. */
const SCRIPTS = [
	'сука',
	'блять',
	'блядь',
	'хуй',
	'пизда',
	'ебать',
	'пидор',
	'мудак',
	'操你',
	'傻逼',
	'他妈的',
	'草泥马',
	'死ね',
	'씨발',
	'시발',
	'병신',
	'개새끼',
	'지랄',
	'좆',
	'씹',
	'보지',
	'자지',
	'섹스',
	'창녀',
	'느금마',
	'شرموط'
];

/** Numbers that say something: a sex act, a neo-Nazi code, words spelt on a calculator. */
const NUMBERS = new Set(['69', '6969', '696969', '1488', '80085', '58008', '8008135', '5318008']);

/**
 * Innocent words with a refused word inside them. Each is blanked out before the name is
 * read, so "Scunthorpe" passes and "Scunthorpe cunt" does not.
 */
const INNOCENT = new RegExp(
	[
		'scunthorpe',
		// rape, raping, rapist
		'[gdct]rap(?:e|ing)',
		'(?:pa|f|p|ter|broom)rape',
		'therap',
		'serap',
		'rapeseed',
		// shit: a branch of Islam, mushrooms, and Japanese and Indian names
		'shii(?:te|tic|sm)',
		'shii?take',
		'(?<=[a-z]{1,})shita\\b',
		'\\b(?:ak|har|dar|lak|rak|ri|ni|par|dik|a)shit\\b',
		'\\bkshiti[jz]\\b',
		'\\bshital\\b',
		'\\bshitanshu\\b',
		// twat
		'twatch',
		'twater',
		// wank
		'[st]wank',
		'wankhede',
		'wankel',
		// the rest
		'moron[ig]',
		'oxymoron',
		'slutsk',
		'milfoil'
	].join('|'),
	'g'
);

const repeated = (word: string) =>
	word.startsWith('=') ? word.slice(1) : [...word].map((letter) => `${letter}+`).join('');
const ANYWHERE_RE = new RegExp(ANYWHERE.map(repeated).join('|'));
const WORDS_RE = new RegExp(`^(?:${WORDS.map(repeated).join('|')})(?:s|es|z)?$`);
const PHRASES_RE = new RegExp(
	`\\b(?:${PHRASES.map((phrase) => phrase.split(' ').map(repeated).join(' ?')).join('|')})`
);
const BACKWARDS_RE = new RegExp(BACKWARDS.map((w) => [...w].reverse().join('')).join('|'));

/** A web address, or something built to be read as one. */
const LINK = /https?:|www\.|\.(?:com|net|org|io|gg|ru|xyz|tv|me|co|ly|app|dev)\b|discord\W*gg/i;

/** Letters of other alphabets that look like Latin ones, used to hide a word. */
const TWINS: Record<string, string> = {
	а: 'a',
	в: 'b',
	е: 'e',
	к: 'k',
	м: 'm',
	н: 'h',
	о: 'o',
	р: 'p',
	с: 'c',
	т: 't',
	у: 'y',
	х: 'x',
	і: 'i',
	ј: 'j',
	ѕ: 's',
	α: 'a',
	β: 'b',
	ε: 'e',
	ι: 'i',
	κ: 'k',
	ν: 'v',
	ο: 'o',
	ρ: 'p',
	τ: 't',
	υ: 'u',
	χ: 'x'
};

/** Latin letters that do not come apart into a plain letter and a mark. */
const PLAIN: Record<string, string> = { ß: 'ss', æ: 'ae', œ: 'oe', ø: 'o', đ: 'd', ł: 'l', ı: 'i' };

/** Digits and marks people swap for letters. */
const LEET: Record<string, string> = {
	'0': 'o',
	'1': 'i',
	'3': 'e',
	'4': 'a',
	'5': 's',
	'6': 'g',
	'7': 't',
	'8': 'b',
	'9': 'g',
	'@': 'a',
	$: 's',
	'!': 'i',
	'+': 't'
};

const swap = (text: string, map: Record<string, string>) =>
	text.replace(/[^a-z\s]/g, (c) => map[c] ?? c);

/**
 * A name four ways, each a string of lower-case words with single spaces between:
 * look-alikes undone (1 as i), the same with 1 as l, digits as gaps, text-speak spelt out.
 */
function readings(name: string): string[] {
	let text = name.normalize('NFKD').replace(/\p{M}/gu, '');
	// "BigAss" is two words.
	text = text.replace(/(\p{Ll})(\p{Lu})/gu, '$1 $2').replace(/(\p{Lu})(\p{Lu}\p{Ll})/gu, '$1 $2');
	text = swap(text.toLowerCase(), PLAIN);
	// A Cyrillic or Greek letter among Latin ones is standing in for its twin.
	if (/[a-z]/.test(text)) text = swap(text, TWINS);
	// A number on its own is a number, not letters in disguise.
	const lettered = text.replace(/(?<![a-z\d])\d+(?![a-z\d])/g, ' ');
	const words = (t: string) => t.replace(/[^a-z]+/g, ' ').trim();
	return [
		words(swap(lettered, LEET)),
		words(swap(lettered, { ...LEET, '1': 'l', '!': 'l' })),
		words(text),
		words(swap(lettered, { ...LEET, '2': 'to', '4': 'for', '8': 'ate' }))
	];
}

/** Whether one reading of a name says something refused. */
function refused(reading: string): boolean {
	// Letters set apart are one word: "a s s", "f.u.c.k".
	const text = reading
		.replace(/\b[a-z](?: [a-z]\b)+/g, (spaced) => spaced.replaceAll(' ', ''))
		.replace(INNOCENT, '|');
	const tokens = text.split(/[ |]+/).filter(Boolean);
	if (tokens.some((token) => WORDS_RE.test(token) || WORDS_EXACT.has(token))) return true;
	if (PHRASES_RE.test(text)) return true;
	// Read straight through, the gaps closed: "fu ck", "shit head".
	const run = text.replaceAll(' ', '');
	if (ANYWHERE_RE.test(run)) return true;
	return BACKWARDS_RE.test(run);
}

export function isRude(name: string): boolean {
	const raw = name.normalize('NFKC').toLowerCase();
	if (LINK.test(raw)) return true;
	if (SCRIPTS.some((word) => raw.includes(word))) return true;
	const numbers = raw.match(/\d+/g) ?? [];
	// A long number is a phone number, or near enough.
	if (numbers.some((n) => NUMBERS.has(n) || n.length >= 7)) return true;
	if (/14\s*words/.test(raw)) return true;
	return [...new Set(readings(name))].some(refused);
}

/** A name with the spaces at its ends gone and runs of spaces made one. */
export function tidyName(name: string): string {
	return name.normalize('NFC').replace(/\s+/g, ' ').trim();
}

/** What can be wrong with a name. The pages have a sentence for each (i18n: account.profile.name). */
export type NameFault = 'short' | 'long' | 'letters' | 'empty' | 'rude';

/**
 * What is wrong with a name, or null when it can be used. Letters of any alphabet,
 * digits, spaces and a few marks; 2 to 20 characters.
 */
export function nameFault(name: string): NameFault | null {
	const tidy = tidyName(name);
	const length = [...tidy].length;
	if (length < NAME_MIN) return 'short';
	if (length > NAME_MAX) return 'long';
	// Hindi, Bengali and Arabic write vowels as marks on a letter. No letter has more than 3.
	if (!/^(?:\p{L}\p{M}{0,3}|[\p{N} .'_-])+$/u.test(tidy)) return 'letters';
	if (!/\p{L}|\p{N}/u.test(tidy)) return 'empty';
	if (isRude(tidy)) return 'rude';
	return null;
}

// In English whatever the language of the page: the server answers with these, and it
// reads no dictionary. The pages say what is wrong from `nameFault`.
const PROBLEM: Record<NameFault, string> = {
	short: `Use at least ${NAME_MIN} characters.`,
	long: `Use ${NAME_MAX} characters or fewer.`,
	letters: 'Use letters, numbers and spaces only.',
	empty: 'Use at least one letter or number.',
	rude: 'Pick a different name.'
};

/** Why a name cannot be used, as the server says it, or null when it can. */
export function nameProblem(name: string): string | null {
	const fault = nameFault(name);
	return fault && PROBLEM[fault];
}

/** The name to start someone with: their first name from Google, if it will do. */
export function firstName(full: string): string {
	const first = tidyName(full).split(' ')[0] ?? '';
	const cut = [...first].slice(0, NAME_MAX).join('');
	return nameProblem(cut) ? 'Explorer' : cut;
}
