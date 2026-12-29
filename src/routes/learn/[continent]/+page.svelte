<script lang="ts">
	import Flag from '#lib/components/Flag.svelte';
	import RelatedGames from '#lib/components/RelatedGames.svelte';
	import { untrack } from 'svelte';
	import { m } from '#lib/i18n/index.ts';
	import { english } from '#lib/i18n/overlay.ts';
	import { resolve } from '#lib/i18n/paths.ts';
	import { page } from '$app/state';
	import { continentName, countriesIn, MEMBER, regionsIn } from '#lib/data/countries.ts';
	import { coordsOf, nameOf, neighboursOf } from '#lib/geo.ts';
	import { PLACES, relatedGames } from '#lib/learn.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { progress } from '#lib/state/progress.svelte.ts';
	import { recent } from '#lib/state/recent.svelte.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const continent = $derived(data.continent);
	const title = $derived(continentName(continent));
	const list = $derived(countriesIn(continent));
	const groups = $derived(regionsIn(continent));
	const say = m.learn.lesson;

	let index = $state(0);
	const current = $derived(list[Math.min(index, list.length - 1)]);
	const last = $derived(index >= list.length - 1);
	const neighbours = $derived(neighboursOf(current.id).map((id) => nameOf(id)));
	// After the last country comes the ending: what to play next.
	let done = $state(false);

	// Start at the country named in `?at=`, e.g. when arriving from a country card.
	$effect(() => {
		const at = page.url.searchParams.get('at');
		const start = list.findIndex((c) => c.id === at);
		untrack(() => {
			index = Math.max(0, start);
			done = false;
		});
	});

	$effect(() => progress.markSeen(current.id));
	// The lesson to carry on with, from the home page and from Learn.
	$effect(() => recent.learned(continent));

	$effect(() => {
		setMap({
			view: continent,
			scope: list.map((c) => c.id),
			colour: 'progress',
			selected: done ? null : current.id,
			focus: done ? null : current.id,
			labels: done ? [] : [current.id],
			clickable: true,
			onpick: go
		});
	});

	function go(id: string) {
		const i = list.findIndex((c) => c.id === id);
		if (i < 0) return;
		index = i;
		done = false;
	}

	function step(by: number) {
		// Back from the ending is the last country again; on from the last country is the ending.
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

<svelte:head><title>{m.shell.title(say.title(title))}</title></svelte:head>
<svelte:window {onkeydown} />

<div class="stack">
	{#if done}
		<div class="stack-s">
			<p class="kicker">{say.done(title)}</p>
			<h1>{say.sawAll(list.length)}</h1>
			<p class="muted">{say.doneAbout(title)}</p>
		</div>

		<RelatedGames games={relatedGames(PLACES, continent)} />

		<div class="grid-2">
			<button class="btn" onclick={() => step(-1)}>{m.learn.common.back}</button>
			<a class="btn" href={resolve('/learn')}>{m.learn.common.anotherLesson}</a>
		</div>
	{:else}
		<div class="stack-s">
			<p class="kicker">{say.at(title, index + 1, list.length)}</p>
			<div class="named">
				<h1 aria-live="polite">{current.name}</h1>
				<Flag id={current.id} width={72} />
			</div>
			<p class="kicker">{current.region} · <bdi>{coordsOf(current.id)}</bdi></p>
		</div>

		<dl class="stack-s">
			<div class="tile">
				<dt class="kicker">{m.learn.common.capital}</dt>
				<dd>{current.capital}</dd>
			</div>
			{#if english(current, 'status') !== MEMBER}
				<div class="tile">
					<dt class="kicker">{say.status}</dt>
					<dd class="detail">{current.status}</dd>
				</div>
			{/if}
			{#if current.ownName}
				<div class="tile">
					<dt class="kicker">{say.ownName}</dt>
					<dd class="detail">{current.ownName}</dd>
				</div>
			{/if}
			<div class="tile">
				<dt class="kicker">{m.learn.common.neighbours}</dt>
				<dd class="detail">
					{neighbours.length ? m.learn.common.neighbourList(neighbours) : say.noLandBorders}
				</dd>
			</div>
		</dl>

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

	<nav class="stack-s" aria-label={say.listLabel(title)}>
		<p class="kicker">{m.learn.common.seenChoose(progress.seenIn(continent), list.length)}</p>
		{#each groups as group (group.region)}
			{#if groups.length > 1}<h2 class="kicker">{group.region}</h2>{/if}
			<ul class="row">
				{#each group.countries as c (c.id)}
					<li>
						<button
							class="btn small"
							class:seen={progress.get(c.id).seen}
							aria-current={!done && c.id === current.id ? 'step' : undefined}
							onclick={() => go(c.id)}
						>
							{c.name}
						</button>
					</li>
				{/each}
			</ul>
		{/each}
	</nav>

	{#if !done}
		<a class="btn" href={resolve('/quiz/[scope]', { scope: continent })}>{say.quiz(title)}</a>
	{/if}
</div>

<style>
	.named {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
	}

	.btn.small:not(.seen) {
		border-style: dashed;
		color: var(--ink-2);
	}

	.btn.small[aria-current] {
		background: var(--select);
		border-color: var(--ink);
		border-style: solid;
		color: #fff;
	}

	h2 {
		margin-top: 6px;
	}
</style>
