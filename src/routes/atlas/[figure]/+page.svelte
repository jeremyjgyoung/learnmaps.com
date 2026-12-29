<script lang="ts">
	import { onMount, untrack } from 'svelte';
	import { resolve } from '#lib/i18n/paths.ts';
	import { page } from '$app/state';
	import {
		CONTINENTS,
		COUNTRIES,
		COUNTRY,
		continentName,
		isContinent,
		quizPool
	} from '#lib/data/countries.ts';
	import { amountsOf, cartogram, totalFor } from '#lib/cartogram.ts';
	import SourceList from '#lib/components/SourceList.svelte';
	import ShareButton from '#lib/components/ShareButton.svelte';
	import { GROUPS, LAYER, LAYERS } from '#lib/data/layers.ts';
	import { OWID } from '#lib/data/sources.ts';
	import {
		around,
		keyOf,
		labelYears,
		ranked,
		rankOf,
		sayHolders,
		sayMiddle,
		sayMissing,
		sayNoCrop,
		sayRank,
		sayShare,
		sayYears,
		shadeBy,
		shadeOf,
		spreadOf,
		totalOf,
		write,
		writeBare,
		writeIn,
		yearsOf
	} from '#lib/figures.ts';
	import { GAMES } from '#lib/games/registry.ts';
	import { nameInSentence, nameOf, POINTS } from '#lib/geo.ts';
	import { m } from '#lib/i18n/index.ts';
	import { figures } from '#lib/state/figures.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const layer = $derived(LAYER[data.figure]);
	const shown = $derived(figures.of(layer.id));
	const shade = $derived(shown ? shadeBy(layer, shown) : null);

	// These stay as they are from one figure to the next: the page is the same page.
	let where = $state('world');
	let territories = $state(false);
	let lowFirst = $state(false);
	let selected = $state<string | null>(null);
	// Redraw each country as big as its share of the figure's total, where it has one.
	let resizing = $state(false);
	// The row of the list under the pointer; the map names it.
	let pointed = $state<string | null>(null);
	let list = $state<HTMLOListElement>();

	onMount(() => figures.load());

	// Start on the place named in `?at=`, e.g. when arriving from a country card.
	$effect(() => {
		const at = page.url.searchParams.get('at');
		if (at && COUNTRY[at]) untrack(() => (selected = at));
	});

	const index = $derived(LAYERS.indexOf(layer));
	const before = $derived(LAYERS[(index - 1 + LAYERS.length) % LAYERS.length]);
	const after = $derived(LAYERS[(index + 1) % LAYERS.length]);
	const group = $derived(GROUPS.find((g) => g.id === layer.group)!.name);
	const credit = $derived(m.account.sources.credit[layer.processing](layer.cite));

	const pool = $derived(quizPool(where, territories));
	const rows = $derived(
		shown
			? ranked(
					shown.values,
					pool.map((c) => c.id)
				)
			: []
	);
	const listed = $derived(lowFirst ? [...rows].reverse() : rows);
	const missing = $derived(shown ? pool.filter((c) => !(c.id in shown.values)) : []);
	const middle = $derived(
		sayMiddle(
			layer,
			rows.map((r) => r.value)
		)
	);
	const spread = $derived(
		spreadOf(
			layer,
			rows.map((r) => r.value)
		)
	);
	const key = $derived(keyOf(layer));

	// The total this figure can resize the map by: people for population, forest for forest.
	const total = $derived(totalFor(layer.id));
	const redrawn = $derived.by(() => {
		if (!total || !resizing) return null;
		const amounts = amountsOf(total, (id) => figures.of(id)?.values);
		if (!amounts) return null;
		return cartogram(
			amounts,
			pool.map((c) => c.id),
			(id) => POINTS[id].a
		);
	});
	// The heading of the list: "197 countries in order", "58 places in Africa in order".
	const heading = $derived(
		m.atlas.figure.inOrder(
			rows.length,
			territories,
			isContinent(where) ? continentName(where) : null,
			layer.unit
		)
	);

	// For a figure that adds up: the total of the places listed, and the fewest of them
	// that have half of it. With a continent picked, both are the continent's.
	const holders = $derived(
		layer.sum
			? sayHolders(layer, Object.fromEntries(rows.map((r) => [r.id, r.value])), nameOf)
			: null
	);
	// A place's share is of the total for every place on the map, as on its card.
	const whole = $derived(shown && layer.sum ? totalOf(shown.values) : 0);
	// The places with no figure. For a crop they are the places that do not grow it.
	const absent = $derived(
		layer.sparse
			? sayNoCrop(missing.length, territories ? 'places' : 'countries')
			: sayMissing(missing.map((c) => c.name))
	);
	// The figure to compare this one with: output per person, or life expectancy for that one.
	const against = $derived(layer.id === 'income' ? 'life-expectancy' : 'income');
	// The game that tests the figures.
	const higherOrLower = GAMES.find((g) => g.id === 'higher-or-lower')!;

	const chosen = $derived.by(() => {
		if (!selected || !shown) return null;
		const at = rankOf(shown.values, selected);
		const country = COUNTRY[selected]?.kind === 'country';
		const figure = selected in shown.values ? write(layer, shown.values[selected]) : null;
		// The year is said only when it is not the year most of the figures are for.
		const year = shown.years[selected] ?? null;
		return {
			kind: country ? m.atlas.common.country : m.atlas.common.territory,
			figure,
			rank: at ? sayRank(at, at.joint, country ? 'countries' : 'places') : null,
			// The words that go round the figure to give its year: "46%" and " in 2011".
			inYear:
				figure !== null && year !== null
					? around(writeIn(layer, shown.values[selected], year), figure)
					: null,
			share:
				layer.sum && selected in shown.values && whole
					? sayShare(shown.values[selected] / whole)
					: null
		};
	});

	// The years the figures are for, from the figures: not all are for the layer's own year.
	const years = $derived(shown ? yearsOf(shown) : null);

	$effect(() => {
		setMap({
			view: where,
			colour: 'plain',
			shade,
			scope: redrawn ? pool.map((c) => c.id) : null,
			resize: redrawn?.scale ?? null,
			selected,
			labels: [selected, pointed].filter((id) => id !== null),
			outline: pointed && pointed !== selected ? [pointed] : [],
			clickable: true,
			onpick: (id) => (selected = id)
		});
	});

	// A place picked on the map is brought into view in the list, without moving the page.
	$effect(() => {
		void listed;
		if (!selected || !list || list.scrollHeight <= list.clientHeight) return;
		const row = list.querySelector<HTMLElement>(`li[data-id="${selected}"]`);
		if (!row) return;
		const top = row.offsetTop;
		const hidden =
			top < list.scrollTop || top + row.offsetHeight > list.scrollTop + list.clientHeight;
		if (hidden) list.scrollTop = top - (list.clientHeight - row.offsetHeight) / 2;
	});
</script>

<svelte:head><title>{m.shell.title(m.atlas.common.inAtlas(layer.name))}</title></svelte:head>

<div class="stack">
	<div class="stack-s">
		<div class="top">
			<a class="btn small" href={resolve('/')}>‹ {m.atlas.common.countries}</a>
			<span class="kicker where">
				{group}{#if years}&nbsp;· <bdi class="ltr">{labelYears(years)}</bdi>{/if}
			</span>
			<ShareButton path="/atlas/{layer.id}" title={layer.name} label={m.atlas.figure.share} icon />
		</div>
		<h1>{layer.name}</h1>
		<p class="muted">{layer.about}</p>
		<div class="grid-2">
			<a
				class="btn small turn"
				href={resolve('/atlas/[figure]', { figure: before.id })}
				data-sveltekit-noscroll
			>
				‹ {before.name}
			</a>
			<a
				class="btn small turn"
				href={resolve('/atlas/[figure]', { figure: after.id })}
				data-sveltekit-noscroll
			>
				{after.name} ›
			</a>
		</div>
	</div>

	{#if shown}
		{#if total}
			<div class="stack-s">
				<button class="btn small" aria-pressed={resizing} onclick={() => (resizing = !resizing)}>
					{m.atlas.totals[total.id].resize}
				</button>
				{#if redrawn}
					<p class="muted fine">
						{m.atlas.totals[total.id].drawn}
						{#if redrawn.anchor}{m.atlas.figure.anchor(nameOf(redrawn.anchor))}{/if}
					</p>
				{/if}
			</div>
		{/if}

		{#if selected && chosen}
			<div class="tile chosen">
				<div class="top">
					<span class="kicker">{chosen.kind}{chosen.rank ? ` · ${chosen.rank}` : ''}</span>
					<button
						class="btn small"
						aria-label={m.atlas.common.clear}
						onclick={() => (selected = null)}
					>
						×
					</button>
				</div>
				<h2>{nameOf(selected)}</h2>
				<p class="figure">
					{#if chosen.inYear}
						<!-- One message, "46% in 2011": the words round the figure are set smaller. -->
						<span class="muted">{chosen.inYear[0]}</span>{chosen.figure}<span class="muted">
							{chosen.inYear[1]}
						</span>
					{:else}
						{chosen.figure ?? m.atlas.common.noData}
					{/if}
					{#if chosen.share}
						<span class="muted">· {m.atlas.numbers.ofTotal(chosen.share)}</span>
					{/if}
				</p>
				<a class="btn small" href={resolve(`/?at=${selected}`)}>{m.atlas.figure.allFigures}</a>
			</div>
			<p class="visually-hidden" role="status">
				{m.atlas.common.selected(nameInSentence(selected))}
			</p>
		{/if}

		<div class="stack-s">
			<h2 class="kicker">{m.atlas.figure.where}</h2>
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
			<label class="check">
				<input type="checkbox" bind:checked={territories} />
				{m.atlas.figure.withTerritories}
			</label>
		</div>

		<div class="stack-s order">
			<h2 class="kicker">{heading}</h2>
			<div class="grid-2">
				<button class="btn small" aria-pressed={!lowFirst} onclick={() => (lowFirst = false)}>
					{m.atlas.figure.first(layer.most)}
				</button>
				<button class="btn small" aria-pressed={lowFirst} onclick={() => (lowFirst = true)}>
					{m.atlas.figure.first(layer.least)}
				</button>
			</div>
			<ol class="ranks" bind:this={list}>
				{#each listed as row (row.id)}
					<li data-id={row.id}>
						<button
							class="rank"
							aria-pressed={row.id === selected}
							onclick={() => (selected = row.id === selected ? null : row.id)}
							onpointerenter={() => (pointed = row.id)}
							onpointerleave={() => (pointed = null)}
							onfocus={() => (pointed = row.id)}
							onblur={() => (pointed = null)}
						>
							<span class="place">{row.place}</span>
							<i style:background="var(--shade-{shadeOf(layer, row.value) + 1})"></i>
							<span class="name">{nameOf(row.id)}</span>
							<span class="number">{writeBare(layer, row.value)}</span>
						</button>
					</li>
				{/each}
			</ol>
			{#if absent}
				<p class="muted fine">{absent}</p>
			{/if}
		</div>

		<div class="stack-s">
			<h2 class="kicker">{m.atlas.figure.ranges}</h2>
			<ul class="spread">
				{#each [4, 3, 2, 1, 0] as i (i)}
					<li>
						<span>{key[i]}</span>
						<span class="track">
							{#if spread[i]}
								<i
									style:width="{(spread[i] / Math.max(...spread)) * 100}%"
									style:background="var(--shade-{i + 1})"
								></i>
							{/if}
						</span>
						<span class="count">{spread[i]}</span>
					</li>
				{/each}
			</ul>
			{#if middle}
				<p class="muted fine">{middle}</p>
			{/if}
		</div>

		{#if holders}
			<div class="stack-s">
				<h2 class="kicker">{m.atlas.figure.holders}</h2>
				<p>{holders}</p>
			</div>
		{/if}

		<p class="muted fine">
			{#if years}{sayYears(years)}{/if}
			{m.atlas.figure.have(Object.keys(shown.values).length, COUNTRIES.length)}
		</p>

		<div class="stack-s">
			<a class="btn" href={resolve(`/atlas/compare?y=${layer.id}&x=${against}`)}>
				{m.atlas.figure.compare}
			</a>
			<a class="btn" href={resolve('/play/higher-or-lower')}>
				{m.atlas.common.test(higherOrLower.name)}
			</a>
		</div>

		<div class="stack-s">
			<h2 class="kicker">{m.atlas.figure.source}</h2>
			<p class="fine">
				{credit.before}<a href="{OWID.url}/grapher/{layer.chart}" rel="external">
					{OWID.name}
				</a>{credit.after}
			</p>
			<SourceList ids={layer.sources} />
			<p class="fine"><a href={resolve('/sources')}>{m.atlas.figure.allSources}</a></p>
		</div>
	{:else}
		<p class="kicker" role="status">{figures.waiting}</p>
	{/if}
</div>

<style>
	.where {
		flex: 1;
		text-align: end;
	}

	.turn {
		line-height: calc(1.2 * var(--leading));
	}

	.chosen {
		display: flex;
		flex-direction: column;
		gap: 6px;
		border-color: var(--ink);
	}

	.chosen h2 {
		font-size: 22px;
		line-height: calc(1.15 * var(--leading));
	}

	.figure {
		margin-bottom: 6px;
		font-family: var(--mono);
		font-weight: 600;
		font-size: 17px;
	}

	.figure .muted {
		font-weight: 400;
		font-size: 13px;
	}

	.check {
		display: flex;
		align-items: center;
		gap: 10px;
		min-height: 44px;
		font-weight: 700;
		cursor: pointer;
	}

	.check input {
		width: 20px;
		height: 20px;
		margin: 0;
		accent-color: var(--primary);
	}

	/* How many places fall in each shade: the map's key, with a bar for the count. */
	.spread {
		display: grid;
		grid-template-columns: auto minmax(40px, 1fr) auto;
		gap: 6px 12px;
		align-items: center;
		font-size: 13px;
	}

	.spread li {
		display: grid;
		grid-column: 1 / -1;
		grid-template-columns: subgrid;
		align-items: center;
	}

	.track {
		height: 14px;
	}

	.track i {
		display: block;
		min-width: 3px;
		height: 100%;
		border: 1px solid var(--stroke);
		border-start-end-radius: 4px;
		border-end-end-radius: 4px;
	}

	.count,
	.place,
	.number {
		font-family: var(--mono);
		font-weight: 600;
		white-space: nowrap;
	}

	.count {
		text-align: end;
	}

	.ranks {
		position: relative;
		max-height: 440px;
		overflow-y: auto;
		border: var(--bw) solid var(--line);
		border-radius: var(--r1);
		background: var(--paper);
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

	.rank[aria-pressed='true'] {
		background: var(--ink);
		color: var(--card);
	}

	.rank i {
		width: 14px;
		height: 14px;
		border: 1px solid var(--stroke);
		border-radius: 3px;
	}

	.place {
		color: var(--ink-2);
		font-size: 13px;
		text-align: end;
	}

	.rank[aria-pressed='true'] .place {
		color: inherit;
	}

	.name {
		font-weight: 700;
		line-height: calc(1.2 * var(--leading));
	}

	/* On a phone the list is part of the page: a list that scrolls inside a page that
	   scrolls is hard to get past with a thumb. It is long, so it goes last. */
	@media (max-width: 900px) {
		.order {
			order: 1;
		}

		.ranks {
			max-height: none;
		}
	}
</style>
