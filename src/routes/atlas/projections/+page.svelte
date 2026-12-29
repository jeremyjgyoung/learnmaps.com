<script lang="ts">
	// Projections: the same world flattened in different ways, to show that every flat
	// map has to give something up, and what each one gives up.
	import { onMount } from 'svelte';
	import { resolve } from '#lib/i18n/paths.ts';
	import Projections from '#lib/components/Projections.svelte';
	import { m } from '#lib/i18n/index.ts';
	import { PROJECTIONS, type ProjectionId } from '#lib/projections.ts';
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

	const about = $derived(m.atlas.projections.kinds[shown]);

	$effect(() => {
		setMap({ colour: 'plain', stage: board });
	});
</script>

<svelte:head>
	<title>{m.shell.title(m.atlas.common.inAtlas(m.atlas.common.projections))}</title>
</svelte:head>

{#snippet board()}
	{#if world}
		<Projections {world} {shown} {circles} />
	{:else}
		<p class="kicker wait" role="status">
			{failed ? m.atlas.common.mapFailed : m.atlas.common.mapWait}
		</p>
	{/if}
{/snippet}

<div class="stack">
	<div class="stack-s">
		<p class="kicker">
			<a href={resolve('/')}>{m.atlas.common.atlas}</a> · {m.atlas.common.projections}
		</p>
		<h1>{m.atlas.projections.heading}</h1>
		<p class="muted">{m.atlas.projections.intro}</p>
	</div>

	<div class="grid-2" role="group" aria-label={m.atlas.projections.group}>
		{#each PROJECTIONS as id (id)}
			<button
				class="option"
				class:shown={id === shown}
				aria-pressed={id === shown}
				onclick={() => (shown = id)}
			>
				<strong>{m.atlas.projections.kinds[id].name}</strong>
				<span class="muted">{m.atlas.projections.kinds[id].short}</span>
			</button>
		{/each}
	</div>

	<div class="stack-s" aria-live="polite">
		<h2>{about.name}</h2>
		<p><strong>{m.atlas.projections.keeps}</strong> {about.keeps}</p>
		<p><strong>{m.atlas.projections.stretches}</strong> {about.stretches}</p>
	</div>

	<div class="stack-s">
		<!-- One name, whichever way it is switched: `aria-pressed` says whether it is on. -->
		<button class="btn" aria-pressed={circles} onclick={() => (circles = !circles)}>
			{m.atlas.projections.circles}
		</button>
		<p class="muted fine">{m.atlas.projections.circlesNote}</p>
	</div>
</div>

<style>
	.option {
		text-align: start;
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
