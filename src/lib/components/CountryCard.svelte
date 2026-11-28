<script lang="ts">
	import { resolve } from '$app/paths';
	import { COUNTRY, continentName, MEMBER } from '#lib/data/countries.ts';
	import { coordsOf, nameOf, neighboursOf } from '#lib/geo.ts';

	let { id, onpick, onclose }: { id: string; onpick: (id: string) => void; onclose: () => void } =
		$props();

	const country = $derived(COUNTRY[id]);
	const neighbours = $derived(neighboursOf(id));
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
</style>
