import type { Messages } from '../index.ts';

export const shell: Messages['shell'] = {
	title: (page) => `${page} — Learn Maps`,
	language: 'भाषा',
	mainMenu: 'मुख्य मेन्यू',
	atlas: 'एटलस',
	learn: 'सीखें',
	play: 'खेलें',
	credit:
		'नक्शा Natural Earth के डेटा से बना है। आँकड़े UN, FAO, World Bank, Copernicus और अन्य स्रोतों के हैं। Our World in Data इन्हें उपलब्ध कराता है।',
	sources: 'स्रोत और लाइसेंस',
	leaderboard: 'लीडरबोर्ड',
	privacy: 'निजता',
	terms: 'शर्तें',
	share: 'Learn Maps शेयर करें',
	shareText: 'सीखने के लिए दुनिया का नक्शा, पाठों और खेलों के साथ।'
};
