<script lang="ts">
	// The one map in the app. It lives in the root layout and is never rebuilt on
	// navigation: pages only change what it shows through `map` (state/map.svelte.ts).
	import { onMount } from 'svelte';
	import { cubicOut } from 'svelte/easing';
	import { prefersReducedMotion, Tween } from 'svelte/motion';
	import Outline from '#lib/components/Outline.svelte';
	import { COUNTRIES, COUNTRY } from '#lib/data/countries.ts';
	import { HEIGHT, nameOf, POINTS, VIEWS, WIDTH, type Box } from '#lib/geo.ts';
	import { map } from '#lib/state/map.svelte.ts';
	import { progress } from '#lib/state/progress.svelte.ts';

	const WORLD: Box = [0, 0, WIDTH, HEIGHT];
	const ZOOM_STEP = 0.6;
	// Closest zoom, in map units across. Close enough to tell apart the two halves of
	// Saint Martin, the smallest neighbours on the map.
	const MIN_ZOOM_WIDTH = 6;
	// Sizes in screen pixels; multiplied by `unit` to get map units at the current zoom.
	const TINY_AREA = 120; // countries smaller than this get a snap-to click target
	const TINY_RADIUS = 12;
	const MARKER_AREA = 10; // countries this small are near-invisible, so they get a ring
	const CLOSE_UP_NEIGHBOURS = 4; // a close-up shows the country and this many nearest others
	const CLOSE_UP_MIN = 18; // smallest close-up, in map units from the centre to the edge
	const RING_GAP = 10; // rings closer together than this are drawn as one
	const OCEAN_RADIUS = 16;
	const DRAG_THRESHOLD = 4;

	let shapes = $state.raw<Record<string, string> | null>(null);
	let failed = $state(false);
	let svg = $state<SVGSVGElement>();
	let boxWidth = $state(0);
	let boxHeight = $state(0);
	let hover = $state<string | null>(null);
	// The learner's own pan/zoom; null means "follow the page's view".
	let user = $state.raw<Box | null>(null);
	let seenView = map.view;
	let instant = false;
	let drag: { x: number; y: number; box: Box; moved: boolean } | null = null;
	let justDragged = false;

	onMount(() => {
		// Loaded after first paint as its own cached chunk; the box below reserves the space.
		void import('#lib/data/generated/shapes.json')
			.then((m) => (shapes = m.default))
			.catch(() => (failed = true));
	});

	function padded([x, y, w, h]: Box, by = 0.07): Box {
		return [x - w * by, y - h * by, w * (1 + 2 * by), h * (1 + 2 * by)];
	}

	// Where the map goes for a country that is a speck in `home`: in close enough to tell
	// it from its nearest few neighbours. Null when the country is easy to see as it is.
	function closeUp(id: string | null, home: Box): Box | null {
		const at = id ? POINTS[id] : undefined;
		if (!at) return null;
		const homeUnit = Math.max(home[2] / (boxWidth || 1), home[3] / (boxHeight || 1));
		if (at.a / (homeUnit * homeUnit) >= MARKER_AREA) return null;
		const distances = COUNTRIES.filter((c) => c.id !== id)
			.map((c) => Math.hypot(POINTS[c.id].x - at.x, POINTS[c.id].y - at.y))
			.sort((a, b) => a - b);
		const reach = Math.max(distances[CLOSE_UP_NEIGHBOURS - 1] * 1.3, CLOSE_UP_MIN);
		if (reach * 2 >= Math.min(home[2], home[3])) return null;
		return [at.x - reach, at.y - reach, reach * 2, reach * 2];
	}

	const box = new Tween<Box>(WORLD, { easing: cubicOut });

	$effect(() => {
		// A new page view always wins over the learner's own pan/zoom.
		if (map.view !== seenView) {
			seenView = map.view;
			user = null;
		}
		const home = map.view === 'world' ? WORLD : padded(VIEWS[map.view] ?? WORLD);
		const still = instant || prefersReducedMotion.current;
		instant = false;
		void box.set(user ?? closeUp(map.focus, home) ?? home, { duration: still ? 0 : 450 });
	});

	// Map units per screen pixel at the current zoom ("meet" scaling).
	const unit = $derived(
		Math.max(box.current[2] / (boxWidth || 1), box.current[3] / (boxHeight || 1))
	);
	const ids = $derived(shapes ? Object.keys(shapes) : []);
	const inPlay = $derived(map.scope ? new Set(map.scope) : null);
	const strong = $derived([
		...new Set([map.selected, map.correct, map.wrong, map.pulse].filter((id) => id !== null))
	]);
	const labels = $derived([...new Set([...map.labels, ...(hover ? [hover] : [])])]);
	// With a data layer on, a speck is drawn as a dot in its shade so that it can be read.
	const specks = $derived(map.shade ? ids.filter((id) => isLive(id) && isSpeck(id)) : []);
	// Rings round the specks that can be clicked. Where specks crowd together (the
	// Caribbean has two dozen) one ring marks the spot instead of a pile of them.
	const tiny = $derived.by(() => {
		const kept: string[] = [];
		if (!map.clickable || map.shade) return kept;
		const apart = (a: string, b: string) =>
			Math.hypot(POINTS[a].x - POINTS[b].x, POINTS[a].y - POINTS[b].y) >= RING_GAP * unit;
		for (const id of ids) {
			if (isLive(id) && isSpeck(id) && kept.every((other) => apart(id, other))) kept.push(id);
		}
		return kept;
	});

	// Too small on screen at the current zoom for its own outline or colour to show.
	function isSpeck(id: string): boolean {
		return POINTS[id].a / (unit * unit) < MARKER_AREA;
	}

	function isLive(id: string): boolean {
		return map.clickable && (!inPlay || inPlay.has(id));
	}

	// A country's colour in the data layer, or null when it has no figure.
	function tint(id: string): string | null {
		const shade = map.shade?.shadeOf(id) ?? null;
		return shade === null ? null : `var(--shade-${shade + 1})`;
	}

	// The name on the map and for screen readers; with a data layer on, the figure too.
	function label(id: string): string {
		if (!map.shade) return nameOf(id);
		return `${nameOf(id)} · ${map.shade.textOf(id) ?? 'no figure'}`;
	}

	function fill(id: string): string {
		if (id === map.correct) return 'var(--good)';
		if (id === map.wrong) return 'var(--bad)';
		// A data layer keeps the selected country in its shade; the outline marks it.
		if (id === map.selected && !map.shade) return 'var(--select)';
		if ((inPlay && !inPlay.has(id)) || !COUNTRY[id]) return 'var(--off)';
		if (map.shade) return tint(id) ?? 'url(#no-figure)';
		if (map.colour === 'progress') {
			const m = progress.mastery(id);
			if (m > 0) return m === 1 ? 'var(--primary)' : 'var(--mid)';
		}
		return 'var(--land)';
	}

	function toMap(e: { clientX: number; clientY: number }): [number, number] {
		const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg!.getScreenCTM()!.inverse());
		return [p.x, p.y];
	}

	function nearest(x: number, y: number, radius: number, only: (id: string) => boolean) {
		let best: string | null = null;
		let bestDistance = radius;
		for (const id of ids) {
			if (!isLive(id) || !only(id)) continue;
			const d = Math.hypot(POINTS[id].x - x, POINTS[id].y - y);
			if (d < bestDistance) [best, bestDistance] = [id, d];
		}
		return best;
	}

	// Which country a click means. Very small countries are nearly impossible to hit
	// exactly, so a click close to one snaps to it; a click in open sea takes the nearest.
	function pickAt(e: MouseEvent): string | null {
		const [x, y] = toMap(e);
		const small = nearest(
			x,
			y,
			TINY_RADIUS * unit,
			(id) => POINTS[id].a / (unit * unit) < TINY_AREA
		);
		if (small) return small;
		const hit = (e.target as Element).closest('[data-id]')?.getAttribute('data-id');
		if (hit) return isLive(hit) ? hit : null;
		return nearest(x, y, OCEAN_RADIUS * unit, () => true);
	}

	function onclick(e: MouseEvent) {
		if (justDragged) return void (justDragged = false);
		if (!map.clickable || !map.onpick) return;
		const id = pickAt(e);
		if (id) map.onpick(id);
	}

	function onkeydown(e: KeyboardEvent) {
		if (e.key !== 'Enter' && e.key !== ' ') return;
		const id = (e.target as Element).getAttribute('data-id');
		if (!id || !isLive(id) || !map.onpick) return;
		e.preventDefault();
		map.onpick(id);
	}

	function zoomBy(factor: number, cx?: number, cy?: number) {
		const [x, y, w, h] = box.target;
		const next = Math.min(Math.max(w * factor, MIN_ZOOM_WIDTH), WIDTH * 1.3);
		const k = next / w;
		const ox = cx ?? x + w / 2;
		const oy = cy ?? y + h / 2;
		user = [ox - (ox - x) * k, oy - (oy - y) * k, next, h * k];
	}

	function onwheel(e: WheelEvent) {
		// Pinch on a trackpad arrives as ctrl+wheel. Plain scrolling is left to the page.
		if (!e.ctrlKey && !e.metaKey) return;
		e.preventDefault();
		instant = true;
		zoomBy(Math.exp(e.deltaY * 0.01), ...toMap(e));
	}

	function onpointerdown(e: PointerEvent) {
		// One finger scrolls the page unless the learner has zoomed in.
		if (e.button !== 0 || (e.pointerType === 'touch' && !user)) return;
		drag = { x: e.clientX, y: e.clientY, box: box.target, moved: false };
	}

	function onpointermove(e: PointerEvent) {
		if (!drag) return;
		const dx = e.clientX - drag.x;
		const dy = e.clientY - drag.y;
		if (!drag.moved && Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
		drag.moved = true;
		instant = true;
		const [x, y, w, h] = drag.box;
		user = [x - dx * unit, y - dy * unit, w, h];
	}

	function onpointerup() {
		if (drag?.moved) justDragged = true;
		drag = null;
	}

	function onhover(e: PointerEvent) {
		if (e.pointerType !== 'mouse' || !map.names) return void (hover = null);
		const id = (e.target as Element).closest('[data-id]')?.getAttribute('data-id') ?? null;
		hover = id && isLive(id) ? id : null;
	}
</script>

<svelte:window {onpointermove} {onpointerup} onpointercancel={onpointerup} />

<div class="map">
	<div
		class="sea"
		class:zoomed={user !== null}
		class:blank={map.shape !== null}
		bind:clientWidth={boxWidth}
		bind:clientHeight={boxHeight}
	>
		{#if map.shape}
			<Outline id={map.shape} />
		{:else if shapes}
			<!-- One listener for all countries instead of one per path. Each live path is
			     itself a focusable button, so the map still works from the keyboard. -->
			<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
			<svg
				bind:this={svg}
				viewBox={box.current.join(' ')}
				role="group"
				aria-label={map.clickable ? 'World map. Choose a country.' : 'World map'}
				{onclick}
				{onkeydown}
				{onwheel}
				{onpointerdown}
				onpointermove={onhover}
				onpointerleave={() => (hover = null)}
			>
				<defs>
					<!-- Hatching for a country with no figure. Sized in screen pixels. -->
					<pattern
						id="no-figure"
						width={5 * unit}
						height={5 * unit}
						patternUnits="userSpaceOnUse"
						patternTransform="rotate(45)"
					>
						<rect class="hatch-ground" width={5 * unit} height={5 * unit} />
						<rect class="hatch-line" width={1.3 * unit} height={5 * unit} />
					</pattern>
				</defs>
				{#each ids as id (id)}
					{@const live = isLive(id)}
					<!-- A live country gets role="button" together with its tabindex; the
					     checker cannot see that the two always change together. -->
					<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
					<path
						d={shapes[id]}
						data-id={id}
						class:live
						style:fill={fill(id)}
						tabindex={live ? 0 : undefined}
						role={live ? 'button' : undefined}
						aria-label={live ? (map.names ? label(id) : 'Country') : undefined}
					/>
				{/each}
				<g class="marks">
					{#each map.outline as id (id)}
						<path class="outline" d={shapes[id]} />
					{/each}
					{#each specks as id (id)}
						<circle
							class="speck"
							cx={POINTS[id].x}
							cy={POINTS[id].y}
							r={2.5 * unit}
							style:fill={tint(id) ?? 'var(--off)'}
						/>
					{/each}
					{#each strong as id (id)}
						<!-- Ink is lost against the darkest shades, so the outline gets a pale edge. -->
						{#if map.shade}<path class="halo" d={shapes[id]} />{/if}
						<path class="strong" class:pulse={id === map.pulse} d={shapes[id]} />
					{/each}
					{#each tiny as id (id)}
						<circle class="tiny" cx={POINTS[id].x} cy={POINTS[id].y} r={7 * unit} />
					{/each}
					<!-- A speck's own outline and colour cannot be seen, so a dot stands in for it. -->
					{#each map.outline as id (id)}
						{#if isSpeck(id)}
							<circle class="outline" cx={POINTS[id].x} cy={POINTS[id].y} r={4 * unit} />
						{/if}
					{/each}
					{#each strong as id (id)}
						{#if isSpeck(id)}
							<circle
								class="dot"
								class:pulse={id === map.pulse}
								cx={POINTS[id].x}
								cy={POINTS[id].y}
								r={5 * unit}
								style:fill={fill(id)}
							/>
						{/if}
					{/each}
					{#each labels as id (id)}
						<text
							x={POINTS[id].x}
							y={POINTS[id].y - 9 * unit}
							font-size={13 * unit}
							stroke-width={3.5 * unit}
						>
							{label(id)}
						</text>
					{/each}
				</g>
			</svg>
		{:else}
			<p class="note kicker" role="status">
				{failed ? 'Could not load the map. Reload to try again.' : 'Plotting coordinates…'}
			</p>
		{/if}
		{#if !map.shape}
			<div class="tools">
				<button class="btn small" aria-label="Zoom in" onclick={() => zoomBy(ZOOM_STEP)}>+</button>
				<button class="btn small" aria-label="Zoom out" onclick={() => zoomBy(1 / ZOOM_STEP)}>
					−
				</button>
				{#if user}
					<button class="btn small" onclick={() => (user = null)}>Reset</button>
				{/if}
			</div>
		{/if}
	</div>
	{#if map.shade}
		<ul class="legend kicker">
			<li class="of">{map.shade.title}</li>
			{#each map.shade.key as text, i (text)}
				<li><i style:background="var(--shade-{i + 1})"></i>{text}</li>
			{/each}
			<li><i class="none"></i>No figure</li>
		</ul>
	{:else if map.colour === 'progress'}
		<ul class="legend kicker">
			<li><i style:background="var(--land)"></i>Not started</li>
			<li><i style:background="var(--mid)"></i>Seen</li>
			<li><i style:background="var(--primary)"></i>Known</li>
			<li><i class="sel" style:background="var(--select)"></i>Selected</li>
		</ul>
	{/if}
</div>

<style>
	.map {
		--mid: color-mix(in oklab, var(--primary) 45%, var(--lo));
		display: flex;
		flex-direction: column;
		gap: 12px;
		min-width: 0;
	}

	.sea {
		position: relative;
		aspect-ratio: 16 / 9;
		background: var(--ocean);
		border: var(--bw) solid var(--line);
		border-radius: var(--r3);
		overflow: hidden;
	}

	/* A bare outline sits on paper, not on the sea: nothing hints at where it is. */
	.sea.blank {
		background: var(--card);
	}

	svg {
		display: block;
		width: 100%;
		height: 100%;
		touch-action: pan-y;
	}

	.zoomed svg {
		touch-action: none;
		cursor: grab;
	}

	path {
		stroke: var(--stroke);
		stroke-width: 0.6px;
		stroke-linejoin: round;
		vector-effect: non-scaling-stroke;
		transition: fill 0.2s;
	}

	path.live {
		cursor: pointer;
	}

	path.live:hover {
		filter: brightness(0.95);
	}

	/* The browser's box-shaped focus ring is wrong for a country; keyboard focus
	   thickens the country's own outline instead. */
	path:focus {
		outline: none;
	}

	path:focus-visible {
		stroke: var(--primary);
		stroke-width: 3px;
	}

	.marks {
		pointer-events: none;
	}

	.outline,
	.strong,
	.halo,
	.tiny,
	.dot,
	.speck {
		fill: none;
		stroke: var(--ink);
		vector-effect: non-scaling-stroke;
	}

	.halo {
		stroke: var(--card);
		stroke-width: 5px;
	}

	.speck {
		stroke-width: 0.75px;
	}

	.hatch-ground {
		fill: var(--off);
	}

	.hatch-line {
		fill: var(--hatch);
	}

	.outline {
		stroke-width: 1px;
	}

	.strong,
	.dot {
		stroke-width: 2px;
	}

	.tiny {
		stroke-width: 1px;
		stroke-dasharray: 2 2;
		opacity: 0.45;
	}

	.pulse {
		stroke: var(--primary);
		animation: pulse 1.1s ease-in-out infinite;
	}

	@keyframes pulse {
		50% {
			stroke-width: 5px;
		}
	}

	text {
		font-family: var(--mono);
		font-weight: 600;
		text-anchor: middle;
		fill: var(--ink);
		stroke: var(--card);
		stroke-linejoin: round;
		paint-order: stroke;
	}

	.note {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		margin: 0;
	}

	.tools {
		position: absolute;
		right: 12px;
		bottom: 12px;
		display: flex;
		gap: 6px;
	}

	.tools .btn {
		min-width: 44px;
		background: var(--card);
		font-size: 18px;
	}

	.legend {
		display: flex;
		flex-wrap: wrap;
		gap: 8px 20px;
		padding: 0 4px;
		text-transform: none;
		letter-spacing: 0;
	}

	.legend li {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.legend i {
		width: 14px;
		height: 14px;
		border-radius: 3px;
		border: 1px solid var(--stroke);
	}

	.legend .sel {
		border: 2px solid var(--ink);
	}

	.legend .of {
		color: var(--ink);
		font-weight: 600;
	}

	.legend .none {
		background: repeating-linear-gradient(45deg, var(--off) 0 3px, var(--hatch) 3px 4.5px);
	}

	@media (max-width: 720px) {
		.sea {
			aspect-ratio: 4 / 3;
		}
	}
</style>
