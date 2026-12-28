// The 50 states of the United States: the facts the USA section teaches. Their shapes
// live in ./generated (see scripts/build-usa.ts).
// Keep this file free of imports: the build script loads it directly with Node.

/** The four regions the Census Bureau sorts the states into. */
export const US_REGIONS = [
	{ id: 'us-northeast', name: 'Northeast' },
	{ id: 'us-midwest', name: 'Midwest' },
	{ id: 'us-south', name: 'South' },
	{ id: 'us-west', name: 'West' }
] as const;

export type UsRegionId = (typeof US_REGIONS)[number]['id'];

/** The whole country, as a place to play: every state. Also the map's widest view. */
export const USA = 'usa';

export type State = {
	/** "us-new-york". The prefix keeps Georgia the state apart from Georgia the country. */
	id: string;
	name: string;
	/** The two letters the post office writes: "NY". */
	code: string;
	capital: string;
	region: UsRegionId;
	/** The year it became a state. */
	joined: number;
	/** Its place in the order the states joined: 1 for Delaware, 50 for Hawaii. */
	order: number;
};

type Def = [name: string, code: string, capital: string, joined: number, order: number];

// In teaching order: region by region, and within a region roughly as the eye crosses
// the map. states.test.ts counts them and checks the order of joining.
const STATES_BY_REGION: Record<UsRegionId, Def[]> = {
	'us-northeast': [
		['Maine', 'ME', 'Augusta', 1820, 23],
		['New Hampshire', 'NH', 'Concord', 1788, 9],
		['Vermont', 'VT', 'Montpelier', 1791, 14],
		['Massachusetts', 'MA', 'Boston', 1788, 6],
		['Rhode Island', 'RI', 'Providence', 1790, 13],
		['Connecticut', 'CT', 'Hartford', 1788, 5],
		['New York', 'NY', 'Albany', 1788, 11],
		['New Jersey', 'NJ', 'Trenton', 1787, 3],
		['Pennsylvania', 'PA', 'Harrisburg', 1787, 2]
	],
	'us-midwest': [
		['Ohio', 'OH', 'Columbus', 1803, 17],
		['Michigan', 'MI', 'Lansing', 1837, 26],
		['Indiana', 'IN', 'Indianapolis', 1816, 19],
		['Illinois', 'IL', 'Springfield', 1818, 21],
		['Wisconsin', 'WI', 'Madison', 1848, 30],
		['Minnesota', 'MN', 'Saint Paul', 1858, 32],
		['Iowa', 'IA', 'Des Moines', 1846, 29],
		['Missouri', 'MO', 'Jefferson City', 1821, 24],
		['North Dakota', 'ND', 'Bismarck', 1889, 39],
		['South Dakota', 'SD', 'Pierre', 1889, 40],
		['Nebraska', 'NE', 'Lincoln', 1867, 37],
		['Kansas', 'KS', 'Topeka', 1861, 34]
	],
	'us-south': [
		['Delaware', 'DE', 'Dover', 1787, 1],
		['Maryland', 'MD', 'Annapolis', 1788, 7],
		['Virginia', 'VA', 'Richmond', 1788, 10],
		['West Virginia', 'WV', 'Charleston', 1863, 35],
		['Kentucky', 'KY', 'Frankfort', 1792, 15],
		['North Carolina', 'NC', 'Raleigh', 1789, 12],
		['South Carolina', 'SC', 'Columbia', 1788, 8],
		['Tennessee', 'TN', 'Nashville', 1796, 16],
		['Georgia', 'GA', 'Atlanta', 1788, 4],
		['Florida', 'FL', 'Tallahassee', 1845, 27],
		['Alabama', 'AL', 'Montgomery', 1819, 22],
		['Mississippi', 'MS', 'Jackson', 1817, 20],
		['Arkansas', 'AR', 'Little Rock', 1836, 25],
		['Louisiana', 'LA', 'Baton Rouge', 1812, 18],
		['Oklahoma', 'OK', 'Oklahoma City', 1907, 46],
		['Texas', 'TX', 'Austin', 1845, 28]
	],
	'us-west': [
		['Montana', 'MT', 'Helena', 1889, 41],
		['Idaho', 'ID', 'Boise', 1890, 43],
		['Wyoming', 'WY', 'Cheyenne', 1890, 44],
		['Colorado', 'CO', 'Denver', 1876, 38],
		['New Mexico', 'NM', 'Santa Fe', 1912, 47],
		['Arizona', 'AZ', 'Phoenix', 1912, 48],
		['Utah', 'UT', 'Salt Lake City', 1896, 45],
		['Nevada', 'NV', 'Carson City', 1864, 36],
		['Washington', 'WA', 'Olympia', 1889, 42],
		['Oregon', 'OR', 'Salem', 1859, 33],
		['California', 'CA', 'Sacramento', 1850, 31],
		['Alaska', 'AK', 'Juneau', 1959, 49],
		['Hawaii', 'HI', 'Honolulu', 1959, 50]
	]
};

/** "New York" -> "us-new-york". */
export function stateId(name: string): string {
	return `us-${name.toLowerCase().replaceAll(' ', '-')}`;
}

/** Every state, in teaching order. */
export const STATES: State[] = US_REGIONS.flatMap((region) =>
	STATES_BY_REGION[region.id].map(([name, code, capital, joined, order]): State => ({
		id: stateId(name),
		name,
		code,
		capital,
		region: region.id,
		joined,
		order
	}))
);

export const STATE: Record<string, State> = Object.fromEntries(STATES.map((s) => [s.id, s]));

export function isUsRegion(value: string): value is UsRegionId {
	return US_REGIONS.some((r) => r.id === value);
}

export function usRegionName(id: UsRegionId): string {
	return US_REGIONS.find((r) => r.id === id)!.name;
}

/** What a round's "where" is called: a region's name, or "All 50 states". */
export function usScopeName(scope: string): string {
	return isUsRegion(scope) ? usRegionName(scope) : 'All 50 states';
}

/** The states a round can ask about: one region's, or all of them. */
export function statePool(scope: string): State[] {
	return isUsRegion(scope) ? STATES.filter((s) => s.region === scope) : STATES;
}

/** The states grouped under their region, in teaching order. */
export function statesByRegion(): { region: UsRegionId; name: string; states: State[] }[] {
	return US_REGIONS.map((r) => ({ region: r.id, name: r.name, states: statePool(r.id) }));
}

/** Where a round can be played, as a setup offers it: everywhere, or one region. */
export const US_SCOPES: readonly { id: string; name: string; detail: string }[] = [
	{ id: USA, name: 'All 50', detail: 'Every state' },
	...US_REGIONS.map((r) => ({
		id: r.id,
		name: r.name,
		detail: `${statePool(r.id).length} states`
	}))
];
