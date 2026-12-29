// A map where area stands for something else: each country is redrawn, about its own
// middle, as big as its share of a total such as people or forest. Countries only
// shrink, so they never overlap. Pure functions; MapView does the drawing (`resize`).
import { m, type Messages } from '#lib/i18n/index.ts';

/** A total a country's area can stand for. */
export type Total = {
	id: TotalId;
	/** Its name in the language of the page: "People in cities". */
	readonly name: string;
	/** The Atlas layer it is made from, and goes with. */
	layer: string;
	/** A share (per cent) is turned into a total by multiplying by this layer. */
	of?: string;
	/** A figure for each person (or each km²) is turned into a total by multiplying by this layer. */
	each?: string;
	/**
	 * Only the places that make some have a figure, so a place without one has none and
	 * rightly vanishes: a crop. Otherwise a missing figure is a gap in the data.
	 */
	sparse?: true;
};

/** The totals have their words in the messages (`m.atlas.totals`), by these ids. */
export type TotalId = keyof Messages['atlas']['totals'];

const ROWS: readonly Omit<Total, 'name'>[] = [
	{ id: 'people', layer: 'population' },
	{ id: 'city-people', layer: 'cities', of: 'population' },
	{ id: 'forest-area', layer: 'forest', of: 'area' },
	{ id: 'farmland-area', layer: 'farmland', of: 'area' },
	{ id: 'protected-area', layer: 'protected', of: 'area' },
	{ id: 'earnings', layer: 'income', each: 'population' },
	{ id: 'co2-total', layer: 'co2', each: 'population' },
	{ id: 'fish-catch', layer: 'fish' },
	{ id: 'coffee-crop', layer: 'coffee', sparse: true },
	{ id: 'cocoa-crop', layer: 'cocoa', sparse: true },
	{ id: 'rice-crop', layer: 'rice', sparse: true },
	{ id: 'wheat-crop', layer: 'wheat', sparse: true },
	{ id: 'banana-crop', layer: 'bananas', sparse: true },
	{ id: 'sugar-cane-crop', layer: 'sugar-cane', sparse: true },
	{ id: 'palm-oil-crop', layer: 'palm-oil', sparse: true }
];

// A name is read when it is drawn, so it is in the language of the page.
export const TOTALS: readonly Total[] = ROWS.map((row) => ({
	...row,
	get name() {
		return m.atlas.totals[row.id].name;
	}
}));

export const TOTAL: Record<string, Total> = Object.fromEntries(TOTALS.map((t) => [t.id, t]));

/** The total that goes with an Atlas layer, if it has one. */
export function totalFor(layer: string): Total | undefined {
	return TOTALS.find((t) => t.layer === layer);
}

type Values = Readonly<Record<string, number>>;

/** Each place's amount of a total. A place missing a figure it needs is left out. */
export function amountsOf(
	total: Total,
	values: (layer: string) => Values | undefined
): Record<string, number> | null {
	const own = values(total.layer);
	const by = total.of ?? total.each;
	const other = by ? values(by) : undefined;
	if (!own || (by && !other)) return null;
	const out: Record<string, number> = {};
	for (const [id, n] of Object.entries(own)) {
		if (!other) out[id] = n;
		else if (id in other) out[id] = (total.of ? n / 100 : n) * other[id];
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
