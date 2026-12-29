// What a link to each page shows when it is pasted somewhere: a few words and a map. The
// words go in the page's tags; the map and the words are drawn into its picture
// (server/card.ts). The words are those of the language in use: a picture is asked for at
// an address with no language in it, which the server answers in English (hooks.server.ts).

import { COUNTRY, CONTINENTS, countriesIn, isContinent } from './data/countries.ts';
import { LAND, LANDS } from './data/lands/index.ts';
import { GROUPS, LAYER } from './data/layers.ts';
import { clock } from './games/ranked.ts';
import { ALL_GAMES, GAME_GROUPS } from './games/registry.ts';
import { m, type Messages } from './i18n/index.ts';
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

/** The site's own card: the home page, and any address with no card of its own. */
export function siteCard(): ShareCard {
	const words = m.round.share.cards.site;
	return {
		kicker: words.kicker(ALL_GAMES.length),
		title: words.title,
		line: words.line,
		map: WORLD
	};
}

/** The pages with a card of fixed words: where each one's words are (`m.round.share.cards.pages`). */
const PAGES: Record<string, keyof Messages['round']['share']['cards']['pages']> = {
	'/learn': 'learn',
	'/review': 'review',
	'/leaderboard': 'leaderboard',
	'/atlas/compare': 'compare',
	'/atlas/true-size': 'trueSize',
	'/atlas/projections': 'projections',
	'/sources': 'sources',
	'/privacy': 'privacy',
	'/terms': 'terms'
};

/** What a link to a page of the site shows. Every address gets something. */
export function shareCardFor(path: string): ShareCard {
	const parts = path.split('/').filter(Boolean);
	const [first, second] = parts;
	if (!first) return siteCard();
	const words = m.round.share.cards;

	if (first === 'atlas' && second && Object.hasOwn(LAYER, second)) {
		const layer = LAYER[second];
		const group = GROUPS.find((g) => g.id === layer.group)!.name;
		return {
			kicker: words.atlasKicker(group),
			title: layer.name,
			line: layer.about,
			map: { sheet: 'world', shade: layer.id }
		};
	}

	if ((first === 'learn' || first === 'quiz') && second && isContinent(second)) {
		const continent = CONTINENTS.find((c) => c.id === second)!;
		const count = countriesIn(second).filter((c) => c.kind === 'country').length;
		const quiz = ALL_GAMES.find((g) => g.id === 'quiz')!.name;
		return {
			kicker: first === 'learn' ? words.learnKicker(count) : words.quizKicker(quiz, count),
			title: continent.name,
			line: first === 'learn' ? words.learnLine : words.quizLine,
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
			kicker: words.gameKicker(group),
			title: game.name,
			line: game.blurb,
			map: land ? { sheet: land.id } : WORLD
		};
	}

	if (land) {
		const learn = second === 'learn';
		return {
			kicker: learn
				? words.landLearnKicker(land.count, land.many)
				: GAME_GROUPS.find((g) => g.id === 'lands')!.name,
			title: learn ? words.landLearnTitle(land.many, land.the) : land.name,
			line: learn ? words.landLearnLine(land.many) : words.landLine(land.tagline),
			map: { sheet: land.id }
		};
	}

	if (path === '/play') {
		const { kicker, title, line } = words.play;
		return { kicker: kicker(ALL_GAMES.length), title, line, map: WORLD };
	}
	const page = Object.hasOwn(PAGES, path) ? words.pages[PAGES[path]] : undefined;
	return page ? { ...page, map: WORLD } : siteCard();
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
	const words = m.round.share.cards;
	return {
		kicker:
			country.kind === 'country'
				? words.countryKicker(continent)
				: words.territoryKicker(continent),
		title: country.name,
		line: words.placeLine(country.capital),
		map: { sheet: 'world', pick: id }
	};
}

/** Letters the pictures' fonts can draw: a name in another alphabet is left off a picture. */
const DRAWABLE = /^[\u0020-\u007e\u00a0-\u00ff]+$/;

/** What a challenge link shows: the score to beat. */
export function scoreCard(shared: Shared): ShareCard {
	const game = ALL_GAMES.find((g) => g.id === shared.game);
	const who = shared.name && DRAWABLE.test(shared.name) ? shared.name : '';
	const words = m.round.share.cards;
	return {
		kicker: words.scoreKicker(game?.name ?? ''),
		title: words.scoreTitle(shared.right, shared.total),
		line: words.scoreLine(who, shared.right, shared.total, clock(shared.seconds)),
		map: WORLD,
		face: shared.character
	};
}

/** The words for a challenge page's own tags, where any alphabet can be shown. */
export function scoreWords(shared: Shared): { title: string; line: string } {
	const game = ALL_GAMES.find((g) => g.id === shared.game)?.name ?? '';
	const words = m.round.share.cards;
	return {
		title: words.scoreTitleAt(shared.right, shared.total, game),
		line: words.scoreLinePlay(shared.name, shared.right, shared.total, clock(shared.seconds))
	};
}

/** Every land's id, for the code that draws their maps. */
export const LAND_IDS: readonly string[] = LANDS.map((l) => l.id);
