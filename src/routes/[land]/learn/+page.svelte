<script lang="ts">
	// The lesson on a land's units: one at a time, region by region, as a continent's
	// countries are taught. No scores here.
	import { onMount, untrack } from 'svelte';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import Flag from '#lib/components/Flag.svelte';
	import RelatedGames from '#lib/components/RelatedGames.svelte';
	import { gamesOf } from '#lib/data/lands/index.ts';
	import { ordinal } from '#lib/figures.ts';
	import { coordsOf, nameInSentence, nameOf, neighboursOf } from '#lib/geo.ts';
	import { byRegion, regionName } from '#lib/lands.ts';
	import { landCapitals } from '#lib/state/capitals.svelte.ts';
	import { here } from '#lib/state/land.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { progress } from '#lib/state/progress.svelte.ts';

	const land = here();
	const list = land.units;
	const ids = list.map((u) => u.id);
	const groups = byRegion(land);
	const capitals = landCapitals(land.id);

	let index = $state(0);
	const current = $derived(list[Math.min(index, list.length - 1)]);
	const last = $derived(index >= list.length - 1);
	// After the last unit comes the ending: the land's own games.
	let done = $state(false);
	const games = gamesOf(land).map((g) => ({
		id: g.id as `${string}-${typeof g.kind}`,
		name: g.name,
		blurb: g.blurb,
		path: g.path,
		setup: null
	}));
	const capital = $derived(capitals.all?.[current.id]);

	onMount(() => capitals.load());

	// Start at the unit named in `?at=`, e.g. when arriving from the land's map.
	$effect(() => {
		const at = page.url.searchParams.get('at');
		const start = list.findIndex((s) => s.id === at);
		untrack(() => {
			index = Math.max(0, start);
			done = false;
		});
	});

	$effect(() => progress.markSeen(current.id));

	$effect(() => {
		setMap({
			sheet: land.id,
			// The map follows the lesson from one region to the next.
			view: current.region,
			colour: 'progress',
			selected: done ? null : current.id,
			focus: done ? null : current.id,
			// The heading names the unit, so the map can name its capital instead: the two
			// names would sit on top of each other in a small one.
			labels: capital || done ? [] : [current.id],
			features:
				capital && !done
					? [{ id: 'capital', kind: 'point', x: capital.x, y: capital.y, label: capital.name }]
					: [],
			clickable: true,
			onpick: go
		});
	});

	function go(id: string) {
		const i = list.findIndex((s) => s.id === id);
		if (i < 0) return;
		index = i;
		done = false;
	}

	function step(by: number) {
		// Back from the ending is the last unit again; on from the last unit is the ending.
		if (done) done = by > 0;
		else if (last && by > 0) done = true;
		else index = Math.min(Math.max(index + by, 0), list.length - 1);
	}

	function onkeydown(e: KeyboardEvent) {
		// Leave arrow keys alone while the learner is typing or using a control.
		if ((e.target as HTMLElement).closest('input, select, textarea')) return;
		if (e.key === 'ArrowRight') step(1);
		if (e.key === 'ArrowLeft') step(-1);
	}
</script>

<svelte:head><title>Learn the {land.count} {land.many} — Learn Maps</title></svelte:head>
<svelte:window {onkeydown} />

<div class="stack">
	<div class="stack-s">
		<div class="top">
			<a class="btn small" href={resolve(`/[land]`, { land: land.id })}>‹ {land.name}</a>
			<span class="kicker">
				Learn the {land.many} · {done ? 'done' : `${index + 1} of ${list.length}`}
			</span>
		</div>
		{#if done}
			<h1>That’s all {list.length}</h1>
			<p class="muted">
				You have been through every one of the {land.many}. A game will show how much of it has
				stuck.
			</p>
		{:else}
			<div class="named">
				<h1 aria-live="polite">{current.name}</h1>
				<Flag id={current.id} width={72} />
			</div>
			<p class="kicker">
				{#if land.regions.length}{regionName(land, current.region)} ·{/if}
				{current.code} · {coordsOf(current.id)}
			</p>
		{/if}
	</div>

	{#if done}
		<RelatedGames {games} />

		<div class="grid-2">
			<button class="btn" onclick={() => step(-1)}>‹ Back</button>
			<a class="btn" href={resolve(`/[land]`, { land: land.id })}>Back to {land.name}</a>
		</div>
	{:else}
		<dl class="stack-s">
			{#if current.capital}
				<div class="tile">
					<dt class="kicker">Capital</dt>
					<dd>{current.capital}</dd>
					{#if current.note}<dd class="detail">{current.note}</dd>{/if}
				</div>
			{/if}
			{#if current.city}
				<div class="tile">
					<dt class="kicker">Biggest city</dt>
					<dd class="detail">
						{current.city === current.capital ? `${current.city}, the capital` : current.city}
					</dd>
				</div>
			{/if}
			{#if current.kind}
				<div class="tile">
					<dt class="kicker">What it is</dt>
					<dd class="detail">{current.kind}</dd>
				</div>
			{/if}
			{#if current.languages}
				<div class="tile">
					<dt class="kicker">Speaks</dt>
					<dd class="detail">{current.languages}</dd>
				</div>
			{/if}
			{#if current.joined && land.joinedLabel}
				<div class="tile">
					<dt class="kicker">{land.joinedLabel}</dt>
					<dd class="detail">
						In {current.joined}{current.order
							? `, the ${ordinal(current.order)} of the ${land.count}`
							: ''}
					</dd>
				</div>
			{/if}
			<div class="tile">
				<dt class="kicker">Borders</dt>
				<dd class="detail">
					{neighboursOf(current.id)
						.map((id) => nameOf(id))
						.join(', ') || `No other ${land.one}`}
				</dd>
			</div>
		</dl>

		<a class="btn" href={resolve(`/[land]?at=${current.id}`, { land: land.id })}>
			More about {nameInSentence(current.id)} ›
		</a>

		<div class="grid-2">
			<button class="btn" onclick={() => step(-1)} disabled={index === 0}>‹ Back</button>
			<button class="btn primary" onclick={() => step(1)}>{last ? 'Finish ›' : 'Next ›'}</button>
		</div>
	{/if}

	<hr class="rule" />

	<nav class="stack-s" aria-label="The {land.many}">
		<p class="kicker">{progress.seenOf(ids)} of {list.length} seen · tap to jump</p>
		{#each groups as group (group.region.id)}
			{#if land.regions.length}<h2 class="kicker">{group.region.name}</h2>{/if}
			<ul class="row">
				{#each group.units as s (s.id)}
					<li>
						<button
							class="btn small"
							class:seen={progress.get(s.id).seen}
							aria-current={!done && s.id === current.id ? 'step' : undefined}
							onclick={() => go(s.id)}
						>
							{s.name}
						</button>
					</li>
				{/each}
			</ul>
		{/each}
	</nav>

	{#if !done}
		<div class="grid-2">
			<a class="btn" href={resolve(`/[land]/quiz`, { land: land.id })}>
				Quiz me on the {land.many}
			</a>
			{#if land.games.capitals}
				<a class="btn" href={resolve(`/[land]/capitals`, { land: land.id })}>Quiz me on capitals</a>
			{/if}
		</div>
	{/if}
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
