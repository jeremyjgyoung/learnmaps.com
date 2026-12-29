import type { Messages } from '../index.ts';

export const shell: Messages['shell'] = {
	title: (page) => `${page} – Learn Maps`,
	language: 'Sprache',
	mainMenu: 'Hauptmenü',
	atlas: 'Atlas',
	learn: 'Lernen',
	play: 'Spielen',
	credit:
		'Die Karte verwendet Daten von Natural Earth. Die Werte stammen von UN, FAO, World Bank, Copernicus und weiteren Quellen. Our World in Data stellt sie bereit.',
	sources: 'Quellen und Lizenzen',
	leaderboard: 'Rangliste',
	privacy: 'Datenschutz',
	terms: 'Nutzungsbedingungen',
	share: 'Learn Maps teilen',
	shareText: 'Eine Weltkarte zum Lernen, mit Lektionen und Spielen.'
};
