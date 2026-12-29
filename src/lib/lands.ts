// The lands, once opened. A land's table, where its units are on its sheet and its flags
// are fetched together the first time a page asks for the land; from then on every lookup
// here is plain and immediate. The pages under /[land] wait for their land before they
// draw (routes/[land]/+layout.ts), and Review waits for the lands of what it asks.
import { LAND, landOf, type LandInfo } from './data/lands/index.ts';
import type { LandLayer, LandTable, Region, Unit } from './data/lands/types.ts';
import type { GroupId } from './data/layers.ts';
import type { Packed } from './figures.ts';
import type { Box, Point } from './geo.ts';
import { loadLandWords, m } from './i18n/index.ts';
import { localizeLand } from './i18n/tables.ts';
import type { Capital } from './state/capitals.svelte.ts';

/** Where a land's units are on its sheet (written by the land's build script). */
type Meta = {
	width: number;
	height: number;
	views: Record<string, Box>;
	points: Record<string, Point>;
	/** Shapes drawn on the sheet that are not units, and what each is called. */
	extras: string[];
	extraNames: Record<string, string>;
};

/** A unit's flag, by how wide and high its picture is. */
type Flags = Record<string, [width: number, height: number]>;

/** Where a round can be played, as a setup offers it: everywhere, or one region. */
export type Scope = { id: string; name: string; detail: string };

export type Land = LandInfo &
	LandTable &
	Meta & {
		unit: Record<string, Unit>;
		layer: Record<string, LandLayer>;
		flags: Flags;
		scopes: readonly Scope[];
	};

// Each of a land's files is a chunk of its own, named by the land's folder.
const tables = import.meta.glob<LandTable>(
	['./data/lands/*.ts', '!./data/lands/index.ts', '!./data/lands/types.ts'],
	{ import: 'TABLE' }
);
const files = {
	meta: import.meta.glob<Meta>('./data/generated/lands/*/meta.json', { import: 'default' }),
	flags: import.meta.glob<Flags>('./data/generated/lands/*/flags.json', { import: 'default' }),
	shapes: import.meta.glob<Record<string, string>>('./data/generated/lands/*/shapes.json', {
		import: 'default'
	}),
	outlines: import.meta.glob<{ size: number; paths: Record<string, string> }>(
		'./data/generated/lands/*/outlines.json',
		{ import: 'default' }
	),
	capitals: import.meta.glob<Record<string, Capital>>('./data/generated/lands/*/capitals.json', {
		import: 'default'
	}),
	figures: import.meta.glob<Packed>('./data/generated/lands/*/figures.json', {
		import: 'default'
	})
};

type Files = typeof files;

/** One of a land's generated files. A land with no such file (no flags) gets `none`. */
export function landFile<K extends keyof Files, T = never>(
	id: string,
	kind: K,
	none?: T
): Promise<Awaited<ReturnType<Files[K][string]>> | T> {
	const read = files[kind][`./data/generated/lands/${id}/${kind}.json`] as
		(() => Promise<Awaited<ReturnType<Files[K][string]>>>) | undefined;
	if (read) return read();
	if (none !== undefined) return Promise.resolve(none);
	return Promise.reject(new Error(`${id} has no ${kind}`));
}

const opened: Record<string, Land> = {};
const asked: Record<string, Promise<Land>> = {};

function assemble(info: LandInfo, table: LandTable, meta: Meta, flags: Flags): Land {
	// A round on a region of one or two units would be no round.
	const regions = table.regions.flatMap((region) => {
		const size = table.units.filter((u) => u.region === region.id).length;
		return size >= 3 ? [{ region, size }] : [];
	});
	const own = {
		flags,
		unit: Object.fromEntries(table.units.map((u) => [u.id, u])),
		layer: Object.fromEntries(table.layers.map((l) => [l.id, l])),
		// Put in words each time it is read: a land is opened once, and then it serves the
		// pages of every language.
		get scopes(): readonly Scope[] {
			const say = m.learn.scope;
			return [
				{ id: info.id, name: say.all(info.count, info.many), detail: say.every(info.one) },
				...regions.map(({ region, size }) => ({
					id: region.id,
					name: region.name,
					detail: say.count(size, info.one, info.many)
				}))
			];
		}
	};
	// Each part is taken as it is defined, not as it reads now: a name that the tables give
	// in the language of the page (i18n/overlay.ts) goes on doing so.
	return Object.defineProperties(
		{},
		{
			...Object.getOwnPropertyDescriptors(info),
			...Object.getOwnPropertyDescriptors(table),
			...Object.getOwnPropertyDescriptors(meta),
			...Object.getOwnPropertyDescriptors(own)
		}
	) as Land;
}

/**
 * Fetch a land, and its words in the language of the page. Safe to call more than once:
 * the land is fetched once, and its words once for each language.
 */
export function loadLand(id: string): Promise<Land> {
	const info = LAND[id];
	const table = tables[`./data/lands/${id}.ts`];
	if (!info || !table) return Promise.reject(new Error(`No land ${id}`));
	asked[id] ??= Promise.all([table(), landFile(id, 'meta'), landFile(id, 'flags', {})]).then(
		([t, meta, flags]) => {
			localizeLand(t);
			return (opened[id] = assemble(info, t, meta, flags));
		}
	);
	return Promise.all([asked[id], loadLandWords(id)]).then(([found]) => found);
}

/** A land already opened. The pages under /[land] can count on theirs. */
export function land(id: string): Land {
	const found = opened[id];
	if (!found) throw new Error(`${id} was read before it was fetched`);
	return found;
}

/** The opened land a place is in; undefined for a country, or a land not yet opened. */
export function landHolding(id: string): Land | undefined {
	const info = landOf(id);
	return info && opened[info.id];
}

/** A unit of an opened land. */
export function unitOf(id: string): Unit | undefined {
	return landHolding(id)?.unit[id];
}

export function isRegion(l: Land, value: string): boolean {
	return l.regions.some((r) => r.id === value);
}

export function regionName(l: Land, id: string): string {
	return l.regions.find((r) => r.id === id)?.name ?? l.name;
}

/** What a round's "where" is called: a region's name, or "All 50 states". */
export function scopeName(l: Land, scope: string): string {
	return isRegion(l, scope) ? regionName(l, scope) : m.learn.scope.allNamed(l.count, l.many);
}

/** The units a round can ask about: one region's, or all of them. */
export function pool(l: Land, scope: string): readonly Unit[] {
	return isRegion(l, scope) ? l.units.filter((u) => u.region === scope) : l.units;
}

/** The units grouped under their region, in teaching order. One group when there are none. */
export function byRegion(l: Land): { region: Region; units: readonly Unit[] }[] {
	if (!l.regions.length) return [{ region: { id: l.id, name: l.name }, units: l.units }];
	return l.regions.map((region) => ({ region, units: pool(l, region.id) }));
}

export function layersIn(l: Land, group: GroupId): LandLayer[] {
	return l.layers.filter((layer) => layer.group === group);
}

/** "Province or territory": a word of the land's with a capital, to start a heading. */
export function capitalised(word: string): string {
	return word.charAt(0).toUpperCase() + word.slice(1);
}
