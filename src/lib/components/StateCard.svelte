<script lang="ts">
	// Everything about one state of the United States, as a country's card tells a
	// country: its flag, capital and biggest city, a few sentences about it, and its
	// figures with where each puts it among the 50 states.
	import { resolve } from '$app/paths';
	import FactSheet from '#lib/components/FactSheet.svelte';
	import Flag from '#lib/components/Flag.svelte';
	import type { GroupId, Measure } from '#lib/data/layers.ts';
	import { STATE_GROUPS, stateLayersIn } from '#lib/data/state-layers.ts';
	import { STATE, usRegionName } from '#lib/data/states.ts';
	import { ordinal, say } from '#lib/figures.ts';
	import { coordsOf, nameOf, neighboursOf } from '#lib/geo.ts';
	import { blurbs } from '#lib/state/blurbs.svelte.ts';
	import { stateFigures } from '#lib/state/figures.svelte.ts';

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

	// Not called `state`: that is the rune's name.
	const place = $derived(STATE[id]);
	const neighbours = $derived(neighboursOf(id));
	// Everything known about the state: its figures, where each puts it, what it is like.
	const profile = $derived(stateFigures.profile(id));
	const years = $derived(
		Object.values(stateFigures.all ?? {}).flatMap(({ year }) => (year === null ? [] : [year]))
	);
	const blurb = $derived(blurbs.all[id]);
	$effect(() => {
		stateFigures.load();
		blurbs.loadStates();
	});
	// The groups left open stay open from one state to the next.
	let open = $state<Record<string, boolean>>({ about: true, people: true });

	// A figure colours the map of the states by it, with this state still picked.
	const onMap = (l: Measure) => resolve(`/usa?show=${l.id}&at=${id}`);
</script>

{#if place}
	<div class="stack">
		<div class="stack-s">
			<div class="top">
				<button class="btn small" onclick={onclose}>‹ All states</button>
				<span class="kicker">State · {place.code} · {coordsOf(id)}</span>
			</div>
			<div class="named">
				<h1>{place.name}</h1>
				<Flag {id} width={72} />
			</div>
		</div>

		<dl class="grid-2">
			{#if place.city === place.capital}
				<div class="tile wide">
					<dt class="kicker">Capital and biggest city</dt>
					<dd>{place.capital}</dd>
				</div>
			{:else}
				<div class="tile">
					<dt class="kicker">Capital</dt>
					<dd>{place.capital}</dd>
				</div>
				<div class="tile">
					<dt class="kicker">Biggest city</dt>
					<dd>{place.city}</dd>
				</div>
			{/if}
			<div class="tile">
				<dt class="kicker">Region</dt>
				<dd>{usRegionName(place.region)}</dd>
			</div>
			<div class="tile">
				<dt class="kicker">Became a state</dt>
				<dd>{place.joined}</dd>
				<dd class="muted fine">the {ordinal(place.order)} of the 50</dd>
			</div>
			<div class="tile wide">
				<dt class="kicker">Highest point</dt>
				<dd class="detail">{place.peak}, {say(place.height)} m</dd>
			</div>
		</dl>

		<details class="fold" bind:open={open.about}>
			<summary><strong>About {place.name}</strong></summary>
			{#if blurb}
				<p class="about">{blurb}</p>
			{:else}
				<p class="about muted" role="status">{blurbs.waiting}</p>
			{/if}
		</details>

		{#if profile}
			<FactSheet
				{profile}
				groups={STATE_GROUPS}
				layersIn={(group) => stateLayersIn(group as GroupId)}
				href={onMap}
				{onpick}
				bind:open
				nearby="in the {profile.continentName}"
			/>

			<p class="muted fine">
				The latest figures, {Math.min(...years)} to {Math.max(...years)}, from the Census Bureau and
				other agencies of the United States.
				{#if shown}<a href={resolve(`/usa?at=${id}`)}>Plain map</a> ·{/if}
				Ranks count from the highest of the 50 states, and the line under each figure runs from the lowest
				state to the highest.
				<a href={resolve('/sources')}>Sources and licences</a>
			</p>
		{:else}
			<p class="kicker" role="status">{stateFigures.waiting}</p>
		{/if}

		<div class="stack-s">
			<h2 class="kicker">
				{neighbours.length ? `Shares a border with ${neighbours.length}` : 'No land borders'}
			</h2>
			<div class="row">
				{#each neighbours as nb (nb)}
					{#if STATE[nb]}
						<button class="btn small" onclick={() => onpick(nb)}>{nameOf(nb)}</button>
					{:else}
						<!-- The District of Columbia is on the map but is not one of the states. -->
						<span class="chip">{nameOf(nb)}</span>
					{/if}
				{/each}
			</div>
		</div>

		<hr class="rule" />

		<div class="stack-s">
			<a class="btn primary" href={resolve(`/usa/learn?at=${id}`)}>Learn the states from here</a>
			<a class="btn" href={resolve('/usa/states')}>Quiz me on the states</a>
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
