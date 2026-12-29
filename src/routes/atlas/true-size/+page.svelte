<script lang="ts">
	// True size: lift a country off a Mercator map and drag it to another latitude, to
	// see how much the map stretches land far from the equator.
	import { onMount } from 'svelte';
	import { resolve } from '#lib/i18n/paths.ts';
	import GuessBox from '#lib/components/GuessBox.svelte';
	import TrueSize from '#lib/components/TrueSize.svelte';
	import { LAYER } from '#lib/data/layers.ts';
	import { around, write } from '#lib/figures.ts';
	import { nameOf, type Spot } from '#lib/geo.ts';
	import { byName } from '#lib/i18n/format.ts';
	import { m } from '#lib/i18n/index.ts';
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
			.sort((a, b) => byName(a.name, b.name))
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

	// "Its real area is 2.17 million km²." is one message; the area in it is set in bold.
	const real = $derived.by(() => {
		if (area === null) return null;
		const figure = write(LAYER.area, area);
		const [before, after] = around(m.atlas.trueSize.area(figure), figure);
		return { figure, before, after };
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

	// A latitude in full degrees; null on the equator, which the messages name.
	const latitude = (lat: number) => (Math.abs(lat) < 0.5 ? null : Math.round(lat));
	// How many times too big the map draws land there; null where it is the true size.
	const times = (lat: number) => {
		const n = stretch(lat);
		return n < 1.05 ? null : n;
	};

	$effect(() => {
		setMap({ colour: 'plain', stage: board });
	});
</script>

<svelte:head>
	<title>{m.shell.title(m.atlas.common.inAtlas(m.atlas.common.trueSize))}</title>
</svelte:head>

{#snippet board()}
	{#if world}
		<TrueSize {world} {chosen} {home} {at} onpick={choose} onmove={move} />
	{:else}
		<p class="kicker wait" role="status">
			{failed ? m.atlas.common.mapFailed : m.atlas.common.mapWait}
		</p>
	{/if}
{/snippet}

<div class="stack">
	<div class="stack-s">
		<p class="kicker">
			<a href={resolve('/')}>{m.atlas.common.atlas}</a> · {m.atlas.common.trueSize}
		</p>
		<h1>{m.atlas.trueSize.heading}</h1>
		<p class="muted">{m.atlas.trueSize.intro}</p>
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
			{#if real}
				<p>{real.before}<strong>{real.figure}</strong>{real.after}</p>
			{/if}
			<p>
				{m.atlas.trueSize.atHome(latitude(home.lat), times(home.lat))}
				{#if Math.abs(at.lat - home.lat) >= 1}
					{m.atlas.trueSize.moved(latitude(at.lat), times(at.lat))}
				{/if}
			</p>
			<p class="muted fine">{m.atlas.trueSize.note}</p>
		</div>
		<div class="row">
			<button class="btn" onclick={() => (at = { lon: at!.lon, lat: 0 })}>
				{m.atlas.trueSize.toEquator}
			</button>
			<button class="btn" onclick={() => (at = { ...home })}>{m.atlas.trueSize.back}</button>
		</div>
	{:else if world}
		<p class="muted">{m.atlas.trueSize.orChoose}</p>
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
