<script lang="ts">
	import { onMount, untrack } from 'svelte';
	import { resolve } from '$app/paths';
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
	import { OWID, PROCESSING } from '#lib/data/sources.ts';
	import {
		halfOf,
		keyOf,
		middleOf,
		ordinal,
		ranked,
		rankOf,
		say,
		sayShare,
		shadeBy,
		shadeOf,
		spreadOf,
		totalOf,
		write
	} from '#lib/figures.ts';
	import { nameOf, POINTS } from '#lib/geo.ts';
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
	const middle = $derived(middleOf(rows.map((r) => r.value)));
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
	// "197 countries", "58 places in Africa".
	const them = $derived(
		`${rows.length} ${territories ? 'places' : 'countries'}` +
			(isContinent(where) ? ` in ${continentName(where)}` : '')
	);

	// For a figure that adds up: what every place has between them, and how few places
	// hold half of it.
	const whole = $derived(shown && layer.sum ? totalOf(shown.values) : 0);
	const half = $derived(shown && layer.sum ? halfOf(shown.values) : []);
	const holders = $derived.by(() => {
		if (!half.length || half.length > 5) return null;
		const names = half.map(nameOf);
		const listed =
			names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : names[0];
		return `${listed} ${names.length > 1 ? 'have' : 'has'} half of the total ${names.length > 1 ? 'between them' : 'alone'}.`;
	});
	// The figure to set this one against: income, or life expectancy for income itself.
	const against = $derived(layer.id === 'income' ? 'life-expectancy' : 'income');

	const chosen = $derived.by(() => {
		if (!selected || !shown) return null;
		const at = rankOf(shown.values, selected);
		const country = COUNTRY[selected]?.kind === 'country';
		return {
			kind: country ? 'Country' : 'Territory',
			figure: selected in shown.values ? write(layer, shown.values[selected]) : null,
			rank: at ? `${ordinal(at.place)} of ${at.of} ${country ? 'countries' : 'places'}` : null,
			// Said only when it is not the year most of the figures are for.
			year: shown.years[selected] ?? null,
			share:
				layer.sum && selected in shown.values && whole
					? sayShare(shown.values[selected] / whole)
					: null
		};
	});

	const when = $derived.by(() => {
		if (!shown?.year) return '';
		const mixed = Object.keys(shown.years).length > 0;
		return `Figures for ${shown.year}${mixed ? ' or the latest year before it' : ''}. `;
	});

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

<svelte:head><title>{layer.name} — Atlas — Learn Maps</title></svelte:head>

<div class="stack">
	<div class="stack-s">
		<div class="top">
			<a class="btn small" href={resolve('/')}>‹ Countries</a>
			<span class="kicker where">{group}{shown?.year ? ` · ${shown.year}` : ''}</span>
			<ShareButton path="/atlas/{layer.id}" title={layer.name} label="Share this map" icon />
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
					Resize the map by {total.name.toLowerCase()}
				</button>
				{#if redrawn}
					<p class="muted fine">
						Each place is drawn as big as its share of {total.what}.
						{#if redrawn.anchor}
							{nameOf(redrawn.anchor)} has the most for its size, so it stays as it is and the rest shrink.
						{/if}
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
						aria-label="Clear the selection"
						onclick={() => (selected = null)}
					>
						×
					</button>
				</div>
				<h2>{nameOf(selected)}</h2>
				<p class="figure">
					{chosen.figure ?? 'No figure'}
					{#if chosen.year}<span class="muted">in {chosen.year}</span>{/if}
					{#if chosen.share}<span class="muted">· {chosen.share} of the total</span>{/if}
				</p>
				<a class="btn small" href={resolve(`/?at=${selected}`)}>All its figures</a>
			</div>
			<p class="visually-hidden" role="status">{nameOf(selected)} selected</p>
		{/if}

		<div class="stack-s">
			<h2 class="kicker">Where</h2>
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
			<label class="check">
				<input type="checkbox" bind:checked={territories} />
				With territories
			</label>
		</div>

		<div class="stack-s order">
			<h2 class="kicker">{them} in order · {layer.unit}</h2>
			<div class="grid-2">
				<button class="btn small" aria-pressed={!lowFirst} onclick={() => (lowFirst = false)}>
					{layer.most} first
				</button>
				<button class="btn small" aria-pressed={lowFirst} onclick={() => (lowFirst = true)}>
					{layer.least} first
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
							<span class="number">{say(row.value, layer.digits)}</span>
						</button>
					</li>
				{/each}
			</ol>
			{#if missing.length && layer.sparse}
				<p class="muted fine">
					The other {missing.length} are not listed as producing any, and are left plain on the map.
				</p>
			{:else if missing.length}
				<p class="muted fine">No figure for {missing.map((c) => c.name).join(', ')}.</p>
			{/if}
		</div>

		<div class="stack-s">
			<h2 class="kicker">How the {them} spread</h2>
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
			{#if middle !== null}
				<p class="muted fine">
					Half are above {write(layer, middle)} and half are below.
				</p>
			{/if}
		</div>

		{#if layer.sum}
			<div class="stack-s">
				<h2 class="kicker">Who has the most</h2>
				<p>
					{#if holders}
						{holders}
					{:else}
						It takes the {half.length} biggest to make up half of the total.
					{/if}
					Every place on the map has {write(layer, whole)} between them.
				</p>
			</div>
		{/if}

		<p class="muted fine">
			{when}{Object.keys(shown.values).length} of the {COUNTRIES.length} places on the map have one.
		</p>

		<div class="stack-s">
			<a class="btn" href={resolve(`/atlas/compare?y=${layer.id}&x=${against}`)}>
				Set it against another figure
			</a>
			<a class="btn" href={resolve('/play/higher-or-lower')}>Test yourself: Higher or lower</a>
		</div>

		<div class="stack-s">
			<h2 class="kicker">Source</h2>
			<p class="fine">
				{layer.cite} – {PROCESSING[layer.processing]}
				<a href="{OWID.url}/grapher/{layer.chart}" rel="external">{OWID.name}</a>
			</p>
			<SourceList ids={layer.sources} />
			<p class="fine"><a href={resolve('/sources')}>All sources and licences</a></p>
		</div>
	{:else}
		<p class="kicker" role="status">{figures.waiting}</p>
	{/if}
</div>

<style>
	.where {
		flex: 1;
		text-align: right;
	}

	.turn {
		line-height: 1.2;
	}

	.chosen {
		display: flex;
		flex-direction: column;
		gap: 6px;
		border-color: var(--ink);
	}

	.chosen h2 {
		font-size: 22px;
		line-height: 1.15;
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
		border-radius: 0 4px 4px 0;
	}

	.count,
	.place,
	.number {
		font-family: var(--mono);
		font-weight: 600;
		white-space: nowrap;
	}

	.count {
		text-align: right;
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
		text-align: left;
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
		text-align: right;
	}

	.rank[aria-pressed='true'] .place {
		color: inherit;
	}

	.name {
		font-weight: 700;
		line-height: 1.2;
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
