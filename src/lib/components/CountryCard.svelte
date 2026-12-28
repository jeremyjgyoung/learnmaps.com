<script lang="ts">
	import { resolve } from '$app/paths';
	import Flag from '#lib/components/Flag.svelte';
	import { COUNTRY, continentName, MEMBER } from '#lib/data/countries.ts';
	import { GROUPS, LAYER, layersIn, type Layer } from '#lib/data/layers.ts';
	import { ordinal, sayShare, write } from '#lib/figures.ts';
	import { coordsOf, nameInSentence, nameOf, neighboursOf } from '#lib/geo.ts';
	import { sayStandout, type Fact, type Standout } from '#lib/profile.ts';
	import { blurbs } from '#lib/state/blurbs.svelte.ts';
	import { figures } from '#lib/state/figures.svelte.ts';

	let { id, onpick, onclose }: { id: string; onpick: (id: string) => void; onclose: () => void } =
		$props();

	// How many of the things a place stands out for are shown.
	const STANDOUTS = 4;

	const country = $derived(COUNTRY[id]);
	const neighbours = $derived(neighboursOf(id));
	// Everything known about the place: its figures, where each puts it, what it is like.
	const profile = $derived(figures.profile(id));
	const standouts = $derived(profile?.standouts.filter((s) => s.notable).slice(0, STANDOUTS) ?? []);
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

	// "26th of 197" for a country; a territory is placed among every place on the map.
	function rank(fact: Fact): string {
		const { place, of } = fact.rank;
		return `${ordinal(place)} of ${of}${country?.kind === 'country' ? '' : ' places'}`;
	}

	// "the 2nd highest of 197", "the lowest in Africa".
	function among(standout: Standout): string {
		const where =
			standout.within === 'world' ? `of ${standout.of}` : `in ${profile?.continentName}`;
		return `${sayStandout(standout, ordinal)} ${where}`;
	}

	const atlas = (l: Layer) => resolve(`/atlas/[figure]?at=${id}`, { figure: l.id });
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

		{#if id === 'united-states'}
			<!-- The one country with a map of its own. -->
			<a class="btn" href={resolve('/usa')}>Its 50 states and their capitals ›</a>
		{/if}

		<details class="group" bind:open={open.about}>
			<summary><strong>About {nameInSentence(id)}</strong></summary>
			{#if blurb}
				<p class="about">{blurb}</p>
			{:else}
				<p class="about muted" role="status">{blurbs.waiting}</p>
			{/if}
		</details>
	{/if}

	{#if country && profile}
		{#if standouts.length}
			<div class="stack-s">
				<h2 class="kicker">Stands out for</h2>
				<div class="grid-2">
					{#each standouts as standout (standout.layer)}
						{@const l = LAYER[standout.layer]}
						{@const fact = profile.facts[standout.layer]}
						<a class="tile fact" href={atlas(l)}>
							<span class="kicker">{l.name}</span>
							<strong>{write(l, fact.value)}</strong>
							<span class="muted fine">{among(standout)}</span>
						</a>
					{/each}
				</div>
			</div>
		{/if}

		<div class="stack-s">
			<div class="top">
				<h2 class="kicker">All its figures</h2>
				<span class="muted fine">Pick one to see it on the map</span>
			</div>
			{#each GROUPS as group (group.id)}
				<!-- A crop the place doesn't grow is left out, and so is a group left with nothing. -->
				{@const layers = layersIn(group.id).filter((l) => l.id in profile.facts || !l.sparse)}
				{#if layers.length}
					<details class="group" bind:open={open[group.id]}>
						<summary><strong>{group.name}</strong></summary>
						<ul>
							{#each layers as l (l.id)}
								{@const fact = profile.facts[l.id]}
								<li>
									<a class="line" href={atlas(l)}>
										<span class="what">{l.name}</span>
										{#if fact}
											<span class="number">{write(l, fact.value)}</span>
											<!-- Where it stands among the others: the lowest at the left. -->
											<span class="track" aria-hidden="true">
												<i style:left="{fact.percentile * 100}%"></i>
											</span>
											<span class="muted fine">
												{rank(fact)}{fact.share !== null
													? ` · ${sayShare(fact.share)} of the total`
													: ''}
											</span>
										{:else}
											<span class="number muted">No figure</span>
										{/if}
									</a>
								</li>
							{/each}
						</ul>
					</details>
				{/if}
			{/each}
		</div>

		{#if profile.peers.length}
			<div class="stack-s">
				<div class="top">
					<h2 class="kicker">Most like it</h2>
					<span class="muted fine">Across all the figures</span>
				</div>
				<div class="row">
					{#each profile.peers as peer (peer)}
						<button class="btn small" onclick={() => onpick(peer)}>{nameOf(peer)}</button>
					{/each}
				</div>
			</div>
		{/if}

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

	/* One kind of figure, folded away until asked for. */
	.group {
		border: var(--bw) solid var(--line);
		border-radius: var(--r1);
		background: var(--paper);
	}

	summary {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		min-height: 44px;
		padding: 0 14px;
		cursor: pointer;
		list-style: none;
	}

	summary::-webkit-details-marker {
		display: none;
	}

	summary strong::before {
		content: '›';
		display: inline-block;
		width: 1em;
		transition: rotate 0.15s;
	}

	.group[open] summary strong::before {
		rotate: 90deg;
	}

	.group li {
		border-top: 1px solid var(--off);
	}

	/* A few sentences about the place, set to be read. */
	.about {
		padding: 10px 14px 14px;
		border-top: 1px solid var(--off);
		line-height: 1.5;
		text-wrap: pretty;
	}

	/* A figure is a link: it opens the Atlas on that figure, with this place picked. */
	.line {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		gap: 2px 12px;
		align-items: center;
		padding: 8px 14px;
		text-decoration: none;
	}

	.line:hover {
		background: var(--land);
	}

	.what {
		font-weight: 700;
		line-height: 1.2;
	}

	.number {
		font-family: var(--mono);
		font-weight: 600;
		text-align: right;
		white-space: nowrap;
	}

	.number.muted {
		font-weight: 400;
		font-size: 13px;
	}

	.track {
		position: relative;
		height: 2px;
		margin: 6px 5px;
		background: var(--line);
	}

	.track i {
		position: absolute;
		top: 50%;
		width: 10px;
		height: 10px;
		border: 2px solid var(--card);
		border-radius: 50%;
		background: var(--primary);
		translate: -50% -50%;
	}

	.line .fine {
		text-align: right;
		white-space: nowrap;
	}

	@media (prefers-reduced-motion: reduce) {
		summary strong::before {
			transition: none;
		}
	}
</style>
