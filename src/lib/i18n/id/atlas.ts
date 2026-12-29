import { list, num } from '../format.ts';
import type { Messages } from '../index.ts';

/** A year has no mark between the thousands: "2011". */
const year = (y: number) => num(y, { useGrouping: false });

/** One digit after the decimal mark: "10,7". */
const tenths = (n: number) => num(n, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** "60° LU" (lintang utara), "30° LS" (lintang selatan). */
const parallel = (degrees: number) => `${num(Math.abs(degrees))}° ${degrees > 0 ? 'LU' : 'LS'}`;

const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

export const atlas: Messages['atlas'] = {
	common: {
		atlas: 'Atlas',
		inAtlas: (page) => `${page} — Atlas`,
		countries: 'Negara',
		riversAndMountains: 'Sungai dan pegunungan',
		world: 'Dunia',
		country: 'Negara',
		territory: 'Teritori',
		noData: 'Tidak ada data',
		clear: 'Hapus pilihan',
		selected: (name) => `Anda memilih ${name}.`,
		sources: 'Sumber dan lisensi',
		twoFigures: 'Dua angka',
		trueSize: 'Ukuran sebenarnya',
		projections: 'Proyeksi',
		test: (game) => `Uji pengetahuan Anda: ${game}`,
		mapWait: 'Tunggu petanya.',
		mapFailed: 'Peta gagal dimuat. Muat ulang halaman ini.'
	},

	loading: {
		figures: 'Tunggu angka-angkanya.',
		figuresFailed: 'Angka-angkanya gagal dimuat. Muat ulang halaman ini.',
		description: 'Tunggu deskripsinya.',
		descriptionFailed: 'Deskripsinya gagal dimuat. Muat ulang halaman ini.',
		capitals: 'Tunggu ibu kotanya.',
		capitalsFailed: 'Ibu kotanya gagal dimuat. Muat ulang halaman ini.',
		water: 'Tunggu sungai dan lautnya.',
		waterFailed: 'Sungai dan lautnya gagal dimuat. Muat ulang halaman ini.'
	},

	numbers: {
		ordinal: (n) => `ke-${num(n)}`,
		percent: (n) => `${n}%`,
		under: (figure) => `di bawah ${figure}`,
		inYear: (figure, y) => `${figure} pada ${year(y)}`,
		withUnit: (figure, unit) => `${figure} ${unit}`,
		ofTotal: (share) => `${share} dari total`,
		yearLabel: (y) => year(y),
		yearsLabel: (from, to) => `${year(from)}–${year(to)}`,
		// LU, LS: north, south latitude. BT, BB: east, west longitude.
		coords: (lat, lon) =>
			`${tenths(Math.abs(lat))}° ${lat >= 0 ? 'LU' : 'LS'} ${tenths(Math.abs(lon))}° ${lon >= 0 ? 'BT' : 'BB'}`,
		latitude: (degrees) => parallel(degrees),

		keyUnder: (limit) => `Di bawah ${limit}`,
		keyRange: (from, to) => `${from} sampai ${to}`,
		keyOver: (limit) => `${limit} ke atas`,

		rank: (place, of, joint, among) => {
			const count =
				among === 'countries'
					? `${num(of)} negara`
					: among === 'places'
						? `${num(of)} tempat`
						: num(of);
			return `ke-${num(place)}${joint ? ' bersama' : ''} dari ${count}`;
		},
		standout: (end, place, joint) => {
			const most = end === 'top' ? 'tertinggi' : 'terendah';
			return `${most}${place === 1 ? '' : ` ke-${num(place)}`}${joint ? ' bersama' : ''}`;
		},
		standoutInWorld: (standout, of) => `${standout} dari ${num(of)}`,
		standoutInContinent: (standout, of, continent) => `${standout} dari ${num(of)} di ${continent}`,
		standoutInRegion: (standout, of, region) => `${standout} dari ${num(of)} di kawasan ${region}`,
		standoutInLand: (standout, of, land) => `${standout} dari ${num(of)} di ${land}`,

		middle: (figure) => `Angka tengahnya ${figure}.`,
		middleHalves: (figure) =>
			`Angka tengahnya ${figure}. Separuh ada di atasnya dan separuh ada di bawahnya.`,

		onlyHolder: (name, whole) =>
			`${name} adalah satu-satunya tempat dalam daftar. Totalnya ${whole}.`,
		holderOne: (name, more, whole) =>
			`${name} sendiri memiliki ${more ? 'lebih dari separuh' : 'separuh'} total. Total semua tempat dalam daftar adalah ${whole}.`,
		holdersFew: (names, more, whole) =>
			`${list(names)} bersama-sama memiliki ${more ? 'lebih dari separuh' : 'separuh'} total. Total semua tempat dalam daftar adalah ${whole}.`,
		holdersMany: (count, more, whole) =>
			`${num(count)} tempat terbesar bersama-sama memiliki ${more ? 'lebih dari separuh' : 'separuh'} total. Total semua tempat dalam daftar adalah ${whole}.`,

		missing: (names) => `${list(names)} tidak memiliki angka.`,
		noCrop: (count, among) =>
			`${num(count)} ${among === 'countries' ? 'negara' : 'tempat'} lainnya tidak memiliki produksi yang tercatat. Peta tidak mewarnainya.`,

		yearsOne: (y) => `Angka-angkanya untuk tahun ${year(y)}.`,
		yearsSpan: (from, to) => `Angka-angkanya untuk tahun ${year(from)} sampai ${year(to)}.`,
		yearsMostLast: (from, to) =>
			`Angka-angkanya untuk tahun ${year(from)} sampai ${year(to)}. Sebagian besar untuk tahun ${year(to)}.`,
		yearsMostFrom: (from, to, most) =>
			`Angka-angkanya untuk tahun ${year(from)} sampai ${year(to)}. Sebagian besar dari tahun ${year(most)} atau sesudahnya.`,
		cardYear: (y) =>
			`Sebagian besar angka untuk tahun ${year(y)}. Angka untuk tahun lain menampilkan tahunnya.`,
		cardYears: (from, to) =>
			`Sebagian besar angka untuk tahun ${year(from)} sampai ${year(to)}. Angka untuk tahun lain menampilkan tahunnya.`
	},

	compass: {
		north: 'utara',
		northEast: 'timur laut',
		east: 'timur',
		southEast: 'tenggara',
		south: 'selatan',
		southWest: 'barat daya',
		west: 'barat',
		northWest: 'barat laut'
	},

	home: {
		title: 'Jelajahi dunia',
		seen: (seen, total) => `${num(seen)} dari ${num(total)} negara dan teritori dilihat`,
		heading: 'Pilih negara untuk mempelajarinya',
		intro:
			'Ini adalah peta dunia untuk belajar. Di sini ada pelajaran untuk setiap benua, permainan, dan atlas angka.',
		find: 'Cari',
		startHere: 'Atau mulai di sini',
		waterCount: (find, oceans) => `${num(find)} untuk dicari · ${num(oceans)} samudra`,
		waterHint: 'Pilih sungai, danau, pegunungan, gurun, atau laut di peta untuk melihat namanya.',
		theOceans: 'Samudra'
	},

	find: {
		placeholder: 'Ketik nama negara',
		show: 'Tampilkan daftar',
		hide: 'Sembunyikan daftar',
		list: 'Tempat',
		none: 'Tidak ada tempat yang cocok'
	},

	card: {
		share: (name) => `Bagikan ${name}`,
		capital: 'Ibu kota',
		continent: 'Benua',
		coast: 'Pantai',
		landlocked: 'Tidak ada. Tempat ini terkurung daratan.',
		status: 'Status',
		ownName: 'Nama sendiri',
		about: (name) => `Tentang ${name}`,
		suppliedBy: (source) => `${source} menyediakan angka-angkanya.`,
		rankOne: 'Peringkat 1 adalah yang tertinggi.',
		line: 'Garis di bawah setiap angka menunjukkan posisinya di antara angka terendah dan angka tertinggi.',
		neighbours: (count) => `Berbatasan dengan ${num(count)} tetangga`,
		noNeighbours: 'Tidak ada perbatasan darat',
		learn: (continent) => `Pelajari ${continent}`,
		quiz: (continent) => `Mulai kuis tentang ${continent}`,
		notInLesson:
			'Tempat ini tidak ada dalam pelajaran. Pilih salah satu tetangganya, atau kembali ke dunia.',

		standsOut: 'Menonjol dalam hal',
		allFigures: 'Semua angkanya',
		chooseOne: 'Pilih satu untuk melihatnya di peta',
		similar: 'Tempat yang paling mirip',
		byRank: 'Menurut peringkat, pada angka yang dimiliki keduanya'
	},

	unit: {
		all: (many) => `Semua ${many}`,
		kind: capital,
		capital: () => 'Ibu kota',
		capitalAndCity: 'Ibu kota dan kota terbesar',
		city: 'Kota terbesar',
		joined: (order, count) => `ke-${num(order)} dari ${num(count)}`,
		languages: 'Bahasa lain',
		peak: 'Titik tertinggi',
		height: (peak, metres) => `${peak}, ${metres} m`,
		figuresFrom: (who) => `Angka-angkanya berasal dari ${who}.`,
		rankOne: (count, many) => `Peringkat 1 adalah yang tertinggi dari ${num(count)} ${many}.`,
		plainMap: 'Peta polos',
		learn: (many) => `Pelajari ${many} dari sini`,
		quiz: (many) => `Mulai kuis tentang ${many}`
	},

	showing: {
		label: 'Peta menampilkan',
		menu: 'Apa yang ditampilkan peta',
		places: 'Tempat',
		tools: 'Alat'
	},

	legend: {
		scale:
			'Warna lebih muda menunjukkan lebih sedikit. Warna lebih gelap menunjukkan lebih banyak.',
		less: 'Sedikit',
		more: 'Banyak',
		notStarted: 'Belum dimulai',
		seen: 'Dilihat',
		known: 'Dikuasai',
		selected: 'Dipilih'
	},

	figure: {
		share: 'Bagikan peta ini',
		anchor: (name) =>
			`Dibandingkan dengan luasnya, ${name} memiliki paling banyak. Ukurannya tetap, dan tempat lain menjadi lebih kecil.`,
		allFigures: 'Semua angkanya',
		where: 'Di mana',
		withTerritories: 'Dengan teritori',
		inOrder: (count, territories, continent, unit) =>
			`Urutan ${num(count)} ${territories ? 'tempat' : 'negara'}${continent === null ? '' : ` di ${continent}`} · ${unit}`,
		first: (end) => `${end} dahulu`,
		ranges: 'Jumlah tempat di setiap rentang',
		holders: 'Tempat dengan jumlah terbanyak',
		have: (count, total) => `${num(count)} dari ${num(total)} tempat di peta memiliki angka.`,
		compare: 'Bandingkan dengan angka lain',
		source: 'Sumber',
		allSources: 'Semua sumber dan lisensi'
	},

	totals: {
		people: {
			name: 'Penduduk',
			resize: 'Ubah ukuran peta menurut penduduk',
			drawn: 'Peta menggambar setiap tempat sebesar bagiannya dari seluruh penduduk.'
		},
		'city-people': {
			name: 'Penduduk kota',
			resize: 'Ubah ukuran peta menurut penduduk kota',
			drawn:
				'Peta menggambar setiap tempat sebesar bagiannya dari seluruh penduduk yang tinggal di kota.'
		},
		'forest-area': {
			name: 'Hutan',
			resize: 'Ubah ukuran peta menurut hutan',
			drawn: 'Peta menggambar setiap tempat sebesar bagiannya dari seluruh hutan.'
		},
		'farmland-area': {
			name: 'Lahan pertanian',
			resize: 'Ubah ukuran peta menurut lahan pertanian',
			drawn: 'Peta menggambar setiap tempat sebesar bagiannya dari seluruh lahan pertanian.'
		},
		'protected-area': {
			name: 'Daratan dilindungi',
			resize: 'Ubah ukuran peta menurut daratan dilindungi',
			drawn: 'Peta menggambar setiap tempat sebesar bagiannya dari seluruh daratan dilindungi.'
		},
		earnings: {
			name: 'Total produksi',
			resize: 'Ubah ukuran peta menurut total produksi',
			drawn:
				'Peta menggambar setiap tempat sebesar bagiannya dari nilai semua yang diproduksi di dunia dalam setahun.'
		},
		'co2-total': {
			name: 'CO₂ yang dilepaskan',
			resize: 'Ubah ukuran peta menurut CO₂ yang dilepaskan',
			drawn: 'Peta menggambar setiap tempat sebesar bagiannya dari seluruh CO₂ yang dilepaskan.'
		},
		'fish-catch': {
			name: 'Ikan dan makanan laut',
			resize: 'Ubah ukuran peta menurut ikan dan makanan laut',
			drawn:
				'Peta menggambar setiap tempat sebesar bagiannya dari seluruh ikan yang ditangkap dan dibudidayakan.'
		},
		'coffee-crop': {
			name: 'Kopi',
			resize: 'Ubah ukuran peta menurut kopi',
			drawn: 'Peta menggambar setiap tempat sebesar bagiannya dari seluruh kopi yang ditanam.'
		},
		'cocoa-crop': {
			name: 'Kakao',
			resize: 'Ubah ukuran peta menurut kakao',
			drawn: 'Peta menggambar setiap tempat sebesar bagiannya dari seluruh kakao yang ditanam.'
		},
		'rice-crop': {
			name: 'Padi',
			resize: 'Ubah ukuran peta menurut padi',
			drawn: 'Peta menggambar setiap tempat sebesar bagiannya dari seluruh padi yang ditanam.'
		},
		'wheat-crop': {
			name: 'Gandum',
			resize: 'Ubah ukuran peta menurut gandum',
			drawn: 'Peta menggambar setiap tempat sebesar bagiannya dari seluruh gandum yang ditanam.'
		},
		'banana-crop': {
			name: 'Pisang',
			resize: 'Ubah ukuran peta menurut pisang',
			drawn: 'Peta menggambar setiap tempat sebesar bagiannya dari seluruh pisang yang ditanam.'
		},
		'sugar-cane-crop': {
			name: 'Tebu',
			resize: 'Ubah ukuran peta menurut tebu',
			drawn: 'Peta menggambar setiap tempat sebesar bagiannya dari seluruh tebu yang ditanam.'
		},
		'palm-oil-crop': {
			name: 'Minyak sawit',
			resize: 'Ubah ukuran peta menurut minyak sawit',
			drawn:
				'Peta menggambar setiap tempat sebesar bagiannya dari seluruh minyak sawit yang dibuat.'
		}
	},

	compare: {
		heading: 'Bandingkan dua angka',
		intro:
			'Setiap negara adalah satu titik. Pilih satu angka untuk arah kiri ke kanan dan satu angka untuk arah bawah ke atas. Lalu lihat apakah negara yang lebih tinggi pada angka yang satu juga lebih tinggi pada angka yang lain.',
		up: 'Bawah ke atas',
		across: 'Kiri ke kanan',
		swap: 'Tukar kedua angka',
		chart: (up, across, pattern) => `${up} dibandingkan dengan ${across}. ${pattern}`,
		highlight: 'Sorot satu benua',
		shows: (count, continent) =>
			`Apa yang ditunjukkan ${num(count)} negara${continent === null ? '' : ` di ${continent}`}`,
		caution: 'Ini adalah pola, bukan sebab. Hal lain dapat mengubah kedua angka.',

		tooFew: 'Tempat yang memiliki kedua angka terlalu sedikit untuk menunjukkan pola.',
		same: 'Salah satu angka sama di semua tempat ini, jadi tidak ada pola.',
		little: 'Angka yang satu tidak banyak memberi tahu tentang angka yang lain.',
		more: (often) =>
			`Tempat yang lebih tinggi pada angka yang satu ${often === 3 ? 'hampir selalu' : often === 2 ? 'biasanya' : 'cukup sering'} lebih tinggi pada angka yang lain.`,
		less: (often) =>
			`Tempat yang lebih tinggi pada angka yang satu ${often === 3 ? 'hampir selalu' : often === 2 ? 'biasanya' : 'cukup sering'} lebih rendah pada angka yang lain.`,

		linesBoth: (times) =>
			`Di kedua arah, nilai setiap garis ${times === 100 ? 'seratus' : 'sepuluh'} kali nilai garis sebelumnya.`,
		linesAcross: (times) =>
			`Dari kiri ke kanan, nilai setiap garis ${times === 100 ? 'seratus' : 'sepuluh'} kali nilai garis sebelumnya.`,
		linesUp: (times) =>
			`Dari bawah ke atas, nilai setiap garis ${times === 100 ? 'seratus' : 'sepuluh'} kali nilai garis sebelumnya.`,
		hidden: (count) => `${num(count)} negara tidak ditampilkan karena salah satu angkanya nol.`,
		sentences: (sentences) => sentences.join(' ')
	},

	trueSize: {
		heading: 'Berapa ukuran sebenarnya?',
		intro:
			'Peta ini memakai proyeksi Mercator. Proyeksi ini menjaga bentuk daerah kecil tetap benar. Tetapi proyeksi ini lebih meregangkan daratan yang lebih jauh dari khatulistiwa. Pada garis lintang 60°, daratan digambar 4 kali ukuran sebenarnya. Pilih negara. Lalu seret negara itu ke utara atau selatan dan lihat ukurannya berubah.',
		area: (area) => `Luas sebenarnya ${area}. Posisi baru tidak mengubahnya.`,
		atHome: (lat, times) =>
			`Di posisi sebenarnya, ${lat === null ? 'di khatulistiwa' : `pada ${parallel(lat)}`}, peta menggambarnya ${times === null ? 'dengan ukuran sebenarnya' : `${tenths(times)} kali ukuran sebenarnya`}.`,
		moved: (lat, times) =>
			`${lat === null ? 'Di khatulistiwa' : `Pada ${parallel(lat)}`}, peta menggambarnya ${times === null ? 'dengan ukuran sebenarnya' : `${tenths(times)} kali ukuran sebenarnya`}.`,
		note: 'Ukuran ini berlaku untuk bagian tengah negara itu. Peta lebih meregangkan tepi-tepinya yang jauh.',
		toEquator: 'Pindahkan ke khatulistiwa',
		back: 'Kembalikan',
		orChoose: 'Atau pilih negara di peta.',
		map: 'Peta dunia dalam proyeksi Mercator. Pilih negara.',
		piece: (name) =>
			`${name}. Seret ke garis lintang lain, atau tekan tombol panah untuk memindahkannya.`,
		equator: 'Khatulistiwa'
	},

	projections: {
		heading: 'Dunia yang bulat di peta yang datar',
		intro:
			'Dunia yang bulat tidak dapat dibuat datar tanpa meregangkan sebagian darinya. Setiap proyeksi menjaga beberapa hal tetap benar dan mengubah hal lain. Pilih setiap proyeksi dan lihat daratannya bergerak.',
		group: 'Proyeksi',
		keeps: 'Tetap benar:',
		stretches: 'Diregangkan:',
		circles: 'Lingkaran berukuran sama',
		circlesNote:
			'Setiap lingkaran mencakup luas permukaan yang sama. Di tempat peta meregangkan daratan, lingkaran menjadi lebih besar atau tidak lagi bulat.',
		globe: 'Dunia pada bola dunia. Seret bola dunia atau tekan tombol panah untuk memutarnya.',
		flat: 'Dunia pada peta datar',
		kinds: {
			mercator: {
				name: 'Mercator',
				short: 'Untuk mengemudikan kapal',
				keeps:
					'Proyeksi ini menjaga sudut tetap benar. Jadi, bentuk daerah kecil tidak berubah, dan jalur kapal dengan satu arah kompas menjadi garis lurus.',
				stretches:
					'Proyeksi ini meregangkan daratan yang jauh dari khatulistiwa, dan lebih meregangkan daratan di dekat kutub. Proyeksi ini tidak dapat menampilkan kutub. Greenland terlihat sebesar Afrika, tetapi Afrika 14 kali lebih besar.'
			},
			'equal-earth': {
				name: 'Equal Earth',
				short: 'Semua luas benar',
				keeps:
					'Proyeksi ini menjaga luas setiap tempat tetap benar. Jadi, Anda dapat membandingkan ukuran di semua bagian peta.',
				stretches:
					'Proyeksi ini mengubah bentuk. Di dekat tepi peta, bentuk menjadi lebih pipih dan miring.'
			},
			'natural-earth': {
				name: 'Natural Earth',
				short: 'Peta situs ini',
				keeps:
					'Tidak ada yang dijaga tetap benar sepenuhnya. Proyeksi ini mengubah setiap hal sedikit saja, sehingga seluruh dunia terlihat hampir benar.',
				stretches:
					'Proyeksi ini meregangkan luas dan bentuk, tetapi hanya sedikit. Di dekat kutub, proyeksi ini lebih meregangkannya.'
			},
			globe: {
				name: 'Bola dunia',
				short: 'Tidak meregangkan apa pun',
				keeps:
					'Bola dunia menjaga semua hal tetap benar: luas, bentuk, jarak, dan arah. Bola dunia yang nyata juga begitu.',
				stretches:
					'Bola dunia tidak meregangkan apa pun. Tetapi hanya separuh dunia yang terlihat pada satu waktu, dan Anda melihat tepinya dari samping. Seret bola dunia untuk memutarnya.'
			}
		}
	}
};
