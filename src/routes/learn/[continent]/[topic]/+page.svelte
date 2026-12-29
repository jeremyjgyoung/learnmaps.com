<script lang="ts">
	// A lesson on one figure: the countries of a continent one at a time, the highest
	// first, each with where it comes and a figure or two beside it. The world's lesson is
	// its top twenty. No scores here; it ends with games that test what it taught.
	import { onMount, untrack } from 'svelte';
	import { m } from '#lib/i18n/index.ts';
	import { resolve } from '#lib/i18n/paths.ts';
	import Flag from '#lib/components/Flag.svelte';
	import RelatedGames from '#lib/components/RelatedGames.svelte';
	import { COUNTRY, quizPool } from '#lib/data/countries.ts';
	import { LAYER } from '#lib/data/layers.ts';
	import { rankOf, say, sayShare, shadeBy, shadeOf, write } from '#lib/figures.ts';
	import { nameInSentence, nameOf } from '#lib/geo.ts';
	import {
		barOf,
		continentOf,
		figureTopic,
		lessonKey,
		lessonRows,
		relatedGames,
		sayStanding,
		shareIn,
		standingIn,
		topicName,
		whereName,
		WORLD
	} from '#lib/learn.ts';
	import { figures } from '#lib/state/figures.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { recent } from '#lib/state/recent.svelte.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const topic = $derived(figureTopic(data.topic)!);
	const where = $derived(data.where);
	const world = $derived(where === WORLD);
	const title = $derived(whereName(where));
	// The continent's name for a sentence: null for the world, which each sentence words itself.
	const continent = $derived(continentOf(where));
	const name = $derived(topicName(topic));
	const words = m.learn.topic;
	const key = $derived(lessonKey(topic.id, where));

	const layer = $derived(LAYER[topic.layer]);
	const shown = $derived(figures.of(layer.id));
	const rows = $derived(shown ? lessonRows(where, shown.values) : []);

	// One step for each country, and one more for the ending.
	let index = $state(0);
	const done = $derived(rows.length > 0 && index >= rows.length);
	const current = $derived(rows.at(Math.min(index, rows.length - 1)));
	const reached = $derived(recent.lessons[key]?.seen ?? 0);

	onMount(() => figures.load());

	// A lesson left part of the way through opens on the next country; one that was
	// finished starts again. Settled once for each lesson, when its figures are here.
	let opened = '';
	$effect(() => {
		if (!rows.length || opened === key) return;
		opened = key;
		untrack(() => {
			recent.load();
			const kept = recent.lessons[key]?.seen ?? 0;
			index = kept < rows.length ? kept : 0;
		});
	});

	// Every country shown counts as seen: the lesson can be carried on from Learn.
	$effect(() => {
		if (!rows.length) return;
		const seen = Math.min(index + 1, rows.length);
		const of = rows.length;
		untrack(() => recent.studied(key, seen, of));
	});

	const fact = $derived.by(() => {
		if (!shown || !current) return null;
		const global = rankOf(shown.values, current.id);
		const share = layer.sum ? shareIn(where, shown.values, current.id) : null;
		return {
			figure: write(layer, current.value),
			// Said only when it is not the year most of the figures are for.
			year: shown.years[current.id] ?? null,
			standing:
				continent === null
					? words.rankInWorld(current.place, global?.of ?? rows.length)
					: global
						? words.rankInBoth(current.place, rows.length, continent, global.place, global.of)
						: words.rankInContinent(current.place, rows.length, continent),
			bar: barOf(rows, current.value),
			share: share === null ? null : sayShare(share)
		};
	});

	// The figures shown beside the lesson's own, each with where the country comes for it.
	const also = $derived(
		topic.also.flatMap((id) => {
			const values = figures.of(id)?.values;
			const at = values && current ? standingIn(where, values, current.id) : null;
			if (!values || !current || !at) return [];
			return [
				{
					layer: LAYER[id],
					figure: write(LAYER[id], values[current.id]),
					standing: sayStanding(at, where)
				}
			];
		})
	);

	// The ending names the ends of the list. The world's lesson stops at the top twenty,
	// so it has no bottom to name.
	const ends = $derived({
		most: rows.slice(0, 3),
		least: world ? [] : rows.slice(-3).reverse()
	});

	$effect(() => {
		setMap({
			view: where,
			scope: world ? rows.map((r) => r.id) : quizPool(where, false).map((c) => c.id),
			colour: 'plain',
			shade: shown ? shadeBy(layer, shown) : null,
			selected: done ? null : (current?.id ?? null),
			focus: done ? null : (current?.id ?? null),
			labels: done || !current ? [] : [current.id],
			clickable: true,
			onpick: go
		});
	});

	function go(id: string) {
		const i = rows.findIndex((r) => r.id === id);
		if (i >= 0) index = i;
	}

	// The list is long and the country is written at the top: a jump goes back up to it.
	function jump(i: number) {
		index = i;
		scrollTo(0, 0);
	}

	function step(by: number) {
		index = Math.min(Math.max(index + by, 0), rows.length);
	}

	function onkeydown(e: KeyboardEvent) {
		// Leave arrow keys alone while the learner is typing or using a control.
		if ((e.target as HTMLElement).closest('input, select, textarea')) return;
		if (e.key === 'ArrowRight') step(1);
		if (e.key === 'ArrowLeft') step(-1);
	}
</script>

<svelte:head><title>{m.shell.title(words.title(name, title))}</title></svelte:head>
<svelte:window {onkeydown} />

<div class="stack">
	<div class="stack-s">
		<div class="top">
			<a class="btn small" href={resolve(`/learn?topic=${topic.id}`)}>
				{m.learn.common.backToLearn}
			</a>
			<span class="kicker">
				{#if !rows.length}
					{words.kicker(title, name)}
				{:else if done}
					{words.kickerDone(title, name)}
				{:else}
					{words.kickerAt(title, name, index + 1, rows.length)}
				{/if}
			</span>
		</div>
		{#if done}
			<h1>{world ? words.sawTop(rows.length) : words.sawAll(rows.length)}</h1>
			<p class="muted">{words.summary(layer.name, continent, layer.most)}</p>
		{:else if current}
			<div class="named">
				<h1 aria-live="polite">{nameOf(current.id)}</h1>
				<Flag id={current.id} width={72} />
			</div>
			<p class="kicker">{words.regionOrder(COUNTRY[current.id].region, layer.most)}</p>
		{:else}
			<h1>{name}</h1>
			<p class="kicker" role="status">{figures.waiting}</p>
		{/if}
	</div>

	{#if done}
		<dl class="stack-s">
			<div class="tile">
				<dt class="kicker">{layer.most}</dt>
				{#each ends.most as row (row.id)}
					<dd class="detail end">
						<span>{nameOf(row.id)}</span>
						<span class="number">{write(layer, row.value)}</span>
					</dd>
				{/each}
			</div>
			{#if ends.least.length}
				<div class="tile">
					<dt class="kicker">{layer.least}</dt>
					{#each ends.least as row (row.id)}
						<dd class="detail end">
							<span>{nameOf(row.id)}</span>
							<span class="number">{write(layer, row.value)}</span>
						</dd>
					{/each}
				</div>
			{/if}
		</dl>

		<RelatedGames games={relatedGames(topic, where)} />

		<div class="grid-2">
			<button class="btn" onclick={() => step(-1)}>{m.learn.common.back}</button>
			<a class="btn" href={resolve(`/learn?topic=${topic.id}`)}>{m.learn.common.anotherLesson}</a>
		</div>
	{:else if current && fact}
		<dl class="stack-s">
			<div class="tile">
				<dt class="kicker">{layer.name}{fact.year ? ` · ${fact.year}` : ''}</dt>
				<dd class="figure">{fact.figure}</dd>
				<dd class="meter" aria-hidden="true">
					<span class="bar"><span style:width="{fact.bar * 100}%"></span></span>
				</dd>
				<dd class="detail">{fact.standing}</dd>
			</div>
			{#if fact.share}
				<div class="tile">
					<dt class="kicker">{words.shareOf(continent)}</dt>
					<dd>{fact.share}</dd>
				</div>
			{/if}
			{#each also as a (a.layer.id)}
				<div class="tile">
					<dt class="kicker">{a.layer.name}</dt>
					<dd>{a.figure}</dd>
					<dd class="detail muted">{a.standing}</dd>
				</div>
			{/each}
		</dl>

		<a class="btn" href={resolve(`/?at=${current.id}`)}>
			{m.learn.common.more(nameInSentence(current.id))}
		</a>

		<div class="grid-2">
			<button class="btn" onclick={() => step(-1)} disabled={index === 0}>
				{m.learn.common.back}
			</button>
			<button class="btn primary" onclick={() => step(1)}>
				{index === rows.length - 1 ? m.learn.common.finish : m.learn.common.next}
			</button>
		</div>
	{/if}

	{#if rows.length}
		<hr class="rule" />

		<nav class="stack-s" aria-label={words.listLabel(name, continent)}>
			<p class="kicker">{m.learn.common.seenChoose(reached, rows.length)}</p>
			<ol class="ranks">
				{#each rows as row, i (row.id)}
					<li>
						<button
							class="rank"
							class:ahead={i >= reached}
							aria-current={!done && row.id === current?.id ? 'step' : undefined}
							onclick={() => jump(i)}
						>
							<span class="place">{row.place}</span>
							<i style:background="var(--shade-{shadeOf(layer, row.value) + 1})"></i>
							<span class="name">{nameOf(row.id)}</span>
							<span class="number">{say(row.value, layer.digits)}</span>
						</button>
					</li>
				{/each}
			</ol>
			<p class="muted fine">
				{layer.about}
				{#if shown?.year}{words.figuresFor(shown.year)}{/if}
				<a href={resolve('/atlas/[figure]', { figure: layer.id })}>{words.atlasLink}</a>
			</p>
		</nav>
	{/if}
</div>

<style>
	.named {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
	}

	/* A long kicker ("South America · Population · 1 of 12") wraps; the way back does not. */
	.top .btn {
		flex: none;
		white-space: nowrap;
	}

	.top .kicker {
		text-align: end;
	}

	/* The lesson's own figure is the biggest thing in its tile. */
	.tile .figure {
		font-size: 26px;
		line-height: calc(1.15 * var(--leading));
	}

	.meter {
		margin: 10px 0 8px;
	}

	.meter .bar {
		height: 10px;
		border-radius: 5px;
	}

	.end {
		display: flex;
		justify-content: space-between;
		gap: 12px;
	}

	.place,
	.number {
		font-family: var(--mono);
		font-weight: 600;
		white-space: nowrap;
	}

	/* The whole lesson in order, as the Atlas lists a figure: a row for each country. */
	.ranks {
		border: var(--bw) solid var(--line);
		border-radius: var(--r1);
		background: var(--paper);
		overflow: hidden;
	}

	.ranks li + li {
		border-top: 1px solid var(--off);
	}

	.rank {
		display: grid;
		grid-template-columns: 3ch 14px minmax(0, 1fr) auto;
		gap: 10px;
		align-items: center;
		width: 100%;
		min-height: 40px;
		padding: 6px 12px;
		border: 0;
		background: none;
		text-align: start;
	}

	.rank:hover {
		background: var(--land);
	}

	.rank:focus-visible {
		outline-offset: -3px;
	}

	.rank i {
		width: 14px;
		height: 14px;
		border: 1px solid var(--stroke);
		border-radius: 3px;
	}

	.rank .place {
		color: var(--ink-2);
		font-size: 13px;
		text-align: end;
	}

	.rank .name {
		font-weight: 700;
		line-height: calc(1.2 * var(--leading));
	}

	/* Not yet reached: there to jump to, but set back. */
	.rank.ahead .name,
	.rank.ahead .number {
		color: var(--ink-2);
		font-weight: 400;
	}

	.rank[aria-current] {
		background: var(--select);
	}

	.rank[aria-current] > span {
		color: #fff;
		font-weight: 700;
	}
</style>
