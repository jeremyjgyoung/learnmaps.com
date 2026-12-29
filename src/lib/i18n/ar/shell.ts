import type { Messages } from '../index.ts';

export const shell: Messages['shell'] = {
	title: (page) => `${page} — Learn Maps`,
	language: 'اللغة',
	mainMenu: 'القائمة الرئيسية',
	atlas: 'الأطلس',
	learn: 'التعلّم',
	play: 'اللعب',
	credit:
		'تستخدم الخريطة بيانات Natural Earth. المؤشرات من UN وFAO وWorld Bank وCopernicus ومصادر أخرى. ويوفرها Our World in Data.',
	sources: 'المصادر والتراخيص',
	leaderboard: 'لوحة الصدارة',
	privacy: 'الخصوصية',
	terms: 'الشروط',
	share: 'مشاركة Learn Maps',
	shareText: 'خريطة للعالم تتعلّم منها، مع دروس وألعاب.'
};
