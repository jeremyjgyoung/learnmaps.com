// A map where area stands for something else: each country is redrawn, about its own
// middle, as big as its share of a total such as people or forest. Countries only
// shrink, so they never overlap. Pure functions; MapView does the drawing (`resize`).

/** A total a country's area can stand for. */
export type Total = {
	id: string;
	name: string;
	/** The Atlas layer it is made from, and goes with. */
	layer: string;
	/** A share (per cent) is turned into a total by multiplying by this layer. */
	of?: string;
	/** What the areas show, to finish "Each place is drawn as big as its share of …". */
	what: string;
};

export const TOTALS: readonly Total[] = [
	{ id: 'people', name: 'People', layer: 'population', what: 'the people' },
	{
		id: 'city-people',
		name: 'People in cities',
		layer: 'cities',
		of: 'population',
		what: 'the people who live in cities'
	},
	{ id: 'forest-area', name: 'Forest', layer: 'forest', of: 'area', what: 'the forest' },
	{ id: 'farmland-area', name: 'Farmland', layer: 'farmland', of: 'area', what: 'the farmland' },
	{
		id: 'protected-area',
		name: 'Protected land',
		layer: 'protected',
		of: 'area',
		what: 'the protected land'
	}
];

export const TOTAL: Record<string, Total> = Object.fromEntries(TOTALS.map((t) => [t.id, t]));

/** The total that goes with an Atlas layer, if it has one. */
export function totalFor(layer: string): Total | undefined {
	return TOTALS.find((t) => t.layer === layer);
}

type Values = Readonly<Record<string, number>>;

/** Each place's amount of a total. A place missing either figure is left out. */
export function amountsOf(
	total: Total,
	values: (layer: string) => Values | undefined
): Record<string, number> | null {
	const share = values(total.layer);
	const whole = total.of ? values(total.of) : undefined;
	if (!share || (total.of && !whole)) return null;
	const out: Record<string, number> = {};
	for (const [id, n] of Object.entries(share)) {
		if (!whole) out[id] = n;
		else if (id in whole) out[id] = (n / 100) * whole[id];
	}
	return out;
}

/**
 * Smaller than this on the map (in map units, squared) and a place cannot set the
 * scale: Singapore is so crowded that every country would shrink to a dot beside it.
 */
export const SIZEABLE = 20;

export type Cartogram = {
	/** How much to redraw a place by: 1 leaves it alone, 0 makes it vanish. */
	scale: (id: string) => number;
	/** The place that keeps its size, with more of the total for its area than any other. */
	anchor: string | null;
};

/**
 * The scale for each of `ids` so that its drawn area matches its amount. The sizeable
 * place with the most for its area keeps its size and the rest shrink to match. A place
 * with no amount vanishes; one too small to have an area on the map is left as it is.
 */
export function cartogram(
	amounts: Values,
	ids: readonly string[],
	areaOf: (id: string) => number
): Cartogram {
	const dense = (id: string) => amounts[id] / areaOf(id);
	let anchor: string | null = null;
	for (const id of ids) {
		if (!(id in amounts) || areaOf(id) < SIZEABLE) continue;
		if (!anchor || dense(id) > dense(anchor)) anchor = id;
	}
	const most = anchor ? dense(anchor) : 0;
	const scales = new Map<string, number>();
	for (const id of ids) {
		if (areaOf(id) <= 0) scales.set(id, 1);
		else if (!(id in amounts) || !most) scales.set(id, 0);
		else scales.set(id, Math.min(1, Math.sqrt(dense(id) / most)));
	}
	// A place that was not asked about is not part of the comparison, so it vanishes too.
	return { scale: (id) => scales.get(id) ?? 0, anchor };
}
