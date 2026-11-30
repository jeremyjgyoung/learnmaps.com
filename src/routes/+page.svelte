<script lang="ts">
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import ContinentPicker from '#lib/components/ContinentPicker.svelte';
	import CountryCard from '#lib/components/CountryCard.svelte';
	import LayerPanel from '#lib/components/LayerPanel.svelte';
	import LayerPicker from '#lib/components/LayerPicker.svelte';
	import { COUNTRIES, COUNTRY, countriesIn, type ContinentId } from '#lib/data/countries.ts';
	import { LAYER } from '#lib/data/layers.ts';
	import { keyOf, shadeOf, write } from '#lib/figures.ts';
	import { nameOf } from '#lib/geo.ts';
	import { figures } from '#lib/state/figures.svelte.ts';
	import { setMap, type Shade } from '#lib/state/map.svelte.ts';
	import { progress } from '#lib/state/progress.svelte.ts';

	let selected = $state<string | null>(null);
	let hovered = $state<ContinentId | null>(null);
	// The figure the map is shaded by, if any.
	let layerId = $state<string | null>(null);

	onMount(() => figures.load());

	const layer = $derived(layerId ? LAYER[layerId] : null);
	const shade = $derived.by((): Shade | null => {
		const shown = layer && figures.of(layer.id);
		if (!layer || !shown) return null;
		const figure = (id: string): number | undefined => shown.values[id];
		return {
			title: layer.unit,
			key: keyOf(layer),
			shadeOf: (id) => (figure(id) === undefined ? null : shadeOf(layer, figure(id)!)),
			textOf: (id) => (figure(id) === undefined ? null : write(layer, figure(id)!))
		};
	});

	const names = COUNTRIES.map((c) => c.name).sort();

	// Outline the continent the selected country (or hovered card) belongs to.
	const outlined = $derived(hovered ?? (selected ? COUNTRY[selected]?.continent : null) ?? null);

	$effect(() => {
		setMap({
			view: 'world',
			colour: 'progress',
			shade,
			selected,
			labels: selected ? [selected] : [],
			outline: outlined ? countriesIn(outlined).map((c) => c.id) : [],
			clickable: true,
			onpick: (id) => (selected = id)
		});
	});

	function find(e: Event) {
		const value = (e.currentTarget as HTMLInputElement).value.trim().toLowerCase();
		const match = COUNTRIES.find((c) => c.name.toLowerCase() === value);
		if (match) selected = match.id;
	}
</script>

<svelte:head><title>Learn Maps — explore the world</title></svelte:head>

{#if selected}
	<CountryCard
		id={selected}
		layer={layerId}
		onpick={(id: string) => (selected = id)}
		onlayer={(id: string | null) => (layerId = id)}
		onclose={() => (selected = null)}
	/>
	<p class="visually-hidden" role="status">{nameOf(selected)} selected</p>
{:else if layer}
	<LayerPanel
		{layer}
		onlayer={(id: string | null) => (layerId = id)}
		onpick={(id: string) => (selected = id)}
	/>
{:else}
	<div class="stack">
		<div class="stack-s">
			<p class="kicker">
				{progress.seenTotal} of {COUNTRIES.length} countries and territories seen
			</p>
			<h1>Click any country to start learning it</h1>
		</div>

		<label class="find kicker">
			Find
			<input type="search" list="countries" placeholder="Type a country" oninput={find} />
		</label>
		<datalist id="countries">
			{#each names as name (name)}<option value={name}></option>{/each}
		</datalist>

		<div class="grid-3">
			<a class="btn primary" href={resolve('/learn')}>Learn</a>
			<a class="btn primary" href={resolve('/quiz')}>Quiz</a>
			<a class="btn primary" href={resolve('/shapes')}>Shapes</a>
		</div>

		<hr class="rule" />

		<div class="stack-s">
			<h2 class="kicker">Learn a continent</h2>
			<ContinentPicker onhover={(c: ContinentId | null) => (hovered = c)} />
		</div>

		<hr class="rule" />

		<div class="stack-s">
			<h2 class="kicker">Shade the map by</h2>
			<LayerPicker current={null} onpick={(id: string | null) => (layerId = id)} />
		</div>
	</div>
{/if}

<style>
	.find {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	input {
		flex: 1;
		min-width: 0;
		height: 44px;
		padding: 0 14px;
		border: var(--bw) solid var(--line);
		border-radius: var(--r1);
		background: var(--paper);
		font-family: var(--font);
		font-size: 15px;
		font-weight: 600;
		letter-spacing: 0;
		text-transform: none;
	}
</style>
