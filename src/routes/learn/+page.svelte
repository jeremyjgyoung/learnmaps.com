<script lang="ts">
	import CarryOn from '#lib/components/CarryOn.svelte';
	import ContinentPicker from '#lib/components/ContinentPicker.svelte';
	import ReviewLink from '#lib/components/ReviewLink.svelte';
	import { countriesIn, type ContinentId } from '#lib/data/countries.ts';
	import { onDestroy, untrack } from 'svelte';
	import { goto } from '$app/navigation';
	import { sentences } from '#lib/i18n/format.ts';
	import { m } from '#lib/i18n/index.ts';
	import { resolve } from '#lib/i18n/paths.ts';
	import { page } from '$app/state';
	import { LANDS } from '#lib/data/lands/index.ts';
	import { LAYER } from '#lib/data/layers.ts';
	import { shadeBy } from '#lib/figures.ts';
	import {
		isFigureTopic,
		PLACES,
		topicAbout,
		topicName,
		topicOf,
		TOPICS,
		type Topic
	} from '#lib/learn.ts';
	import { figures } from '#lib/state/figures.svelte.ts';
	import { progress } from '#lib/state/progress.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { motion } from '#lib/state/motion.svelte.ts';

	// What to learn. It is kept in the address (`?topic=population`), so coming back from
	// a lesson finds Learn on the topic it was left on.
	// Held as it is, not as a copy: the page tells one topic from another by which it is.
	let topic = $state.raw<Topic>(PLACES);

	$effect(() => {
		const named = topicOf(page.url.searchParams.get('topic')) ?? PLACES;
		untrack(() => (topic = named));
	});

	function choose(next: Topic) {
		topic = next;
		void goto(resolve(next === PLACES ? '/learn' : `/learn?topic=${next.id}`), {
			replace: true,
			reset: false
		});
	}

	// A topic taught from a figure shades the map by it, once the figures are here.
	const layer = $derived(isFigureTopic(topic) ? LAYER[topic.layer] : null);
	const numbers = $derived(layer ? figures.of(layer.id) : null);

	$effect(() => {
		if (layer) figures.load();
	});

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
			colour: layer ? 'plain' : 'progress',
			shade: layer && numbers ? shadeBy(layer, numbers) : null,
			outline: near ? [near] : hovered ? countriesIn(hovered).map((c) => c.id) : []
		});
	});
</script>

<svelte:head><title>{m.shell.title(m.learn.common.title)}</title></svelte:head>

<div class="stack">
	<div class="stack-s">
		<p class="kicker">{m.learn.common.noScores}</p>
		<h1>{m.learn.index.heading}</h1>
		<div class="row" role="group" aria-label={m.learn.index.topic}>
			{#each TOPICS as t (t.id)}
				<button class="btn small" aria-pressed={t === topic} onclick={() => choose(t)}>
					{topicName(t)}
				</button>
			{/each}
		</div>
		<p class="muted">
			{sentences(
				topicAbout(topic),
				isFigureTopic(topic) ? m.learn.index.inOrder : m.learn.index.oneAtATime
			)}
		</p>
	</div>

	<!-- Where you left off and what is due come first; each is there only when it applies. -->
	<CarryOn strong />
	<ReviewLink />

	<div class="stack-s">
		<h2 class="kicker">
			{isFigureTopic(topic) ? m.learn.index.worldOrContinent : m.learn.index.whichContinent}
		</h2>
		<ContinentPicker {topic} {onhover} />
	</div>

	<!-- Some countries have a map of their own, with a lesson and games about their states. -->
	{#if topic === PLACES}
		<div class="stack-s">
			<h2 class="kicker">{m.learn.index.lands}</h2>
			<ul class={LANDS.length > 1 ? 'grid-2' : undefined}>
				{#each LANDS as land (land.id)}
					{const seen = $derived(progress.seenInLand(land.prefix))}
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
							<span class="muted">
								{m.learn.index.landProgress(land.tagline, seen, land.count)}
							</span>
							<span class="bar"><span style:width="{(seen / land.count) * 100}%"></span></span>
						</a>
					</li>
				{/each}
			</ul>
		</div>
	{/if}
</div>
