<script lang="ts">
	import CarryOn from '#lib/components/CarryOn.svelte';
	import ContinentPicker from '#lib/components/ContinentPicker.svelte';
	import ReviewLink from '#lib/components/ReviewLink.svelte';
	import { countriesIn, type ContinentId } from '#lib/data/countries.ts';
	import { onDestroy } from 'svelte';
	import { resolve } from '$app/paths';
	import { STATES } from '#lib/data/states.ts';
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

	// Pointing at the United States outlines it, as pointing at a continent does.
	let near = $state(false);
	const statesSeen = $derived(progress.seenOf(STATES.map((s) => s.id)));

	$effect(() => {
		setMap({
			// With motion off the map stays put: pointing at a continent only outlines it.
			view: motion.level === 'off' ? 'world' : (shown ?? 'world'),
			colour: 'progress',
			outline: near ? ['united-states'] : hovered ? countriesIn(hovered).map((c) => c.id) : []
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

	<!-- One country has a map of its own, with a lesson and games about its states. -->
	<div class="stack-s">
		<h2 class="kicker">One country, closer in</h2>
		<a
			class="card"
			href={resolve('/usa')}
			onpointerenter={() => (near = true)}
			onpointerleave={() => (near = false)}
			onfocus={() => (near = true)}
			onblur={() => (near = false)}
		>
			<strong>United States</strong>
			<span class="muted">
				Its 50 states and their capitals · {statesSeen} of {STATES.length} seen
			</span>
			<span class="bar"><span style:width="{(statesSeen / STATES.length) * 100}%"></span></span>
		</a>
	</div>
</div>
