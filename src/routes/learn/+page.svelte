<script lang="ts">
	import CarryOn from '#lib/components/CarryOn.svelte';
	import ContinentPicker from '#lib/components/ContinentPicker.svelte';
	import ReviewLink from '#lib/components/ReviewLink.svelte';
	import { countriesIn, type ContinentId } from '#lib/data/countries.ts';
	import { setMap } from '#lib/state/map.svelte.ts';

	let hovered = $state<ContinentId | null>(null);

	$effect(() => {
		setMap({
			view: hovered ?? 'world',
			colour: 'progress',
			outline: hovered ? countriesIn(hovered).map((c) => c.id) : []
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
		<ContinentPicker onhover={(c: ContinentId | null) => (hovered = c)} />
	</div>
</div>
