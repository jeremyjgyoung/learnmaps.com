<script lang="ts">
	// What a lesson ends with: a few games that test what it has just taught, the closest
	// first. A game opens set up for the lesson (its continent, its kind of figure), so
	// the learner has only to press Start.
	import { m } from '#lib/i18n/index.ts';
	import { resolve } from '#lib/i18n/paths.ts';
	import type { Suggestion } from '#lib/learn.ts';
	import { recent } from '#lib/state/recent.svelte.ts';

	let {
		games,
		heading = m.round.related.heading
	}: { games: readonly Suggestion[]; heading?: string } = $props();
</script>

{#if games.length}
	<section class="stack-s">
		<h2 class="kicker">{heading}</h2>
		<ul class="stack-s">
			{#each games as game, i (game.id)}
				<li>
					<!-- A game's address comes from the list of games, which the list of pages cannot name. -->
					<a
						class="card"
						class:strong={i === 0}
						href={resolve(game.path as '/play')}
						onclick={() => game.setup && recent.keep(game.id, game.setup)}
					>
						<strong>{game.name}</strong>
						<span class="muted">{game.blurb}</span>
					</a>
				</li>
			{/each}
		</ul>
	</section>
{/if}
