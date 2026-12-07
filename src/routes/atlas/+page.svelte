<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { GROUPS, LAYER, LAYERS, layersIn } from '#lib/data/layers.ts';
	import { endsOf, shadeBy } from '#lib/figures.ts';
	import { nameOf } from '#lib/geo.ts';
	import { figures } from '#lib/state/figures.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';

	// The figure on the map: the last one pointed at, so the map is never bare.
	let preview = $state(LAYERS[0].id);

	onMount(() => figures.load());

	const layer = $derived(LAYER[preview]);
	const shown = $derived(figures.of(preview));
	const shade = $derived(shown ? shadeBy(layer, shown) : null);

	$effect(() => {
		setMap({
			view: 'world',
			colour: 'plain',
			shade,
			clickable: true,
			onpick: (id) => void goto(resolve(`/atlas/[figure]?at=${id}`, { figure: preview }))
		});
	});

	// "Oldest: Monaco". A taste of what the figure will show.
	function top(id: string): string | null {
		const values = figures.of(id)?.values;
		return values ? nameOf(endsOf(values, 1).most[0]) : null;
	}
</script>

<svelte:head><title>Atlas — Learn Maps</title></svelte:head>

<div class="stack">
	<div class="stack-s">
		<p class="kicker">Atlas mode</p>
		<h1>What would you like to see?</h1>
		<p class="muted">
			Pick a figure to shade the map by it and put every country in order. No scores here.
		</p>
	</div>

	{#each GROUPS as group (group.id)}
		<div class="stack-s">
			<h2 class="kicker">{group.name}</h2>
			<div class="grid-2">
				{#each layersIn(group.id) as l (l.id)}
					{@const first = top(l.id)}
					<a
						class="option"
						class:shown={l.id === preview}
						href={resolve('/atlas/[figure]', { figure: l.id })}
						onpointerenter={() => (preview = l.id)}
						onfocus={() => (preview = l.id)}
					>
						<strong>{l.name}</strong>
						<span class="muted">{first ? `${l.most}: ${first}` : l.unit}</span>
					</a>
				{/each}
			</div>
		</div>
	{/each}

	<div class="stack-s">
		<h2 class="kicker">How maps bend the world</h2>
		<div class="grid-2">
			<a class="option" href={resolve('/atlas/true-size')}>
				<strong>True size</strong>
				<span class="muted">Drag a country north or south</span>
			</a>
			<a class="option" href={resolve('/atlas/projections')}>
				<strong>Projections</strong>
				<span class="muted">Four ways to flatten the world</span>
			</a>
		</div>
	</div>

	<p class="kicker" role="status">
		{shown ? `The map is showing ${layer.name.toLowerCase()}` : figures.waiting}
	</p>
</div>

<style>
	.option {
		text-decoration: none;
	}

	.option:hover,
	.option.shown {
		border-color: var(--ink);
	}
</style>
