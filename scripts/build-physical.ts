// Draws the rivers, lakes, mountain ranges, deserts and seas listed in
// src/lib/data/physical.ts, in the map's projection, and writes them to
// generated/physical.json. Run with `pnpm physical` (after `pnpm geo`; it needs the
// network). The browser never calls Natural Earth.
import { writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PHYSICAL, type PhysicalRegion } from '../src/lib/data/physical.ts';
import { mapProjection } from './projection.ts';

// Natural Earth's physical layers at 1:50m, pinned to one release so a rerun gives the
// same file.
const BASE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/';
const FILES = {
	rivers: 'ne_50m_rivers_lake_centerlines.geojson',
	lakes: 'ne_50m_lakes.geojson',
	regions: 'ne_50m_geography_regions_polys.geojson',
	marine: 'ne_50m_geography_marine_polys.geojson'
} as const;
type File = keyof typeof FILES;

// Where to look for each feature: which file, and the names Natural Earth gives its
// parts. A river is often several lines named for the country they cross.
const MATCH: Record<string, [file: File, names: string[]]> = {
	nile: ['rivers', ['Nile', 'El Bahr el Abyad', 'Bahr el Jebel', 'Albert Nile', 'Victoria Nile']],
	'congo-river': ['rivers', ['Congo', 'Lualaba']],
	'niger-river': ['rivers', ['Niger']],
	zambezi: ['rivers', ['Zambezi']],
	'orange-river': ['rivers', ['Orange']],
	limpopo: ['rivers', ['Limpopo']],
	yangtze: ['rivers', ['Chang Jiang', 'Yangtze', 'Jinsha', 'Tongtian', 'Tuotuo']],
	'yellow-river': ['rivers', ['Huang']],
	mekong: ['rivers', ['Mekong', 'Lancang']],
	ganges: ['rivers', ['Ganges']],
	indus: ['rivers', ['Indus']],
	brahmaputra: ['rivers', ['Brahmaputra', 'Yarlung', 'Dihang']],
	euphrates: ['rivers', ['Euphrates', 'Al Furat', 'Firat']],
	tigris: ['rivers', ['Tigris', 'Dicle']],
	ob: ['rivers', ['Ob']],
	yenisey: ['rivers', ['Yenisey']],
	lena: ['rivers', ['Lena']],
	amur: ['rivers', ['Amur', 'Heilong Jiang']],
	irrawaddy: ['rivers', ['Ayeyarwady']],
	volga: ['rivers', ['Volga']],
	danube: ['rivers', ['Danube', 'Donau']],
	rhine: ['rivers', ['Rhine', 'Rhein', 'Rhin']],
	dnieper: ['rivers', ['Dnipro', 'Dnepre']],
	don: ['rivers', ['Don']],
	vistula: ['rivers', ['Vistula']],
	elbe: ['rivers', ['Elbe']],
	loire: ['rivers', ['Loire']],
	thames: ['rivers', ['Thames']],
	mississippi: ['rivers', ['Mississippi']],
	missouri: ['rivers', ['Missouri']],
	'st-lawrence': ['rivers', ['St. Lawrence']],
	'colorado-river': ['rivers', ['Colorado']],
	'rio-grande': ['rivers', ['Rio Grande']],
	yukon: ['rivers', ['Yukon']],
	mackenzie: ['rivers', ['Mackenzie']],
	amazon: ['rivers', ['Amazonas']],
	parana: ['rivers', ['Paraná']],
	orinoco: ['rivers', ['Orinoco']],
	'sao-francisco': ['rivers', ['São  Francisco']],
	murray: ['rivers', ['Murray']],
	darling: ['rivers', ['Darling', 'Barwon']],
	'lake-victoria': ['lakes', ['Lake Victoria']],
	'lake-tanganyika': ['lakes', ['Lake Tanganyika']],
	'lake-malawi': ['lakes', ['Lake Malawi']],
	'lake-chad': ['lakes', ['Lake Chad']],
	'lake-volta': ['lakes', ['Lake Volta']],
	'lake-baikal': ['lakes', ['Lake Baikal']],
	'lake-balkhash': ['lakes', ['Lake Balkhash']],
	'aral-sea': ['lakes', ['North Aral Sea', 'South Aral Sea']],
	'dead-sea': ['lakes', ['Dead Sea']],
	'lake-ladoga': ['lakes', ['Lake Ladoga']],
	'lake-superior': ['lakes', ['Lake Superior']],
	'lake-michigan': ['lakes', ['Lake Michigan']],
	'lake-huron': ['lakes', ['Lake Huron']],
	'lake-erie': ['lakes', ['Lake Erie']],
	'lake-ontario': ['lakes', ['Lake Ontario']],
	'great-bear-lake': ['lakes', ['Great Bear Lake']],
	'great-slave-lake': ['lakes', ['Great Slave Lake']],
	'lake-winnipeg': ['lakes', ['Lake Winnipeg']],
	'lake-titicaca': ['lakes', ['Lago Titicaca']],
	'lake-eyre': ['lakes', ['Lake Eyre North']],
	'atlas-mountains': ['regions', ['ATLAS MOUNTAINS', 'HAUT ATLAS', 'ATLAS SAHARIEN']],
	'ethiopian-highlands': ['regions', ['ETHIOPIAN HIGHLANDS']],
	drakensberg: ['regions', ['DRAKENSBERG']],
	sahara: ['regions', ['SAHARA']],
	kalahari: ['regions', ['KALAHARI DESERT']],
	namib: ['regions', ['NAMIB DESERT']],
	himalayas: ['regions', ['HIMALAYAS']],
	'hindu-kush': ['regions', ['HINDU KUSH']],
	'tian-shan': ['regions', ['TIAN SHAN']],
	'kunlun-mountains': ['regions', ['KUNLUN MOUNTAINS']],
	'zagros-mountains': ['regions', ['ZAGROS MOUNTAINS']],
	gobi: ['regions', ['GOBI DESERT']],
	'arabian-desert': ['regions', ['RUB’ AL KHALI']],
	thar: ['regions', ['THAR DESERT']],
	karakum: ['regions', ['GARAGUM DESERT']],
	'syrian-desert': ['regions', ['SYRIAN DESERT']],
	alps: ['regions', ['ALPS']],
	pyrenees: ['regions', ['PYRENEES']],
	carpathians: ['regions', ['CARPATHIAN MOUNTAINS']],
	caucasus: ['regions', ['CAUCASUS MTS.']],
	'ural-mountains': ['regions', ['URAL MOUNTAINS']],
	'scandinavian-mountains': ['regions', ['KJØLEN MOUNTAINS']],
	'rocky-mountains': ['regions', ['ROCKY MOUNTAINS']],
	appalachians: ['regions', ['APPALACHIAN MTS.']],
	'sierra-madre-occidental': ['regions', ['SIERRA MADRE OCCIDENTAL']],
	andes: ['regions', ['ANDES']],
	atacama: ['regions', ['DESIERTO DE ATACAMA']],
	'great-dividing-range': ['regions', ['GREAT DIVIDING RANGE']],
	'southern-alps': ['regions', ['SOUTHERN ALPS']],
	'great-victoria-desert': ['regions', ['GREAT VICTORIA DESERT']],
	'great-sandy-desert': ['regions', ['GREAT SANDY DESERT']],
	'gulf-of-guinea': ['marine', ['Gulf of Guinea']],
	'mozambique-channel': ['marine', ['Mozambique Channel']],
	'caspian-sea': ['marine', ['Caspian Sea']],
	'red-sea': ['marine', ['Red Sea']],
	'persian-gulf': ['marine', ['Persian Gulf']],
	'arabian-sea': ['marine', ['Arabian Sea']],
	'bay-of-bengal': ['marine', ['Bay of Bengal']],
	'south-china-sea': ['marine', ['South China Sea']],
	'east-china-sea': ['marine', ['East China Sea']],
	'sea-of-japan': ['marine', ['Sea of Japan']],
	'sea-of-okhotsk': ['marine', ['Sea of Okhotsk']],
	'philippine-sea': ['marine', ['Philippine Sea']],
	'mediterranean-sea': ['marine', ['Mediterranean Sea']],
	'black-sea': ['marine', ['Black Sea']],
	'baltic-sea': ['marine', ['Baltic Sea']],
	'north-sea': ['marine', ['North Sea']],
	'adriatic-sea': ['marine', ['Adriatic Sea']],
	'aegean-sea': ['marine', ['Aegean Sea']],
	'barents-sea': ['marine', ['Barents Sea']],
	'bay-of-biscay': ['marine', ['Bay of Biscay']],
	'english-channel': ['marine', ['English Channel']],
	'gulf-of-mexico': ['marine', ['Gulf of Mexico']],
	'caribbean-sea': ['marine', ['Caribbean Sea']],
	'hudson-bay': ['marine', ['Hudson Bay']],
	'gulf-of-alaska': ['marine', ['Gulf of Alaska']],
	'gulf-of-california': ['marine', ['Golfo de California']],
	'rio-de-la-plata': ['marine', ['Río de la Plata']],
	'coral-sea': ['marine', ['Coral Sea']],
	'tasman-sea': ['marine', ['Tasman Sea']],
	'timor-sea': ['marine', ['Timor Sea']],
	'gulf-of-carpentaria': ['marine', ['Gulf of Carpentaria']]
};

// The oceans are too big to draw, and the Pacific crosses the date line, so each is a
// point where its name is written: [longitude, latitude]. The Pacific's is near the
// Americas, as the map's whole-world view cuts off its western edge.
const OCEANS: Record<string, [number, number]> = {
	'pacific-ocean': [-112, -10],
	'atlantic-ocean': [-38, 22],
	'indian-ocean': [78, -22],
	'arctic-ocean': [5, 79]
};

// Only parts inside a feature's own continent count, so that a river of the same name
// elsewhere (there is a Colorado in Argentina too) is not drawn with it.
const BOXES: Record<
	Exclude<PhysicalRegion, 'oceans'>,
	[w: number, s: number, e: number, n: number]
> = {
	africa: [-20, -36, 55, 38],
	asia: [25, -12, 180, 80],
	europe: [-25, 34, 62, 82],
	'north-america': [-170, 5, -50, 75],
	'south-america': [-82, -56, -34, 13],
	oceania: [110, -48, 180, 0]
};

// Points closer together than this, in map units, are merged: the map's width is about
// 1,100 units, and a feature is never seen closer than a few times that.
const TOLERANCE = 0.25;
// Parts of an area smaller than this, in square map units, are dropped.
const SPECK = 0.4;

type Pos = number[];
type Geometry =
	| { type: 'LineString'; coordinates: Pos[] }
	| { type: 'MultiLineString'; coordinates: Pos[][] }
	| { type: 'Polygon'; coordinates: Pos[][] }
	| { type: 'MultiPolygon'; coordinates: Pos[][][] };
type Feature = { properties: Record<string, unknown>; geometry: Geometry | null };

const here = dirname(fileURLToPath(import.meta.url));
const out = resolve(here, '../src/lib/data/generated');
const { place } = mapProjection();

// The region file writes its keys in capitals; the others do not.
function nameOf(f: Feature): string {
	const name = f.properties.name ?? f.properties.NAME;
	return typeof name === 'string' ? name : '';
}

async function load(file: File): Promise<Feature[]> {
	const response = await fetch(BASE + FILES[file]);
	if (!response.ok) throw new Error(`${FILES[file]}: ${response.status}`);
	return ((await response.json()) as { features: Feature[] }).features;
}

const inside = ([lon, lat]: Pos, [w, s, e, n]: number[]) =>
	lon >= w && lon <= e && lat >= s && lat <= n;

/** The lines or rings of a geometry, each a list of points. */
function partsOf(g: Geometry): Pos[][][] {
	switch (g.type) {
		case 'LineString':
			return [[g.coordinates]];
		case 'MultiLineString':
			return g.coordinates.map((line) => [line]);
		case 'Polygon':
			return [g.coordinates];
		case 'MultiPolygon':
			return g.coordinates;
	}
}

// Douglas–Peucker: keep the points that matter to the shape at this tolerance.
function simplify(points: Pos[], tolerance: number): Pos[] {
	if (points.length < 3) return points;
	const keep = new Uint8Array(points.length);
	keep[0] = keep[points.length - 1] = 1;
	const stack: [number, number][] = [[0, points.length - 1]];
	while (stack.length) {
		const [a, b] = stack.pop()!;
		const [ax, ay] = points[a];
		const [bx, by] = points[b];
		const length = Math.hypot(bx - ax, by - ay);
		let worst = -1;
		let far = 0;
		for (let i = a + 1; i < b; i++) {
			const [px, py] = points[i];
			// A closed ring starts and ends on one point: measure from that point instead.
			const d = length
				? Math.abs((bx - ax) * (ay - py) - (ax - px) * (by - ay)) / length
				: Math.hypot(px - ax, py - ay);
			if (d > far) [far, worst] = [d, i];
		}
		if (far > tolerance) {
			keep[worst] = 1;
			stack.push([a, worst], [worst, b]);
		}
	}
	return points.filter((_, i) => keep[i]);
}

const area = (ring: Pos[]) =>
	Math.abs(
		ring.reduce((s, [x, y], i) => {
			const [nx, ny] = ring[(i + 1) % ring.length];
			return s + x * ny - nx * y;
		}, 0)
	) / 2;

const r1 = (n: number) => Math.round(n * 10) / 10;
const pathOf = (points: Pos[], closed: boolean) =>
	'M' + points.map(([x, y]) => `${r1(x)},${r1(y)}`).join('L') + (closed ? 'Z' : '');

function within(x: number, y: number, rings: Pos[][]): boolean {
	let hit = false;
	for (const ring of rings) {
		for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
			const [xi, yi] = ring[i];
			const [xj, yj] = ring[j];
			if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
		}
	}
	return hit;
}

function edgeDistance(x: number, y: number, rings: Pos[][]): number {
	let best = Infinity;
	for (const ring of rings) {
		for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
			const [ax, ay] = ring[j];
			const [bx, by] = ring[i];
			const dx = bx - ax;
			const dy = by - ay;
			const t = Math.max(
				0,
				Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1))
			);
			best = Math.min(best, Math.hypot(x - ax - t * dx, y - ay - t * dy));
		}
	}
	return best;
}

/** Where to write an area's name: the point inside it furthest from its edges. */
function middleOf(rings: Pos[][]): Pos {
	const xs = rings[0].map((p) => p[0]);
	const ys = rings[0].map((p) => p[1]);
	const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
	let best: Pos = [(x0 + x1) / 2, (y0 + y1) / 2];
	let room = -1;
	const steps = 40;
	for (let i = 0; i <= steps; i++) {
		for (let j = 0; j <= steps; j++) {
			const x = x0 + ((x1 - x0) * i) / steps;
			const y = y0 + ((y1 - y0) * j) / steps;
			if (!within(x, y, rings)) continue;
			const d = edgeDistance(x, y, rings);
			if (d > room) [room, best] = [d, [x, y]];
		}
	}
	return best;
}

/** Where to write a river's name: half way along its longest line. */
function halfWay(lines: Pos[][]): Pos {
	const length = (l: Pos[]) =>
		l.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]) : 0), 0);
	const line = lines.reduce((a, b) => (length(b) > length(a) ? b : a));
	let left = length(line) / 2;
	for (let i = 1; i < line.length; i++) {
		const step = Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]);
		if (step >= left) return line[i];
		left -= step;
	}
	return line[line.length - 1];
}

const files = Object.fromEntries(
	await Promise.all((Object.keys(FILES) as File[]).map(async (f) => [f, await load(f)] as const))
) as Record<File, Feature[]>;

type Drawn = { d: string; x: number; y: number };
const drawn: Record<string, Drawn> = {};
const problems: string[] = [];

for (const feature of PHYSICAL) {
	if (feature.kind === 'ocean') {
		const at = OCEANS[feature.id];
		if (!at) {
			problems.push(`${feature.id}: no place for its name`);
			continue;
		}
		const [x, y] = place(at[0], at[1]);
		drawn[feature.id] = { d: '', x: r1(x), y: r1(y) };
		continue;
	}
	const match = MATCH[feature.id];
	if (!match) {
		problems.push(`${feature.id}: nothing to match in Natural Earth`);
		continue;
	}
	const [file, names] = match;
	const box = BOXES[feature.region as Exclude<PhysicalRegion, 'oceans'>];
	const line = file === 'rivers';
	const parts = files[file]
		.filter((f) => f.geometry && names.includes(nameOf(f)))
		.flatMap((f) => partsOf(f.geometry!))
		// Each part kept whole, if most of it lies in the feature's continent.
		.filter((rings) => {
			const points = rings[0];
			return points.filter((p) => inside(p, box)).length * 2 >= points.length;
		})
		.map((rings) =>
			rings.map((ring) =>
				simplify(
					ring.map(([lon, lat]) => place(lon, lat)),
					TOLERANCE
				)
			)
		)
		// Specks are dropped, except the biggest part: a small lake is still drawn.
		.filter((rings, _, all) =>
			line
				? rings[0].length >= 2
				: area(rings[0]) >= SPECK || area(rings[0]) === Math.max(...all.map((r) => area(r[0])))
		);
	if (!parts.length) {
		problems.push(`${feature.id}: no ${names.join(' or ')} in ${FILES[file]}`);
		continue;
	}
	const d = parts.flatMap((rings) => rings.map((ring) => pathOf(ring, !line))).join('');
	const [x, y] = line
		? halfWay(parts.map((rings) => rings[0]))
		: middleOf(parts.reduce((a, b) => (area(b[0]) > area(a[0]) ? b : a)));
	drawn[feature.id] = { d, x: r1(x), y: r1(y) };
}

if (problems.length) {
	console.error(problems.join('\n'));
	process.exit(1);
}

const json = JSON.stringify(drawn);
writeFileSync(resolve(out, 'physical.json'), json);
console.log(`${Object.keys(drawn).length} features, ${Math.round(json.length / 1024)} kB`);
