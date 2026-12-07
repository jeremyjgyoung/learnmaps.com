<script lang="ts">
	import { resolve } from '$app/paths';
	import ReviewLink from '#lib/components/ReviewLink.svelte';
	import { GAMES } from '#lib/games/registry.ts';
	import { daily } from '#lib/state/daily.svelte.ts';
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
			{@const today = daily.ready && daily.game.id === game.id}
			<li>
				<!-- Today's game opens straight on the day's round. -->
				<a class="card" class:today href="{resolve(game.path)}{today ? '?daily' : ''}">
					{#if today}
						<span class="chip kicker mark">{daily.done ? 'Today · done' : 'Today'}</span>
					{/if}
					<strong>{game.name}</strong>
					<span class="muted">{game.blurb}</span>
				</a>
			</li>
		{/each}
	</ul>
</div>

<style>
	.today {
		border-color: var(--primary);
	}

	.mark {
		align-self: flex-start;
		margin-bottom: 4px;
	}
</style>
