import type { Messages } from '../index.ts';

export const shell: Messages['shell'] = {
	title: (page) => `${page} — Learn Maps`,
	language: '言語',
	mainMenu: 'メインメニュー',
	atlas: '地図帳',
	learn: '学ぶ',
	play: '遊ぶ',
	credit:
		'地図にはNatural Earthのデータを使っています。統計の出典は、国連、FAO、World Bank、Copernicusなどです。Our World in Dataが統計を提供しています。',
	sources: '出典とライセンス',
	leaderboard: 'ランキング',
	privacy: 'プライバシー',
	terms: '利用規約',
	share: 'Learn Mapsを共有',
	shareText: 'レッスンとゲームで学ぶ世界地図です。'
};
