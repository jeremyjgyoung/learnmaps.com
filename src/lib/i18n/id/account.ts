import { num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

/** The first letter only: a name of an animal or an instruction, inside a sentence. */
const small = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

export const account: Messages['account'] = {
	common: {
		profile: 'Profil Anda',
		signIn: 'Masuk',
		signOut: 'Keluar',
		leaderboard: 'Papan peringkat',
		notNow: 'Tidak sekarang',
		number: (n) => num(n)
	},

	button: {
		label: (name) => `Profil Anda: ${name}`
	},

	page: {
		kicker: 'Akun',
		offTitle: 'Akun belum tersedia',
		offText:
			'Akun belum disiapkan di situs ini. Situs ini menyimpan kemajuan Anda di peramban ini, seperti sebelumnya.',
		backToMap: 'Kembali ke peta',
		checking: 'Situs ini sedang memeriksa siapa yang masuk…',
		noConnection: 'Tidak ada koneksi',
		unreachable:
			'Situs ini tidak dapat terhubung ke akun Anda. Kemajuan Anda aman di peramban ini.',
		tryAgain: 'Coba lagi',
		signedInAs: (email) => `Masuk sebagai ${email}`,
		saveFailed:
			'Situs ini tidak dapat menyimpan kemajuan Anda kali ini. Situs ini mencoba lagi secara otomatis.',
		savedAt: (time) => `Situs ini menyimpan kemajuan Anda ke akun Anda pada pukul ${time}.`,
		saving: 'Situs ini sedang menyimpan kemajuan Anda ke akun Anda…',
		onBoard: 'Di papan peringkat',
		onBoardYes: 'Papan peringkat menampilkan nama, gambar, dan skor Anda.',
		onBoardNo: 'Nonaktif. Orang lain tidak melihat nama atau skor Anda.',
		save: 'Simpan',
		saved: 'Disimpan.',
		seeLeaderboard: 'Lihat papan peringkat',
		deleteTitle: 'Hapus akun Anda',
		deleteText:
			'Ini menghapus data masuk Anda, profil Anda, semua skor Anda, dan salinan kemajuan Anda di akun Anda. Anda tidak dapat membatalkannya. Kemajuan di peramban ini tetap ada di peramban ini.',
		deleteAsk: 'Apakah Anda ingin menghapus semuanya secara permanen?',
		deleteYes: 'Ya, hapus',
		deleteNo: 'Jangan hapus',
		deleteButton: 'Hapus akun…',
		free: 'Gratis · opsional',
		saveTitle: 'Simpan kemajuan Anda',
		saveText:
			'Masuk untuk menyimpan apa yang sudah Anda pelajari di semua perangkat Anda. Jika mau, Anda juga dapat menampilkan skor Anda di papan peringkat. Tidak ada bagian situs ini yang memerlukan akun.',
		places: 'Tempat',
		inReview: 'Di Ulangan',
		streak: 'Runtunan',
		holds:
			'Ini kemajuan di peramban ini sekarang. Ketika Anda masuk, kemajuan ini disimpan ke akun Anda.',
		signInFailed: 'Proses masuk tidak selesai. Coba lagi.',
		withGoogle: 'Lanjutkan dengan Google',
		keeps:
			'Ketika Anda masuk, situs ini menyimpan nama Google Anda, alamat email Anda, gambar Anda, dan kemajuan Anda.',
		whatIsKept: 'Apa yang disimpan situs ini dan cara menghapusnya',
		terms: 'Ketentuan'
	},

	profile: {
		nameLabel: 'Nama di papan peringkat',
		nameNote: 'Pakai nama depan atau nama panggilan. Orang lain melihatnya.',
		name: {
			short: (n) => `Pakai paling sedikit ${num(n)} karakter.`,
			long: (n) => `Pakai paling banyak ${num(n)} karakter.`,
			letters: 'Pakai hanya huruf, angka, dan spasi.',
			empty: 'Pakai paling sedikit 1 huruf atau 1 angka.',
			rude: 'Pilih nama lain.'
		},
		picture: 'Gambar',
		animal: 'Hewan',
		photo: 'Foto',
		fromGoogle: 'Dari Google',
		learntMeans:
			'Suatu tempat sudah dipelajari jika jawaban benar Anda untuk tempat itu sama banyak dengan jawaban Anda yang salah, atau lebih banyak.'
	},

	join: {
		kicker: 'Sudah masuk · kemajuan Anda disimpan',
		title: 'Ikut papan peringkat?',
		text: 'Jika Anda ikut, papan peringkat menampilkan skor Anda di permainan hari ini, runtunan Anda, dan babak papan peringkat terbaik Anda. Papan peringkat menampilkannya dengan nama ini dan gambar ini. Papan peringkat tidak menampilkan hal lain tentang Anda.',
		yes: 'Ikut papan peringkat',
		change: { before: 'Anda dapat mengubahnya kapan saja di ', link: 'Profil Anda', after: '.' }
	},

	animals: {
		yours: (n, total) => `Hewan Anda · ${num(n)} dari ${num(total)}`,
		locked: (n) => `Terkunci · ${num(n)} untuk dibuka`,
		titled: (animal, home) => `${animal}, ${home}`,
		from: (animal, home) => `${animal}, dari ${home}`,
		lockedLabel: (animal) => `${animal}, terkunci`,
		heading: (animal, home) => `${animal} · ${home}.`,
		how: {
			start: 'Terbuka sejak awal',
			learn: (home) => `Pelajari ${home}`,
			play: {
				places: 'Selesaikan permainan tentang letak tempat',
				looks: 'Selesaikan permainan tentang bentuk atau bendera',
				capitals: 'Selesaikan permainan tentang ibu kota',
				figures: 'Selesaikan permainan tentang angka',
				lands: 'Selesaikan permainan tentang bagian-bagian satu negara'
			},
			daily: 'Mainkan permainan hari ini',
			streak: (n) => `Mainkan permainan hari ini ${num(n)} hari berturut-turut`,
			perfect: (n) =>
				`Jawab semuanya dengan benar pada percobaan pertama di babak dengan ${num(n)} pertanyaan atau lebih`,
			review: 'Selesaikan babak Ulangan',
			night: 'Selesaikan babak pada malam hari',
			december: 'Selesaikan babak pada bulan Desember',
			known: (n) => `Pelajari ${num(n)} tempat`
		},
		why: {
			start: 'Hewan ini terbuka sejak awal.',
			learn: (home) => `Anda sudah mempelajari ${home}.`,
			play: {
				places: 'Anda menyelesaikan permainan tentang letak tempat.',
				looks: 'Anda menyelesaikan permainan tentang bentuk atau bendera.',
				capitals: 'Anda menyelesaikan permainan tentang ibu kota.',
				figures: 'Anda menyelesaikan permainan tentang angka.',
				lands: 'Anda menyelesaikan permainan tentang bagian-bagian satu negara.'
			},
			daily: 'Anda memainkan permainan hari ini.',
			streak: (n) => `Anda memainkan permainan hari ini ${num(n)} hari berturut-turut.`,
			perfect: 'Semua jawaban Anda di satu babak benar pada percobaan pertama.',
			review: 'Anda menyelesaikan babak Ulangan.',
			night: 'Anda menyelesaikan babak pada malam hari.',
			december: 'Anda menyelesaikan babak pada bulan Desember.',
			known: (n) => `Anda sudah mempelajari ${num(n)} tempat.`
		},
		unlocked: 'Hewan terbuka',
		unlockedMore: (n) => `Hewan terbuka · ${num(n)} lagi untuk dilihat`,
		use: (animal) => `Pakai ${small(animal)} sebagai gambar Anda`,
		next: 'Hewan berikutnya',
		continue: 'Lanjutkan',
		signInToUse: {
			before: '',
			link: 'Masuk',
			after: ' untuk memakainya sebagai gambar Anda di papan peringkat.'
		},
		seeAll: 'Lihat semua hewan Anda'
	},

	leaderboard: {
		title: 'Papan peringkat',
		kicker: 'Bermain · papan peringkat',
		shareTitle: 'Papan peringkat Learn Maps',
		share: 'Bagikan',
		off: 'Situs ini belum memiliki papan peringkat. Situs ini menyimpan skor dan runtunan Anda di peramban ini.',
		chooseGame: 'Pilih permainan',
		whichBoard: 'Papan yang mana',
		tabs: { today: 'Hari ini', streaks: 'Runtunan', game: 'Permainan' },
		dayGame: (day, game) => `Hari ke-${num(day)} · ${game}.`,
		sameRound: 'Semua pemain mendapat babak yang sama. Percobaan pertama Anda yang dihitung.',
		playToday: 'Mainkan permainan hari ini',
		streaksNote:
			'Runtunan adalah jumlah hari berturut-turut seorang pemain memainkan permainan hari ini. Papan ini hanya menampilkan runtunan yang masih berlanjut sekarang.',
		game: 'Permainan',
		whichScores: 'Skor yang mana',
		thisWeek: 'Minggu ini',
		allTime: 'Sepanjang waktu',
		playRound: 'Mainkan babak papan peringkat',
		loading: 'Papan sedang dimuat…',
		failed: 'Situs ini tidak dapat memuat papan. Periksa koneksi Anda. Lalu coba lagi.',
		empty: 'Belum ada orang di papan ini. Jadilah yang pertama.',
		rank: (n) => num(n),
		you: (name) => `${name} (Anda)`,
		score: (correct, total) => `${num(correct)}/${num(total)}`,
		days: (n) => plural(n, { other: `${num(n)} hari` }),
		players: (n) => plural(n, { other: `Ada ${num(n)} pemain di papan ini.` }),
		signInNote: {
			before: '',
			link: 'Masuk',
			after: ' untuk menyimpan kemajuan Anda dan menampilkan skor Anda di sini.'
		},
		notOn: 'Anda tidak ada di papan peringkat, jadi orang lain tidak melihat skor Anda.',
		joinIt: 'Ikut papan peringkat',
		rules:
			'Urutannya menurut jumlah jawaban benar pada percobaan pertama, lalu menurut waktu. Peramban setiap pemain mengirim skor pemain itu.'
	},

	policy: {
		contact: 'Kontak:',
		mayUpdate:
			'Kami dapat memperbarui halaman ini. Tanggal di bagian atas adalah tanggal versi terbaru.'
	},

	privacy: {
		title: 'Privasi',
		intro: (date) =>
			`Halaman ini menjelaskan apa yang dikumpulkan Learn Maps, bagaimana kami memakainya, dan cara menghapusnya. Pembaruan terakhir: ${date}.`,
		collectTitle: 'Apa yang kami kumpulkan',
		collect: {
			browser:
				'Jika Anda tidak memiliki akun, situs ini menyimpan kemajuan dan pengaturan Anda di peramban Anda, di perangkat Anda.',
			google:
				'Ketika Anda masuk dengan Google, kami menerima nama Anda, alamat email Anda, dan gambar profil Anda.',
			progress:
				'Jika Anda memiliki akun, kami juga menyimpan kemajuan belajar Anda dan skor Anda di permainan hari ini dan di babak papan peringkat. Kami menyimpannya agar Anda dapat memakainya di lebih dari satu perangkat.',
			board:
				'Jika Anda ikut papan peringkat, kami menyimpan nama dan gambar yang Anda pilih untuk papan peringkat itu.',
			technical:
				'Kami mencatat data teknis dasar dan data pemakaian, misalnya alamat IP, peramban, dan halaman yang Anda lihat.'
		},
		useTitle: 'Bagaimana kami memakainya',
		use: 'Kami memakainya untuk menjalankan akun Anda, untuk menjaga kemajuan Anda tetap sama di semua perangkat Anda, untuk menampilkan papan peringkat, dan untuk memperbaiki situs ini. Kami tidak menjual informasi pribadi Anda. Penyedia layanan yang membantu kami menjalankan situs ini memproses informasi itu untuk kami.',
		board:
			'Anda ada di papan peringkat hanya jika Anda memilih untuk ikut. Jika Anda ikut, orang lain melihat nama dan gambar yang Anda pilih, serta skor Anda.',
		challenge:
			'Ketika Anda membagikan tautan tantangan, tautan itu sendiri berisi skornya, serta nama dan hewan yang Anda pakai. Setiap orang yang memiliki tautan itu dapat membacanya.',
		cookies:
			'Situs ini memakai cookie dan penyimpanan peramban Anda, misalnya agar Anda tetap masuk dan untuk menyimpan kemajuan Anda.',
		choicesTitle: 'Pilihan Anda',
		choices: {
			before: 'Halaman ',
			link: 'Profil Anda',
			after:
				' memiliki tombol “Hapus akun”. Tombol itu menghapus akun Anda, skor Anda, dan kemajuan Anda yang disinkronkan dari basis data kami. Anda juga dapat keluar dari papan peringkat di halaman itu. Untuk menghapus data yang disimpan peramban, hapus data situs ini di peramban itu.'
		}
	},

	terms: {
		title: 'Ketentuan',
		intro: (date) =>
			`Halaman ini berisi ketentuan untuk pemakaian Learn Maps. Pembaruan terakhir: ${date}.`,
		usingTitle: 'Pemakaian situs ini',
		about:
			'Learn Maps adalah situs gratis tempat Anda mempelajari negara-negara di dunia. Situs ini memiliki pelajaran dan permainan. Akun bersifat opsional. Jika Anda memakai situs ini, Anda menyetujui ketentuan ini.',
		doNot:
			'Jangan mencoba merusak situs ini atau membebaninya secara berlebihan. Jangan mencoba mendapat akses ke akun orang lain. Jangan mencoba mengumpulkan nama dan skor orang lain dalam jumlah besar.',
		accountsTitle: 'Akun dan papan peringkat',
		yours: {
			before: 'Anda masuk dengan Google. Akun itu hanya milik Anda. Halaman ',
			link: 'Privasi',
			after: ' menjelaskan apa yang kami simpan dan cara menghapusnya.'
		},
		board:
			'Anda memilih apakah Anda ikut papan peringkat. Kirim hanya skor dari babak yang Anda mainkan sendiri. Kami dapat menyembunyikan nama atau skor, atau menghapus akun.',
		dataTitle: 'Peta dan angka',
		data: {
			before: 'Peta dan angka berasal dari sumber di halaman ',
			link: 'Sumber dan lisensi',
			after:
				'. Setiap sumber memiliki lisensinya sendiri. Situs ini dibuat untuk belajar. Isinya mungkin sudah usang atau salah. Jadi, jangan bergantung pada situs ini untuk perjalanan, untuk navigasi, atau untuk urusan resmi. Situs ini menampilkan perbatasan dan nama seperti yang diberikan sumber-sumber itu.'
		},
		asIsTitle: 'Sebagaimana adanya',
		asIs: 'Kami menyediakan situs ini sebagaimana adanya, tanpa jaminan. Situs ini dapat berubah, dapat tidak tersedia selama beberapa waktu, atau dapat ditutup. Anda dapat kehilangan kemajuan dan skor yang disimpan.'
	},

	sources: {
		title: 'Sumber',
		heading: 'Sumber data',
		intro:
			'Learn Maps tidak mengumpulkan data sendiri. Halaman ini menyebutkan siapa yang mengumpulkan data itu. Halaman ini juga mencantumkan lisensi setiap sumber.',
		mapTitle: 'Peta',
		mapChanges:
			'Learn Maps menggambar ulang peta dalam satu proyeksi dan tidak menampilkan Antarktika. Learn Maps juga memisahkan beberapa teritori dari negara tempat sumbernya menggambar teritori itu. Learn Maps mengukur luas dari peta ini.',
		borders:
			'Perbatasan di peta menunjukkan siapa yang menguasai daratan itu, bukan siapa yang berhak atasnya. Jadi, peta menampilkan Krimea di Rusia, Dataran Tinggi Golan di Israel, dan sebagian besar Sahara Barat di Maroko.',
		countries:
			'Ke-197 negara itu adalah 193 negara anggota Perserikatan Bangsa-Bangsa, 2 negara pengamatnya, Taiwan, dan Kosovo. Taiwan adalah negara di peta dunia, jadi peta provinsi Tiongkok tidak menyertakannya.',
		usaTitle: 'Amerika Serikat',
		usaMap:
			'Peta negara bagian menampilkan Alaska dan Hawaii di bawah bagian barat daya, seperti kebanyakan peta Amerika Serikat. Peta itu menampilkan Alaska lebih kecil daripada negara bagian lain. Keempat kawasannya adalah kawasan dari Census Bureau.',
		physicalTitle: 'Daratan dan perairan',
		physical:
			'Learn Maps memakai sekitar 100 kenampakan alam yang paling dikenal. Learn Maps menyederhanakan garis tepinya dan menggambarnya ulang dalam proyeksi peta.',
		flagsTitle: 'Bendera',
		figuresTitle: 'Angka',
		downloaded: (count) => ({
			before: `Learn Maps mengunduh semua ${num(count)} angka dari `,
			between:
				'. Our World in Data mengumpulkannya dari penerbit di bawah dan membagikan karyanya sendiri dengan lisensi ',
			after: '.'
		}),
		downloadedOn: (count, date) => ({
			before: `Learn Maps mengunduh semua ${num(count)} angka dari `,
			between: ` pada ${date}. Our World in Data mengumpulkannya dari penerbit di bawah dan membagikan karyanya sendiri dengan lisensi `,
			after: '.'
		}),
		credit: {
			some: (cite) => ({ before: `${cite} – diolah oleh `, after: '' }),
			minor: (cite) => ({ before: `${cite} – dengan sedikit pengolahan oleh `, after: '' }),
			major: (cite) => ({ before: `${cite} – dengan banyak pengolahan oleh `, after: '' })
		},
		firstTitle: 'Penerbit pertama angka-angka ini',
		first:
			'Our World in Data mencantumkan semua karya yang pernah dipakai suatu grafik. Daftar di bawah hanya memuat karya yang menjadi asal angka di situs ini. Semua angka ini berasal dari tahun 2010 atau sesudahnya.',
		protectedLand: (owner) =>
			`Bagian daratan yang dilindungi berasal dari data ${owner}. Tidak seorang pun dapat memakai data ini secara komersial tanpa izin ${owner}.`,
		landFigures: (count) => plural(count, { other: `Situs ini menampilkan ${num(count)} angka.` }),
		landFiguresOn: (date) => `Learn Maps mengunduhnya pada ${date}.`,
		cited: (cite) => `${cite}.`,
		citedYear: (cite, year) => `${cite}, ${year}.`,
		changesTitle: 'Apa yang diubah Learn Maps',
		changes:
			'Learn Maps memakai angka terbaru untuk setiap tempat dan membulatkannya. Learn Maps memberi peringkat pada tempat-tempat itu dan membaginya ke dalam 5 gradasi warna. Para penerbit tidak memeriksa atau menyetujui hasilnya. Setiap kesalahan dalam hasilnya adalah kesalahan Learn Maps.'
	},

	shared: {
		title: (correct, total, game) =>
			`Bisakah Anda mendapat skor lebih baik daripada ${num(correct)} dari ${num(total)} dalam “${game}”?`,
		heading: (correct, total) =>
			`Bisakah Anda mendapat skor lebih baik daripada ${num(correct)} dari ${num(total)}?`,
		line: (name, correct, total, time) =>
			`${name} mendapat skor ${num(correct)} dari ${num(total)} dalam ${time}. Mainkan babak yang sama.`,
		lineFriend: (correct, total, time) =>
			`Seorang teman mendapat skor ${num(correct)} dari ${num(total)} dalam ${time}. Mainkan babak yang sama.`,
		kicker: (game) => `Tantangan · ${game}`,
		friend: 'Seorang teman',
		score: (name, correct, total) => `${name} · ${num(correct)} dari ${num(total)}`,
		inTime: (time) => `dalam ${time}, pada percobaan pertama`,
		same: (blurb, total) =>
			`${blurb} Anda mendapat ${num(total)} pertanyaan yang sama. Anda tidak memerlukan akun.`,
		play: 'Mainkan babak ini',
		allGames: 'Lihat semua permainan',
		aboutSite:
			'Learn Maps adalah peta dunia gratis untuk belajar. Peta ini menampilkan setiap negara dengan bendera, ibu kota, dan angka-angkanya. Learn Maps juga memiliki pelajaran dan permainan.',
		countryIn: (continent) => `${continent} · negara`,
		territoryIn: (continent) => `${continent} · teritori`,
		placeLine: (capital) =>
			`Ibu kota: ${capital}. Bendera, tetangga, dan angka-angkanya ada di peta.`,
		openOnMap: 'Buka di peta'
	},

	errors: {
		failed: 'Itu tidak berhasil. Coba lagi.',
		offline: 'Tidak ada koneksi. Coba lagi ketika Anda daring.',
		signedOut: 'Anda sudah keluar. Masuk. Lalu coba lagi.',
		tooMany: 'Terlalu banyak permintaan. Tunggu sebentar, lalu coba lagi.',
		name: 'Pilih nama lain.',
		locked: (animal, how) => `${animal} terkunci. Untuk membukanya: ${small(how)}.`
	}
};
