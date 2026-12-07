// The world as it is on the globe, for the Atlas tools that project it themselves (True
// size, Projections). The file and the two libraries that read and draw it are fetched
// together the first time one of those tools opens, so no other page pays for them.
import type { Feature, FeatureCollection, MultiPolygon, Polygon } from 'geojson';
import type { GeometryCollection, Topology } from 'topojson-specification';

export type Country = Feature<Polygon | MultiPolygon> & { id: string };

export type World = {
	geo: typeof import('d3-geo');
	/** Every place on the base map, Antarctica included, by the app's ids. */
	countries: Country[];
	/** The borders between places, drawn once each. */
	borders: Feature;
};

let loading: Promise<World> | null = null;

export function loadWorld(): Promise<World> {
	return (loading ??= read().catch((error: unknown) => {
		// Let a later visit try again instead of keeping the failure.
		loading = null;
		throw error;
	}));
}

async function read(): Promise<World> {
	const [geo, topo, file] = await Promise.all([
		import('d3-geo'),
		import('topojson-client'),
		import('#lib/data/generated/world.json')
	]);
	const world = file.default as unknown as Topology<{ countries: GeometryCollection }>;
	const object = world.objects.countries;
	const all = topo.feature(world, object) as FeatureCollection<Polygon | MultiPolygon>;
	return {
		geo,
		countries: all.features as Country[],
		borders: { type: 'Feature', properties: {}, geometry: topo.mesh(world, object) }
	};
}
