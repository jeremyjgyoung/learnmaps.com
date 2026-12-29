import type { Messages } from '../index.ts';

export const shell: Messages['shell'] = {
	title: (page) => `${page} — Learn Maps`,
	language: 'Bahasa',
	mainMenu: 'Menu utama',
	atlas: 'Atlas',
	learn: 'Belajar',
	play: 'Bermain',
	// "the UN" is PBB, the name Indonesian has for it. The other names stay.
	credit:
		'Peta ini memakai data dari Natural Earth. Angka-angkanya berasal dari PBB, FAO, World Bank, Copernicus, dan sumber lain. Our World in Data menyediakannya.',
	sources: 'Sumber dan lisensi',
	leaderboard: 'Papan peringkat',
	privacy: 'Privasi',
	terms: 'Ketentuan',
	share: 'Bagikan Learn Maps',
	shareText: 'Peta dunia untuk belajar, dengan pelajaran dan permainan.'
};
