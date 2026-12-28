// What the build scripts need to know about a land beyond its table
// (src/lib/data/lands/<id>.ts): which shapes of Natural Earth's are which unit, how the
// land is projected, and where each capital is.
import type { GeoProjection } from 'd3-geo';
import type { Unit } from '../../src/lib/data/lands/types.ts';

/** What Natural Earth says of one of its states and provinces. */
export type NaturalEarth = {
	name: string | null;
	iso_a2: string;
	iso_3166_2: string;
	region: string | null;
	region_cod: string | null;
	type_en: string | null;
};

export type LandBuild = {
	/** The countries, as Natural Earth knows them, whose shapes are read: ["MX"]. */
	countries: readonly string[];
	/** The code of the unit a shape is part of. Null leaves the shape off the map. */
	unitOf: (shape: NaturalEarth) => string | null;
	/** The projection the land is drawn in, before it is fitted to the sheet. */
	projection: () => GeoProjection;
	/** An island further than this from its unit's main piece is left off (km). */
	far: number;
	/** Where each capital is, by its unit's code: [longitude, latitude] to about a kilometre. */
	capitals: Record<string, [lon: number, lat: number]>;
	/**
	 * How much detail is taken off the borders, where the usual amount leaves a map too
	 * heavy: a land of a thousand islands. In square map units; the usual is 0.35.
	 */
	smooth?: number;
	/**
	 * The file on Wikimedia Commons that is each unit's flag, by the unit's code. A unit
	 * with none here has no flag.
	 */
	flags?: Record<string, string>;
	/**
	 * True where a unit is several of Natural Earth's shapes side by side (a region of
	 * provinces): they are joined into one, with no borders inside it.
	 */
	merged?: true;
	/** Units drawn away from where they are, in a corner of the sheet. */
	insets?: readonly {
		units: readonly string[];
		/** How far they are moved, in map units, once the rest is fitted. */
		move: [x: number, y: number];
	}[];
};

/** One figure for each unit, by the unit's id, and the year it is of. */
export type Found = { year: number | null; values: Record<string, number> };

/** A unit on the globe: all of it that is drawn, and its largest piece. */
export type OnGlobe = { shape: GeoJSON.MultiPolygon; main: GeoJSON.Polygon };

/** What a land's figures are fetched with: its units, and each one's area in km². */
export type Fetch = (
	units: readonly Unit[],
	areaOf: (unit: Unit) => number
) => Promise<Record<string, Found>>;
