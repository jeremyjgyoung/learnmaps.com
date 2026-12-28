// The Shapes game's own rules: which outlines are easy, matching what was typed to a
// country, and the hints given after a wrong guess. Pure functions, like quiz.ts.
import { continentName, quizPool, slug, type Country } from './data/countries.ts';

export type Level = 'easy' | 'medium' | 'hard';

// How hard an outline is to name comes down to two things: how big the country is and
// how distinctive its shape is. The lists are a judgement, so edit them freely.

/**
 * The easy outlines: the very biggest countries (about 1.5 million km² or more) and the
 * shapes nearly everyone knows, such as Italy or Japan.
 */
export const EASY: ReadonlySet<string> = new Set([
	// Africa
	...['algeria', 'dr-congo', 'sudan', 'libya', 'egypt', 'south-africa', 'madagascar', 'somalia'],
	// Asia
	...['china', 'india', 'kazakhstan', 'saudi-arabia', 'indonesia', 'iran', 'mongolia'],
	...['japan', 'turkey', 'thailand', 'vietnam', 'philippines'],
	// Europe
	...['russia', 'italy', 'united-kingdom', 'france', 'spain', 'germany', 'norway', 'sweden'],
	...['greece', 'iceland', 'ireland'],
	// North America
	...['canada', 'united-states', 'mexico', 'cuba', 'greenland'],
	// South America
	...['brazil', 'argentina', 'chile'],
	// Oceania
	...['australia', 'new-zealand']
]);

/**
 * The medium outlines: the other big countries (about half a million km² or more) and
 * smaller ones with a shape that stands out, such as Portugal or Nepal.
 */
export const MEDIUM: ReadonlySet<string> = new Set([
	// Africa
	...['chad', 'niger', 'angola', 'mali', 'ethiopia', 'mauritania', 'tanzania', 'nigeria'],
	...['namibia', 'mozambique', 'zambia', 'south-sudan', 'central-african-republic'],
	...['botswana', 'kenya', 'morocco', 'tunisia', 'cameroon', 'senegal', 'gambia'],
	...['western-sahara'],
	// Asia
	...['pakistan', 'myanmar', 'afghanistan', 'yemen', 'iraq', 'uzbekistan', 'oman', 'malaysia'],
	...['south-korea', 'north-korea', 'taiwan', 'sri-lanka', 'nepal', 'bangladesh', 'israel'],
	...['laos'],
	// Europe
	...['ukraine', 'finland', 'poland', 'romania', 'portugal', 'denmark', 'netherlands'],
	...['switzerland', 'austria', 'czechia', 'croatia', 'cyprus'],
	// North America
	...['panama', 'guatemala', 'honduras', 'nicaragua', 'costa-rica', 'haiti'],
	...['dominican-republic', 'jamaica', 'puerto-rico'],
	// South America
	...['peru', 'colombia', 'bolivia', 'venezuela', 'ecuador', 'paraguay', 'uruguay'],
	// Oceania
	...['papua-new-guinea', 'fiji', 'new-caledonia']
]);

/** Everything not listed is hard: small countries, scattered islands and plain shapes. */
export function levelOf(id: string): Level {
	return EASY.has(id) ? 'easy' : MEDIUM.has(id) ? 'medium' : 'hard';
}

/** The places a Shapes round can show: a quiz pool, narrowed to one level unless 'all'. */
export function shapePool(scope: string, territories: boolean, level: Level | 'all'): Country[] {
	const places = quizPool(scope, territories);
	return level === 'all' ? places : places.filter((c) => levelOf(c.id) === level);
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
	return slug(text).replaceAll('-', ' ');
}

/**
 * Ids of the places that match what has been typed so far, best first: a name that
 * starts with it, then a word in a name that starts with it, then a name containing it.
 * A place's other names count too: its own `also` when it has one (a capital's, say),
 * or else the country's in `ALSO`.
 */
export function suggest(
	typed: string,
	places: readonly { id: string; name: string; also?: readonly string[] }[],
	limit = 6
): string[] {
	const query = fold(typed);
	if (!query) return [];
	const run = query.replaceAll(' ', '');
	const rank = (name: string) => {
		const folded = fold(name);
		// "ndj" starts "N'Djamena": a gap the name has and the typing has not is no matter.
		if (folded.startsWith(query) || folded.replaceAll(' ', '').startsWith(run)) return 0;
		if (folded.includes(` ${query}`)) return 1;
		return folded.includes(query) ? 2 : 3;
	};
	return places
		.map((place) => ({
			place,
			rank: Math.min(...[place.name, ...(place.also ?? ALSO[place.id] ?? [])].map(rank))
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
