<script lang="ts">
	import { resolve } from '$app/paths';
	import Flag from '#lib/components/Flag.svelte';
	import { COUNTRY, continentName, MEMBER } from '#lib/data/countries.ts';
	import { GROUPS, layersIn, type Layer } from '#lib/data/layers.ts';
	import { ordinal, rankOf, write } from '#lib/figures.ts';
	import { coordsOf, nameOf, neighboursOf } from '#lib/geo.ts';
	import { figures } from '#lib/state/figures.svelte.ts';

	let { id, onpick, onclose }: { id: string; onpick: (id: string) => void; onclose: () => void } =
		$props();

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
		<div class="named">
			<h1>{nameOf(id)}</h1>
			<Flag {id} width={72} />
		</div>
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
					{#if i === 0}<span class="muted fine">Pick one to see it in the Atlas</span>{/if}
				</div>
				<div class="grid-2">
					{#each layersIn(group.id) as l (l.id)}
						{@const figure = figures.of(l.id)?.values[id]}
						<a class="tile fact" href={resolve(`/atlas/[figure]?at=${id}`, { figure: l.id })}>
							<span class="kicker">{l.name}</span>
							<strong>{figure === undefined ? '—' : write(l, figure)}</strong>
							<span class="muted fine">{rank(l)}</span>
						</a>
					{/each}
				</div>
			</div>
		{/each}
		<p class="muted fine">
			The latest figures, {Math.min(...years)} to {Math.max(...years)}, by way of
			<a href="https://ourworldindata.org" rel="external">Our World in Data</a>. Ranks count from
			the highest. <a href={resolve('/sources')}>Sources and licences</a>
		</p>
	{:else if country}
		<p class="kicker" role="status">{figures.waiting}</p>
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
	.named {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
	}

	.wide {
		grid-column: 1 / -1;
	}

	/* A figure is a link: it opens the Atlas on that figure, with this place picked. */
	.fact {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 4px;
		text-decoration: none;
	}

	.fact strong {
		margin: 0;
	}

	.fact:hover {
		border-color: var(--ink);
	}
</style>
