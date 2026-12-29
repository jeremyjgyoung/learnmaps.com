<script lang="ts">
	// The Projections board: the same world drawn in one projection after another. The
	// flat maps melt into each other; the globe fades in over them and turns when dragged.
	// It takes the map's place while the tool is open (the page hands it to the map).
	import { onDestroy, untrack } from 'svelte';
	import { m } from '#lib/i18n/index.ts';
	import { blend, clamp, ease, type ProjectionId, type Raw } from '#lib/projections.ts';
	import { motion } from '#lib/state/motion.svelte.ts';
	import type { World } from '#lib/world.ts';

	let {
		world,
		shown,
		circles
	}: {
		world: World;
		shown: ProjectionId;
		/** Draw a circle of the same size on the ground every 30 degrees. */
		circles: boolean;
	} = $props();

	type Flat = Exclude<ProjectionId, 'globe'>;

	const W = 960;
	const H = 540;
	const EDGE = 14;
	const SPAN: [[number, number], [number, number]] = [
		[EDGE, EDGE],
		[W - EDGE, H - EDGE]
	];
	// Mercator draws the poles at no finite distance, so it has to stop somewhere. Like
	// most Mercator maps it stops sooner in the south, where there is only Antarctica.
	const NORTH = 80;
	const SOUTH = -66;
	const MELT_MS = 900;
	const SPHERE = { type: 'Sphere' } as const;

	const geo = $derived(world.geo);
	const rawOf = (id: Flat): Raw =>
		({
			mercator: clamp((l, p) => geo.geoMercatorRaw(l, p), NORTH, SOUTH),
			'equal-earth': (l: number, p: number) => geo.geoEqualEarthRaw(l, p),
			'natural-earth': (l: number, p: number) => geo.geoNaturalEarth1Raw(l, p)
		})[id];

	// The flat map: a projection melting from `from` (itself perhaps part way through an
	// earlier melt) into `to`, `t` of the way there.
	let to = $state<Flat>('natural-earth');
	let from = $state.raw<Raw | null>(null);
	let t = $state(1);
	let frame = 0;

	const raw = $derived(from ? blend(from, rawOf(to), ease(t)) : rawOf(to));

	$effect(() => {
		const next = shown;
		if (next === 'globe' || next === to) return;
		cancelAnimationFrame(frame);
		const ms = MELT_MS * untrack(() => motion.scale);
		if (ms === 0) {
			to = next;
			from = null;
			return;
		}
		// The melt starts from wherever the map is now, even part way through another.
		from = untrack(() => raw);
		to = next;
		t = 0;
		const start = performance.now();
		const step = (now: number) => {
			t = Math.min(1, (now - start) / ms);
			if (t < 1) frame = requestAnimationFrame(step);
			else from = null;
		};
		frame = requestAnimationFrame(step);
	});

	onDestroy(() => cancelAnimationFrame(frame));

	const flat = $derived(geo.geoProjection(raw).fitExtent(SPAN, SPHERE));

	// The globe turns about the poles and tips north and south, from the middle of Africa.
	let spin = $state(-15);
	let tip = $state(-20);
	const round = $derived(geo.geoOrthographic().rotate([spin, tip]).fitExtent(SPAN, SPHERE));

	const graticule = $derived(geo.geoGraticule10());
	const land = $derived({ type: 'FeatureCollection' as const, features: world.countries });
	const rings = $derived({
		type: 'GeometryCollection' as const,
		geometries: [-60, -30, 0, 30, 60].flatMap((lat) =>
			Array.from({ length: 12 }, (_, i) =>
				geo
					.geoCircle()
					.center([-165 + i * 30, lat])
					.radius(6)()
			)
		)
	});

	function draw(projection: ReturnType<typeof geo.geoProjection>) {
		const path = geo.geoPath(projection);
		return {
			sphere: path(SPHERE) ?? '',
			graticule: path(graticule) ?? '',
			land: path(land) ?? '',
			borders: path(world.borders) ?? '',
			rings: circles ? (path(rings) ?? '') : ''
		};
	}

	const globe = $derived(shown === 'globe');
	const flatPaths = $derived(draw(flat));
	const roundPaths = $derived(globe ? draw(round) : null);

	let grip: { x: number; y: number; spin: number; tip: number } | null = null;
	let svg = $state<SVGSVGElement>();

	function onpointerdown(e: PointerEvent) {
		if (!globe || e.button !== 0) return;
		(e.currentTarget as Element).setPointerCapture(e.pointerId);
		grip = { x: e.clientX, y: e.clientY, spin, tip };
	}

	function onpointermove(e: PointerEvent) {
		if (!grip || !svg) return;
		// A drag across the whole globe turns it half way round.
		const per = 180 / svg.getBoundingClientRect().height;
		spin = grip.spin + (e.clientX - grip.x) * per;
		tip = Math.max(-90, Math.min(90, grip.tip - (e.clientY - grip.y) * per));
	}

	function onpointerup() {
		grip = null;
	}

	function onkeydown(e: KeyboardEvent) {
		if (!globe) return;
		const step = e.shiftKey ? 30 : 10;
		const turns: Record<string, [number, number]> = {
			ArrowLeft: [-step, 0],
			ArrowRight: [step, 0],
			ArrowUp: [0, -step],
			ArrowDown: [0, step]
		};
		if (!(e.key in turns)) return;
		e.preventDefault();
		spin += turns[e.key][0];
		tip = Math.max(-90, Math.min(90, tip + turns[e.key][1]));
	}
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<svg
	bind:this={svg}
	viewBox="0 0 {W} {H}"
	class={{ globe }}
	role={globe ? 'application' : 'img'}
	tabindex={globe ? 0 : undefined}
	aria-label={globe ? m.atlas.projections.globe : m.atlas.projections.flat}
	{onpointerdown}
	{onpointermove}
	{onpointerup}
	onpointercancel={onpointerup}
	{onkeydown}
>
	<g class={['layer', { hidden: globe }]}>
		{@render picture(flatPaths)}
	</g>
	{#if roundPaths}
		<g class="layer">
			{@render picture(roundPaths)}
		</g>
	{/if}
</svg>

{#snippet picture(p: ReturnType<typeof draw>)}
	<path class="sphere" d={p.sphere} />
	<path class="graticule" d={p.graticule} />
	<path class="land" d={p.land} />
	<path class="borders" d={p.borders} />
	{#if p.rings}<path class="rings" d={p.rings} />{/if}
	<path class="edge" d={p.sphere} />
{/snippet}

<style>
	svg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		background: var(--card);
		user-select: none;
	}

	svg.globe {
		cursor: grab;
		touch-action: none;
	}

	svg:focus {
		outline: none;
	}

	svg:focus-visible .edge {
		stroke: var(--primary);
		stroke-width: 3px;
	}

	.layer {
		transition: opacity calc(0.5s * var(--slow, 1));
	}

	.layer.hidden {
		opacity: 0;
	}

	path {
		vector-effect: non-scaling-stroke;
		stroke-linejoin: round;
	}

	.sphere {
		fill: var(--ocean);
	}

	.graticule {
		fill: none;
		stroke: var(--line);
		stroke-width: 0.5px;
		opacity: 0.6;
	}

	.land {
		fill: var(--land);
	}

	.borders {
		fill: none;
		stroke: var(--stroke);
		stroke-width: 0.5px;
	}

	.rings {
		fill: color-mix(in oklab, var(--select) 55%, transparent);
		stroke: var(--select);
		stroke-width: 0.8px;
	}

	.edge {
		fill: none;
		stroke: var(--ink-2);
		stroke-width: 1px;
	}
</style>
