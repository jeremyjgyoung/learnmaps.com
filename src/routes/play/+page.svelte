<script lang="ts">
	import { resolve } from '$app/paths';
	import ReviewLink from '#lib/components/ReviewLink.svelte';
	import { GAMES } from '#lib/games/registry.ts';
	import { setMap } from '#lib/state/map.svelte.ts';

	$effect(() => {
		setMap({ view: 'world', colour: 'progress' });
	});
</script>

<svelte:head><title>Play — Learn Maps</title></svelte:head>

<div class="stack">
	<div class="stack-s">
		<p class="kicker">{GAMES.length} games</p>
		<h1>Pick a game</h1>
	</div>

	<ReviewLink />

	<ul class="grid-2">
		{#each GAMES as game (game.id)}
			<li>
				<a class="card" href={resolve(game.path)}>
					<strong>{game.name}</strong>
					<span class="muted">{game.blurb}</span>
				</a>
			</li>
		{/each}
	</ul>
</div>
