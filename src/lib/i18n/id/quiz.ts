import { list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

/** A noun with a capital letter, to start a sentence. */
const upper = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
/** The first letter only, so that "Anda" and names keep their capital. */
const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

const neighbours = (n: number) =>
	n === 0 ? 'Tempat ini tidak memiliki tetangga.' : `Jumlah tetangganya: ${num(n)}.`;

const days = (n: number) => plural(n, { other: `${num(n)} hari` });

const players = (n: number) => plural(n, { other: `${num(n)} pemain` });

export const quiz: Messages['quiz'] = {
	noun: {
		country: 'negara',
		territory: 'teritori',
		place: 'tempat'
	},

	setup: {
		where: 'Di mana',
		questionType: 'Jenis pertanyaan',
		howToAnswer: 'Cara menjawab',
		level: 'Tingkat',
		questionCount: 'Jumlah pertanyaan',
		shapeCount: 'Jumlah bentuk',
		pieceCount: 'Jumlah keping',
		startQuestions: (count) => plural(count, { other: `Mulai: ${num(count)} pertanyaan` }),
		startShapes: (count) => plural(count, { other: `Mulai: ${num(count)} bentuk` }),
		noShapes: 'Pilihan ini tidak memiliki bentuk',
		startPieces: (count) => plural(count, { other: `Mulai: ${num(count)} keping` }),
		summary: (where, choice) => `${where} · ${lower(choice)}`,
		summaryWithLevel: (where, level, mode) => `${where} · ${lower(level)} · ${lower(mode)}`
	},

	play: {
		question: (n, total, where) => `Pertanyaan ${num(n)} dari ${num(total)} · ${where}`,
		whereAndChoice: (where, choice) => `${where}, ${choice}`,
		complete: (game, where) => `${game} · ${where} · selesai`,
		quit: 'Berhenti',
		changeGame: 'Ubah permainan',
		showAnswer: 'Tampilkan jawaban',
		preparingToday: 'Situs ini sedang menyiapkan permainan hari ini.',
		learnUnits: (many) => `Pelajari ${many}`
	},

	find: {
		title: (game, where) => `${game}: ${where}`,
		about:
			'Anda mencari setiap negara di peta, atau Anda menyebutkan negara yang disorot. Jika jawaban Anda salah, negara itu ditanyakan lagi di Ulangan.',
		aboutLand: (one, land) =>
			`Anda mencari setiap ${one} di peta ${land}, atau Anda menyebutkan ${one} yang disorot. Jika jawaban Anda salah, ${one} itu ditanyakan lagi di Ulangan.`,
		types: {
			find: 'Cari di peta',
			name: 'Sebutkan negaranya',
			mix: 'Campuran'
		},
		nameUnit: (one) => `Sebutkan ${one}nya`,
		findDetail: (example) => `Contohnya “Cari ${example}”. Pilih negaranya di peta.`,
		findDetailLand: (example, one) => `Contohnya “Cari ${example}”. Pilih ${one}nya di peta.`,
		nameDetail: 'Satu negara disorot. Pilih namanya.',
		nameDetailLand: (one) => `Satu ${one} disorot. Pilih namanya.`,
		mixDetail: 'Permainan ini menanyakan kedua jenis pertanyaan secara bergantian.',
		findPlace: (name) => `Cari ${name}`,
		chooseOnMap:
			'Pilih negaranya di peta. Dengan papan ketik, tekan Tab untuk berpindah dan Enter untuk memilih.',
		chooseOnMapLand: (one) =>
			`Pilih ${one}nya di peta. Dengan papan ketik, tekan Tab untuk berpindah dan Enter untuk memilih.`,
		whichHighlighted: 'Negara mana yang disorot?',
		whichHighlightedLand: (one) => `${upper(one)} mana yang disorot?`,
		correct: (name, capital) => `Benar. Itu ${name}. Ibu kota: ${capital}.`,
		correctNoCapital: (name) => `Benar. Itu ${name}.`,
		notCorrectName: (name) => `${name} salah. Coba lagi.`,
		notCorrect: (chosen) => `Salah. Itu ${chosen}.`,
		notCorrectShown: (chosen) => `Salah. Itu ${chosen}. Cari garis tepi yang berdenyut.`,
		close: (chosen, target) => `Hampir. Itu ${chosen}. ${target} adalah tetangganya.`,
		closeShown: (chosen, target) =>
			`Hampir. Itu ${chosen}. ${target} adalah tetangganya. Cari garis tepi yang berdenyut.`,
		learnContinent: (continent) => `Pelajari ${continent}`,
		changeQuiz: 'Ubah kuis',
		preparing: 'Situs ini sedang menyiapkan kuis Anda.'
	},

	shapes: {
		about:
			'Permainan ini menampilkan satu garis tepi tanpa peta di sekitarnya. Tidak ada yang menunjukkan ukurannya. Sebutkan namanya. Lalu peta menampilkan letaknya.',
		aboutLand: (one) =>
			`Permainan ini menampilkan garis tepi satu ${one} tanpa peta di sekitarnya. Tidak ada yang menunjukkan ukurannya. Sebutkan namanya. Lalu peta menampilkan letaknya.`,
		modes: {
			type: 'Ketik namanya',
			pick: 'Pilih dari 4'
		},
		modeDetails: {
			type: 'Anda mendapat petunjuk setelah setiap tebakan yang salah.',
			pick: 'Ini lebih mudah. Satu dari 4 nama benar.'
		},
		levels: {
			easy: 'Mudah',
			medium: 'Sedang',
			hard: 'Sulit',
			all: 'Semua'
		},
		levelDetails: {
			easy: 'Negara-negara terbesar dan bentuk yang dikenal kebanyakan orang.',
			medium: 'Negara berukuran sedang dan bentuk yang mudah dikenali.',
			hard: 'Negara kecil dan bentuk yang tidak mudah dikenali.',
			all: 'Semua bentuk.'
		},
		allLevels: 'semua tingkat',
		shape: (n, total, where) => `Bentuk ${num(n)} dari ${num(total)} · ${where}`,
		whichCountry: 'Negara apa ini?',
		whichPlace: 'Tempat apa ini?',
		whichUnit: (one) => `${upper(one)} apa ini?`,
		lastGuess: 'Tebakan terakhir',
		guessesLeft: (n) => plural(n, { other: `Sisa ${num(n)} tebakan` }),
		wrongGuesses: 'Tebakan yang salah',
		hints: 'Petunjuk',
		correct: (name, capital) => `Benar. Itu ${name}. Ibu kota: ${capital}.`,
		correctNoCapital: (name) => `Benar. Itu ${name}.`,
		answer: (name, capital) => `Jawabannya ${name}. Ibu kota: ${capital}.`,
		answerNoCapital: (name) => `Jawabannya ${name}.`,
		notCorrect: (name) => `${name} salah.`,
		close: (name) => `Hampir. ${name} salah, tetapi bertetangga dengan jawabannya.`,
		hintContinent: 'Benua',
		hintStatus: 'Status',
		hintRegion: 'Kawasan',
		hintNeighbours: 'Tetangga',
		hintCapital: 'Ibu kota',
		noNeighbours: 'Tidak ada tetangga',
		noOtherUnit: (one) => `Tidak ada ${one} lain`,
		neighbours: (names) => list(names),
		neighboursAndMore: (names, more) => `${names.join(', ')}, dan ${num(more)} lainnya`
	},

	capitals: {
		about:
			'Permainan ini memiliki 3 mode. Anda menyebutkan ibu kota suatu negara, Anda menyebutkan negara dari suatu ibu kota, atau Anda memasang pin pada ibu kota di peta. Jika jawaban Anda salah, ibu kota itu ditanyakan lagi di Ulangan.',
		aboutLand: (one) =>
			`Permainan ini memiliki 3 mode. Anda menyebutkan ibu kota suatu ${one}, Anda menyebutkan ${one} dari suatu ibu kota, atau Anda memasang pin pada ibu kota di peta. Jika jawaban Anda salah, ibu kota itu ditanyakan lagi di Ulangan.`,
		modes: {
			capital: 'Sebutkan ibu kotanya',
			country: 'Sebutkan negaranya',
			pin: 'Pasang pin pada ibu kota'
		},
		modesLand: () => ({ capital: 'Sebutkan ibu kotanya', pin: 'Pasang pin pada ibu kota' }),
		nameUnit: (one) => `Sebutkan ${one}nya`,
		capitalDetail: 'Satu negara disorot. Pilih ibu kotanya.',
		capitalDetailLand: (one) => `Satu ${one} disorot. Pilih ibu kotanya.`,
		countryDetail: 'Pertanyaan menyebutkan satu ibu kota. Pilih negaranya.',
		countryDetailLand: (one) => `Pertanyaan menyebutkan satu ibu kota. Pilih ${one}nya.`,
		pinDetail: (km) => `Pasang pin di peta, paling jauh ${num(km)} km dari ibu kota.`,
		pinDetailLand: (km) => `Pasang pin di peta, paling jauh ${num(km)} km dari ibu kota.`,
		whatCapital: (place) => `Apa ibu kota ${place}?`,
		whichCountry: (city) => `${city} adalah ibu kota negara mana?`,
		whichUnit: (city, one) => `${city} adalah ibu kota ${one} mana?`,
		whereIs: (city) => `Di mana ${city}?`,
		pinHelp: (place, km) =>
			`Kota ini adalah ibu kota ${place}. Peta menampilkan ${place} dengan garis tepi. Pilih posisi ibu kotanya di peta. Pin Anda benar jika jaraknya paling jauh ${num(km)} km. Mode ini memerlukan mouse atau layar sentuh.`,
		correct: (city, place) => `Benar. ${city} adalah ibu kota ${place}.`,
		notCorrect: (choice) => `${choice} salah. Coba lagi.`,
		pinCorrect: (distance, city) => `Benar. Pin Anda berjarak ${distance} dari ${city}.`,
		pinNotCorrect: (distance, city) => `Salah. Pin Anda berjarak ${distance} dari ${city}.`,
		km: (km) => `${num(km)} km`,
		shown: (city) => `Peta menampilkan posisi ${city}.`,
		cityAndPlace: (city, place) => `${city}, ${place}`,
		youChose: (names) => `Anda memilih ${list(names)}.`,
		askedForAnswer: 'Anda meminta jawabannya.',
		pinTooFar: 'Pin Anda terlalu jauh.'
	},

	flags: {
		about:
			'Permainan ini memiliki 2 mode. Anda menyebutkan negara pemilik bendera, atau Anda memilih bendera suatu negara dari 4 bendera. Pilihan lainnya berasal dari tetangga negara itu, jadi beberapa pilihan terlihat mirip. Jika jawaban Anda salah, bendera itu ditanyakan lagi di Ulangan.',
		modes: {
			flag: 'Sebutkan negaranya',
			country: 'Pilih benderanya'
		},
		modeDetails: {
			flag: 'Permainan ini menampilkan satu bendera. Pilih negaranya.',
			country: 'Satu negara disorot. Pilih benderanya.'
		},
		whoseFlag: 'Milik siapa bendera ini?',
		whichFlag: (place) => `Yang mana bendera ${place}?`,
		flagToName: 'Bendera yang ditanyakan',
		flagNumber: (n) => `Bendera ${num(n)}`,
		flagOf: (place) => `Bendera ${place}`,
		correct: (place) => `Benar. Itu bendera ${place}.`,
		notCorrectName: (name) => `${name} salah. Coba lagi.`,
		notCorrectFlag: (place) => `Salah. Itu bendera ${place}. Coba lagi.`
	},

	jigsaw: {
		about:
			'Papan menampilkan satu benua tanpa negara di posisinya. Permainan ini memberi Anda negara satu per satu, masing-masing dalam ukuran sebenarnya. Seret setiap negara ke posisinya. Permainan ini tidak memakai negara yang terlalu kecil untuk diseret.',
		aboutLand: (land, many) =>
			`Papan menampilkan ${land} tanpa ${many} di posisinya. Permainan ini memberi Anda ${many} satu per satu, masing-masing dalam ukuran sebenarnya di peta. Seret masing-masing ke posisinya.`,
		levels: {
			easy: 'Mudah',
			hard: 'Sulit'
		},
		levelDetails: {
			easy: 'Papan menampilkan perbatasan.',
			hard: 'Papan adalah satu bentuk tanpa perbatasan.'
		},
		piece: (n, total, where) => `Keping ${num(n)} dari ${num(total)} · ${where}`,
		whereGoes: (name) => `Di mana posisi ${name}?`,
		whereGo: (name) => `Di mana posisi ${name}?`,
		how: 'Seret keping ke posisinya di papan. Dengan papan ketik, tekan tombol panah untuk memindahkan keping dan Enter untuk melepaskannya.',
		putForMe: 'Taruh keping di posisinya',
		board: 'Papan puzzle',
		loosePiece: (name) =>
			`${name}, keping yang belum ada di posisinya. Seret keping ini ke posisinya. Dengan papan ketik, tekan tombol panah untuk memindahkannya dan Enter untuk melepaskannya.`,
		loading: 'Situs ini sedang menyiapkan papan.',
		failed: 'Papan gagal dimuat. Muat ulang halaman ini.',
		correct: (name) => `Benar. ${name} ada di posisinya.`,
		notCorrect: 'Salah. Coba lagi.',
		notCorrectOutlined: 'Salah. Garis tepi menunjukkan posisi yang benar.',
		positionOf: (name) => `Ini posisi ${name}.`,
		putForYou: 'Permainan menaruh keping ini di posisinya.',
		notFirstTry: 'Salah pada percobaan pertama.',
		towards: {
			north: 'Posisi yang benar ada di sebelah utara keping.',
			'north-east': 'Posisi yang benar ada di sebelah timur laut keping.',
			east: 'Posisi yang benar ada di sebelah timur keping.',
			'south-east': 'Posisi yang benar ada di sebelah tenggara keping.',
			south: 'Posisi yang benar ada di sebelah selatan keping.',
			'south-west': 'Posisi yang benar ada di sebelah barat daya keping.',
			west: 'Posisi yang benar ada di sebelah barat keping.',
			'north-west': 'Posisi yang benar ada di sebelah barat laut keping.'
		}
	},

	map: {
		zoomIn: 'Perbesar',
		zoomOut: 'Perkecil',
		reset: 'Atur ulang',
		loading: 'Situs ini sedang menggambar peta.',
		failed: 'Peta gagal dimuat. Muat ulang halaman ini.',
		noData: 'Tidak ada data',
		nameAndFigure: (name, figure) => `${name} · ${figure}`,
		nameAndFigureHeard: (name, figure) => `${name}, ${figure}`,
		// Indonesian has no article: the noun alone.
		aUnit: (one) => upper(one),
		aFeature: 'Kenampakan alam',
		outlineToName: (one) => `Garis tepi ${one} yang ditanyakan`,
		outlineLoading: 'Situs ini sedang menggambar garis tepi.',
		outlineFailed: 'Garis tepi gagal dimuat. Muat ulang halaman ini.'
	},

	guessBox: {
		typeCountry: 'Ketik nama negara',
		typeUnit: (one) => `Ketik nama ${one}`,
		yourGuess: 'Tebakan Anda',
		yourAnswer: 'Jawaban Anda',
		guessLabel: (one) => `Tebakan Anda: nama ${one}`,
		matches: 'Nama yang cocok',
		noMatch: 'Tidak ada nama yang cocok.',
		matchCount: (count) =>
			count === 0
				? 'Tidak ada nama yang cocok.'
				: plural(count, { other: `Ada ${num(count)} nama yang cocok.` })
	},

	spoken: {
		seconds: (s) => `${num(s)} detik`,
		minutes: (min) => `${num(min)} menit`,
		minutesSeconds: (min, s) => `${num(min)} menit ${num(s)} detik`,
		timeLeft: (time) => `Sisa waktu ${time}`,
		secondsLeft: (s) => plural(s, { other: `Sisa waktu ${num(s)} detik.` }),
		outOf: (correct, total) => `${num(correct)} dari ${num(total)}`,
		firstTry: (correct, total) => `${num(correct)} dari ${num(total)} benar pada percobaan pertama`,
		roundOver: (heading, correct, total) =>
			`${heading}. ${num(correct)} dari ${num(total)} benar pada percobaan pertama.`,
		namingOver: (heading, named, total) =>
			`${heading}. Anda menyebutkan ${num(named)} dari ${num(total)}.`,
		unnamedInRegion: (region, one, n, total) =>
			`${region}: ${one} ke-${num(n)} dari ${num(total)}, dari barat ke timur`,
		unnamed: (one, n, total) =>
			`${upper(one)} ke-${num(n)} dari ${num(total)}, dari barat ke timur`,
		unnamedInRegionPulses: (region, one, n, total) =>
			`${region}: ${one} ke-${num(n)} dari ${num(total)}, dari barat ke timur. Garis tepi ${one} ini berdenyut.`,
		unnamedPulses: (one, n, total) =>
			`${upper(one)} ke-${num(n)} dari ${num(total)}, dari barat ke timur. Garis tepi ${one} ini berdenyut.`,
		highlightedInRegion: (one, region, count) =>
			`${upper(one)} yang disorot ada di kawasan ini: ${region}. ${neighbours(count)}`,
		highlighted: (one, count) => `Ini ${one} yang disorot. ${neighbours(count)}`,
		namedFeature: (name, kind) => `${name}, ${kind}`,
		highlightedFeatureInRegion: (kind, region) =>
			`${upper(kind)} yang disorot ada di kawasan ini: ${region}.`,
		highlightedFeature: (kind, n, total) =>
			`${upper(kind)} yang disorot adalah yang ke-${num(n)} dari ${num(total)}, dari barat ke timur.`,
		mapChoosePlace: (title, one) => `${title}. Pilih ${one}.`,
		mapChooseFeature: (title) => `${title}. Pilih kenampakan alam.`,
		mapChoosePosition: (title) => `${title}. Pilih posisi dengan mouse atau layar sentuh.`,
		hint: (label, value) => `Petunjuk. ${label}: ${value}.`,
		hintAndGuesses: (label, value, left) =>
			plural(left, { other: `Petunjuk. ${label}: ${value}. Sisa ${num(left)} tebakan.` }),
		letterHint: (hint) => `Petunjuk. ${hint}.`,
		guessesLeft: (left) => plural(left, { other: `Sisa ${num(left)} tebakan.` }),
		livesLeft: (left) => plural(left, { other: `Sisa ${num(left)} nyawa.` }),
		sortPieceOut: (name) => `${name}, belum ada di posisi`,
		sortPieceAt: (name, position) => `${name}, posisi ke-${num(position)}`,
		boardToday: (count) => `Papan peringkat hari ini: ${players(count)}.`,
		boardStreaks: (count) => `Papan peringkat runtunan: ${players(count)}.`,
		boardWeek: (game, count) => `${game}, minggu ini: ${players(count)}.`,
		boardAllTime: (game, count) => `${game}, sepanjang waktu: ${players(count)}.`,
		rowStreak: (rank, name, streak) =>
			`Peringkat ${num(rank)}: ${name}. Runtunan: ${days(streak)}.`,
		rowStreakMine: (rank, name, streak) =>
			`Peringkat ${num(rank)}: ${name} (Anda). Runtunan: ${days(streak)}.`,
		rowScore: (rank, name, correct, total) =>
			`Peringkat ${num(rank)}: ${name}. Skor: ${num(correct)} dari ${num(total)}.`,
		rowScoreMine: (rank, name, correct, total) =>
			`Peringkat ${num(rank)}: ${name} (Anda). Skor: ${num(correct)} dari ${num(total)}.`,
		rowTimed: (rank, name, correct, total, time) =>
			`Peringkat ${num(rank)}: ${name}. Skor: ${num(correct)} dari ${num(total)}. Waktu: ${time}.`,
		rowTimedMine: (rank, name, correct, total, time) =>
			`Peringkat ${num(rank)}: ${name} (Anda). Skor: ${num(correct)} dari ${num(total)}. Waktu: ${time}.`
	}
};
