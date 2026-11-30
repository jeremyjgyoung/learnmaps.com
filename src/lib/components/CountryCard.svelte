<script lang="ts">
	import { resolve } from '$app/paths';
	import { COUNTRY, continentName, MEMBER } from '#lib/data/countries.ts';
	import { GROUPS, layersIn, type Layer } from '#lib/data/layers.ts';
	import { ordinal, rankOf, write } from '#lib/figures.ts';
	import { coordsOf, nameOf, neighboursOf } from '#lib/geo.ts';
	import { figures } from '#lib/state/figures.svelte.ts';

	let {
		id,
		layer,
		onpick,
		onlayer,
		onclose
	}: {
		id: string;
		/** The data layer on the map, if any. */
		layer: string | null;
		onpick: (id: string) => void;
		onlayer: (id: string | null) => void;
		onclose: () => void;
	} = $props();

	const country = $derived(COUNTRY[id]);
	const neighbours = $derived(neighboursOf(id));
	const years = $derived(
		Object.values(figures.all ?? {}).flatMap(({ year }) => (year === null ? [] : [year]))
	);

	// "26th of 197" for a country; a territory is placed among every place on the map.
	function rank(l: Layer): string {
		const at = rankOf(figures.of(l.id)?.values ?? {}, id);
		if (!at) return 'No figure';
		return `${ordinal(at.place)} of ${at.of}${country?.kind === 'country' ? '' : ' places'}`;
	}
</script>

<div class="stack">
	<div class="stack-s">
		<div class="top">
			<button class="btn small" onclick={onclose}>‹ World</button>
			<span class="kicker">
				{country?.kind === 'country' ? 'Country' : 'Territory'} · {coordsOf(id)}
			</span>
		</div>
		<h1>{nameOf(id)}</h1>
	</div>

	{#if country}
		<dl class="grid-2">
			<div class="tile">
				<dt class="kicker">Capital</dt>
				<dd>{country.capital}</dd>
			</div>
			<div class="tile">
				<dt class="kicker">Continent</dt>
				<dd>{continentName(country.continent)}</dd>
			</div>
			{#if country.status !== MEMBER}
				<div class="tile wide">
					<dt class="kicker">Status</dt>
					<dd class="detail">{country.status}</dd>
				</div>
			{/if}
			{#if country.ownName}
				<div class="tile wide">
					<dt class="kicker">Calls itself</dt>
					<dd class="detail">{country.ownName}</dd>
				</div>
			{/if}
		</dl>
	{/if}

	{#if country && figures.all}
		{#each GROUPS as group, i (group.id)}
			<div class="stack-s">
				<div class="top">
					<h2 class="kicker">{group.name}</h2>
					{#if i === 0}<span class="muted hint">Pick one to shade the map</span>{/if}
				</div>
				<div class="grid-2">
					{#each layersIn(group.id) as l (l.id)}
						{@const figure = figures.of(l.id)?.values[id]}
						<button
							class="tile fact"
							aria-pressed={l.id === layer}
							onclick={() => onlayer(l.id === layer ? null : l.id)}
						>
							<span class="kicker">{l.name}</span>
							<strong>{figure === undefined ? '—' : write(l, figure)}</strong>
							<span class="muted hint">{rank(l)}</span>
						</button>
					{/each}
				</div>
			</div>
		{/each}
		<p class="muted hint">
			The latest figures, {Math.min(...years)} to {Math.max(...years)}, by way of
			<a href="https://ourworldindata.org" rel="external">Our World in Data</a>. Ranks count from
			the highest.
		</p>
	{:else if country}
		<p class="kicker" role="status">
			{figures.failed
				? 'Could not load the figures. Reload to try again.'
				: 'Fetching the figures…'}
		</p>
	{/if}

	<div class="stack-s">
		<h2 class="kicker">
			{neighbours.length ? `Shares a border with ${neighbours.length}` : 'No land borders'}
		</h2>
		<div class="row">
			{#each neighbours as nb (nb)}
				<button class="btn small" onclick={() => onpick(nb)}>{nameOf(nb)}</button>
			{/each}
		</div>
	</div>

	<hr class="rule" />

	{#if country}
		{@const continent = continentName(country.continent)}
		<div class="stack-s">
			<a
				class="btn primary"
				href={resolve(`/learn/[continent]?at=${id}`, { continent: country.continent })}
			>
				Learn {continent}
			</a>
			<a class="btn" href={resolve('/quiz/[scope]', { scope: country.continent })}>
				Quiz me on {continent}
			</a>
		</div>
	{:else}
		<p class="muted">
			This place isn't part of a lesson yet. Pick one of its neighbours, or go back to the world.
		</p>
	{/if}
</div>

<style>
	.wide {
		grid-column: 1 / -1;
	}

	.detail {
		font-size: 15px;
		font-weight: 600;
	}

	.top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
	}

	.hint {
		font-size: 13px;
	}

	.hint a {
		color: var(--primary);
		font-weight: 700;
	}

	/* A figure is a button: pressing it shades the map by that figure. */
	.fact {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 4px;
		text-align: left;
	}

	.fact strong {
		margin: 0;
	}

	.fact:hover {
		border-color: var(--ink);
	}

	.fact[aria-pressed='true'] {
		background: var(--primary);
		border-color: var(--primary);
		color: var(--on-primary);
	}

	.fact[aria-pressed='true'] :is(.kicker, .muted) {
		color: var(--on-primary-2);
	}
</style>
