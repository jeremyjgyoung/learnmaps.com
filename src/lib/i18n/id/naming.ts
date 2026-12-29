import { num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

/** A noun with a capital letter, to start a sentence. */
const upper = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
/** The first letter only, so that "Anda" and names keep their capital. */
const small = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

const startsWith = (first: string, letters: number, words: number) =>
	words > 1
		? `Namanya dimulai dengan ${first}. Namanya terdiri atas ${num(letters)} huruf dalam ${num(words)} kata.`
		: `Namanya dimulai dengan ${first}. Namanya terdiri atas ${num(letters)} huruf.`;

export const naming: Messages['naming'] = {
	kicker: (game, choices) => `${game} · ${choices.join(', ')}`,
	kickerResults: (game, choices) => `${game} · ${choices.join(', ')} · selesai`,
	summary: (where, choices) => [where, ...choices.map(small)].join(' · '),
	changeGame: 'Ubah permainan',
	clock: (minutes, seconds) => `${num(minutes)}:${num(seconds, { minimumIntegerDigits: 2 })}`,

	setup: {
		about:
			'Ketik nama setiap tempat sampai peta penuh. Pilih tempat di peta, lalu ketik namanya. Pilihan di bawah mengubah urutan tempat, apa yang Anda ketik, dan apa yang mengakhiri babak.',
		start: (n) => plural(n, { other: `Mulai: ${num(n)} tempat` }),
		noPlaces: 'Pilihan ini tidak memiliki tempat',

		order: 'Urutan tempat',
		orders: {
			pick: {
				name: 'Pilih sendiri',
				detail: 'Pilih tempat di peta, lalu ketik namanya.'
			},
			any: {
				name: 'Urutan bebas',
				detail:
					'Ketik nama dalam urutan apa saja. Peta mewarnai setiap tempat ketika Anda mengetik namanya.'
			},
			next: {
				name: 'Satu per satu',
				detail: 'Peta menyorot satu tempat, lalu tempat berikutnya.'
			},
			chain: {
				name: 'Tetangga',
				detail:
					'Anda hanya dapat memilih tetangga dari tempat yang sudah selesai. Pulau-pulau ada di urutan terakhir.'
			},
			flag: {
				name: 'Menurut bendera',
				detail:
					'Permainan ini menampilkan satu bendera. Ketika Anda menyebutkan tempatnya, peta mewarnai tempat itu.'
			}
		},

		what: 'Apa yang diketik',
		whats: {
			country: { name: 'Nama', detail: 'Ketik nama setiap tempat.' },
			capital: { name: 'Ibu kota', detail: 'Ketik ibu kota setiap tempat.' }
		},

		which: 'Berapa banyak',
		all: 'Semuanya',
		allDetail: (n) => plural(n, { other: `${num(n)} tempat` }),
		missed: 'Terlewat di babak terakhir',
		missedDetail: (n) =>
			plural(n, {
				other: `${num(n)} tempat di sini yang tidak Anda sebutkan pada percobaan pertama di babak terakhir.`
			}),
		missedNone: 'Tidak ada tempat yang terlewat di sini.',

		typing: 'Cara mengetik',
		typings: {
			list: {
				name: 'Dengan daftar',
				detail: 'Pilih dari daftar nama yang cocok dengan huruf yang Anda ketik.'
			},
			free: {
				name: 'Tanpa daftar',
				detail:
					'Tidak ada daftar. Permainan ini menerima nama yang panjang dengan 1 atau 2 huruf yang salah.'
			}
		},

		ends: 'Apa yang mengakhiri babak',
		endings: {
			none: {
				name: 'Tanpa batas',
				detail: 'Main sampai peta penuh, atau sampai Anda berhenti dari babak ini.'
			},
			clock: {
				name: 'Dengan batas waktu',
				detail: (time, n) =>
					plural(n, { other: `Anda memiliki waktu ${time} untuk ${num(n)} tempat ini.` })
			},
			lives: {
				name: (n) => plural(n, { other: `${num(n)} nyawa` }),
				detail: (n) => plural(n, { other: `Babak berakhir setelah ${num(n)} nama yang salah.` }),
				notWithAnyOrder: (order) => `Tidak tersedia dengan “${order}”.`
			}
		}
	},

	play: {
		quit: 'Berhenti',

		everyCountry: 'Sebutkan setiap negara',
		everyPlace: 'Sebutkan setiap tempat',
		everyCapital: 'Sebutkan setiap ibu kota',
		choosePlace: 'Pilih tempat, lalu ketik namanya.',
		whichCountry: 'Negara apa ini?',
		whichPlace: 'Tempat apa ini?',
		capitalOf: (place) => `Apa ibu kota ${place}?`,
		flagCountry: 'Negara mana yang memiliki bendera ini?',
		flagPlace: 'Tempat mana yang memiliki bendera ini?',
		flagCapital: 'Apa ibu kota tempat dengan bendera ini?',
		flagAlt: 'Bendera yang ditanyakan',

		anyOrder:
			'Ketik nama dalam urutan apa saja. Peta mewarnai setiap tempat ketika Anda mengetik namanya.',
		neighboursOpen: (n) =>
			plural(n, {
				other: `Anda dapat memilih ${num(n)} tempat. Semuanya bertetangga dengan tempat yang sudah selesai.`
			}),
		placesRemain: (n) =>
			n === 1
				? `Tersisa ${num(n)} tempat.`
				: `Tersisa ${num(n)} tempat. Mulai dengan tempat mana saja.`,

		typeCountry: 'Ketik negara',
		typePlace: 'Ketik tempat',
		typeCapital: 'Ketik ibu kota',

		correct: (name) => `Benar. Itu ${name}.`,
		correctCapital: (capital, place) => `Benar. ${capital} adalah ibu kota ${place}.`,
		notCorrect: (given) => `Salah. Jawabannya bukan ${given}. Coba lagi.`,
		notCorrectTyped: (typed) => `Salah. Jawabannya bukan “${typed}”. Coba lagi.`,
		answerIs: (name) => `Itu ${name}.`,
		capitalIs: (capital, place) => `Ibu kota ${place} adalah ${capital}.`,
		alreadyDone: (name) => `${name} sudah selesai.`,
		capitalAlreadyDone: (capital, place) => `${capital}, ibu kota ${place}, sudah selesai.`,
		notInRound: (typed) => `“${typed}” bukan nama di babak ini.`,

		firstLetter: 'Tampilkan huruf pertama',
		showAnswer: 'Tampilkan jawaban',

		named: (n, total) => `${num(n)} dari ${num(total)} disebutkan`,
		shown: (n) => `${num(n)} ditampilkan`,
		timeLeft: (time) => `Sisa waktu ${time}`,
		livesLeft: (n) => plural(n, { other: `Sisa ${num(n)} nyawa` })
	},

	hints: {
		shown: startsWith,
		heard: (first, letters, words) => `Petunjuk. ${startsWith(first, letters, words)}`
	},

	map: {
		capitals: 'Ibu kota',
		places: 'Tempat',
		shown: 'Ditampilkan',
		withHelp: 'Dengan bantuan',
		named: 'Disebutkan',
		chosen: 'Dipilih'
	},

	results: {
		titles: {
			perfect: 'Babak sempurna',
			complete: 'Peta selesai',
			quit: 'Babak dihentikan',
			time: 'Waktu habis',
			lives: 'Nyawa habis'
		},
		heard: {
			perfect: (named, total) =>
				`Babak sempurna. Anda menyebutkan ${num(named)} dari ${num(total)}.`,
			complete: (named, total) =>
				`Peta selesai. Anda menyebutkan ${num(named)} dari ${num(total)}.`,
			quit: (named, total) =>
				`Babak dihentikan. Anda menyebutkan ${num(named)} dari ${num(total)}.`,
			time: (named, total) => `Waktu habis. Anda menyebutkan ${num(named)} dari ${num(total)}.`,
			lives: (named, total) => `Nyawa habis. Anda menyebutkan ${num(named)} dari ${num(total)}.`
		},
		ring: 'disebutkan',
		firstTry: 'Pada percobaan pertama',
		outOf: (n, total) => `${num(n)} dari ${num(total)}`,
		time: 'Waktu',
		notNamed: (n) => `Tidak disebutkan: ${num(n)}`,
		outlined: (n) =>
			plural(n, {
				other:
					'Peta menampilkan garis tepinya. Arahkan penunjuk ke garis tepi untuk melihat namanya.'
			}),
		helped: (n) => `Dengan petunjuk, setelah nama yang salah, atau ditampilkan: ${num(n)}`,
		capitalAndPlace: (capital, place) => `${capital}, ${place}`,
		playMissed: (n) => `Mainkan ${num(n)} yang terlewat`,
		playAgain: 'Main lagi'
	},

	landAndWater: {
		about:
			'Cari kenampakan alam di peta dari namanya, atau sebutkan kenampakan alam yang disorot. Anda juga dapat mengetik nama setiap kenampakan alam. Peta juga menampilkan yang lain dari jenis yang sama, jadi Anda memilih sungai yang benar dari sungai-sungai di dekatnya.',
		startFeatures: (n) => plural(n, { other: `Mulai: ${num(n)} kenampakan alam` }),
		startQuestions: (n) => plural(n, { other: `Mulai: ${num(n)} pertanyaan` }),

		where: 'Di mana',
		everywhere: 'Di mana saja',
		what: 'Apa',
		everything: 'Semuanya',
		features: (n) => plural(n, { other: `${num(n)} kenampakan alam` }),
		noFeatures: 'Tidak ada kenampakan alam di sini',
		howMany: 'Berapa pertanyaan',

		mode: 'Cara menjawab',
		modes: {
			find: {
				name: 'Cari',
				detail:
					'Permainan ini menyebutkan nama satu kenampakan alam. Pilih kenampakan alam itu di peta.'
			},
			name: {
				name: 'Sebutkan',
				detail: 'Peta menyorot satu kenampakan alam. Pilih namanya.'
			},
			all: {
				name: 'Sebutkan semuanya',
				detail:
					'Pilih kenampakan alam, lalu ketik namanya. Lanjutkan sampai setiap kenampakan alam memiliki namanya.'
			}
		},

		question: (n, total, choices) =>
			`Pertanyaan ${num(n)} dari ${num(total)} · ${choices.join(', ')}`,
		findHeading: (name) => `Di mana ${name}?`,
		findLead: (kind) =>
			`Pilih di peta. Dengan papan ketik, tekan Tab untuk berpindah dan Enter untuk memilih. Kenampakan alam ini adalah ${kind}.`,
		nameHeading: (kind) => `${upper(kind)} mana yang disorot?`,
		whichKind: (kind) => `${upper(kind)} apa ini?`,
		chooseFeature: 'Pilih kenampakan alam, lalu ketik namanya.',
		featuresRemain: (n) =>
			n === 1
				? `Tersisa ${num(n)} kenampakan alam.`
				: `Tersisa ${num(n)} kenampakan alam. Mulai dengan yang mana saja.`,
		typeName: 'Ketik namanya',

		findNotCorrect: (chosen) => `Salah. Itu ${chosen}. Coba lagi.`,
		findShown: (chosen, target) => `Salah. Itu ${chosen}. Peta sekarang menyorot ${target}.`,

		highlighted: (n) => plural(n, { other: 'Peta menyorotnya.' }),
		highlightedAndNamed: (n) => plural(n, { other: 'Peta menyorotnya dan menampilkan namanya.' }),

		preparing: 'Situs ini sedang menyiapkan permainan hari ini.'
	}
};
