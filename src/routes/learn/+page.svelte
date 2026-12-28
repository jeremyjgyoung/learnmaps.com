<script lang="ts">
	import CarryOn from '#lib/components/CarryOn.svelte';
	import ContinentPicker from '#lib/components/ContinentPicker.svelte';
	import ReviewLink from '#lib/components/ReviewLink.svelte';
	import { countriesIn, type ContinentId } from '#lib/data/countries.ts';
	import { onDestroy } from 'svelte';
	import { resolve } from '$app/paths';
	import { LANDS } from '#lib/data/lands/index.ts';
	import { progress } from '#lib/state/progress.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { motion } from '#lib/state/motion.svelte.ts';

	// The pointer has to rest on a continent before the map goes there, so that crossing
	// the list on the way to one does not send the map after each. And the map stays a
	// while after the pointer leaves: from one continent to the next it goes straight
	// there, not out to the world and in again.
	const DWELL_MS = 140;
	const LINGER_MS = 450;

	// The continent pointed at is outlined at once; the map follows it when it has settled.
	let hovered = $state<ContinentId | null>(null);
	let shown = $state<ContinentId | null>(null);
	let timer: ReturnType<typeof setTimeout> | undefined;

	function onhover(continent: ContinentId | null) {
		hovered = continent;
		clearTimeout(timer);
		timer = setTimeout(() => (shown = continent), continent ? DWELL_MS : LINGER_MS);
	}

	onDestroy(() => clearTimeout(timer));

	// Pointing at a land outlines its country, as pointing at a continent does.
	let near = $state<string | null>(null);

	$effect(() => {
		setMap({
			// With motion off the map stays put: pointing at a continent only outlines it.
			view: motion.level === 'off' ? 'world' : (shown ?? 'world'),
			colour: 'progress',
			outline: near ? [near] : hovered ? countriesIn(hovered).map((c) => c.id) : []
		});
	});
</script>

<svelte:head><title>Learn a continent — Learn Maps</title></svelte:head>

<div class="stack">
	<div class="stack-s">
		<p class="kicker">Learn · no scores here</p>
		<h1>Which continent?</h1>
		<p class="muted">
			You'll go through its countries one at a time: where each one is, its capital and who it
			borders.
		</p>
	</div>

	<!-- Where you left off and what is due come first; each is there only when it applies. -->
	<CarryOn strong />
	<ReviewLink />

	<div class="stack-s">
		<h2 class="kicker">Every continent</h2>
		<ContinentPicker {onhover} />
	</div>

	<!-- Some countries have a map of their own, with a lesson and games about their states. -->
	<div class="stack-s">
		<h2 class="kicker">One country, closer in</h2>
		<ul class={LANDS.length > 1 ? 'grid-2' : undefined}>
			{#each LANDS as land (land.id)}
				{@const seen = progress.seenInLand(land.prefix)}
				<li>
					<a
						class="card"
						href={resolve(`/[land]`, { land: land.id })}
						onpointerenter={() => (near = land.country)}
						onpointerleave={() => (near = null)}
						onfocus={() => (near = land.country)}
						onblur={() => (near = null)}
					>
						<strong>{land.name}</strong>
						<span class="muted">{land.tagline} · {seen} of {land.count} seen</span>
						<span class="bar"><span style:width="{(seen / land.count) * 100}%"></span></span>
					</a>
				</li>
			{/each}
		</ul>
	</div>
</div>
