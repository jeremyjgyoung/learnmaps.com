import type { Messages } from '../index.ts';

export const shell: Messages['shell'] = {
	title: (page) => `${page} — Learn Maps`,
	language: '语言',
	mainMenu: '主菜单',
	atlas: '地图集',
	learn: '学习',
	play: '游戏',
	credit:
		'地图使用 Natural Earth 的数据。各项数据来自 UN、FAO、World Bank、Copernicus 和其他来源，由 Our World in Data 提供。',
	sources: '来源与许可',
	leaderboard: '排行榜',
	privacy: '隐私',
	terms: '条款',
	share: '分享 Learn Maps',
	shareText: '一张用来学习的世界地图，配有课程和游戏。'
};
