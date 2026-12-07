<script lang="ts">
	// The True size board: the world on a Mercator map, with one country lifted off it to
	// be dragged north or south. The country is moved over the globe and drawn again, so
	// it swells and shrinks just as Mercator draws land at that latitude. It takes the
	// map's place while the tool is open (the page hands it to the map as its `stage`).
	import type { Spot } from '#lib/geo.ts';
	import { nameOf } from '#lib/geo.ts';
	import { carry, moveLand } from '#lib/sphere.ts';
	import type { World } from '#lib/world.ts';

	let {
		world,
		chosen,
		home,
		at,
		onpick,
		onmove
	}: {
		world: World;
		/** The country lifted off the map, if there is one. */
		chosen: string | null;
		/** Where its middle is on the globe. */
		home: Spot | null;
		/** Where its middle has been taken. */
		at: Spot | null;
		onpick: (id: string) => void;
		onmove: (to: Spot) => void;
	} = $props();

	// How far north and south the board reaches, and how far a country may be taken.
	// Mercator cannot show a pole at all: the further out, the faster land runs away.
	const TOP = 80;
	const BOTTOM = -58;
	const REACH = [-55, 72] as const;

	const WIDTH = 1000;
	const projection = $derived(
		world.geo
			.geoMercator()
			.scale(WIDTH / (2 * Math.PI))
			.translate([0, 0])
	);
	const path = $derived(world.geo.geoPath(projection));
	const yOf = (lat: number) => projection([0, lat])?.[1] ?? 0;
	const box = $derived([-WIDTH / 2, yOf(TOP), WIDTH, yOf(BOTTOM) - yOf(TOP)]);

	const drawn = $derived(
		world.countries.map((c) => ({ id: c.id, d: path(c) ?? '', live: c.id !== 'antarctica' }))
	);
	const feature = $derived(chosen ? world.countries.find((c) => c.id === chosen) : undefined);
	const moved = $derived.by(() => {
		if (!feature || !home || !at) return '';
		const geometry = moveLand(feature.geometry, carry(home, at));
		return path({ ...feature, geometry }) ?? '';
	});

	const LINES = [60, 30, 0, -30];
	const lineName = (lat: number) =>
		lat === 0 ? 'Equator' : `${Math.abs(lat)}° ${lat > 0 ? 'N' : 'S'}`;

	let svg = $state<SVGSVGElement>();
	let dragging = $state(false);
	let grip: { from: Spot; pointer: Spot } | null = null;

	function spotOf(e: PointerEvent): Spot | null {
		const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg!.getScreenCTM()!.inverse());
		const lonLat = projection.invert?.([p.x, p.y]);
		return lonLat ? { lon: lonLat[0], lat: lonLat[1] } : null;
	}

	function go(lon: number, lat: number) {
		const wrapped = ((((lon + 180) % 360) + 360) % 360) - 180;
		onmove({ lon: wrapped, lat: Math.max(REACH[0], Math.min(REACH[1], lat)) });
	}

	function onclick(e: MouseEvent) {
		const id = (e.target as Element).getAttribute('data-id');
		if (id) onpick(id);
	}

	function onpointerdown(e: PointerEvent) {
		const pointer = spotOf(e);
		if (!at || !pointer || e.button !== 0) return;
		(e.currentTarget as Element).setPointerCapture(e.pointerId);
		grip = { from: { ...at }, pointer };
		dragging = true;
	}

	function onpointermove(e: PointerEvent) {
		const now = grip && spotOf(e);
		if (!grip || !now) return;
		go(grip.from.lon + now.lon - grip.pointer.lon, grip.from.lat + now.lat - grip.pointer.lat);
	}

	function onpointerup() {
		grip = null;
		dragging = false;
	}

	// Arrow keys move the country two degrees at a time, ten with Shift.
	function onkeydown(e: KeyboardEvent) {
		if (!at) return;
		const step = e.shiftKey ? 10 : 2;
		const moves: Record<string, [number, number]> = {
			ArrowLeft: [-step, 0],
			ArrowRight: [step, 0],
			ArrowUp: [0, step],
			ArrowDown: [0, -step]
		};
		if (!(e.key in moves)) return;
		e.preventDefault();
		go(at.lon + moves[e.key][0], at.lat + moves[e.key][1]);
	}
</script>

<!-- One listener for every country. Countries are picked from the keyboard with the
     text box beside the map, so the paths are not each a stop for the Tab key. -->
<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<svg
	bind:this={svg}
	viewBox={box.join(' ')}
	role="group"
	aria-label="World map in the Mercator projection. Choose a country."
	{onclick}
>
	<g class="lines">
		{#each LINES as lat (lat)}
			<line
				x1={box[0]}
				x2={box[0] + box[2]}
				y1={yOf(lat)}
				y2={yOf(lat)}
				class:equator={lat === 0}
			/>
			<text x={box[0] + 8} y={yOf(lat) - 5}>{lineName(lat)}</text>
		{/each}
	</g>
	<g class="land">
		{#each drawn as c (c.id)}
			<path
				d={c.d}
				data-id={c.live ? c.id : undefined}
				class:live={c.live}
				class:home={c.id === chosen}
			/>
		{/each}
	</g>
	{#if chosen && moved}
		<path
			class="piece"
			class:dragging
			d={moved}
			role="button"
			tabindex="0"
			aria-label="{nameOf(chosen)}. Drag it to another latitude, or move it with the arrow keys."
			{onpointerdown}
			{onpointermove}
			{onpointerup}
			onpointercancel={onpointerup}
			{onkeydown}
		/>
	{/if}
</svg>

<style>
	svg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		user-select: none;
	}

	path {
		stroke-linejoin: round;
		vector-effect: non-scaling-stroke;
	}

	.land path {
		fill: var(--land);
		stroke: var(--stroke);
		stroke-width: 0.5px;
	}

	.land path.live {
		cursor: pointer;
	}

	.land path.live:hover {
		fill: var(--off);
	}

	/* Where the country belongs: an empty space with its edge marked. */
	.land path.home {
		fill: var(--off);
		stroke: var(--ink-2);
		stroke-width: 1.2px;
		stroke-dasharray: 4 3;
	}

	.piece {
		fill: color-mix(in oklab, var(--select) 80%, transparent);
		stroke: var(--ink);
		stroke-width: 1.5px;
		cursor: grab;
		touch-action: none;
	}

	.piece.dragging {
		cursor: grabbing;
	}

	.piece:focus {
		outline: none;
	}

	.piece:focus-visible {
		stroke: var(--primary);
		stroke-width: 3px;
	}

	.lines line {
		stroke: var(--line);
		stroke-width: 0.8px;
		stroke-dasharray: 2 4;
		vector-effect: non-scaling-stroke;
	}

	.lines line.equator {
		stroke: var(--ink-2);
		stroke-dasharray: none;
	}

	.lines text {
		fill: var(--ink-2);
		font-family: var(--mono);
		font-size: 14px;
	}
</style>
