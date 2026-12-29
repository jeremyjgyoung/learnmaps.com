import { list, num } from '../format.ts';
import type { Messages } from '../index.ts';

/** The nouns of the lands come in lower case: a capital for the start of a label. */
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** Only the first letter: "Bagian Italia" keeps the capital of its name. */
const small = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

/** `continent` is the name of a continent, or null for the whole world. */
const within = (continent: string | null) => `di ${continent ?? 'dunia'}`;

export const learn: Messages['learn'] = {
	common: {
		title: 'Belajar',
		noScores: 'Belajar · tidak ada skor di sini',
		back: '‹ Kembali',
		next: 'Berikutnya ›',
		finish: 'Selesai ›',
		anotherLesson: 'Pelajaran lain',
		backToLearn: '‹ Belajar',
		lastLesson: 'Pelajaran terakhir Anda',
		continueWith: (name) => `Lanjutkan: ${name}`,
		seen: (seen, total) => `${num(seen)} dari ${num(total)} dilihat`,
		seenChoose: (seen, total) =>
			`${num(seen)} dari ${num(total)} dilihat · pilih satu untuk membukanya`,
		capital: 'Ibu kota',
		neighbours: 'Tetangga',
		neighbourList: (names) => list(names),
		more: (name) => `Lebih lanjut tentang ${name} ›`
	},

	topics: {
		places: {
			name: 'Tempat',
			about: 'Pelajari posisi setiap negara, ibu kotanya, dan tetangganya.'
		},
		population: {
			name: 'Jumlah penduduk',
			about:
				'Pelajari berapa banyak orang yang tinggal di setiap negara, dan seberapa padat setiap negara.'
		},
		size: {
			name: 'Luas',
			about:
				'Pelajari seberapa luas setiap negara, dan berapa bagian daratannya yang berupa hutan atau lahan pertanian.'
		},
		income: {
			name: 'Produksi per orang',
			about:
				'Pelajari nilai semua yang diproduksi setiap negara, untuk setiap orang. Pelajari juga berapa lama penduduknya hidup dan bersekolah.'
		},
		climate: {
			name: 'Iklim',
			about:
				'Pelajari seberapa hangat setiap negara dalam satu tahun, dan berapa banyak hujan dan salju yang turun di sana.'
		}
	},

	theWorld: 'Dunia',

	standing: {
		highest: (of, continent) => `Tertinggi dari ${num(of)} ${within(continent)}`,
		jointHighest: (of, continent) => `Tertinggi bersama dari ${num(of)} ${within(continent)}`,
		lowest: (of, continent) => `Terendah dari ${num(of)} ${within(continent)}`,
		nth: (place, of, continent) =>
			`Tertinggi ke-${num(place)} dari ${num(of)} ${within(continent)}`,
		jointNth: (place, of, continent) =>
			`Tertinggi ke-${num(place)} bersama dari ${num(of)} ${within(continent)}`
	},

	index: {
		heading: 'Apa yang ingin Anda pelajari?',
		topic: 'Topik',
		oneAtATime: 'Pelajaran ini menampilkan negara satu per satu.',
		inOrder: 'Pelajaran ini menampilkan negara secara berurutan, mulai dari angka tertinggi.',
		whichContinent: 'Benua mana?',
		worldOrContinent: 'Dunia, atau satu benua',
		lands: 'Satu negara secara rinci',
		landProgress: (tagline, seen, total) => `${tagline} · ${num(seen)} dari ${num(total)} dilihat`
	},

	lesson: {
		title: (continent) => `Pelajari ${continent}`,
		at: (continent, n, total) => `Pelajari ${continent} · ${num(n)} dari ${num(total)}`,
		done: (continent) => `Pelajari ${continent} · selesai`,
		sawAll: (n) => `Anda sudah melihat semua ${num(n)} tempat`,
		doneAbout: (continent) =>
			`Pelajaran ini menampilkan setiap tempat di ${continent}: posisinya, ibu kotanya, dan tetangganya. Mainkan permainan untuk melihat seberapa banyak yang Anda ingat.`,
		status: 'Status',
		ownName: 'Nama sendiri',
		noLandBorders: 'Tidak ada perbatasan darat',
		listLabel: (continent) => `Tempat di ${continent}`,
		quiz: (continent) => `Mulai kuis tentang ${continent}`
	},

	topic: {
		title: (topic, where) => `${topic}: ${where}`,
		kicker: (where, topic) => `${where} · ${topic}`,
		kickerAt: (where, topic, n, total) => `${where} · ${topic} · ${num(n)} dari ${num(total)}`,
		kickerDone: (where, topic) => `${where} · ${topic} · selesai`,
		sawAll: (n) => `Anda sudah melihat semua ${num(n)} negara`,
		sawTop: (n) => `Anda sudah melihat ${num(n)} negara teratas`,
		summary: (figure, continent, most) => `${figure} ${within(continent)}. ${most} dahulu.`,
		regionOrder: (region, most) => `${region} · ${most} dahulu`,
		rankInWorld: (place, of) => `Ke-${num(place)} dari ${num(of)} negara di dunia`,
		rankInContinent: (place, of, continent) => `Ke-${num(place)} dari ${num(of)} di ${continent}`,
		rankInBoth: (place, of, continent, worldPlace, worldOf) =>
			`Ke-${num(place)} dari ${num(of)} di ${continent} · ke-${num(worldPlace)} dari ${num(worldOf)} di dunia`,
		// "Bagian dari Afrika" would say "a part of Africa": the total has to be named.
		shareOf: (continent) => `Bagian dari total ${continent ?? 'dunia'}`,
		listLabel: (topic, continent) => `${topic} ${within(continent)}, berurutan`,
		figuresFor: (year) => `Angka-angkanya untuk tahun ${num(year, { useGrouping: false })}.`,
		atlasLink: 'Lihat semua tempat dan sumbernya di Atlas'
	},

	continueCard: {
		kicker: 'Lanjutkan belajar',
		figure: (topic, continent) => `${topic}: ${continent ?? 'Dunia'}`,
		continueFigure: (topic, continent) => `Lanjutkan: ${topic}, ${continent ?? 'dunia'}`,
		newHere: 'Apakah Anda baru di situs ini?',
		learnContinent: 'Pelajari satu benua',
		aboutLesson: 'Pelajaran ini menampilkan negara-negaranya satu per satu. Tidak ada skor.'
	},

	land: {
		title: (the, count, many) => `${the}: ${num(count)} ${many}`,
		heading: (the) => the,
		chosen: (name) => `Anda memilih ${name}.`,
		seen: (seen, count, many) => `${num(seen)} dari ${num(count)} ${many} dilihat`,
		intro: (tagline, one) =>
			`${tagline}. Pilih ${one} mana saja di peta. Anda juga dapat memulai pelajaran atau memainkan permainan.`,
		learnUnits: (count, many) => `Pelajari ${num(count)} ${many}`,
		lessonWithCapitals: (one) =>
			`Pelajaran ini menampilkan setiap ${one} satu per satu: posisinya, ibu kotanya, dan tetangganya.`,
		lessonNoCapitals: (one) =>
			`Pelajaran ini menampilkan setiap ${one} satu per satu: posisinya dan tetangganya.`,
		byRegion: (many, label) => `${capital(many)} di setiap ${small(label)}`,
		figures: (many) => `Angka untuk ${many}`,
		chooseFigure: 'Pilih satu untuk mewarnai peta',
		onTheMap: (unit) => `Di peta · ${unit}`,
		plainMap: 'Peta polos',
		games: 'Permainan'
	},

	landLesson: {
		backTo: (name) => `‹ ${name}`,
		at: (many, n, total) => `Pelajari ${many} · ${num(n)} dari ${num(total)}`,
		done: (many) => `Pelajari ${many} · selesai`,
		sawAll: (n, many) => `Anda sudah melihat semua ${num(n)} ${many}`,
		doneAbout: (many) =>
			`Anda sudah menyelesaikan pelajaran tentang ${many}. Mainkan permainan untuk melihat seberapa banyak yang Anda ingat.`,
		backToLand: (the) => `Kembali ke ${the}`,
		largestCity: 'Kota terbesar',
		cityIsCapital: (city) => `${city}, yang juga ibu kota`,
		type: 'Jenis',
		languages: 'Bahasa',
		joinedIn: (year) => `Pada ${num(year, { useGrouping: false })}`,
		joinedInOrder: (year, order, count) =>
			`Pada ${num(year, { useGrouping: false })}, ke-${num(order)} dari ${num(count)}`,
		noNeighbour: (one) => `Tidak ada ${one} lain`,
		listLabel: (many) => capital(many),
		quizUnits: (many) => `Mulai kuis tentang ${many}`,
		quizCapitals: () => 'Mulai kuis tentang ibu kota'
	},

	scope: {
		all: (count) => `Semua ${num(count)}`,
		every: (one) => `Setiap ${one}`,
		count: (n, one, many) => `${num(n)} ${n === 1 ? one : many}`,
		allNamed: (count, many) => `Semua ${num(count)} ${many}`
	},

	map: {
		world: 'Peta dunia',
		country: 'negara'
	}
};
