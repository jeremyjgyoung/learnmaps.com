<script lang="ts">
	// Everything about one unit of a land (a state, a province), as a country's card tells
	// a country: its flag, capital and biggest city, a few sentences about it, and its
	// figures with where each puts it among the land's units. It shows only what the unit
	// has: no flag where there is none, no capital where the unit is its own.
	import { resolve } from '$app/paths';
	import FactSheet from '#lib/components/FactSheet.svelte';
	import Flag from '#lib/components/Flag.svelte';
	import type { GroupId, Measure } from '#lib/data/layers.ts';
	import { ordinal, say } from '#lib/figures.ts';
	import { coordsOf, nameInSentence, nameOf, neighboursOf } from '#lib/geo.ts';
	import { capitalised, layersIn, regionName } from '#lib/lands.ts';
	import { blurbs } from '#lib/state/blurbs.svelte.ts';
	import { landFigures } from '#lib/state/figures.svelte.ts';
	import { here } from '#lib/state/land.svelte.ts';

	let {
		id,
		onpick,
		onclose,
		shown = null
	}: {
		id: string;
		onpick: (id: string) => void;
		onclose: () => void;
		/** The figure the map is coloured by, if any: a link to another keeps the place. */
		shown?: string | null;
	} = $props();

	const land = here();
	const figures = landFigures(land.id);
	// Not called `state`: that is the rune's name.
	const place = $derived(land.unit[id]);
	const neighbours = $derived(neighboursOf(id));
	// Everything known about the unit: its figures, where each puts it, what it is like.
	const profile = $derived(figures.profile(id));
	const years = $derived(
		Object.values(figures.all ?? {}).flatMap(({ year }) => (year === null ? [] : [year]))
	);
	const blurb = $derived(blurbs.all[id]);
	$effect(() => {
		figures.load();
		blurbs.loadLand(land.id);
	});
	// The groups left open stay open from one unit to the next.
	let open = $state<Record<string, boolean>>({ about: true, people: true });

	// A figure colours the land's map by it, with this unit still picked.
	const onMap = (l: Measure) => resolve(`/[land]?show=${l.id}&at=${id}`, { land: land.id });
</script>

{#if place}
	<div class="stack">
		<div class="stack-s">
			<div class="top">
				<button class="btn small" onclick={onclose}>‹ All {land.many}</button>
				<span class="kicker">
					{capitalised(place.kind ?? land.one)} · {place.code} · {coordsOf(id)}
				</span>
			</div>
			<div class="named">
				<h1>{place.name}</h1>
				<Flag {id} width={72} />
			</div>
		</div>

		<dl class="grid-2">
			{#if place.capital && place.city === place.capital}
				<div class="tile wide">
					<dt class="kicker">Capital and biggest city</dt>
					<dd>{place.capital}</dd>
					{#if place.note}<dd class="muted fine">{place.note}</dd>{/if}
				</div>
			{:else}
				{#if place.capital}
					<div class="tile" class:wide={!place.city}>
						<dt class="kicker">Capital</dt>
						<dd>{place.capital}</dd>
						{#if place.note}<dd class="muted fine">{place.note}</dd>{/if}
					</div>
				{/if}
				{#if place.city}
					<div class="tile" class:wide={!place.capital}>
						<dt class="kicker">Biggest city</dt>
						<dd>{place.city}</dd>
					</div>
				{/if}
			{/if}
			{#if land.regions.length}
				<div class="tile">
					<dt class="kicker">{land.regionLabel}</dt>
					<dd>{regionName(land, place.region)}</dd>
				</div>
			{/if}
			{#if place.joined && land.joinedLabel}
				<div class="tile">
					<dt class="kicker">{land.joinedLabel}</dt>
					<dd>{place.joined}</dd>
					{#if place.order}
						<dd class="muted fine">the {ordinal(place.order)} of the {land.count}</dd>
					{/if}
				</div>
			{/if}
			{#if place.languages}
				<div class="tile">
					<dt class="kicker">Also speaks</dt>
					<dd>{place.languages}</dd>
				</div>
			{/if}
			{#if place.peak}
				<div class="tile wide">
					<dt class="kicker">Highest point</dt>
					<dd class="detail">{place.peak}{place.height ? `, ${say(place.height)} m` : ''}</dd>
				</div>
			{/if}
		</dl>

		<details class="fold" bind:open={open.about}>
			<summary><strong>About {nameInSentence(place.id)}</strong></summary>
			{#if blurb}
				<p class="about">{blurb}</p>
			{:else}
				<p class="about muted" role="status">{blurbs.waiting}</p>
			{/if}
		</details>

		{#if !land.layers.length}
			<!-- A land with no figures: the card ends with its neighbours. -->
		{:else if profile}
			<FactSheet
				{profile}
				groups={land.groups}
				layersIn={(group) => layersIn(land, group as GroupId)}
				href={onMap}
				{onpick}
				bind:open
				nearby={land.regions.length ? `in the ${profile.continentName}` : `in ${land.the}`}
			/>

			<p class="muted fine">
				The latest figures, {Math.min(...years)} to {Math.max(...years)}, from {land.figuresFrom}.
				{#if shown}<a href={resolve(`/[land]?at=${id}`, { land: land.id })}>Plain map</a> ·{/if}
				Ranks count from the highest of the {land.count}
				{land.many}, and the line under each figure runs from the lowest to the highest.
				<a href={resolve('/sources')}>Sources and licences</a>
			</p>
		{:else}
			<p class="kicker" role="status">{figures.waiting}</p>
		{/if}

		<div class="stack-s">
			<h2 class="kicker">
				{neighbours.length ? `Shares a border with ${neighbours.length}` : 'No land borders'}
			</h2>
			<div class="row">
				{#each neighbours as nb (nb)}
					{#if land.unit[nb]}
						<button class="btn small" onclick={() => onpick(nb)}>{nameOf(nb)}</button>
					{:else}
						<!-- Drawn on the map but not one of the units: the District of Columbia. -->
						<span class="chip">{nameOf(nb)}</span>
					{/if}
				{/each}
			</div>
		</div>

		<hr class="rule" />

		<div class="stack-s">
			<a class="btn primary" href={resolve(`/[land]/learn?at=${id}`, { land: land.id })}>
				Learn the {land.many} from here
			</a>
			<a class="btn" href={resolve(`/[land]/quiz`, { land: land.id })}>
				Quiz me on the {land.many}
			</a>
		</div>
	</div>
{/if}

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

	/* On a phone the kicker beside it wraps, not the way back. */
	.top .btn {
		flex: none;
	}

	/* The small print under a tile's fact: its place in an order. */
	.tile dd.fine {
		margin-top: 2px;
		font-size: 13px;
		font-weight: 400;
	}
</style>
