<script lang="ts">
	// The lesson on a land's units: one at a time, region by region, as a continent's
	// countries are taught. No scores here.
	import { onMount, untrack } from 'svelte';
	import { m } from '#lib/i18n/index.ts';
	import { english } from '#lib/i18n/overlay.ts';
	import { resolve } from '#lib/i18n/paths.ts';
	import { page } from '$app/state';
	import Flag from '#lib/components/Flag.svelte';
	import RelatedGames from '#lib/components/RelatedGames.svelte';
	import { gamesOf } from '#lib/data/lands/index.ts';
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
	const neighbours = $derived(neighboursOf(current.id).map((id) => nameOf(id)));
	const say = m.learn.landLesson;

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

<svelte:head>
	<title>{m.shell.title(m.learn.land.learnUnits(land.count, land.many))}</title>
</svelte:head>
<svelte:window {onkeydown} />

<div class="stack">
	<div class="stack-s">
		<div class="top">
			<a class="btn small" href={resolve(`/[land]`, { land: land.id })}>{say.backTo(land.name)}</a>
			<span class="kicker">
				{done ? say.done(land.many) : say.at(land.many, index + 1, list.length)}
			</span>
		</div>
		{#if done}
			<h1>{say.sawAll(list.length, land.many)}</h1>
			<p class="muted">{say.doneAbout(land.many)}</p>
		{:else}
			<div class="named">
				<h1 aria-live="polite">{current.name}</h1>
				<Flag id={current.id} width={72} />
			</div>
			<p class="kicker">
				{#if land.regions.length}{regionName(land, current.region)} ·{/if}
				{current.code} · <bdi>{coordsOf(current.id)}</bdi>
			</p>
		{/if}
	</div>

	{#if done}
		<RelatedGames {games} />

		<div class="grid-2">
			<button class="btn" onclick={() => step(-1)}>{m.learn.common.back}</button>
			<a class="btn" href={resolve(`/[land]`, { land: land.id })}>{say.backToLand(land.the)}</a>
		</div>
	{:else}
		<dl class="stack-s">
			{#if current.capital}
				<div class="tile">
					<dt class="kicker">{m.atlas.unit.capital(land.id)}</dt>
					<dd>{current.capital}</dd>
					{#if current.note}<dd class="detail">{current.note}</dd>{/if}
				</div>
			{/if}
			{#if current.city}
				<div class="tile">
					<dt class="kicker">{say.largestCity}</dt>
					<dd class="detail">
						{english(current, 'city') === english(current, 'capital')
							? say.cityIsCapital(current.city, land.id)
							: current.city}
					</dd>
				</div>
			{/if}
			{#if current.kind}
				<div class="tile">
					<dt class="kicker">{say.type}</dt>
					<dd class="detail">{current.kind}</dd>
				</div>
			{/if}
			{#if current.languages}
				<div class="tile">
					<dt class="kicker">{say.languages}</dt>
					<dd class="detail">{current.languages}</dd>
				</div>
			{/if}
			{#if current.joined && land.joinedLabel}
				<div class="tile">
					<dt class="kicker">{land.joinedLabel}</dt>
					<dd class="detail">
						{current.order
							? say.joinedInOrder(current.joined, current.order, land.count)
							: say.joinedIn(current.joined)}
					</dd>
				</div>
			{/if}
			<div class="tile">
				<dt class="kicker">{m.learn.common.neighbours}</dt>
				<dd class="detail">
					{neighbours.length ? m.learn.common.neighbourList(neighbours) : say.noNeighbour(land.one)}
				</dd>
			</div>
		</dl>

		<a class="btn" href={resolve(`/[land]?at=${current.id}`, { land: land.id })}>
			{m.learn.common.more(nameInSentence(current.id))}
		</a>

		<div class="grid-2">
			<button class="btn" onclick={() => step(-1)} disabled={index === 0}>
				{m.learn.common.back}
			</button>
			<button class="btn primary" onclick={() => step(1)}>
				{last ? m.learn.common.finish : m.learn.common.next}
			</button>
		</div>
	{/if}

	<hr class="rule" />

	<nav class="stack-s" aria-label={say.listLabel(land.many)}>
		<p class="kicker">{m.learn.common.seenChoose(progress.seenOf(ids), list.length)}</p>
		{#each groups as group (group.region.id)}
			{#if land.regions.length}<h2 class="kicker">{group.region.name}</h2>{/if}
			<ul class="row">
				{#each group.units as s (s.id)}
					<li>
						<button
							class={['btn small', { seen: progress.get(s.id).seen }]}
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
				{say.quizUnits(land.many)}
			</a>
			{#if land.games.capitals}
				<a class="btn" href={resolve(`/[land]/capitals`, { land: land.id })}>
					{say.quizCapitals(land.id)}
				</a>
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
