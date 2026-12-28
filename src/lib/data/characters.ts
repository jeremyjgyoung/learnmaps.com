// The pixel characters a player can wear on the leaderboards: each an animal from a real
// place. The familiar ones are open from the start; the rare ones are unlocked by
// learning where the animal lives. Add to the end and leave the order alone: a challenge
// link names a character by its place in this list (sharecode.ts).
//
// Each is a face 16 squares across and 16 down. A row of 8 letters is the left half,
// mirrored to make the right; a row of 16 is drawn as written. A letter is a colour from
// the character's own palette or the shared one; a dot is clear.
// Keep this file free of imports: the server reads it too.

export type Character = {
	id: string;
	name: string;
	/** The place it lives, by the place's id on the world map, and by name. */
	home: string;
	homeName: string;
	/** A sentence on where it lives, shown when it is picked. */
	about: string;
	/** Open to everyone from the start. The others are unlocked by learning `home`. */
	starter: boolean;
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
			'In the wild it lives in one place only: the canals of Xochimilco, on the southern edge of Mexico City.',
		starter: false,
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
			'It dams streams and ponds in forests all across Canada, where it is the national animal.',
		starter: true,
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
			'It hangs in the treetops of Costa Rica’s rainforests and climbs down about once a week.',
		starter: false,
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
		about: 'It grazes beside rivers and marshes; the Pantanal wetlands of Brazil are full of them.',
		starter: false,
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
			'It is kept high in the Andes of Peru, where people have herded llamas for thousands of years.',
		starter: true,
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
		about: 'It is found only on Madagascar, in the dry forests and scrub of the island’s south.',
		starter: false,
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
		about: 'It digs its burrow in the sand of the Sahara, and is the national animal of Algeria.',
		starter: false,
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
		starter: true,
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
			'Botswana has more elephants than any other country, many of them around the Okavango Delta.',
		starter: true,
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
			'It nests on the coast and islands of South Africa; one colony lives on Boulders Beach, near Cape Town.',
		starter: false,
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
			'It lives in the bamboo forests of the mountains of central China, most of all in Sichuan.',
		starter: false,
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
		about: 'It climbs in the cool mountain forests of the eastern Himalayas, Nepal’s among them.',
		starter: false,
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
			'The Japanese macaque lives further north than any other monkey, and sits in hot springs through the winter.',
		starter: false,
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
		starter: false,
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
		about:
			'It lives in the rainforest treetops of two islands, Borneo and Sumatra, and nowhere else.',
		starter: false,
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
			'This two-humped camel is at home in the Gobi Desert, where summers are hot and winters far below freezing.',
		starter: true,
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
			'It spends the winter out at sea and comes to Iceland’s cliffs to nest, in greater numbers than anywhere else.',
		starter: false,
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
			'It roams the forests and fells of Lapland, in the north of Finland, where herders look after the herds.',
		starter: true,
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
			'It lives in hedges, gardens and the edges of woods across Britain, and sleeps through the winter.',
		starter: true,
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
		starter: true,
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
			'It lives on the sea ice around Svalbard, Norway’s islands far inside the Arctic Circle.',
		starter: false,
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
			'This bird cannot fly and is found only in New Zealand, where it feeds on the forest floor at night.',
		starter: false,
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
		starter: false,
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
		about:
			'A kangaroo that climbs: it lives in the trees of the mountain rainforests of New Guinea.',
		starter: false,
		bg: '#dee6e5',
		pal: { C: '#a5522a', Y: '#efc266', N: '#c98a7a', D: '#7a3a1a' },
		// prettier-ignore
		rows: ['........', '.CC.....', '.CYC....', '.CYCCCCC', '..CCCCCC', '.CCCCCCC', '.CCYKCCC', '.CCYYYYY', '.CYYYYYY', '..YYYYYN', '..YYYYYY', '...YYYDD', '....YYYY', '........', '........', '........']
	}
];

export const CHARACTER: Record<string, Character> = Object.fromEntries(
	CHARACTERS.map((c) => [c.id, c])
);

export const STARTERS: readonly Character[] = CHARACTERS.filter((c) => c.starter);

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
 * Whether a player may wear a character: a starter, or one whose home they know.
 * `knows` says whether a place has been answered right more often than wrong.
 */
export function isOpen(c: Character, knows: (place: string) => boolean): boolean {
	return c.starter || knows(c.home);
}

/** A starter for someone who has not chosen: the same one for the same person every time. */
export function starterFor(seed: string): Character {
	let n = 0;
	for (const ch of seed) n = (n * 31 + ch.charCodeAt(0)) >>> 0;
	return STARTERS[n % STARTERS.length];
}
