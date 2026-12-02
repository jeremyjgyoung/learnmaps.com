// Typed access to the small, always-loaded half of the generated map data.
// The country outlines themselves (shapes.json) are loaded lazily by MapView.
import { COUNTRY } from './data/countries.ts';
import meta from './data/generated/meta.json';

export type Box = [x: number, y: number, width: number, height: number];
export type Point = { x: number; y: number; a: number; lat: number; lon: number; nb: string[] };

export const WIDTH: number = meta.width;
export const HEIGHT: number = meta.height;
export const POINTS = meta.points as Record<string, Point>;
export const VIEWS = meta.views as unknown as Record<string, Box>;
/** Shapes on the map that have no lesson (territories and disputed areas). */
export const EXTRAS: readonly string[] = meta.extras;

const extraNames = meta.extraNames as Record<string, string>;

export function nameOf(id: string): string {
	return COUNTRY[id]?.name ?? extraNames[id] ?? id;
}

export function neighboursOf(id: string): readonly string[] {
	return POINTS[id]?.nb ?? [];
}

/** "10.7°S 53.2°W" for the country's main landmass. */
export function coordsOf(id: string): string {
	const p = POINTS[id];
	if (!p) return '';
	const part = (v: number, pos: string, neg: string) =>
		`${Math.abs(v).toFixed(1)}°${v >= 0 ? pos : neg}`;
	return `${part(p.lat, 'N', 'S')} ${part(p.lon, 'E', 'W')}`;
}
