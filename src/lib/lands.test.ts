import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { blurbsOfLand } from './data/blurbs.ts';
import { COUNTRY } from './data/countries.ts';
import world from './data/generated/figures.json';
import { gamesOf, landOf, landOfCountry, LANDS } from './data/lands/index.ts';
import { SOURCES } from './data/sources.ts';
import { capitalOf, groupOf, nameOf, neighboursOf, pointOf } from './geo.ts';
import { byRegion, landFile, loadLand, pool, scopeName } from './lands.ts';
import { sheetFor, sheetOf } from './sheets.ts';

describe('the list of lands', () => {
	it('gives every land its own id and prefix, and a country of the world map', () => {
		for (const key of ['id', 'prefix', 'country', 'name'] as const) {
			const values = LANDS.map((l) => l[key]);
			expect(new Set(values).size, key).toBe(values.length);
		}
		for (const land of LANDS) {
			expect(COUNTRY[land.country], land.id).toBeDefined();
			expect(landOfCountry(land.country)).toBe(land);
			// A unit's id must never be taken for a country's.
			expect(Object.keys(COUNTRY).filter((id) => id.startsWith(`${land.prefix}-`))).toEqual([]);
		}
	});

	it('describes each game in one line of a list', () => {
		for (const land of LANDS) {
			for (const game of gamesOf(land)) {
				expect(game.blurb.length, game.id).toBeLessThanOrEqual(60);
				expect(game.blurb, game.id).toMatch(/[.?]$/);
			}
		}
	});
});

describe.each(LANDS.map((l) => [l.id, l] as const))('the land %s', (id, info) => {
	it('has a table, a map and files that agree with each other', async () => {
		const land = await loadLand(id);
		const [shapes, outlines, capitals] = await Promise.all([
			landFile(id, 'shapes'),
			landFile(id, 'outlines'),
			landFile(id, 'capitals')
		]);
		expect(land.units).toHaveLength(info.count);
		expect(new Set(land.units.map((u) => u.id)).size).toBe(info.count);
		const regions = land.regions.map((r) => r.id);
		for (const unit of land.units) {
			expect(unit.id.startsWith(`${info.prefix}-`), unit.id).toBe(true);
			expect(landOf(unit.id), unit.id).toBe(info);
			expect(sheetOf(unit.id)).toBe(id);
			expect(shapes[unit.id], unit.id).toBeTruthy();
			expect(land.points[unit.id], unit.id).toBeDefined();
			// With no regions a unit is taught with the whole land.
			if (regions.length) expect(regions, unit.id).toContain(unit.region);
			else expect(unit.region, unit.id).toBe(id);
			if (unit.shapes) expect(outlines.paths[unit.id], unit.id).toBeTruthy();
			expect(nameOf(unit.id)).toBe(unit.name);
			expect(groupOf(unit.id)).toBe(unit.region);
			expect(capitalOf(unit.id)).toBe(unit.capital ?? '');
			expect(pointOf(unit.id)).toBe(land.points[unit.id]);
			for (const nb of neighboursOf(unit.id))
				expect(land.points[nb], `${unit.id}: ${nb}`).toBeDefined();
		}
		// Every view a round can zoom to is on the sheet.
		for (const scope of land.scopes) {
			if (scope.id !== id) expect(land.views[scope.id], scope.id).toBeDefined();
			expect(pool(land, scope.id).length, scope.id).toBeGreaterThan(0);
		}
		expect(scopeName(land, id)).toBe(`All ${info.count} ${info.many}`);
		expect(byRegion(land).flatMap((g) => g.units)).toHaveLength(info.count);
		expect(sheetFor(id).places).toHaveLength(info.count);
		expect(land.units.some((u) => u.name === land.example)).toBe(true);

		// A capital is asked by name only where the name does not give the unit away.
		for (const unit of land.units) {
			if (!unit.askCapital) continue;
			expect(unit.capital, unit.id).toBeTruthy();
			expect(capitals[unit.id], unit.id).toBeDefined();
			expect(unit.capital, unit.id).not.toBe(unit.name);
		}
		for (const [unit, capital] of Object.entries(capitals)) {
			expect(land.unit[unit], unit).toBeDefined();
			expect(capital.name, unit).toBe(land.unit[unit].capital);
		}
		// A game the land lists has enough to ask.
		if (info.games.capitals) {
			expect(land.units.filter((u) => u.askCapital).length).toBeGreaterThanOrEqual(10);
		}
		if (info.games.jigsaw) {
			expect(land.units.filter((u) => u.jigsaw).length).toBeGreaterThanOrEqual(10);
		}
	});

	it('has figures for every unit, each layer credited', async () => {
		const land = await loadLand(id);
		const figures = await landFile(id, 'figures');
		expect([...figures.ids].sort()).toEqual(land.units.map((u) => u.id).sort());
		expect(new Set(land.layers.map((l) => l.id)).size).toBe(land.layers.length);
		// A land tells where its figures are from, or has none and no kinds of them.
		if (land.layers.length) {
			for (const told of [land.figuresFrom, land.figuresIntro, land.figuresLicence])
				expect(told, id).toBeTruthy();
		} else {
			expect(land.groups).toEqual([]);
			expect(Object.keys(figures.layers)).toEqual([]);
		}
		for (const layer of land.layers) {
			expect(
				land.groups.map((g) => g.id),
				layer.id
			).toContain(layer.group);
			expect(layer.sources.length, layer.id).toBeGreaterThan(0);
			for (const source of layer.sources)
				expect(SOURCES[source], `${layer.id}: ${source}`).toBeDefined();
			const packed = figures.layers[layer.id];
			expect(packed, layer.id).toBeDefined();
			const [a, b, c, d] = layer.breaks;
			expect(a < b && b < c && c < d, layer.id).toBe(true);
			for (const value of packed.values) {
				if (value === null) continue;
				expect(value, layer.id).toBeGreaterThanOrEqual(layer.range[0]);
				expect(value, layer.id).toBeLessThanOrEqual(layer.range[1]);
			}
		}
	});

	it('counts about as many people in its units as the world map does in the country', async () => {
		const figures = await landFile(id, 'figures');
		// A land with no figures counts nobody.
		if (!(await loadLand(id)).layers.length) {
			expect(figures.layers.population).toBeUndefined();
			return;
		}
		const people = figures.layers.population.values.reduce<number>((sum, n) => sum + (n ?? 0), 0);
		const whole = world.layers.population.values[world.ids.indexOf(info.country)] ?? 0;
		// The two are counted some years apart, and a country can grow by a twentieth in
		// three years, as Canada did: so not to the last person.
		expect(Math.abs(people / whole - 1)).toBeLessThan(0.1);
	});

	it('describes every unit, and nothing else', async () => {
		const land = await loadLand(id);
		expect(Object.keys(await blurbsOfLand(id)).sort()).toEqual(land.units.map((u) => u.id).sort());
	});

	it('has a picture for every flag it lists, and lists none it should not', async () => {
		const land = await loadLand(id);
		// A land may have no flags at all: Mexico's states have few official ones.
		expect(Object.keys(land.flags).length).toBeLessThanOrEqual(land.units.length);
		for (const flag of Object.keys(land.flags)) {
			expect(land.unit[flag], flag).toBeDefined();
			expect(existsSync(`static/state-flags/${flag}.webp`), flag).toBe(true);
		}
	});
});
