<script lang="ts">
	// Two figures: every country is a dot, placed from left to right by one figure and from
	// bottom to top by another, so the pattern between them shows. The map beside it is
	// shaded by the one that goes up, and a place picked on either is marked on both.
	import { onMount, untrack } from 'svelte';
	import { goto } from '$app/navigation';
	import { resolve } from '#lib/i18n/paths.ts';
	import { page } from '$app/state';
	import {
		CONTINENTS,
		COUNTRY,
		continentName,
		isContinent,
		quizPool
	} from '#lib/data/countries.ts';
	import { GROUPS, LAYER, layersIn, type Layer } from '#lib/data/layers.ts';
	import { say, shadeBy, write } from '#lib/figures.ts';
	import { nameOf } from '#lib/geo.ts';
	import { m } from '#lib/i18n/index.ts';
	import { english } from '#lib/i18n/overlay.ts';
	import { axisFor, sayHidden, sayLines, sayTogether, together } from '#lib/scatter.ts';
	import { figures } from '#lib/state/figures.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';

	// The chart, in its own units. The figures along the sides are written in the margins.
	const W = 360;
	const H = 300;
	const EDGE = { left: 46, right: 12, top: 12, bottom: 26 };

	let across = $state('income');
	let up = $state('life-expectancy');
	// A continent picked here is highlighted on the chart; the rest are still drawn.
	let where = $state('world');
	let selected = $state<string | null>(null);
	let pointed = $state<string | null>(null);

	onMount(() => figures.load());

	// The address says which two figures and which place: `?x=income&y=co2&at=qatar`.
	$effect(() => {
		const { searchParams } = page.url;
		const [x, y, at] = ['x', 'y', 'at'].map((key) => searchParams.get(key));
		untrack(() => {
			if (x && LAYER[x]) across = x;
			if (y && LAYER[y]) up = y;
			if (at && COUNTRY[at]) selected = at;
		});
	});

	// Keep the address in step, so that the chart on screen can be linked to.
	function remember() {
		const at = selected ? `&at=${selected}` : '';
		void goto(resolve(`/atlas/compare?x=${across}&y=${up}${at}`), { replace: true, reset: false });
	}

	function pick(id: string | null) {
		selected = id;
		remember();
	}

	function swap() {
		[across, up] = [up, across];
		remember();
	}

	const x = $derived(LAYER[across]);
	const y = $derived(LAYER[up]);
	const xs = $derived(figures.of(across)?.values);
	const ys = $derived(figures.of(up)?.values);
	const isShare = (l: Layer) => english(l, 'suffix') === '%';

	const both = $derived(
		xs && ys ? quizPool('world', false).filter((c) => c.id in xs && c.id in ys) : []
	);
	const sides = $derived({
		x: axisFor(
			both.map((c) => xs![c.id]),
			isShare(x)
		),
		y: axisFor(
			both.map((c) => ys![c.id]),
			isShare(y)
		)
	});
	const toX = (at: number) => EDGE.left + at * (W - EDGE.left - EDGE.right);
	const toY = (at: number) => H - EDGE.bottom - at * (H - EDGE.top - EDGE.bottom);
	const dots = $derived(
		both.flatMap((c) => {
			const [ax, ay] = [sides.x.at(xs![c.id]), sides.y.at(ys![c.id])];
			if (ax === null || ay === null) return [];
			return [
				{ id: c.id, x: toX(ax), y: toY(ay), near: where === 'world' || c.continent === where }
			];
		})
	);
	// Drawn last, so on top: the continent picked, then the place picked or pointed at.
	const drawn = $derived([...dots].sort((a, b) => weight(a) - weight(b)));
	const weight = (d: { id: string; near: boolean }) =>
		d.id === selected ? 3 : d.id === pointed ? 2 : d.near ? 1 : 0;
	const named = $derived(dots.filter((d) => d.id === selected || d.id === pointed));
	const off = $derived(both.length - dots.length);

	const near = $derived(dots.filter((d) => d.near));
	const link = $derived(
		sayTogether(together(near.map((d) => [xs![d.id], ys![d.id]] as const)), near.length)
	);
	// The heading over the pattern: "What the 48 countries in Africa show".
	const heading = $derived(
		m.atlas.compare.shows(near.length, isContinent(where) ? continentName(where) : null)
	);
	// What needs saying about the chart itself: lines that multiply, countries left out.
	const notes = $derived(
		m.atlas.compare.sentences([sayLines(sides.x, sides.y), sayHidden(off)].filter(Boolean))
	);

	const shade = $derived.by(() => {
		const shown = figures.of(up);
		return shown ? shadeBy(y, shown) : null;
	});

	$effect(() => {
		setMap({
			view: where,
			colour: 'plain',
			shade,
			selected,
			labels: [selected, pointed].filter((id) => id !== null),
			outline: pointed && pointed !== selected ? [pointed] : [],
			clickable: true,
			onpick: (id) => pick(id)
		});
	});
</script>

<svelte:head>
	<title>{m.shell.title(m.atlas.common.inAtlas(m.atlas.common.twoFigures))}</title>
</svelte:head>

{#snippet chooser(label: string, value: string, set: (id: string) => void)}
	<label class="pick">
		<span class="kicker">{label}</span>
		<select
			{value}
			onchange={(e) => {
				set(e.currentTarget.value);
				remember();
			}}
		>
			{#each GROUPS as group (group.id)}
				<optgroup label={group.name}>
					{#each layersIn(group.id) as l (l.id)}
						<option value={l.id}>{l.name}</option>
					{/each}
				</optgroup>
			{/each}
		</select>
	</label>
{/snippet}

<div class="stack">
	<div class="stack-s">
		<div class="top">
			<a class="btn small" href={resolve('/')}>‹ {m.atlas.common.countries}</a>
			<span class="kicker">{m.atlas.common.twoFigures}</span>
		</div>
		<h1>{m.atlas.compare.heading}</h1>
		<p class="muted">{m.atlas.compare.intro}</p>
	</div>

	<div class="stack-s">
		{@render chooser(m.atlas.compare.up, up, (id) => (up = id))}
		{@render chooser(m.atlas.compare.across, across, (id) => (across = id))}
		<button class="btn small" onclick={swap}>{m.atlas.compare.swap}</button>
	</div>

	{#if xs && ys}
		<figure class="stack-s">
			<!-- The names of the two sides stand where the sides are, and those never change places. -->
			<figcaption class="kicker ltr">↑ <bdi>{y.name} · {y.unit}</bdi></figcaption>
			<svg
				viewBox="0 0 {W} {H}"
				role="img"
				aria-label={m.atlas.compare.chart(y.name, x.name, link)}
			>
				{#each sides.y.ticks as tick (tick)}
					{const at = $derived(toY(sides.y.at(tick) ?? 0))}
					<line class="grid" x1={EDGE.left} x2={W - EDGE.right} y1={at} y2={at} />
					<text class="tick" x={EDGE.left - 6} y={at} text-anchor="end" dominant-baseline="middle">
						{say(tick, y.digits)}
					</text>
				{/each}
				{#each sides.x.ticks as tick (tick)}
					{const at = $derived(toX(sides.x.at(tick) ?? 0))}
					<line class="grid" x1={at} x2={at} y1={EDGE.top} y2={H - EDGE.bottom} />
					<text class="tick" x={at} y={H - EDGE.bottom + 14} text-anchor="middle">
						{say(tick, x.digits)}
					</text>
				{/each}
				<!-- The dots answer to the pointer; with a keyboard, pick a place on the map. -->
				<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
				{#each drawn as dot (dot.id)}
					<circle
						class={[
							'dot',
							{ far: !dot.near, picked: dot.id === selected, pointed: dot.id === pointed }
						]}
						cx={dot.x}
						cy={dot.y}
						r={dot.id === selected ? 6 : 4}
						onclick={() => pick(dot.id === selected ? null : dot.id)}
						onpointerenter={() => (pointed = dot.id)}
						onpointerleave={() => (pointed = null)}
					/>
				{/each}
				{#each named as dot (dot.id)}
					<text
						class="name"
						x={dot.x + (dot.x > W * 0.6 ? -9 : 9)}
						y={dot.y - 8}
						text-anchor={dot.x > W * 0.6 ? 'end' : 'start'}
					>
						{nameOf(dot.id)}
					</text>
				{/each}
			</svg>
			<figcaption class="kicker ltr end"><bdi>{x.name} · {x.unit}</bdi> →</figcaption>
		</figure>

		{#if selected}
			<div class="tile chosen" role="status">
				<div class="top">
					<span class="kicker">
						{COUNTRY[selected]?.kind === 'country'
							? m.atlas.common.country
							: m.atlas.common.territory}
					</span>
					<button class="btn small" aria-label={m.atlas.common.clear} onclick={() => pick(null)}>
						×
					</button>
				</div>
				<h2>{nameOf(selected)}</h2>
				<dl>
					{#each [y, x] as l (l.id)}
						{const value = $derived(figures.of(l.id)?.values[selected])}
						<div>
							<dt class="muted">{l.name}</dt>
							<dd>{value === undefined ? m.atlas.common.noData : write(l, value)}</dd>
						</div>
					{/each}
				</dl>
				<a class="btn small" href={resolve(`/?at=${selected}`)}>{m.atlas.figure.allFigures}</a>
			</div>
		{/if}

		<div class="stack-s">
			<h2 class="kicker">{m.atlas.compare.highlight}</h2>
			<div class="row">
				<button
					class="btn small"
					aria-pressed={where === 'world'}
					onclick={() => (where = 'world')}
				>
					{m.atlas.common.world}
				</button>
				{#each CONTINENTS as c (c.id)}
					<button class="btn small" aria-pressed={where === c.id} onclick={() => (where = c.id)}>
						{c.name}
					</button>
				{/each}
			</div>
		</div>

		<div class="stack-s">
			<h2 class="kicker">{heading}</h2>
			<p>{link}</p>
			<p class="muted fine">
				{m.atlas.compare.caution}
				{notes}
			</p>
		</div>

		<div class="grid-2">
			<a class="btn small" href={resolve('/atlas/[figure]', { figure: up })}>{y.name} ›</a>
			<a class="btn small" href={resolve('/atlas/[figure]', { figure: across })}>{x.name} ›</a>
		</div>
		<p class="fine"><a href={resolve('/sources')}>{m.atlas.common.sources}</a></p>
	{:else}
		<p class="kicker" role="status">{figures.waiting}</p>
	{/if}
</div>

<style>
	.pick {
		display: grid;
		grid-template-columns: 8em minmax(0, 1fr);
		align-items: center;
		gap: 8px;
	}

	select {
		min-width: 0;
		height: 44px;
		padding: 0 12px;
		border: var(--bw) solid var(--line);
		border-radius: var(--r1);
		background: var(--paper);
		font-weight: 700;
	}

	figure {
		margin: 0;
	}

	svg {
		display: block;
		width: 100%;
		height: auto;
		border: var(--bw) solid var(--line);
		border-radius: var(--r1);
		background: var(--paper);
		overflow: visible;
	}

	.end {
		text-align: end;
	}

	.grid {
		stroke: var(--off);
		stroke-width: 1;
	}

	.tick {
		fill: var(--ink-2);
		font-family: var(--mono);
		font-size: 9px;
	}

	.dot {
		fill: var(--primary);
		fill-opacity: 0.75;
		stroke: var(--paper);
		stroke-width: 1;
		cursor: pointer;
	}

	.dot.far {
		fill: var(--mid);
		fill-opacity: 0.35;
	}

	.dot.pointed {
		fill-opacity: 1;
		stroke: var(--ink);
		stroke-width: 1.5;
	}

	.dot.picked {
		fill: var(--select);
		fill-opacity: 1;
		stroke: var(--ink);
		stroke-width: 2;
	}

	.name {
		fill: var(--ink);
		font-size: 11px;
		font-weight: 700;
		paint-order: stroke;
		stroke: var(--paper);
		stroke-width: 3;
		pointer-events: none;
	}

	.chosen {
		display: flex;
		flex-direction: column;
		gap: 8px;
		border-color: var(--ink);
	}

	.chosen h2 {
		font-size: 22px;
		line-height: calc(1.15 * var(--leading));
	}

	dl div {
		display: flex;
		justify-content: space-between;
		gap: 12px;
	}

	dd {
		font-family: var(--mono);
		font-weight: 600;
		white-space: nowrap;
	}
</style>
