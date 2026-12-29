import { list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

type Games = Messages['games'];
type LevelOrAll = 'easy' | 'medium' | 'hard' | 'all';

/** A level in a line of small text: "Eropa, mudah". */
const levelInLine: Record<LevelOrAll, string> = {
	easy: 'mudah',
	medium: 'sedang',
	hard: 'sulit',
	all: 'semua tingkat'
};

const common: Games['common'] = {
	quit: 'Berhenti',
	changeGame: 'Ubah permainan',
	preparing: 'Tunggu sebentar. Situs ini sedang menyiapkan permainan hari ini.',
	showAnswer: 'Tampilkan jawaban',
	answerIs: (name) => `Jawabannya ${name}.`,

	howHard: 'Seberapa sulit',
	levels: { easy: 'Mudah', medium: 'Sedang', hard: 'Sulit', all: 'Semua' },
	placesOfLevel: {
		easy: 'Negara terbesar dan paling dikenal',
		medium: 'Negara berukuran sedang',
		hard: 'Negara kecil',
		all: 'Semua tempat'
	},

	whichFigures: 'Angka yang mana',
	allFigures: (count) => `Semua ${num(count)}`,
	allFiguresDetail: 'Angka dari semua kelompok',
	groupExamples: (names) => `Misalnya: ${list(names)}`,

	title: (where, level) => `${where}, ${levelInLine[level]}`,
	done: (game, title) => `${game} · ${title} · selesai`,
	doneBare: (game) => `${game} · selesai`,

	progress: {
		pair: (n, total, title) => `Pasangan ${num(n)} dari ${num(total)} · ${title}`,
		map: (n, total, where) => `Peta ${num(n)} dari ${num(total)} · ${where}`,
		place: (n, total, title) => `Tempat ${num(n)} dari ${num(total)} · ${title}`,
		route: (n, total, title) => `Rute ${num(n)} dari ${num(total)} · ${title}`,
		set: (n, total, title) => `Set ${num(n)} dari ${num(total)} · ${title}`
	},

	start: {
		pairs: (n) => plural(n, { other: `Mulai: ${num(n)} pasangan` }),
		maps: (n) => plural(n, { other: `Mulai: ${num(n)} peta` }),
		places: (n) => plural(n, { other: `Mulai: ${num(n)} tempat` }),
		routes: (n) => plural(n, { other: `Mulai: ${num(n)} rute` }),
		sets: (n) => plural(n, { other: `Mulai: ${num(n)} set` })
	},
	noPlaces: 'Tidak ada tempat untuk pengaturan ini',

	howMany: {
		pairs: 'Berapa pasangan',
		maps: 'Berapa peta',
		places: 'Berapa tempat',
		routes: 'Berapa rute'
	},

	summary: (places, level) => `${places} · ${levelInLine[level]}`,

	guessesLeft: (n) => plural(n, { other: `Anda memiliki ${num(n)} tebakan lagi.` }),
	lastGuess: 'Ini tebakan terakhir Anda.'
};

const higher: Games['higher'] = {
	about:
		'Permainan ini menampilkan 2 tempat dan 1 angka, misalnya jumlah penduduk atau hutan. Pilih tempat dengan angka yang lebih tinggi.',
	gaps: { easy: 'Selisih besar', medium: 'Selisih lebih kecil', hard: 'Selisih sangat kecil' },
	figureNote: (name, about) => `${name}. ${about}`,
	correct: (more, less) => `Benar. ${more.name}: ${more.figure}. ${less.name}: ${less.figure}.`,
	notCorrect: (more, less) => `Salah. ${more.name}: ${more.figure}. ${less.name}: ${less.figure}.`,
	summaryAll: (places, count, level) =>
		`${places} · semua ${num(count)} angka · ${levelInLine[level]}`,
	summaryGroup: (places, group, level) => `${places} · angka: ${group} · ${levelInLine[level]}`
};

const whichFigure: Games['whichFigure'] = {
	about:
		'Warna di peta menunjukkan 1 angka, misalnya hujan atau usia median. Peta tidak menyebutkan nama angka itu. Pilih angkanya dari 4 nama. Setiap peta menampilkan dunia atau 1 benua.',
	ask: 'Apa yang ditampilkan peta ini?',
	darker: 'Warna lebih gelap menunjukkan angka yang lebih tinggi.',
	correct: (name, about) => `Benar. Peta ini menampilkan ${name}. ${about}`,
	notCorrect: (name) => `Salah. Peta ini tidak menampilkan ${name}.`,
	summaryAll: (count) => `Semua ${num(count)} angka · dunia dan setiap benua`,
	summaryGroup: (group) => `Angka: ${group} · dunia dan setiap benua`
};

const answerIsTo: Games['hot']['answerIsTo'] = {
	north: 'Jawabannya ada di sebelah utara.',
	'north-east': 'Jawabannya ada di sebelah timur laut.',
	east: 'Jawabannya ada di sebelah timur.',
	'south-east': 'Jawabannya ada di sebelah tenggara.',
	south: 'Jawabannya ada di sebelah selatan.',
	'south-west': 'Jawabannya ada di sebelah barat daya.',
	west: 'Jawabannya ada di sebelah barat.',
	'north-west': 'Jawabannya ada di sebelah barat laut.'
};

const hot: Games['hot'] = {
	about: (guesses) =>
		`Permainan ini menyembunyikan 1 tempat. Tebak tempatnya. Jika tebakan Anda salah, permainan ini memberi tahu jaraknya dari jawaban dan arah ke jawaban. Warna tebakan di peta menunjukkan jaraknya. Anda memiliki ${num(guesses)} tebakan.`,
	ask: 'Cari tempat yang tersembunyi.',
	foundFirst: (name) => `Benar. Jawabannya ${name}. Anda menemukannya pada percobaan pertama.`,
	found: (name, guesses) =>
		plural(guesses, {
			other: `Benar. Jawabannya ${name}. Anda menemukannya dengan ${num(guesses)} tebakan.`
		}),
	answerIsTo,
	clueAway: (name, km, direction) =>
		`${name} berjarak ${num(km)} km dari jawabannya. ${answerIsTo[direction]}`,
	clueNeighbour: (name, direction) =>
		`${name} bertetangga dengan jawabannya. ${answerIsTo[direction]}`,
	guesses: 'Tebakan Anda',
	tileAway: (km, direction) =>
		`Tempat ini berjarak ${num(km)} km dari jawabannya. ${answerIsTo[direction]}`,
	tileNeighbour: (direction) =>
		`Tempat ini bertetangga dengan jawabannya. ${answerIsTo[direction]}`,
	keyTitle: 'Jarak dari jawaban',
	over: (km) => `Lebih dari ${num(km)} km`,
	between: (from, to) => `${num(from)} km sampai ${num(to)} km`,
	under: (km) => `Kurang dari ${num(km)} km`,
	mapAway: (km) => `${num(km)} km`,
	mapNeighbour: 'Tetangga jawaban'
};

const routesInLine = {
	short: 'rute pendek',
	medium: 'rute sedang',
	long: 'rute panjang'
};

const route: Games['route'] = {
	about:
		'Permainan ini memberi 2 negara yang tidak berbatasan langsung. Sebutkan nama negara-negara di antara keduanya. Setiap negara harus bertetangga dengan negara berikutnya. Pakai negara sesedikit mungkin. Anda dapat menyebutkan negara-negara itu dalam urutan apa saja.',
	howFar: 'Seberapa jauh jaraknya',
	lengths: { short: 'Pendek', medium: 'Sedang', long: 'Panjang' },
	between: (fewest, most) => `${num(fewest)} sampai ${num(most)} negara di antara kedua ujung`,
	title: (where, length) => `${where}, ${routesInLine[length]}`,
	summary: (places, length) => `${places} · ${routesInLine[length]}`,
	ends: (from, to) => `Dari ${from} ke ${to}`,
	instruction: (least) =>
		plural(least, {
			other: `Sebutkan nama negara-negara di antara keduanya. Setiap negara harus bertetangga dengan negara berikutnya. Rute terpendek melewati ${num(least)} negara.`
		}),
	given: 'Negara-negara dalam jawaban Anda',
	showRoute: 'Tampilkan rute',
	joinedShortest: (names) => `Benar. Rutenya ${list(names)}. Tidak ada rute yang lebih pendek.`,
	joinedLonger: (names, least) =>
		plural(least, {
			other: `Rutenya lengkap: ${list(names)}. Hanya ${num(least)} negara yang diperlukan.`
		}),
	connected: (name) => `${name} terhubung dengan rute.`,
	notConnected: (name) => `${name} saat ini tidak terhubung dengan rute.`,
	oneRoute: (names) => `Satu rute yang mungkin: ${list(names)}.`,
	askedForRoute: 'Anda meminta rute.',
	notNecessary: (names) => `Tidak diperlukan: ${list(names)}.`,
	longer: 'Rute Anda lebih panjang daripada rute terpendek.',
	keyTitle: 'Rute',
	keyNotConnected: 'Tidak terhubung',
	keyConnected: 'Terhubung',
	keyEnds: 'Awal dan akhir'
};

const sortByInLine = { area: 'menurut luas', population: 'menurut jumlah penduduk' };

const sort: Games['sort'] = {
	about: (count) =>
		`Permainan ini menampilkan ${num(count)} garis tepi. Setiap garis tepi memenuhi bingkainya. Pilih garis tepi secara berurutan, dari tempat terkecil sampai tempat terbesar. Lalu periksa urutannya.`,
	sortBy: 'Urutkan menurut',
	by: {
		area: {
			name: 'Luas',
			detail: 'Luas setiap tempat',
			ask: 'Dari yang terkecil sampai yang terluas'
		},
		population: {
			name: 'Jumlah penduduk',
			detail: 'Jumlah orang di setiap tempat',
			ask: 'Dari penduduk paling sedikit sampai penduduk terbanyak'
		}
	},
	howManySets: (count) => `Berapa set berisi ${num(count)} tempat`,
	title: (where, by) => `${where}, ${sortByInLine[by]}`,
	summary: (places, by) => `${places} · ${sortByInLine[by]}`,
	instruction: (count) =>
		`Pilih ${num(count)} tempat ini secara berurutan. Setiap garis tepi memenuhi bingkainya. Ukuran garis tepi tidak menunjukkan ukuran tempatnya.`,
	outlineOf: (name) => `Garis tepi ${name}`,
	position: (n) => `ke-${num(n)}`,
	choose: 'Pilih tempat ini',
	toChoose: (n) => plural(n, { other: `Pilih ${num(n)} tempat lagi` }),
	check: 'Periksa urutan',
	allCorrect: (count) => `Benar. Semua ${num(count)} tempat ada di urutan yang benar.`,
	wrongPositions: (n) => plural(n, { other: `Salah. ${num(n)} tempat ada di posisi yang salah.` }),
	correctOrder: 'Urutan yang benar',
	rank: (n, name) => `${num(n)}. ${name}`,
	figurePutAt: (figure, n) => `${figure}. Anda menaruhnya di posisi ke-${num(n)}.`,
	places: (names) => list(names),
	missed: (names) => `Di posisi yang salah: ${list(names)}.`
};

// The same sentences as `atlas.totals`: keep the two the same.
const drawn: Games['resized']['drawn'] = {
	people: 'Peta menggambar setiap tempat sebesar bagiannya dari seluruh penduduk.',
	'city-people':
		'Peta menggambar setiap tempat sebesar bagiannya dari seluruh penduduk yang tinggal di kota.',
	'forest-area': 'Peta menggambar setiap tempat sebesar bagiannya dari seluruh hutan.',
	'farmland-area': 'Peta menggambar setiap tempat sebesar bagiannya dari seluruh lahan pertanian.',
	'protected-area':
		'Peta menggambar setiap tempat sebesar bagiannya dari seluruh daratan yang dilindungi.',
	earnings:
		'Peta menggambar setiap tempat sebesar bagiannya dari nilai semua yang diproduksi di dunia dalam setahun.',
	'co2-total': 'Peta menggambar setiap tempat sebesar bagiannya dari seluruh CO₂ yang dilepaskan.',
	'fish-catch':
		'Peta menggambar setiap tempat sebesar bagiannya dari seluruh ikan yang ditangkap dan dibudidayakan.',
	'coffee-crop': 'Peta menggambar setiap tempat sebesar bagiannya dari seluruh kopi yang ditanam.',
	'cocoa-crop': 'Peta menggambar setiap tempat sebesar bagiannya dari seluruh kakao yang ditanam.',
	'rice-crop': 'Peta menggambar setiap tempat sebesar bagiannya dari seluruh padi yang ditanam.',
	'wheat-crop': 'Peta menggambar setiap tempat sebesar bagiannya dari seluruh gandum yang ditanam.',
	'banana-crop':
		'Peta menggambar setiap tempat sebesar bagiannya dari seluruh pisang yang ditanam.',
	'sugar-cane-crop':
		'Peta menggambar setiap tempat sebesar bagiannya dari seluruh tebu yang ditanam.',
	'palm-oil-crop':
		'Peta menggambar setiap tempat sebesar bagiannya dari seluruh minyak sawit yang dibuat.'
};

const resized: Games['resized'] = {
	about:
		'Peta menggambar setiap negara sebesar bagiannya dari suatu total, misalnya penduduk, hutan, atau lahan pertanian. Negara dengan bagian yang besar untuk luasnya tetap besar. Negara dengan bagian yang kecil menjadi kecil. Pilih totalnya dari 4 nama.',
	ask: 'Apa yang ditunjukkan ukuran di peta ini?',
	note: 'Peta mengecilkan setiap negara sampai luasnya sama dengan bagiannya dari suatu total.',
	drawn,
	correct: (total) => `Benar. ${drawn[total]}`,
	correctKept: (total, kept) => `Benar. ${drawn[total]} Ukuran ${kept} tidak berubah.`,
	notCorrect: (name) => `Salah. Ukurannya tidak menunjukkan ${name}.`,
	summary: (maps) => plural(maps, { other: `${num(maps)} peta · dunia dan setiap benua` })
};

/** Lintang utara, lintang selatan, bujur timur, bujur barat. */
const side = { N: 'LU', S: 'LS', E: 'BT', W: 'BB' };

const north: Games['north'] = {
	about:
		'Permainan ini menampilkan 2 ibu kota dan 1 arah. Pilih ibu kota yang letaknya lebih jauh ke arah itu. Setelah Anda menjawab, peta menampilkan kedua ibu kota. Untuk timur dan barat, kedua ibu kota selalu ada di benua yang sama.',
	gaps: { easy: 'Berjauhan', medium: 'Lebih dekat', hard: 'Berjarak beberapa derajat' },
	ask: {
		north: 'Ibu kota mana yang lebih ke utara?',
		south: 'Ibu kota mana yang lebih ke selatan?',
		east: 'Ibu kota mana yang lebih ke timur?',
		west: 'Ibu kota mana yang lebih ke barat?'
	},
	capitalOf: (capital, country) => `${capital}, ${country}`,
	degrees: (value, letter) =>
		`${num(value, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}° ${side[letter]}`,
	correct: (answer, other) =>
		`Benar. ${answer.capital} terletak di ${answer.degrees}. ${other.capital} terletak di ${other.degrees}.`,
	notCorrect: (answer, other) =>
		`Salah. ${answer.capital} terletak di ${answer.degrees}. ${other.capital} terletak di ${other.degrees}.`,
	pointLabel: (capital, degrees) => `${capital} ${degrees}`
};

const mystery: Games['mystery'] = {
	about:
		'Permainan ini menggambarkan suatu tempat dengan 1 petunjuk setiap kali. Petunjuknya menyebutkan ukurannya, angka-angkanya yang paling tidak biasa, benuanya, tetangganya, lalu ibu kotanya. Cari tempat itu dengan petunjuk sesedikit mungkin. Tebakan yang salah menampilkan petunjuk berikutnya.',
	ask: 'Tempat apa ini?',
	clues: 'Petunjuk',
	clue: (n) => `Petunjuk ${num(n)}`,
	hint: (more) =>
		plural(more, {
			other: `Ketik tebakan atau pilih tempat di peta. Masih ada ${num(more)} petunjuk lagi.`
		}),
	lastClue: 'Itu petunjuk terakhir.',
	allFigures: 'Semua angka tempat ini',
	nextClue: 'Tampilkan petunjuk berikutnya',
	found: (name, clues) =>
		plural(clues, {
			other: `Benar. Jawabannya ${name}. Anda memakai ${num(clues)} petunjuk.`
		}),
	notCorrect: (name) => `Salah. Jawabannya bukan ${name}. Ini petunjuk berikutnya.`,
	youGuessed: (names) => `Anda menebak ${list(names)}.`,
	askedForAnswer: 'Anda meminta jawabannya.',

	sizeBoth: (people, area) =>
		`Penduduk tempat ini ${people} jiwa. Luas daratan dan danaunya ${area}.`,
	sizePeople: (people) => `Penduduk tempat ini ${people} jiwa.`,
	sizeArea: (area) => `Luas daratan dan danaunya ${area}.`,
	northHalf: 'Tempat ini ada di belahan Bumi utara.',
	southHalf: 'Tempat ini ada di belahan Bumi selatan.',
	// "tertinggi ke-3 dari 197 negara"; "tertinggi bersama" when another place has the same figure.
	figure: (clue) => {
		const first =
			clue.share === null
				? `${clue.name}: ${clue.figure}.`
				: `${clue.name}: ${clue.figure}, ${clue.share} dari total.`;
		const end = clue.end === 'top' ? 'tertinggi' : 'terendah';
		const nth = clue.place === 1 ? '' : ` ke-${num(clue.place)}`;
		const joint = clue.joint ? ' bersama' : '';
		const among = `${num(clue.of)} ${clue.countries ? 'negara' : 'tempat'}`;
		return `${first} Itu angka ${end}${nth}${joint} dari ${among}.`;
	},
	inContinent: (continent) => `Tempat ini ada di ${continent}.`,
	inContinentNoCoast: (continent) =>
		`Tempat ini ada di ${continent}. Tempat ini tidak memiliki pantai.`,
	inContinentIsland: (continent) => `Tempat ini ada di ${continent}. Laut ada di semua sisinya.`,
	oneNeighbour: (named) => `Tempat ini hanya memiliki 1 tetangga: ${named}.`,
	oneNeighbourUnnamed: 'Tempat ini hanya memiliki 1 tetangga.',
	neighbours: (count, named) =>
		plural(count, {
			other: `Tempat ini memiliki ${num(count)} tetangga. Salah satunya ${named}.`
		}),
	neighboursUnnamed: (count) =>
		plural(count, { other: `Tempat ini memiliki ${num(count)} tetangga.` }),
	noNeighboursNorth: (degrees) =>
		`Tempat ini tidak memiliki perbatasan darat. Bagian tengahnya ada ${num(degrees, { maximumFractionDigits: 0 })}° di sebelah utara khatulistiwa.`,
	noNeighboursSouth: (degrees) =>
		`Tempat ini tidak memiliki perbatasan darat. Bagian tengahnya ada ${num(degrees, { maximumFractionDigits: 0 })}° di sebelah selatan khatulistiwa.`,
	capital: (capital) => `Ibu kotanya ${capital}.`,
	firstLetter: (letter, letters) =>
		plural(letters, {
			other: `Namanya dimulai dengan ${letter}. Namanya terdiri atas ${num(letters)} huruf.`
		})
};

export const games: Games = {
	common,
	higher,
	whichFigure,
	hot,
	route,
	sort,
	resized,
	north,
	mystery
};
