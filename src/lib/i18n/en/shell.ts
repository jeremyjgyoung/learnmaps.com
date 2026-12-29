// The header, the footer and what every page has.

export const shell = {
	/** The title of a page in the browser's tab. "Learn Maps" is the name of the site: do not translate it. */
	title: (page: string) => `${page} — Learn Maps`,
	/** Names the language menu for a screen reader. */
	language: 'Language',
	/** Names the three main links for a screen reader. */
	mainMenu: 'Main menu',
	atlas: 'Atlas',
	learn: 'Learn',
	play: 'Play',
	/** The footer: where the map and the figures come from. The names of the sources stay as they are. */
	credit:
		'The map uses data from Natural Earth. The figures are from the UN, the FAO, the World Bank, Copernicus and other sources. Our World in Data supplies them.',
	sources: 'Sources and licences',
	leaderboard: 'Leaderboard',
	privacy: 'Privacy',
	terms: 'Terms',
	/** The label of the button that shares the site, and the text it shares. */
	share: 'Share Learn Maps',
	shareText: 'A map of the world to learn from, with lessons and games.'
};
