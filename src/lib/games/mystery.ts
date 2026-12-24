// Mystery place: a place is described by its figures, one clue at a time, each clue
// giving more away than the last, and the learner names it. Built on the model of each
// place (../profile.ts). Pure rules; the page is routes/play/mystery-place.
import type { Layer } from '../data/layers.ts';
import { ordinal, sayShare, write } from '../figures.ts';
import { sayStandout, type Fact, type Profile } from '../profile.ts';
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
	const them = profile.kind === 'country' ? 'countries' : 'places';
	const clues: Clue[] = [];

	const sizes = [
		facts.population && `${write(layer('population'), facts.population.value)} people`,
		facts.area && `${write(layer('area'), facts.area.value)} of land and lakes`
	].filter((part) => !!part);
	clues.push({
		kind: 'size',
		text: sizes.length
			? `It has ${sizes.join(' and ')}.`
			: `It is in the ${profile.north ? 'northern' : 'southern'} half of the world.`
	});

	for (const { fact, end, place } of tellingFacts(profile, layer)) {
		const l = layer(fact.layer);
		const share = fact.share !== null ? `, ${sayShare(fact.share)} of the total` : '';
		clues.push({
			kind: 'figure',
			text: `${l.name}: ${write(l, fact.value)}${share}. That is ${sayStandout({ end, place, joint: fact.level > 1 }, ordinal)} of ${fact.rank.of} ${them}.`
		});
	}

	const coast = profile.landlocked ? 'has no coast' : profile.alone ? 'is surrounded by sea' : null;
	clues.push({
		kind: 'where',
		text: `It is in ${profile.continentName}${coast ? ` and ${coast}` : ''}.`
	});

	const count = profile.neighbours.length;
	// A neighbour whose name holds this one's ("Nigeria" for Niger) would give it away.
	const named = profile.neighbours.map(nameOf).find((name) => !says(name, profile.name));
	clues.push({
		kind: 'borders',
		text: !count
			? `It shares no land border with anywhere, and its middle is ${Math.abs(profile.lat).toFixed(0)}° ${profile.north ? 'north' : 'south'} of the equator.`
			: count === 1
				? `It borders one place only${named ? `: ${named}` : ''}.`
				: `It borders ${count} places${named ? `, ${named} among them` : ''}.`
	});

	// A capital named after its country ("Mexico City") says too much; the first letter
	// of the name is given in its place.
	const capital = !says(profile.capital, profile.name) && !says(profile.name, profile.capital);
	const letters = profile.name.replace(/[^\p{L}]/gu, '').length;
	clues.push({
		kind: 'name',
		text:
			capital && !/^none\b/i.test(profile.capital)
				? `Its capital is ${profile.capital}.`
				: `Its name begins with ${profile.name[0]} and has ${letters} letters.`
	});

	return clues;
}

/** A round: `length` places from the pool, in a random order. */
export function buildMystery(pool: readonly string[], length: number, rng: Rng): Question[] {
	return shuffle(pool, rng)
		.slice(0, Math.max(1, length))
		.map((target) => ({ kind: 'mystery', target, options: [] }));
}
