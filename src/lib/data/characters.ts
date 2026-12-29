// The pixel characters a player can wear on the leaderboards: each an animal from a real
// place. Six are open from the start, one from each continent. The others are unlocked:
// six by learning where the animal lives (one from each continent), five by playing a game
// of each kind, and seven at a special moment. Add to the end and leave the order alone: a
// challenge link names a character by its place in this list (sharecode.ts).
//
// Each is a face 16 squares across and 16 down. A row of 8 letters is the left half,
// mirrored to make the right; a row of 16 is drawn as written. A letter is a colour from
// the character's own palette or the shared one; a dot is clear.
// Keep this file free of imports: the server reads it too.

/** The kinds of game, as games/registry.ts groups them. A test keeps the two in step. */
export type PlayGroup = 'places' | 'looks' | 'capitals' | 'figures' | 'lands';

/**
 * The special moments that unlock a character:
 *   daily     the first daily challenge played
 *   streak    the daily challenge played STREAK_DAYS days in a row
 *   perfect   a round of PERFECT_LENGTH questions or more, each right first time
 *   review    a review round finished
 *   night     a round finished at night
 *   december  a round finished in December
 *   fifty     KNOWN_PLACES places known
 */
export type Moment = 'daily' | 'streak' | 'perfect' | 'review' | 'night' | 'december' | 'fifty';

/** How a character is unlocked. */
export type Unlock =
	/** Open to everyone from the start. */
	| { by: 'start' }
	/** Learn the place it lives: answer `home` right at least as often as wrong. */
	| { by: 'learn' }
	/** Finish a game of one kind. */
	| { by: 'play'; group: PlayGroup }
	| { by: 'moment'; moment: Moment };

export type Character = {
	id: string;
	name: string;
	/** The place it lives, by the place's id on the world map, and by name. */
	home: string;
	homeName: string;
	/** A sentence on where it lives, shown when it is picked. */
	about: string;
	/** How it is unlocked. The rules are worked out in unlocks.ts. */
	unlock: Unlock;
	/** The colour behind it. */
	bg: string;
	pal: Record<string, string>;
	rows: readonly string[];
};

/** Colours every character can use: ink, white and a blush. */
export const SHARED: Record<string, string> = { K: '#23211c', W: '#fbf8f0', B: '#e8907a' };

export const CHARACTERS: readonly Character[] = [
	{
		id: 'axolotl',
		name: 'Axolotl',
		home: 'mexico',
		homeName: 'Mexico',
		about:
			'In the wild, it lives only in the canals of Xochimilco, on the southern edge of Mexico City.',
		unlock: { by: 'learn' },
		bg: '#dee6e5',
		pal: { P: '#f3a7bd', G: '#d85f86', D: '#b8456c' },
		// prettier-ignore
		rows: ['........', '........', 'G.......', '.G..PPPP', 'G.GPPPPP', '.GPPPPPP', 'GGPPPPPP', '.GPPKPPP', 'GGPPPPPP', '.GPBPDPP', 'G.PPPPDD', '...PPPPP', '....PPPP', '........', '........', '........']
	},
	{
		id: 'beaver',
		name: 'Beaver',
		home: 'canada',
		homeName: 'Canada',
		about:
			'It builds dams on streams in forests across Canada. It is the national animal of Canada.',
		unlock: { by: 'start' },
		bg: '#d8e3d2',
		pal: { N: '#8b5e3c', T: '#c9a27a', E: '#6b4429' },
		// prettier-ignore
		rows: ['........', '........', '.NN.....', '.NENNNNN', '..NNNNNN', '.NNNNNNN', '.NNNKNNN', '.NNNNNNN', '.NNNNTTK', '.NNNTTTT', '.NNNTTTW', '..NNNTTW', '...NNNNN', '........', '........', '........']
	},
	{
		id: 'sloth',
		name: 'Sloth',
		home: 'costa-rica',
		homeName: 'Costa Rica',
		about:
			'It lives high in the rainforest trees of Costa Rica. It climbs down about once each week.',
		unlock: { by: 'moment', moment: 'review' },
		bg: '#d8e3d2',
		pal: { F: '#9a7b5a', C: '#ead9b8', P: '#6b4a2f', M: '#8a6a4a' },
		// prettier-ignore
		rows: ['........', '........', '...FFFFF', '..FFFFFF', '.FFFCCCC', '.FFCCCCC', '.FFCCCCC', '.FFCPKCC', '.FFPPCCC', '.FFCCCCK', '.FFCCMCC', '..FFCCMM', '...FFFFF', '........', '........', '........']
	},
	{
		id: 'capybara',
		name: 'Capybara',
		home: 'brazil',
		homeName: 'Brazil',
		about:
			'It eats grass near rivers and marshes. Many capybaras live in the Pantanal wetlands of Brazil.',
		unlock: { by: 'learn' },
		bg: '#dee6e5',
		pal: { C: '#b58a5a', D: '#9a7146', N: '#5a3d26', O: '#f0a030', L: '#4f7a3a' },
		// prettier-ignore
		rows: ['.......L', '......OO', '.CC...OO', '.CCCCCCC', 'CCCCCCCC', 'CCCCCCCC', 'CCCKKCCC', 'CCCCCCCC', 'CCCCCCCC', 'CCCCCDDD', 'CCCCDDNN', 'CCCCDDDD', '.CCCDDDD', '..CCCCCC', '........', '........']
	},
	{
		id: 'llama',
		name: 'Llama',
		home: 'peru',
		homeName: 'Peru',
		about:
			'People started to keep llamas high in the Andes of Peru thousands of years ago, and still keep them.',
		unlock: { by: 'start' },
		bg: '#adbdca',
		pal: { Y: '#f4ead2', L: '#fffaf0', N: '#c98a7a', E: '#e3c9a0', R: '#c2593a', T: '#27476e' },
		// prettier-ignore
		rows: ['.YY.....', '.YEY....', '.YEY....', '..YYYYYY', '..YYYYYY', '.YYYYYYY', '.YYYKYYY', '.YYYYYYY', '..YYYLLL', '..YYLLLN', '...YLLLL', '...YYLLL', '...RTRTR', '...YYYYY', '...YYYYY', '........']
	},
	{
		id: 'lemur',
		name: 'Ring-tailed lemur',
		home: 'madagascar',
		homeName: 'Madagascar',
		about: 'It lives only on Madagascar, in the dry forests and scrub in the south of the island.',
		unlock: { by: 'learn' },
		bg: '#f0d9c8',
		pal: { G: '#9a9a96', O: '#e8902a' },
		// prettier-ignore
		rows: ['........', '.WW.....', '.WWGGGGG', '..GGGGGG', '.GGWWWWW', '.GWWWWWW', '.GWKKKWW', '.GWKOKWW', '.GWKKKWW', '.GWWWWKK', '..WWWWKK', '...WWWWW', '....WWWW', '........', '........', '........']
	},
	{
		id: 'fennec',
		name: 'Fennec fox',
		home: 'algeria',
		homeName: 'Algeria',
		about: 'It digs its burrow in the sand of the Sahara. It is the national animal of Algeria.',
		unlock: { by: 'moment', moment: 'night' },
		bg: '#dee6e5',
		pal: { S: '#e8c58a', P: '#f2a9a0' },
		// prettier-ignore
		rows: ['SS......', 'SPS.....', 'SPPS....', 'SPPS....', '.SPSSSSS', '.SSSSSSS', '..SSSSSS', '..SSKSSS', '..SSSSSS', '..WWSSSS', '...WWWSK', '....WWWW', '.....WWW', '........', '........', '........']
	},
	{
		id: 'lion',
		name: 'Lion',
		home: 'kenya',
		homeName: 'Kenya',
		about: 'It hunts on the open grasslands of Kenya, such as the Maasai Mara.',
		unlock: { by: 'start' },
		bg: '#d8e3d2',
		pal: { M: '#b5651d', F: '#efc266', N: '#7a4a2a' },
		// prettier-ignore
		rows: ['........', '...MMMMM', '..MMMMMM', '.MMMMMMM', 'MMMFFFFF', 'MMFFFFFF', 'MMFFFFFF', 'MMFFKFFF', 'MMFFFFFF', 'MMFBFWWN', 'MMFFFWWW', '.MMFFFWW', '.MMMFFFF', '..MMMMMM', '...MMMMM', '........']
	},
	{
		id: 'elephant',
		name: 'Elephant',
		home: 'botswana',
		homeName: 'Botswana',
		about:
			'Botswana has more elephants than any other country. Many of them live near the Okavango Delta.',
		unlock: { by: 'play', group: 'places' },
		bg: '#f0d9c8',
		pal: { G: '#9aa3ad', E: '#858e99', P: '#e5b3b0' },
		// prettier-ignore
		rows: ['........', '........', '....GGGG', 'EEEGGGGG', 'EEEEGGGG', 'EPPEGGGG', 'EPPEGKGG', 'EPPEGGGG', 'EEEEGGGG', '.EEGGGGG', '....WGGG', '....W.GG', '......GG', '......GG', '......GG', '........']
	},
	{
		id: 'penguin',
		name: 'African penguin',
		home: 'south-africa',
		homeName: 'South Africa',
		about:
			'It makes its nest on the coast and islands of South Africa. One colony lives on Boulders Beach, near Cape Town.',
		unlock: { by: 'moment', moment: 'daily' },
		bg: '#dee6e5',
		pal: { O: '#e8902a', P: '#f2a9a0' },
		// prettier-ignore
		rows: ['........', '...KKKKK', '..KKKKKK', '.KKKKKKK', '.KKWWWKK', '.KWPKWWK', '.KWWWWWO', '.KKWWWOO', '.KKKWWWW', 'KKKWWWWW', 'KKWWWWWW', 'KKWWWWWW', '.KWWWWWW', '..KWWWWW', '....OOO.', '........']
	},
	{
		id: 'panda',
		name: 'Giant panda',
		home: 'china',
		homeName: 'China',
		about:
			'It lives in the bamboo forests in the mountains of central China. Most of them live in Sichuan.',
		unlock: { by: 'learn' },
		bg: '#d8e3d2',
		pal: {},
		// prettier-ignore
		rows: ['........', '.KK.....', 'KKKWWWWW', 'KKWWWWWW', '.WWWWWWW', '.WWWWWWW', '.WWKKKWW', '.WKKWKWW', '.WWKKWWW', '.WBWWWWK', '..WWWWWW', '...WWWWW', '....WWWW', '........', '........', '........']
	},
	{
		id: 'red-panda',
		name: 'Red panda',
		home: 'nepal',
		homeName: 'Nepal',
		about:
			'It climbs trees in the cool mountain forests of the eastern Himalayas, for example in Nepal.',
		unlock: { by: 'moment', moment: 'perfect' },
		bg: '#dee6e5',
		pal: { R: '#c8552b', D: '#8a3519' },
		// prettier-ignore
		rows: ['........', 'RR......', 'RWR.....', 'RWWRRRRR', '.RRRRRRR', '.RRWWRRR', '.RRRKRRR', '.RWWRRRR', '.WWWDWWW', '.WWWWWWK', '..WWWWWW', '...RRWWW', '....RRRR', '........', '........', '........']
	},
	{
		id: 'snow-monkey',
		name: 'Snow monkey',
		home: 'japan',
		homeName: 'Japan',
		about:
			'The Japanese macaque lives further north than any other monkey. In winter, it sits in hot springs.',
		unlock: { by: 'play', group: 'lands' },
		bg: '#d5dce3',
		pal: { F: '#cfc6b4', P: '#e8756a', D: '#a8443c' },
		// prettier-ignore
		rows: ['........', '....WWWW', '...FFFFF', '..FFFFFF', '.FFFFFFF', '.FFFPPPP', '.FFPPPPP', '.FFPKPPP', '.FFPPPPP', '.FFFPPPD', '.FFFPPPP', '..FFFPDD', '...FFFFF', '....FFFF', '........', '........']
	},
	{
		id: 'tiger',
		name: 'Tiger',
		home: 'india',
		homeName: 'India',
		about:
			'Most of the world’s wild tigers live in India, in its forests and in the mangroves of the Sundarbans.',
		unlock: { by: 'play', group: 'looks' },
		bg: '#d8e3d2',
		pal: { O: '#f08a24', P: '#f2a9a0' },
		// prettier-ignore
		rows: ['........', '.OO.....', '.OPOOOOK', '..OOOKOK', '.OOOOOOO', '.OOOOOOO', 'KKOOKOOO', '.OOOOOOO', 'KKOOWWWW', '.OOWWWWP', '..OWWWWW', '...WWWWW', '....WWWW', '........', '........', '........']
	},
	{
		id: 'orangutan',
		name: 'Orangutan',
		home: 'indonesia',
		homeName: 'Indonesia',
		about: 'It lives only on 2 islands, Borneo and Sumatra, high in the rainforest trees.',
		unlock: { by: 'play', group: 'figures' },
		bg: '#d8e3d2',
		pal: { H: '#c8642a', F: '#d9a878', M: '#f0d0a8', D: '#7a4a2a' },
		// prettier-ignore
		rows: ['......HH', '...HHHHH', '..HHHHHH', '.HHHHHHH', '.HHFFFFF', 'HHFFFFFF', 'HHFFKFFF', 'HHFFFFFF', 'HHHFFMMM', 'HHHFMMMD', '.HHFMMMM', '.HHHMMDD', '..HHHMMM', '...HHHHH', '........', '........']
	},
	{
		id: 'camel',
		name: 'Bactrian camel',
		home: 'mongolia',
		homeName: 'Mongolia',
		about:
			'This camel has 2 humps and lives in the Gobi Desert. Summers there are hot and winters are far below 0 °C.',
		unlock: { by: 'start' },
		bg: '#dee6e5',
		pal: { C: '#c9a06a', T: '#8a6a3f', L: '#e3c9a0', D: '#7a5a3a' },
		// prettier-ignore
		rows: ['......TT', '.....TTT', '.CC.TTTT', '.CCCCCCC', '..CCCCCC', '..CCCCCC', '..CKKCCC', '..CCCCCC', '...CCCCC', '...CLLLL', '...LLLDL', '...LLLLL', '....LLDD', '....LLLL', '........', '........']
	},
	{
		id: 'puffin',
		name: 'Puffin',
		home: 'iceland',
		homeName: 'Iceland',
		about:
			'It stays at sea in winter. More puffins make their nests on the cliffs of Iceland than in any other country.',
		unlock: { by: 'learn' },
		bg: '#d5dce3',
		pal: { O: '#f08a24', R: '#c2392a', Y: '#f2c84b' },
		// prettier-ignore
		rows: ['........', '...KKKKK', '..KKKKKK', '.KKKKKKK', '.KWWWKKK', '.WWWWWKK', '.WWKWWYY', '.WWWWOOO', '.WWWWRRR', '..WWWOOO', '..KWWWOO', '.KKKWWWW', '.KKWWWWW', '.KKWWWWW', '..KWWWWW', '........']
	},
	{
		id: 'reindeer',
		name: 'Reindeer',
		home: 'finland',
		homeName: 'Finland',
		about:
			'It lives in the forests and on the bare hills of Lapland, in the north of Finland. Herders keep the herds.',
		unlock: { by: 'moment', moment: 'december' },
		bg: '#d5dce3',
		pal: { A: '#d9c7a0', N: '#9a6b45', L: '#d9bb92', R: '#c2392a' },
		// prettier-ignore
		rows: ['.A..A...', '.A..A...', '.AA.A...', '..AAA...', '...A.NNN', 'NN.NNNNN', '.NNNNNNN', '..NNKNNN', '..NNNNNN', '..NNNLLL', '...NLLLR', '...NLLLR', '....LLLL', '........', '........', '........']
	},
	{
		id: 'hedgehog',
		name: 'Hedgehog',
		home: 'united-kingdom',
		homeName: 'United Kingdom',
		about:
			'It lives in hedges, gardens and the edges of woods across Britain. It sleeps through the winter.',
		unlock: { by: 'start' },
		bg: '#d8e3d2',
		pal: { S: '#7a5a3a', T: '#b08a5c', F: '#f0dcb8' },
		// prettier-ignore
		rows: ['........', '.S.S.S.S', 'SSSSSSSS', 'STSSTSST', 'SSSSSSSS', 'STSSFFFF', 'SSSFFFFF', 'SSFFKFFF', 'STFFFFFF', 'SSFBFFFF', '.SSFFFFK', '..SFFFFF', '...FFFFF', '........', '........', '........']
	},
	{
		id: 'brown-bear',
		name: 'Brown bear',
		home: 'romania',
		homeName: 'Romania',
		about:
			'It lives in the forests of the Carpathian Mountains. Only Russia has more brown bears in Europe than Romania.',
		unlock: { by: 'play', group: 'capitals' },
		bg: '#f0d9c8',
		pal: { N: '#7b4f2e', T: '#c9a27a', D: '#4a2f1a' },
		// prettier-ignore
		rows: ['........', '........', '.NN..NNN', 'NTNNNNNN', '.NNNNNNN', '.NNNNNNN', '.NNNKNNN', '.NNNNNNN', '.NNNNTTT', '.NNNTTTK', '..NNTTTT', '...NNTDD', '....NNNN', '........', '........', '........']
	},
	{
		id: 'polar-bear',
		name: 'Polar bear',
		home: 'norway',
		homeName: 'Norway',
		about:
			'It lives on the sea ice around Svalbard. These islands of Norway are far inside the Arctic Circle.',
		unlock: { by: 'moment', moment: 'streak' },
		bg: '#27476e',
		pal: { S: '#d5dce3' },
		// prettier-ignore
		rows: ['........', '........', '.WW..WWW', 'WSWWWWWW', '.WWWWWWW', '.WWWWWWW', '.WWWKWWW', '.WWWWWWW', '.WWBWWSS', '.WWWWSSK', '..WWWSSS', '...WWWWW', '....WWWW', '........', '........', '........']
	},
	{
		id: 'kiwi',
		name: 'Kiwi',
		home: 'new-zealand',
		homeName: 'New Zealand',
		about:
			'This bird cannot fly and lives only in New Zealand. At night, it finds its food on the forest floor.',
		unlock: { by: 'start' },
		bg: '#d8e3d2',
		pal: { N: '#94623f', D: '#74482c', E: '#c98a6a', O: '#e8902a' },
		// prettier-ignore
		rows: ['................', '................', '.......NNNNN....', '.....NNNNNNNNN..', '....NNNNNNNNNNN.', '..NNNNNDNNNNNNN.', '.NNKNNNNNNDNNNNN', '.NNNNNNNNNNNNNNN', 'EENNNNNDNNNNNNNN', 'E..NNNNNNNNNDNN.', 'E..NNNNNNNNNNNN.', 'E...NNNNNNNNNN..', '......NNNNNN....', '.......O..O.....', '.......O..O.....', '......OO.OO.....']
	},
	{
		id: 'quokka',
		name: 'Quokka',
		home: 'australia',
		homeName: 'Australia',
		about: 'Most quokkas live on Rottnest Island, off the coast of Western Australia.',
		unlock: { by: 'learn' },
		bg: '#f0d9c8',
		pal: { Q: '#a87f56', L: '#dcc09a', P: '#f2a9a0', D: '#5a3d26' },
		// prettier-ignore
		rows: ['........', '........', '.QQ.....', '.QPQQQQQ', '..QQQQQQ', '.QQQQQQQ', '.QQQKQQQ', 'QQQQQQQQ', 'QQLLLLLK', 'QQLLDLLL', '.QLLLDDD', '..QLLLLL', '...QQQQQ', '........', '........', '........']
	},
	{
		id: 'tree-kangaroo',
		name: 'Tree kangaroo',
		home: 'papua-new-guinea',
		homeName: 'Papua New Guinea',
		about: 'This kangaroo climbs. It lives in the trees of the mountain rainforests of New Guinea.',
		unlock: { by: 'moment', moment: 'fifty' },
		bg: '#dee6e5',
		pal: { C: '#a5522a', Y: '#efc266', N: '#c98a7a', D: '#7a3a1a' },
		// prettier-ignore
		rows: ['........', '.CC.....', '.CYC....', '.CYCCCCC', '..CCCCCC', '.CCCCCCC', '.CCYKCCC', '.CCYYYYY', '.CYYYYYY', '..YYYYYN', '..YYYYYY', '...YYYDD', '....YYYY', '........', '........', '........']
	}
];

export const CHARACTER: Record<string, Character> = Object.fromEntries(
	CHARACTERS.map((c) => [c.id, c])
);

export const STARTERS: readonly Character[] = CHARACTERS.filter((c) => c.unlock.by === 'start');

/** How many squares a character is across and down. */
export const SIZE = 16;

/** A character's 16 rows of 16 letters. */
export function gridOf(c: Character): string[] {
	return c.rows.map((row) => (row.length === SIZE ? row : row + [...row].reverse().join('')));
}

/** One rectangle per run of a colour along a row: what there is to draw. */
export function runsOf(c: Character): { x: number; y: number; w: number; fill: string }[] {
	const pal = { ...SHARED, ...c.pal };
	const runs: { x: number; y: number; w: number; fill: string }[] = [];
	gridOf(c).forEach((row, y) => {
		let x = 0;
		while (x < SIZE) {
			const letter = row[x];
			let w = 1;
			while (x + w < SIZE && row[x + w] === letter) w++;
			if (letter !== '.') runs.push({ x, y, w, fill: pal[letter] });
			x += w;
		}
	});
	return runs;
}

/**
 * Whether a player may wear a character: a starter, or one they have unlocked.
 * `earned` says whether they have unlocked a character, by its id.
 */
export function isOpen(c: Character, earned: (id: string) => boolean): boolean {
	return c.unlock.by === 'start' || earned(c.id);
}

/** A starter for someone who has not chosen: the same one for the same person every time. */
export function starterFor(seed: string): Character {
	let n = 0;
	for (const ch of seed) n = (n * 31 + ch.charCodeAt(0)) >>> 0;
	return STARTERS[n % STARTERS.length];
}
