import type { Messages } from '../index.ts';

export const shell: Messages['shell'] = {
	title: (page) => `${page} — Learn Maps`,
	language: 'Idioma',
	mainMenu: 'Menu principal',
	atlas: 'Atlas',
	learn: 'Aprender',
	play: 'Jogar',
	// "the UN" is ONU, the name Portuguese has for it. The other names stay.
	credit:
		'O mapa usa dados do Natural Earth. Os indicadores são da ONU, da FAO, do World Bank, do Copernicus e de outras fontes. O Our World in Data fornece esses indicadores.',
	sources: 'Fontes e licenças',
	leaderboard: 'Ranking',
	privacy: 'Privacidade',
	terms: 'Termos',
	share: 'Compartilhar o Learn Maps',
	shareText: 'Um mapa do mundo para aprender, com lições e jogos.'
};
