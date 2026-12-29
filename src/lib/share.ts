// What a link to each page shows when it is pasted somewhere: a few words and a map. The
// words go in the page's tags; the map and the words are drawn into its picture
// (server/card.ts). Pure, so the build, the server and the tests all read the same.

import { COUNTRY, CONTINENTS, countriesIn, isContinent } from './data/countries.ts';
import { LAND, LANDS } from './data/lands/index.ts';
import { GROUPS, LAYER } from './data/layers.ts';
import { clock } from './games/ranked.ts';
import { ALL_GAMES, GAME_GROUPS } from './games/registry.ts';
import type { Shared } from './sharecode.ts';

/** The map on a card. */
export type MapSpec = {
	/** "world", or a land's id: "usa". */
	sheet: string;
	/** A continent to zoom to and light up. */
	continent?: string;
	/** A figure to shade the world by. */
	shade?: string;
	/** One place to zoom to and pick out. */
	pick?: string;
};

export type ShareCard = {
	/** A few words above the title: "Atlas · People". */
	kicker: string;
	title: string;
	/** A sentence under the title. */
	line: string;
	map: MapSpec;
	/** A character to draw beside the words, on a score. */
	face?: string | null;
};

const WORLD: MapSpec = { sheet: 'world' };

export const SITE_CARD: ShareCard = {
	kicker: `Atlas · lessons · ${ALL_GAMES.length} games`,
	title: 'Learn the world on a map',
	line: 'Every country, its flag, capital and figures. Then quiz yourself.',
	map: WORLD
};

const PAGES: Record<string, Omit<ShareCard, 'map'>> = {
	'/learn': {
		kicker: 'Learn',
		title: 'Learn the countries',
		line: 'One continent at a time, one country at a time.'
	},
	'/play': {
		kicker: `Play · ${ALL_GAMES.length} games`,
		title: 'Pick a game',
		line: 'Flags, capitals, borders, shapes and a new challenge every day.'
	},
	'/review': {
		kicker: 'Play',
		title: 'Review',
		line: 'The places you missed come back until you know them.'
	},
	'/leaderboard': {
		kicker: 'Play',
		title: 'Leaderboard',
		line: 'Today’s challenge, the longest streaks and the best round of every game.'
	},
	'/atlas/compare': {
		kicker: 'Atlas',
		title: 'Two figures',
		line: 'Every country as a dot, placed by one figure and by another.'
	},
	'/atlas/true-size': {
		kicker: 'Atlas',
		title: 'True size',
		line: 'Drag a country north or south and see how much the map stretches it.'
	},
	'/atlas/projections': {
		kicker: 'Atlas',
		title: 'Projections',
		line: 'The same world four ways, and what each one stretches.'
	},
	'/sources': {
		kicker: 'Learn Maps',
		title: 'Sources and licences',
		line: 'Where the maps and the figures come from.'
	},
	'/privacy': {
		kicker: 'Learn Maps',
		title: 'Privacy',
		line: 'What the site keeps, and how to delete it.'
	},
	'/terms': {
		kicker: 'Learn Maps',
		title: 'Terms',
		line: 'The terms of using the site, in plain words.'
	}
};

/** What a link to a page of the site shows. Every address gets something. */
export function shareCardFor(path: string): ShareCard {
	const parts = path.split('/').filter(Boolean);
	const [first, second] = parts;
	if (!first) return SITE_CARD;

	if (first === 'atlas' && second && Object.hasOwn(LAYER, second)) {
		const layer = LAYER[second];
		const group = GROUPS.find((g) => g.id === layer.group)!.name;
		return {
			kicker: `Atlas · ${group}`,
			title: layer.name,
			line: layer.about,
			map: { sheet: 'world', shade: layer.id }
		};
	}

	if ((first === 'learn' || first === 'quiz') && second && isContinent(second)) {
		const continent = CONTINENTS.find((c) => c.id === second)!;
		const count = countriesIn(second).filter((c) => c.kind === 'country').length;
		return {
			kicker: first === 'learn' ? `Learn · ${count} countries` : `Quiz · ${count} countries`,
			title: continent.name,
			line:
				first === 'learn'
					? 'Step through its countries one by one, then quiz yourself.'
					: 'Find each country on the map, or name the one lit up.',
			map: { sheet: 'world', continent: second }
		};
	}

	const land = LAND[first];
	const game =
		ALL_GAMES.find((g) => g.path === path) ??
		(first === 'quiz' ? ALL_GAMES.find((g) => g.id === 'quiz') : undefined);
	if (game) {
		const group = game.land ?? GAME_GROUPS.find((g) => g.id === game.group)!.name;
		return {
			kicker: `Play · ${group}`,
			title: game.name,
			line: game.blurb,
			map: land ? { sheet: land.id } : WORLD
		};
	}

	if (land) {
		return {
			kicker: second === 'learn' ? `Learn · ${land.count} ${land.many}` : 'One country, closer in',
			title: second === 'learn' ? `The ${land.many} of ${land.the}` : land.name,
			line: second === 'learn' ? `Step through the ${land.many} one by one.` : `${land.tagline}.`,
			map: { sheet: land.id }
		};
	}

	const page = PAGES[path];
	return page ? { ...page, map: WORLD } : SITE_CARD;
}

/** Where a page's picture is: /og/atlas--median-age.png. */
export function shareImageFor(path: string): string {
	return `/og/${pageSlug(path)}.png`;
}

/** A page's address as one word of a file name, and back. */
export function pageSlug(path: string): string {
	return path === '/' ? 'home' : path.slice(1).replaceAll('/', '--');
}

export function pathOfSlug(slug: string): string {
	return slug === 'home' ? '/' : `/${slug.replaceAll('--', '/')}`;
}

/** What a link to one place shows, or null when there is no such place. */
export function placeCard(id: string): ShareCard | null {
	const country = Object.hasOwn(COUNTRY, id) ? COUNTRY[id] : undefined;
	if (!country) return null;
	const continent = CONTINENTS.find((c) => c.id === country.continent)!.name;
	return {
		kicker: `${continent} · ${country.kind === 'country' ? 'country' : 'territory'}`,
		title: country.name,
		line: `Capital: ${country.capital}. Its flag, neighbours and figures are on the map.`,
		map: { sheet: 'world', pick: id }
	};
}

/** Letters the pictures' fonts can draw: a name in another alphabet is left off a picture. */
const DRAWABLE = /^[\u0020-\u007e\u00a0-\u00ff]+$/;

/** What a challenge link shows: the score to beat. */
export function scoreCard(shared: Shared): ShareCard {
	const game = ALL_GAMES.find((g) => g.id === shared.game);
	const who = shared.name && DRAWABLE.test(shared.name) ? shared.name : 'A friend';
	return {
		kicker: `${game?.name ?? 'Learn Maps'} · challenge`,
		title: `Can you beat ${shared.right} of ${shared.total}?`,
		line: `${who} got ${shared.right} of ${shared.total} in ${clock(shared.seconds)}. Same questions for you.`,
		map: WORLD,
		face: shared.character
	};
}

/** The words for a challenge page's own tags, where any alphabet can be shown. */
export function scoreWords(shared: Shared): { title: string; line: string } {
	const game = ALL_GAMES.find((g) => g.id === shared.game)?.name ?? 'Learn Maps';
	const who = shared.name || 'A friend';
	return {
		title: `Can you beat ${shared.right} of ${shared.total} at ${game}?`,
		line: `${who} got ${shared.right} of ${shared.total} in ${clock(shared.seconds)}. Play the same round.`
	};
}

/** Every land's id, for the code that draws their maps. */
export const LAND_IDS: readonly string[] = LANDS.map((l) => l.id);
