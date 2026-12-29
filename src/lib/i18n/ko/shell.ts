import type { Messages } from '../index.ts';

export const shell: Messages['shell'] = {
	title: (page) => `${page} — Learn Maps`,
	language: '언어',
	mainMenu: '메인 메뉴',
	atlas: '지도책',
	learn: '배우기',
	play: '플레이',
	credit:
		'지도는 Natural Earth의 자료를 씁니다. 통계의 출처는 유엔, FAO, World Bank, Copernicus 등입니다. Our World in Data가 통계를 제공합니다.',
	sources: '출처와 라이선스',
	leaderboard: '순위표',
	privacy: '개인정보 보호',
	terms: '이용약관',
	share: 'Learn Maps 공유',
	shareText: '레슨과 게임으로 배우는 세계 지도입니다.'
};
