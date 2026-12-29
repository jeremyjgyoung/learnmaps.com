import { list, num } from '../format.ts';
import type { Messages } from '../index.ts';

const outOf = (right: number, total: number) => `${num(right)} dari ${num(total)}`;

const firstTry = (right: number, total: number) =>
	`${outOf(right, total)} benar pada percobaan pertama`;

const streakIs = (days: number) => `Runtunan Anda ${num(days)} hari.`;

const games = (n: number) => `${num(n)} permainan`;

const countries = (n: number) => `${num(n)} negara`;

const counted = {
	place: (n: number) => `${num(n)} tempat`,
	capital: (n: number) => `${num(n)} ibu kota`,
	flag: (n: number) => `${num(n)} bendera`
};

type Due = readonly { skill: keyof typeof counted; n: number }[];

const dueList = (due: Due) => list(due.map((d) => counted[d.skill](d.n)));

const withOutline = (feedback: string, outline: boolean) =>
	outline ? `${feedback} Cari garis tepi yang berdenyut.` : feedback;

const capitalLetter = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

// A game's name stands in quotes inside a sentence: some names are questions or
// instructions ("Peta apa ini?", "Sebutkan semuanya").
export const round: Messages['round'] = {
	settingUp: 'Menyiapkan babak Anda…',

	score: {
		firstTry,
		ring: (value, total) => `${num(value)}/${num(total)}`,
		ringCaption: 'sekali coba',
		ringLabel: (value, total, caption) => `${outOf(value, total)} ${caption}`
	},

	play: {
		seeResults: 'Lihat hasilnya',
		next: 'Berikutnya',
		progress: (answered, total, right) =>
			`${outOf(answered, total)} pertanyaan dijawab. ${firstTry(right, answered)}.`
	},

	results: {
		complete: 'Babak selesai',
		perfect: 'Babak sempurna',
		accuracy: 'Akurasi',
		percent: (share) => num(share, { style: 'percent', maximumFractionDigits: 0 }),
		time: 'Waktu',
		missed: 'Lihat lagi yang ini',
		chose: (names) => `Anda memilih ${list(names)}.`,
		askedForAnswer: 'Anda meminta jawabannya.',
		notFirstTry: 'Salah pada percobaan pertama.',
		replayMissed: (n) => `Main lagi hanya dengan ${num(n)} yang salah`,
		again: 'Main lagi'
	},

	setup: {
		games: 'Permainan',
		change: 'Ubah babak',
		kept: 'Situs ini menyimpan pilihan Anda.',
		where: 'Di mana',
		everywhere: 'Di mana saja',
		places: counted.place,
		whichPlaces: 'Tempat mana',
		countriesOnly: 'Hanya negara',
		countriesOnlyDetail: 'Anggota PBB, pengamat PBB, Taiwan, dan Kosovo',
		withTerritories: 'Dengan teritori',
		addsSuchAs: (n, examples) => `Menambahkan ${num(n)} teritori, misalnya ${list(examples)}.`,
		adds: (n, names) => `Menambahkan ${num(n)} teritori: ${list(names)}.`,
		noTerritories: 'Tidak ada teritori di sini.',
		length: (n) => num(n),
		all: 'Semua',
		detail: (detail) => `: ${detail}`
	},

	after: {
		playLeaderboardRound: 'Mainkan babak papan peringkat',
		countsForLeaderboard: 'Skor Anda dihitung untuk papan peringkat.',
		leaderboardRound: 'Babak papan peringkat',
		score: (right, total, time) => `${outOf(right, total)} dalam ${time}.`,
		sendToFriend: 'Kirim tautannya kepada teman. Teman Anda mendapat pertanyaan yang sama.',
		challengeFriend: 'Tantang teman',
		anotherLeaderboardRound: 'Mainkan babak papan peringkat lain',
		challenge: 'Tantangan',
		friendScore: (name, right, total, time) =>
			`${name || 'Teman Anda'} mendapat skor ${outOf(right, total)} dalam ${time}.`,
		yourScore: (right, total, time) => `Anda mendapat skor ${outOf(right, total)} dalam ${time}.`,
		youWin: 'Anda menang.',
		theyWin: 'Kali ini teman Anda menang.',
		tie: 'Seri.',
		sendScoreBack: 'Kirim skor Anda kepada teman Anda',
		shareWords: (right, total, game) =>
			`Skor saya dalam “${game}” di Learn Maps adalah ${outOf(right, total)}. Bisakah Anda mendapat skor yang lebih baik?`,
		todayKept: 'Skor Anda untuk hari ini ada di papan peringkat.',
		bestThisWeek: 'Ini skor terbaik Anda minggu ini.',
		seeLeaderboard: 'Lihat papan peringkat',
		firstTryCounts: 'Hanya percobaan pertama Anda hari ini yang dihitung.',
		notBest:
			'Ini bukan skor terbaik Anda minggu ini. Skor Anda sebelumnya tetap ada di papan peringkat.',
		notSent: 'Situs ini tidak dapat mengirim skor ini ke papan peringkat.',
		signIn: 'Masuk untuk menaruh skor Anda di papan peringkat'
	},

	daily: {
		kicker: (day) => `Permainan hari ini · hari ke-${num(day)}`,
		streak: streakIs,
		tomorrow: (game) => `Permainan besok adalah “${game}”.`,
		share: 'Bagikan',
		linkCopied: 'Tautan disalin. Tempelkan di tempat yang Anda inginkan.',
		resultCopied: 'Hasilnya disalin.',
		notCopied: 'Peramban ini tidak dapat menyalin hasilnya.',
		done: (right, total, days) => `Selesai. ${firstTry(right, total)}. ${streakIs(days)}`,
		continueStreak: (about, days) => `${about} Lanjutkan runtunan ${num(days)} hari Anda.`,
		result: (o) =>
			[
				`Learn Maps · hari ke-${num(o.day)} · ${o.game}`,
				`${o.squares} ${firstTry(o.right, o.total)}`,
				`Runtunan: ${num(o.streak)} hari`
			].join('\n'),
		today: 'Hari ini',
		todayDone: 'Hari ini · selesai'
	},

	share: {
		button: 'Bagikan',
		copied: 'Tautan disalin.',
		notCopied: 'Peramban ini tidak dapat menyalin tautan.',

		cards: {
			site: {
				kicker: (n) => `Atlas · pelajaran · ${games(n)}`,
				title: 'Pelajari dunia di peta',
				line: 'Lihat setiap negara, bendera, ibu kota, dan angkanya. Lalu uji diri Anda.'
			},
			play: {
				kicker: (n) => `Bermain · ${games(n)}`,
				title: 'Pilih permainan',
				line: 'Bendera, ibu kota, perbatasan, bentuk, dan permainan baru setiap hari.'
			},
			pages: {
				learn: {
					kicker: 'Belajar',
					title: 'Pelajari negara-negara',
					line: 'Pelajari benua satu per satu, dan negara satu per satu.'
				},
				review: {
					kicker: 'Bermain',
					title: 'Ulangan',
					line: 'Ulangan menanyakan lagi yang salah, sampai Anda menguasainya.'
				},
				leaderboard: {
					kicker: 'Bermain',
					title: 'Papan peringkat',
					line: 'Permainan hari ini, runtunan terpanjang, dan babak terbaik setiap permainan.'
				},
				compare: {
					kicker: 'Atlas',
					title: 'Dua angka',
					line: 'Setiap negara adalah satu titik. Dua angka menentukan posisinya.'
				},
				trueSize: {
					kicker: 'Atlas',
					title: 'Ukuran sebenarnya',
					line: 'Seret negara ke utara atau selatan. Lihat seberapa besar peta meregangkannya.'
				},
				projections: {
					kicker: 'Atlas',
					title: 'Proyeksi',
					line: 'Empat cara menggambar dunia yang sama, dan apa yang diregangkannya.'
				},
				sources: {
					kicker: 'Learn Maps',
					title: 'Sumber dan lisensi',
					line: 'Sumber peta dan angka-angkanya.'
				},
				privacy: {
					kicker: 'Learn Maps',
					title: 'Privasi',
					line: 'Apa yang disimpan situs ini, dan cara Anda menghapusnya.'
				},
				terms: {
					kicker: 'Learn Maps',
					title: 'Ketentuan',
					line: 'Ketentuan untuk memakai situs ini, dengan kata-kata sederhana.'
				}
			},
			atlasKicker: (group) => `Atlas · ${group}`,
			learnKicker: (n) => `Belajar · ${countries(n)}`,
			learnLine: 'Lihat negara-negaranya satu per satu. Lalu uji diri Anda.',
			quizKicker: (quiz, n) => `${quiz} · ${countries(n)}`,
			quizLine: 'Cari setiap negara di peta, atau sebutkan negara yang disorot.',
			gameKicker: (group) => `Bermain · ${group}`,
			landLearnKicker: (count, many) => `Belajar · ${num(count)} ${many}`,
			landLearnTitle: (many, the) => `${capitalLetter(many)} ${the}`,
			landLearnLine: (many) => `Lihat ${many} satu per satu.`,
			landLine: (tagline) => `${tagline}.`,
			countryKicker: (continent) => `${continent} · negara`,
			territoryKicker: (continent) => `${continent} · teritori`,
			placeLine: (capital) =>
				capital
					? `Ibu kota: ${capital}. Bendera, tetangga, dan angkanya ada di peta.`
					: 'Bendera, tetangga, dan angkanya ada di peta.',
			scoreKicker: (game) => `${game || 'Learn Maps'} · tantangan`,
			scoreTitle: (right, total) => `Bisa kalahkan ${outOf(right, total)}?`,
			scoreTitleAt: (right, total, game) =>
				`Bisakah Anda mendapat skor lebih baik daripada ${outOf(right, total)} ${game ? `dalam “${game}”` : 'di Learn Maps'}?`,
			scoreLine: (name, right, total, time) =>
				`${name || 'Seorang teman'} mendapat ${outOf(right, total)} dalam ${time}. Jawab pertanyaan yang sama.`,
			scoreLinePlay: (name, right, total, time) =>
				`${name || 'Seorang teman'} mendapat skor ${outOf(right, total)} dalam ${time}. Mainkan babak yang sama.`
		}
	},

	review: {
		title: 'Ulangan',
		count: counted,
		link: (due) => `${dueList(due)} untuk dilihat lagi`,
		dueToday: (due) => `${dueList(due)} untuk dilihat lagi hari ini`,
		nothingDue: 'Tidak ada yang perlu dilihat lagi hari ini',
		loading: 'Mencari apa yang ditanyakan lagi hari ini…',
		how: (gaps) =>
			'Pertanyaan yang tidak Anda jawab dengan benar pada percobaan pertama dalam permainan ditanyakan lagi di Ulangan pada hari berikutnya. ' +
			`Setiap kali Anda menjawabnya dengan benar pada percobaan pertama, pertanyaan itu ditanyakan lagi nanti: setelah ${list(gaps.map((g) => num(g)))} hari. ` +
			'Setelah itu, Anda menguasainya.',
		start: (skill, n, total) =>
			n < total ? `Mulai: ${num(n)} dari ${counted[skill](total)}` : `Mulai: ${counted[skill](n)}`,
		playGame: 'Mainkan permainan',
		later: 'Ditanyakan lagi nanti',
		tomorrow: (n) => `${num(n)} pertanyaan besok`,
		thisWeek: (n) => `${num(n)} pertanyaan nanti minggu ini`,
		afterThisWeek: (n) => `${num(n)} pertanyaan setelah minggu ini`,
		doneKicker: 'Ulangan · selesai',
		backToPlay: 'Kembali ke Bermain',
		progress: (n, total) => `Ulangan · ${outOf(n, total)}`,
		quit: 'Berhenti',
		find: (name) => `Cari ${name}`,
		findHow: (one) =>
			`Pilih ${one} di peta. Dengan papan ketik, tekan Tab untuk berpindah dan Enter untuk memilih.`,
		capitalOf: (name) => `Apa ibu kota ${name}?`,
		whoseFlag: 'Milik siapa bendera ini?',
		flagAlt: 'Bendera yang ditanyakan',
		whichHighlighted: (one) => `${capitalLetter(one)} mana yang disorot?`,

		feedback: {
			capital: (city, name) => `Benar. ${city} adalah ibu kota ${name}.`,
			flag: (name) => `Benar. Itu bendera ${name}.`,
			placeWithCapital: (name, capital) => `Benar. Itu ${name}. Ibu kota: ${capital}.`,
			place: (name) => `Benar. Itu ${name}.`,
			notThat: (name) => `${name} salah. Coba lagi.`,
			close: (chosen, target, outline) =>
				withOutline(`Hampir. Itu ${chosen}. ${target} adalah tetangganya.`, outline),
			notCorrect: (chosen, outline) => withOutline(`Salah. Itu ${chosen}.`, outline)
		}
	},

	playPage: {
		title: 'Bermain',
		games,
		leaderboard: 'Papan peringkat',
		heading: 'Pilih permainan',
		again: 'Main lagi',
		land: (count, many, n) => `${num(count)} ${many} · ${games(n)}`
	},

	motion: {
		label: 'Gerakan',
		levels: { smooth: 'Halus', slow: 'Sangat lambat', off: 'Mati' }
	},

	picker: {
		world: 'Dunia',
		seen: (seen, total) => `${outOf(seen, total)} dilihat`,
		topSeen: (top, seen, total) => `${num(top)} teratas · ${outOf(seen, total)} dilihat`
	},

	related: {
		heading: 'Coba dalam permainan'
	}
};
