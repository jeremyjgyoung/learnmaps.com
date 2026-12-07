<script lang="ts">
	// True size: lift a country off a Mercator map and drag it to another latitude, to
	// see how much the map stretches land far from the equator.
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import GuessBox from '#lib/components/GuessBox.svelte';
	import TrueSize from '#lib/components/TrueSize.svelte';
	import { LAYER } from '#lib/data/layers.ts';
	import { write } from '#lib/figures.ts';
	import { nameOf, type Spot } from '#lib/geo.ts';
	import { stretch } from '#lib/sphere.ts';
	import { figures } from '#lib/state/figures.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { loadWorld, type World } from '#lib/world.ts';

	// Countries whose size Mercator gets most wrong, and some it gets about right to set
	// them against.
	const TRY = ['greenland', 'russia', 'canada', 'dr-congo', 'india', 'brazil', 'australia'];
	const EARTH_KM = 6371;

	let world = $state.raw<World | null>(null);
	let failed = $state(false);
	let chosen = $state<string | null>(null);
	let at = $state<Spot | null>(null);

	onMount(() => {
		figures.load();
		loadWorld()
			.then((w) => (world = w))
			.catch(() => (failed = true));
	});

	const places = $derived(
		(world?.countries ?? [])
			.filter((c) => c.id !== 'antarctica')
			.map((c) => ({ id: c.id, name: nameOf(c.id) }))
			.sort((a, b) => a.name.localeCompare(b.name))
	);
	const feature = $derived(world?.countries.find((c) => c.id === chosen));
	const home = $derived.by<Spot | null>(() => {
		if (!world || !feature) return null;
		const [lon, lat] = world.geo.geoCentroid(feature);
		return { lon, lat };
	});
	// The area the Atlas gives, so the two agree; measured from the shape when it has none.
	const area = $derived.by(() => {
		if (!chosen) return null;
		const given = figures.of('area')?.values[chosen];
		if (given !== undefined) return given;
		return world && feature ? world.geo.geoArea(feature) * EARTH_KM ** 2 : null;
	});

	function choose(id: string) {
		chosen = id;
		at = null;
	}

	function move(to: Spot) {
		at = to;
	}

	// Each new country starts where it belongs.
	$effect(() => {
		if (home && !at) at = { ...home };
	});

	const latitude = (lat: number) =>
		Math.abs(lat) < 0.5
			? 'on the equator'
			: `at ${Math.abs(Math.round(lat))}° ${lat > 0 ? 'N' : 'S'}`;
	const towards = (lat: number) =>
		Math.abs(lat) < 0.5
			? 'to the equator'
			: `to ${Math.abs(Math.round(lat))}° ${lat > 0 ? 'N' : 'S'}`;
	const times = (lat: number) => {
		const n = stretch(lat);
		return n < 1.05 ? 'at its true size' : `${n.toFixed(1)} times its true size`;
	};

	$effect(() => {
		setMap({ colour: 'plain', stage: board });
	});
</script>

<svelte:head><title>True size — Atlas — Learn Maps</title></svelte:head>

{#snippet board()}
	{#if world}
		<TrueSize {world} {chosen} {home} {at} onpick={choose} onmove={move} />
	{:else}
		<p class="kicker wait" role="status">
			{failed ? 'Could not load the map. Reload to try again.' : 'Unrolling the globe…'}
		</p>
	{/if}
{/snippet}

<div class="stack">
	<div class="stack-s">
		<p class="kicker"><a href={resolve('/atlas')}>Atlas</a> · True size</p>
		<h1>How big is it really?</h1>
		<p class="muted">
			This map uses the Mercator projection. It keeps the shapes of small places true, but it
			stretches land more the further it is from the equator: at 60° it draws land four times too
			big. Pick a country, then drag it north or south and watch it change size.
		</p>
	</div>

	<div class="stack-s">
		<GuessBox {places} tried={chosen ? [chosen] : []} onpick={choose} />
		<div class="row">
			{#each TRY as id (id)}
				<button class="btn small" aria-pressed={chosen === id} onclick={() => choose(id)}>
					{nameOf(id)}
				</button>
			{/each}
		</div>
	</div>

	{#if chosen && home && at}
		<div class="stack-s" role="status">
			<h2>{nameOf(chosen)}</h2>
			{#if area !== null}
				<p>Real area: <strong>{write(LAYER.area, area)}</strong>, wherever it is put.</p>
			{/if}
			<p>
				Where it belongs, {latitude(home.lat)}, the map draws it {times(home.lat)}.
				{#if Math.abs(at.lat - home.lat) >= 1}
					Taken {towards(at.lat)}, it is drawn {times(at.lat)}.
				{/if}
			</p>
			<p class="muted fine">Measured at the middle of the country. Its far edges stretch more.</p>
		</div>
		<div class="row">
			<button class="btn" onclick={() => (at = { lon: at!.lon, lat: 0 })}>
				Take it to the equator
			</button>
			<button class="btn" onclick={() => (at = { ...home })}>Put it back</button>
		</div>
	{:else if world}
		<p class="muted">Or tap a country on the map.</p>
	{/if}
</div>

<style>
	.wait {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		margin: 0;
	}
</style>
