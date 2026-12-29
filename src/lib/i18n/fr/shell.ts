import type { Messages } from '../index.ts';

export const shell: Messages['shell'] = {
	title: (page) => `${page} — Learn Maps`,
	language: 'Langue',
	mainMenu: 'Menu principal',
	atlas: 'Atlas',
	learn: 'Apprendre',
	play: 'Jouer',
	credit:
		'La carte utilise des données de Natural Earth. Les chiffres viennent de l’ONU, de la FAO, de World Bank, de Copernicus et d’autres sources. Our World in Data les fournit.',
	sources: 'Sources et licences',
	leaderboard: 'Classement',
	privacy: 'Confidentialité',
	terms: 'Conditions',
	share: 'Partager Learn Maps',
	shareText: 'Une carte du monde pour apprendre, avec des leçons et des jeux.'
};
