// Which words of the tables under ../data are translated. This file is the whole list:
// a field named here reads in the language of the page (./overlay.ts), and every other
// field stays as it is written.
//
// The tables the whole site uses are done when this file is first loaded, which the root
// layout sees to. A land's own table (its states, their capitals and figures) is fetched
// when the land is opened, and is done then: `localizeLand`.
//
// Keep this file free of anything only the site's bundler knows: the script that writes
// out the English for the translators (scripts/i18n-source.ts) loads it with Node.

import { CHARACTERS } from '../data/characters.ts';
import { CONTINENTS, COUNTRIES } from '../data/countries.ts';
import { LANDS } from '../data/lands/index.ts';
import { GAME_KINDS, type LandTable } from '../data/lands/types.ts';
import { GROUPS, LAYERS } from '../data/layers.ts';
import { KINDS, PHYSICAL } from '../data/physical.ts';
import { SOURCES, type Source } from '../data/sources.ts';
import { GAME_GROUPS, GAMES } from '../games/registry.ts';
import { localize, localizeShared } from './overlay.ts';

/** What a figure says about itself. A figure of the world's also has a question to ask. */
const FIGURE = ['name', 'unit', 'suffix', 'prefix', 'about', 'most', 'least'] as const;

// Places. A status ("UN member state") and a region ("West Africa") are the same words
// for many places, so each is translated once.
localize('continents', CONTINENTS, ['name']);
localize('countries', COUNTRIES, ['name', 'capital', 'ownName']);
localizeShared('statuses', COUNTRIES, 'status');
localizeShared('regions', COUNTRIES, 'region');

// Rivers, lakes, ranges, deserts and seas, and what each kind is called.
localize('features', PHYSICAL, ['name']);
localize('feature-kinds', KINDS, ['one', 'many']);

// Figures.
localize('figure-groups', GROUPS, ['name']);
localize('figures', LAYERS, [...FIGURE, 'question']);

// Games.
localize('game-groups', GAME_GROUPS, ['name']);
localize('games', GAMES, ['name', 'blurb']);

// The lands, as the lists of them show each, and each land's games.
localize('lands', LANDS, ['name', 'the', 'one', 'many', 'title', 'tagline']);
for (const land of LANDS) {
	for (const kind of GAME_KINDS) {
		const game = land.games[kind];
		if (game) localize('land-games', [game], ['name', 'blurb'], () => `${land.id}/${kind}`);
	}
}

// The animals a player can choose for a picture.
localize('animals', CHARACTERS, ['name', 'homeName', 'about']);

// What the site takes from each source. The names of the works and of the people who
// publish them, and the words a publisher asks to be shown, stay as they are.
const sources: Record<string, Source> = SOURCES;
localize('sources', Object.values(sources), ['note'], (source) =>
	Object.keys(sources).find((id) => sources[id] === source)!
);

/**
 * Makes a land's own table read in the language of the page: its regions, its units with
 * their capitals, biggest cities and highest points, its figures, and what it says about
 * where its figures come from. Safe to call more than once.
 */
export function localizeLand(table: LandTable): void {
	const of = (id: string) => `${table.id}/${id}`;
	localize(
		'land-tables',
		[table],
		[
			'example',
			'regionLabel',
			'joinedLabel',
			'figuresFrom',
			'figuresTitle',
			'figuresIntro',
			'figuresLicence',
			'figuresNote'
		]
	);
	localize('land-regions', table.regions, ['name']);
	localize('units', table.units, ['name', 'capital', 'city', 'peak', 'note']);
	localizeShared('unit-kinds', table.units, 'kind', table.id);
	localizeShared('unit-languages', table.units, 'languages', table.id);
	localize('land-figure-groups', table.groups, ['name'], (group) => of(group.id));
	localize('land-figures', table.layers, FIGURE, (layer) => of(layer.id));
}
