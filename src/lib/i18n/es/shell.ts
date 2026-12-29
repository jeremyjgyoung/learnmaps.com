import type { Messages } from '../index.ts';

export const shell: Messages['shell'] = {
	title: (page) => `${page} — Learn Maps`,
	language: 'Idioma',
	mainMenu: 'Menú principal',
	atlas: 'Atlas',
	learn: 'Aprender',
	play: 'Jugar',
	credit:
		'El mapa usa datos de Natural Earth. Los datos de los lugares son de la ONU, la FAO, el World Bank, Copernicus y otras fuentes. Our World in Data los proporciona.',
	sources: 'Fuentes y licencias',
	leaderboard: 'Clasificación',
	privacy: 'Privacidad',
	terms: 'Condiciones',
	share: 'Compartir Learn Maps',
	shareText: 'Un mapa del mundo para aprender, con lecciones y juegos.'
};
