import type { Messages } from '../index.ts';

export const shell: Messages['shell'] = {
	title: (page) => `${page} — Learn Maps`,
	language: 'ভাষা',
	mainMenu: 'প্রধান মেনু',
	atlas: 'অ্যাটলাস',
	learn: 'শিখুন',
	play: 'খেলুন',
	credit:
		'মানচিত্রে Natural Earth-এর তথ্য ব্যবহার করা হয়েছে। পরিসংখ্যানগুলো UN, FAO, World Bank, Copernicus ও অন্যান্য উৎসের। Our World in Data এগুলো সরবরাহ করে।',
	sources: 'উৎস ও লাইসেন্স',
	leaderboard: 'লিডারবোর্ড',
	privacy: 'গোপনীয়তা',
	terms: 'শর্তাবলি',
	share: 'Learn Maps শেয়ার করুন',
	shareText: 'শেখার জন্য বিশ্বের মানচিত্র, সঙ্গে পাঠ ও খেলা।'
};
