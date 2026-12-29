import type { Messages } from '../index.ts';

export const shell: Messages['shell'] = {
	title: (page) => `${page} — Learn Maps`,
	language: 'Язык',
	mainMenu: 'Главное меню',
	atlas: 'Атлас',
	learn: 'Уроки',
	play: 'Игры',
	// "the UN" is ООН, the name Russian has for it. The other names stay.
	credit:
		'Карта построена по данным Natural Earth. Источники показателей: ООН, FAO, World Bank, Copernicus и другие. Их предоставляет Our World in Data.',
	sources: 'Источники и лицензии',
	leaderboard: 'Таблица лидеров',
	privacy: 'Конфиденциальность',
	terms: 'Условия',
	share: 'Поделиться сайтом Learn Maps',
	shareText: 'Карта мира для учёбы, с уроками и играми.'
};
