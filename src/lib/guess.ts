// The Shapes game's own rules: which outlines are easy, matching what was typed to a
// country, and the hints given after a wrong guess. Pure functions, like quiz.ts.
import { continentName, quizPool, type Country } from './data/countries.ts';

export type Level = 'easy' | 'hard' | 'all';

/**
 * The easy outlines: the biggest countries (about a million km² or more) and smaller
 * ones whose shape is widely known, such as Italy or Japan. Everything else is hard:
 * small countries, island groups that are only dots, and shapes with nothing to tell
 * them apart. This is a judgement, so edit the list freely.
 */
export const EASY: ReadonlySet<string> = new Set([
	// Africa
	...['algeria', 'dr-congo', 'sudan', 'libya', 'chad', 'niger', 'angola', 'mali'],
	...['south-africa', 'ethiopia', 'mauritania', 'egypt', 'madagascar', 'somalia'],
	// Asia
	...['china', 'india', 'kazakhstan', 'saudi-arabia', 'indonesia', 'iran', 'mongolia'],
	...['japan', 'turkey', 'pakistan', 'thailand', 'vietnam', 'philippines', 'malaysia'],
	...['south-korea', 'sri-lanka'],
	// Europe
	...['russia', 'italy', 'united-kingdom', 'france', 'spain', 'germany', 'norway', 'sweden'],
	...['finland', 'greece', 'iceland', 'ireland', 'portugal', 'denmark', 'ukraine', 'croatia'],
	// North America
	...['canada', 'united-states', 'mexico', 'cuba', 'panama', 'greenland'],
	// South America
	...['brazil', 'argentina', 'peru', 'colombia', 'bolivia', 'chile'],
	// Oceania
	...['australia', 'new-zealand', 'papua-new-guinea']
]);

/** The places a Shapes round can show: a quiz pool, narrowed to easy or hard outlines. */
export function shapePool(scope: string, territories: boolean, level: Level): Country[] {
	const places = quizPool(scope, territories);
	if (level === 'all') return places;
	return places.filter((c) => EASY.has(c.id) === (level === 'easy'));
}

/** Other names people type, by country id. */
export const ALSO: Record<string, string[]> = {
	'united-states': ['USA', 'America'],
	'united-kingdom': ['UK', 'Great Britain', 'Britain'],
	'united-arab-emirates': ['UAE'],
	'dr-congo': ['Democratic Republic of the Congo', 'DRC', 'Congo-Kinshasa'],
	'republic-of-the-congo': ['Congo-Brazzaville'],
	'cote-d-ivoire': ['Ivory Coast'],
	'cabo-verde': ['Cape Verde'],
	czechia: ['Czech Republic'],
	eswatini: ['Swaziland'],
	myanmar: ['Burma'],
	'timor-leste': ['East Timor'],
	turkey: ['Türkiye'],
	netherlands: ['Holland'],
	'north-macedonia': ['Macedonia'],
	'vatican-city': ['Holy See']
};

/** "Côte d'Ivoire" -> "cote d ivoire": what is compared, so accents and case never matter. */
export function fold(text: string): string {
	return text
		.normalize('NFD')
		.replace(/[̀-ͯ]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, ' ')
		.trim();
}

/**
 * Ids of the places that match what has been typed so far, best first: a name that
 * starts with it, then a word in a name that starts with it, then a name containing it.
 */
export function suggest(
	typed: string,
	places: readonly { id: string; name: string }[],
	limit = 6
): string[] {
	const query = fold(typed);
	if (!query) return [];
	const rank = (name: string) => {
		const folded = fold(name);
		if (folded.startsWith(query)) return 0;
		if (folded.includes(` ${query}`)) return 1;
		return folded.includes(query) ? 2 : 3;
	};
	return places
		.map((place) => ({
			place,
			rank: Math.min(...[place.name, ...(ALSO[place.id] ?? [])].map(rank))
		}))
		.filter((match) => match.rank < 3)
		.sort((a, b) => a.rank - b.rank || a.place.name.localeCompare(b.place.name))
		.slice(0, limit)
		.map((match) => match.place.id);
}

export type Hint = { label: string; value: string };

/**
 * Hints for a country, vaguest first; each wrong guess shows the next one.
 * `world` is false when the round is about one continent, which is then no hint at all.
 */
export function hintsFor(country: Country, neighbours: readonly string[], world: boolean): Hint[] {
	const continent = continentName(country.continent);
	const hints: Hint[] = [];
	if (world) hints.push({ label: 'Continent', value: continent });
	if (country.kind === 'territory') hints.push({ label: 'Status', value: country.status });
	else if (country.region !== continent) hints.push({ label: 'Region', value: country.region });
	const more = neighbours.length - 3;
	hints.push({
		label: 'Borders',
		value: !neighbours.length
			? 'No land borders'
			: neighbours.slice(0, 3).join(', ') + (more > 0 ? ` and ${more} more` : '')
	});
	hints.push({ label: 'Capital', value: country.capital });
	return hints;
}
