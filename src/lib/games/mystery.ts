// Mystery place: a place is described by its figures, one clue at a time, each clue
// giving more away than the last, and the learner names it. Built on the model of each
// place (../profile.ts). Pure rules; the page is routes/play/mystery-place.
import { COUNTRY } from '../data/countries.ts';
import type { Layer } from '../data/layers.ts';
import { sayShare, write } from '../figures.ts';
import { lang, m } from '../i18n/index.ts';
import { english } from '../i18n/overlay.ts';
import type { Fact, Profile } from '../profile.ts';
import { shuffle, type Question, type Rng } from '../quiz.ts';

export type ClueKind = 'size' | 'figure' | 'where' | 'borders' | 'name';

export type Clue = { kind: ClueKind; text: string };

/** A place needs this many figures besides its size to be described by them. */
export const FIGURES_NEEDED = 6;
/** How many clues are about figures. */
const FIGURE_CLUES = 2;

const fold = (text: string) =>
	text
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase();

/** Whether saying `text` would give `name` away. */
function says(text: string, name: string): boolean {
	return fold(text).includes(fold(name));
}

/**
 * The first letter of a name as its script counts letters: a letter with its marks, or a
 * whole syllable block, and never half of one.
 */
export function firstLetter(name: string): string {
	const letters = new Intl.Segmenter(lang().tag, { granularity: 'grapheme' });
	for (const { segment } of letters.segment(name)) return segment;
	return '';
}

/** Whether a place has enough figures to be described by them. */
export function describable(profile: Profile): boolean {
	const others = Object.keys(profile.facts).filter((id) => id !== 'population' && id !== 'area');
	return others.length >= FIGURES_NEEDED;
}

/**
 * The figures that say most about a place: the ones that put it nearest the top or the
 * bottom, one from each kind of figure before a second from any. Its size has a clue of
 * its own and is left out, and so is coming last among the growers of a crop.
 */
export function tellingFacts(
	profile: Profile,
	layer: (id: string) => Layer,
	count = FIGURE_CLUES
): { fact: Fact; end: 'top' | 'bottom'; place: number }[] {
	const ranked = Object.values(profile.facts)
		.filter((fact) => fact.layer !== 'population' && fact.layer !== 'area')
		.map((fact) => {
			const top = layer(fact.layer).sparse || fact.rank.place <= fact.fromLowest.place;
			const place = top ? fact.rank.place : fact.fromLowest.place;
			// How many are at least as extreme: a place level with a hundred others at the
			// top (electricity for everyone) is not told apart by it.
			const reach = (place - 1 + fact.level) / fact.rank.of;
			return { fact, end: top ? ('top' as const) : ('bottom' as const), place, reach };
		})
		.sort((a, b) => a.reach - b.reach);
	const picked: typeof ranked = [];
	const groups = new Set<string>();
	for (const pass of [true, false]) {
		for (const entry of ranked) {
			if (picked.length === count) break;
			const group = layer(entry.fact.layer).group;
			if (picked.includes(entry) || (pass && groups.has(group))) continue;
			picked.push(entry);
			groups.add(group);
		}
	}
	return picked;
}

/**
 * The clues for a place, the vaguest first: how big it is, two figures it stands out
 * for, which continent it is in, what it borders, and last its capital. No clue says the
 * place's own name.
 */
export function cluesFor(
	profile: Profile,
	layer: (id: string) => Layer,
	nameOf: (id: string) => string
): Clue[] {
	const { facts } = profile;
	const say = m.games.mystery;
	const clues: Clue[] = [];

	const people = facts.population && write(layer('population'), facts.population.value);
	const area = facts.area && write(layer('area'), facts.area.value);
	clues.push({
		kind: 'size',
		text:
			people && area
				? say.sizeBoth(people, area)
				: people
					? say.sizePeople(people)
					: area
						? say.sizeArea(area)
						: profile.north
							? say.northHalf
							: say.southHalf
	});

	for (const { fact, end, place } of tellingFacts(profile, layer)) {
		const l = layer(fact.layer);
		clues.push({
			kind: 'figure',
			text: say.figure({
				name: l.name,
				figure: write(l, fact.value),
				share: fact.share !== null ? sayShare(fact.share) : null,
				end,
				place,
				joint: fact.level > 1,
				of: fact.rank.of,
				countries: profile.kind === 'country'
			})
		});
	}

	clues.push({
		kind: 'where',
		text: profile.landlocked
			? say.inContinentNoCoast(profile.continentName)
			: profile.alone
				? say.inContinentIsland(profile.continentName)
				: say.inContinent(profile.continentName)
	});

	const count = profile.neighbours.length;
	// A neighbour whose name holds this one's ("Nigeria" for Niger) would give it away.
	const named = profile.neighbours.map(nameOf).find((name) => !says(name, profile.name));
	const middle = Math.abs(profile.lat);
	clues.push({
		kind: 'borders',
		text: !count
			? profile.north
				? say.noNeighboursNorth(middle)
				: say.noNeighboursSouth(middle)
			: count === 1
				? named
					? say.oneNeighbour(named)
					: say.oneNeighbourUnnamed
				: named
					? say.neighbours(count, named)
					: say.neighboursUnnamed(count)
	});

	// A capital named after its country ("Mexico City") says too much; the first letter
	// of the name is given in its place.
	const country = COUNTRY[profile.id];
	const none = country && /^none\b/i.test(english(country, 'capital'));
	const capital =
		!none && !says(profile.capital, profile.name) && !says(profile.name, profile.capital);
	const letters = profile.name.replace(/[^\p{L}]/gu, '').length;
	clues.push({
		kind: 'name',
		text: capital
			? say.capital(profile.capital)
			: say.firstLetter(firstLetter(profile.name), letters)
	});

	return clues;
}

/** A round: `length` places from the pool, in a random order. */
export function buildMystery(pool: readonly string[], length: number, rng: Rng): Question[] {
	return shuffle(pool, rng)
		.slice(0, Math.max(1, length))
		.map((target) => ({ kind: 'mystery', target, options: [] }));
}
