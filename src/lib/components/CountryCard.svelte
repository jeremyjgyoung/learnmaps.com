<script lang="ts">
	import { resolve } from '$app/paths';
	import FactSheet from '#lib/components/FactSheet.svelte';
	import Flag from '#lib/components/Flag.svelte';
	import ShareButton from '#lib/components/ShareButton.svelte';
	import { COUNTRY, continentName, MEMBER } from '#lib/data/countries.ts';
	import { landOfCountry } from '#lib/data/lands/index.ts';
	import { GROUPS, layersIn, type GroupId, type Measure } from '#lib/data/layers.ts';
	import { coordsOf, nameInSentence, nameOf, neighboursOf } from '#lib/geo.ts';
	import { blurbs } from '#lib/state/blurbs.svelte.ts';
	import { figures } from '#lib/state/figures.svelte.ts';

	let { id, onpick, onclose }: { id: string; onpick: (id: string) => void; onclose: () => void } =
		$props();

	const country = $derived(COUNTRY[id]);
	// The map of its own it has, if it is one of the lands.
	const land = $derived(landOfCountry(id));
	const neighbours = $derived(neighboursOf(id));
	// Everything known about the place: its figures, where each puts it, what it is like.
	const profile = $derived(figures.profile(id));
	const years = $derived(
		Object.values(figures.all ?? {}).flatMap(({ year }) => (year === null ? [] : [year]))
	);
	// What the place is like, in a few sentences. Each continent's are fetched when first shown.
	const blurb = $derived(blurbs.all[id]);
	$effect(() => {
		if (country) blurbs.load(country.continent);
	});
	// The groups left open stay open from one place to the next.
	let open = $state<Record<string, boolean>>({ about: true, people: true });

	const atlas = (l: Measure) => resolve(`/atlas/[figure]?at=${id}`, { figure: l.id });
</script>

<div class="stack">
	<div class="stack-s">
		<div class="top">
			<button class="btn small" onclick={onclose}>‹ World</button>
			<span class="kicker where">
				{country?.kind === 'country' ? 'Country' : 'Territory'} · {coordsOf(id)}
			</span>
			{#if country}
				<ShareButton path="/s/place/{id}" title={nameOf(id)} label="Share {nameOf(id)}" icon />
			{/if}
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
			{#if country.landlocked}
				<div class="tile wide">
					<dt class="kicker">Coast</dt>
					<dd class="detail">None: it is landlocked</dd>
				</div>
			{/if}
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

		{#if land}
			<!-- A country with a map of its own. -->
			<a class="btn" href={resolve(`/[land]`, { land: land.id })}>{land.tagline} ›</a>
		{/if}

		<details class="fold" bind:open={open.about}>
			<summary><strong>About {nameInSentence(id)}</strong></summary>
			{#if blurb}
				<p class="about">{blurb}</p>
			{:else}
				<p class="about muted" role="status">{blurbs.waiting}</p>
			{/if}
		</details>
	{/if}

	{#if country && profile}
		<FactSheet
			{profile}
			groups={GROUPS}
			layersIn={(group) => layersIn(group as GroupId)}
			href={atlas}
			{onpick}
			bind:open
			others={country.kind === 'country' ? '' : ' places'}
			nearby="in {profile.continentName}"
		/>

		<p class="muted fine">
			The latest figures, {Math.min(...years)} to {Math.max(...years)}, by way of
			<a href="https://ourworldindata.org" rel="external">Our World in Data</a>. Ranks count from
			the highest, and the line under each figure runs from the lowest place to the highest.
			<a href={resolve('/sources')}>Sources and licences</a>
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

	/* Between the way back and the share button: it takes the room left, at the right. */
	.where {
		flex: 1;
		text-align: right;
	}
</style>
