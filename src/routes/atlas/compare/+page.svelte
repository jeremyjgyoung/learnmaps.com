<script lang="ts">
	// Two figures: every country is a dot, placed across by one figure and up by another,
	// so the pattern between them shows. The map beside it is shaded by the one going up,
	// and a place picked on either is marked on both.
	import { onMount, untrack } from 'svelte';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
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
	import { axisFor, sayTogether, together } from '#lib/scatter.ts';
	import { figures } from '#lib/state/figures.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';

	// The chart, in its own units. The figures along the sides are written in the margins.
	const W = 360;
	const H = 300;
	const EDGE = { left: 46, right: 12, top: 12, bottom: 26 };

	let across = $state('income');
	let up = $state('life-expectancy');
	// A continent picked here is brought out on the chart; the rest are still drawn.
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
	const isShare = (l: Layer) => l.suffix === '%';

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

	const link = $derived(
		sayTogether(together(dots.filter((d) => d.near).map((d) => [xs![d.id], ys![d.id]] as const)))
	);
	const them = $derived(
		`${dots.filter((d) => d.near).length} countries` +
			(isContinent(where) ? ` in ${continentName(where)}` : '')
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

<svelte:head><title>Two figures — Atlas — Learn Maps</title></svelte:head>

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
			<a class="btn small" href={resolve('/')}>‹ Countries</a>
			<span class="kicker">Two figures</span>
		</div>
		<h1>One figure against another</h1>
		<p class="muted">
			Every country is a dot. Pick what places it across and what places it up, and see whether the
			two go together.
		</p>
	</div>

	<div class="stack-s">
		{@render chooser('Up', up, (id) => (up = id))}
		{@render chooser('Across', across, (id) => (across = id))}
		<button class="btn small" onclick={swap}>Swap the two</button>
	</div>

	{#if xs && ys}
		<figure class="stack-s">
			<figcaption class="kicker">↑ {y.name} · {y.unit}</figcaption>
			<svg viewBox="0 0 {W} {H}" role="img" aria-label="{y.name} against {x.name}: {link}">
				{#each sides.y.ticks as tick (tick)}
					{@const at = toY(sides.y.at(tick) ?? 0)}
					<line class="grid" x1={EDGE.left} x2={W - EDGE.right} y1={at} y2={at} />
					<text class="tick" x={EDGE.left - 6} y={at} text-anchor="end" dominant-baseline="middle">
						{say(tick, y.digits)}
					</text>
				{/each}
				{#each sides.x.ticks as tick (tick)}
					{@const at = toX(sides.x.at(tick) ?? 0)}
					<line class="grid" x1={at} x2={at} y1={EDGE.top} y2={H - EDGE.bottom} />
					<text class="tick" x={at} y={H - EDGE.bottom + 14} text-anchor="middle">
						{say(tick, x.digits)}
					</text>
				{/each}
				<!-- The dots answer to the pointer; with a keyboard, pick a place on the map. -->
				<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
				{#each drawn as dot (dot.id)}
					<circle
						class="dot"
						class:far={!dot.near}
						class:picked={dot.id === selected}
						class:pointed={dot.id === pointed}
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
			<figcaption class="kicker end">{x.name} · {x.unit} →</figcaption>
		</figure>

		{#if selected}
			<div class="tile chosen" role="status">
				<div class="top">
					<span class="kicker">
						{COUNTRY[selected]?.kind === 'country' ? 'Country' : 'Territory'}
					</span>
					<button class="btn small" aria-label="Clear the selection" onclick={() => pick(null)}>
						×
					</button>
				</div>
				<h2>{nameOf(selected)}</h2>
				<dl>
					{#each [y, x] as l (l.id)}
						{@const value = figures.of(l.id)?.values[selected]}
						<div>
							<dt class="muted">{l.name}</dt>
							<dd>{value === undefined ? 'No figure' : write(l, value)}</dd>
						</div>
					{/each}
				</dl>
				<a class="btn small" href={resolve(`/?at=${selected}`)}>All its figures</a>
			</div>
		{/if}

		<div class="stack-s">
			<h2 class="kicker">Bring out</h2>
			<div class="row">
				<button
					class="btn small"
					aria-pressed={where === 'world'}
					onclick={() => (where = 'world')}
				>
					World
				</button>
				{#each CONTINENTS as c (c.id)}
					<button class="btn small" aria-pressed={where === c.id} onclick={() => (where = c.id)}>
						{c.name}
					</button>
				{/each}
			</div>
		</div>

		<div class="stack-s">
			<h2 class="kicker">What the {them} show</h2>
			<p>{link}</p>
			<p class="muted fine">
				That is a pattern and not a cause: two figures can rise together because of something else
				that drives them both.
				{#if sides.x.log || sides.y.log}
					{sides.x.log && sides.y.log ? 'Both sides go' : sides.x.log ? 'Across goes' : 'Up goes'}
					up in tens, because the figures run from very small to very large.
				{/if}
				{#if off}
					{off} with none of one figure {off === 1 ? 'has' : 'have'} no place on a side like that.
				{/if}
			</p>
		</div>

		<div class="grid-2">
			<a class="btn small" href={resolve('/atlas/[figure]', { figure: up })}>{y.name} ›</a>
			<a class="btn small" href={resolve('/atlas/[figure]', { figure: across })}>{x.name} ›</a>
		</div>
		<p class="fine"><a href={resolve('/sources')}>Sources and licences</a></p>
	{:else}
		<p class="kicker" role="status">{figures.waiting}</p>
	{/if}
</div>

<style>
	.pick {
		display: grid;
		grid-template-columns: 64px minmax(0, 1fr);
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
		text-align: right;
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
		line-height: 1.15;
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
