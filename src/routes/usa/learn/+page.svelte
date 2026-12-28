<script lang="ts">
	// The lesson on the states: one at a time, region by region, as a continent's
	// countries are taught. No scores here.
	import { onMount, untrack } from 'svelte';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import Flag from '#lib/components/Flag.svelte';
	import { STATES, statesByRegion, usRegionName } from '#lib/data/states.ts';
	import { ordinal } from '#lib/figures.ts';
	import { coordsOf, nameOf, neighboursOf } from '#lib/geo.ts';
	import { stateCapitals } from '#lib/state/capitals.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { progress } from '#lib/state/progress.svelte.ts';

	const list = STATES;
	const ids = list.map((s) => s.id);
	const groups = statesByRegion();

	let index = $state(0);
	const current = $derived(list[Math.min(index, list.length - 1)]);
	const last = $derived(index >= list.length - 1);
	const capital = $derived(stateCapitals.all?.[current.id]);

	onMount(() => stateCapitals.load());

	// Start at the state named in `?at=`, e.g. when arriving from the map of the states.
	$effect(() => {
		const at = page.url.searchParams.get('at');
		const start = list.findIndex((s) => s.id === at);
		untrack(() => (index = Math.max(0, start)));
	});

	$effect(() => progress.markSeen(current.id));

	$effect(() => {
		setMap({
			sheet: 'usa',
			// The map follows the lesson from one region to the next.
			view: current.region,
			colour: 'progress',
			selected: current.id,
			focus: current.id,
			// The heading names the state, so the map can name its capital instead: the two
			// names would sit on top of each other in a small state.
			labels: capital ? [] : [current.id],
			features: capital
				? [{ id: 'capital', kind: 'point', x: capital.x, y: capital.y, label: capital.name }]
				: [],
			clickable: true,
			onpick: go
		});
	});

	function go(id: string) {
		const i = list.findIndex((s) => s.id === id);
		if (i >= 0) index = i;
	}

	function step(by: number) {
		index = Math.min(Math.max(index + by, 0), list.length - 1);
	}

	function onkeydown(e: KeyboardEvent) {
		// Leave arrow keys alone while the learner is typing or using a control.
		if ((e.target as HTMLElement).closest('input, select, textarea')) return;
		if (e.key === 'ArrowRight') step(1);
		if (e.key === 'ArrowLeft') step(-1);
	}
</script>

<svelte:head><title>Learn the 50 states — Learn Maps</title></svelte:head>
<svelte:window {onkeydown} />

<div class="stack">
	<div class="stack-s">
		<div class="top">
			<a class="btn small" href={resolve('/usa')}>‹ United States</a>
			<span class="kicker">Learn the states · {index + 1} of {list.length}</span>
		</div>
		<div class="named">
			<h1 aria-live="polite">{current.name}</h1>
			<Flag id={current.id} width={72} />
		</div>
		<p class="kicker">
			{usRegionName(current.region)} · {current.code} · {coordsOf(current.id)}
		</p>
	</div>

	<dl class="stack-s">
		<div class="tile">
			<dt class="kicker">Capital</dt>
			<dd>{current.capital}</dd>
		</div>
		<div class="tile">
			<dt class="kicker">Biggest city</dt>
			<dd class="detail">
				{current.city === current.capital ? `${current.city}, the capital` : current.city}
			</dd>
		</div>
		<div class="tile">
			<dt class="kicker">Became a state</dt>
			<dd class="detail">In {current.joined}, the {ordinal(current.order)} of the 50</dd>
		</div>
		<div class="tile">
			<dt class="kicker">Borders</dt>
			<dd class="detail">
				{neighboursOf(current.id)
					.map((id) => nameOf(id))
					.join(', ') || 'No other state'}
			</dd>
		</div>
	</dl>

	<a class="btn" href={resolve(`/usa?at=${current.id}`)}>More about {current.name} ›</a>

	<div class="grid-2">
		<button class="btn" onclick={() => step(-1)} disabled={index === 0}>‹ Back</button>
		{#if last}
			<a class="btn primary" href={resolve('/usa/states')}>Quiz me</a>
		{:else}
			<button class="btn primary" onclick={() => step(1)}>Next ›</button>
		{/if}
	</div>

	<hr class="rule" />

	<nav class="stack-s" aria-label="The states">
		<p class="kicker">{progress.seenOf(ids)} of {list.length} seen · tap to jump</p>
		{#each groups as group (group.region)}
			<h2 class="kicker">{group.name}</h2>
			<ul class="row">
				{#each group.states as s (s.id)}
					<li>
						<button
							class="btn small"
							class:seen={progress.get(s.id).seen}
							aria-current={s.id === current.id ? 'step' : undefined}
							onclick={() => go(s.id)}
						>
							{s.name}
						</button>
					</li>
				{/each}
			</ul>
		{/each}
	</nav>

	<div class="grid-2">
		<a class="btn" href={resolve('/usa/states')}>Quiz me on the states</a>
		<a class="btn" href={resolve('/usa/capitals')}>Quiz me on capitals</a>
	</div>
</div>

<style>
	.named {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
	}

	nav .btn.small:not(.seen) {
		border-style: dashed;
		color: var(--ink-2);
	}

	nav .btn.small[aria-current] {
		background: var(--select);
		border-color: var(--ink);
		border-style: solid;
		color: #fff;
	}

	h2 {
		margin-top: 6px;
	}
</style>
