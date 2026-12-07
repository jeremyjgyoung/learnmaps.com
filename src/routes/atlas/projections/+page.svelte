<script lang="ts">
	// Projections: the same world flattened in different ways, to show that every flat
	// map has to give something up, and what each one gives up.
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import Projections from '#lib/components/Projections.svelte';
	import { PROJECTION, PROJECTIONS, type ProjectionId } from '#lib/projections.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { loadWorld, type World } from '#lib/world.ts';

	let world = $state.raw<World | null>(null);
	let failed = $state(false);
	let shown = $state<ProjectionId>('natural-earth');
	let circles = $state(false);

	onMount(() => {
		loadWorld()
			.then((w) => (world = w))
			.catch(() => (failed = true));
	});

	const about = $derived(PROJECTION[shown]);

	$effect(() => {
		setMap({ colour: 'plain', stage: board });
	});
</script>

<svelte:head><title>Projections — Atlas — Learn Maps</title></svelte:head>

{#snippet board()}
	{#if world}
		<Projections {world} {shown} {circles} />
	{:else}
		<p class="kicker wait" role="status">
			{failed ? 'Could not load the map. Reload to try again.' : 'Unrolling the globe…'}
		</p>
	{/if}
{/snippet}

<div class="stack">
	<div class="stack-s">
		<p class="kicker"><a href={resolve('/atlas')}>Atlas</a> · Projections</p>
		<h1>Flattening the world</h1>
		<p class="muted">
			A round world cannot be laid flat without stretching it somewhere. Each projection chooses
			what to keep true and what to give up. Switch between them and watch the land move.
		</p>
	</div>

	<div class="grid-2" role="group" aria-label="Projection">
		{#each PROJECTIONS as p (p.id)}
			<button
				class="option"
				class:shown={p.id === shown}
				aria-pressed={p.id === shown}
				onclick={() => (shown = p.id)}
			>
				<strong>{p.name}</strong>
				<span class="muted">{p.short}</span>
			</button>
		{/each}
	</div>

	<div class="stack-s" aria-live="polite">
		<h2>{about.name}</h2>
		<p><strong>Keeps true:</strong> {about.keeps}</p>
		<p><strong>Stretches:</strong> {about.stretches}</p>
	</div>

	<div class="stack-s">
		<button class="btn" aria-pressed={circles} onclick={() => (circles = !circles)}>
			{circles ? 'Hide the circles' : 'Show circles of equal size'}
		</button>
		<p class="muted fine">
			Every circle covers the same patch of ground. Where a map stretches the land, its circles grow
			or are squashed out of round.
		</p>
	</div>
</div>

<style>
	.option {
		text-align: left;
		font: inherit;
		color: inherit;
	}

	.option:hover,
	.option.shown {
		border-color: var(--ink);
	}

	.option.shown {
		box-shadow: inset 0 0 0 1px var(--ink);
	}

	.wait {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		margin: 0;
	}
</style>
