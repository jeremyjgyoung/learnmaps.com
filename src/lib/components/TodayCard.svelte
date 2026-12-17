<script lang="ts">
	// The game of the day, first thing on the home page. It is drawn only in the browser,
	// once the day and what has been played are known, so a page built ahead of time
	// never shows a stale day.
	import { resolve } from '$app/paths';
	import { dayNumber } from '#lib/daily.ts';
	import { daily } from '#lib/state/daily.svelte.ts';

	/** Drawn as the thing to do first (on Play). Once the day is done it steps back. */
	let { strong = false }: { strong?: boolean } = $props();

	const game = $derived(daily.game);
	const done = $derived(daily.done);
	const right = $derived(done ? done.marks.filter(Boolean).length : 0);
	const streak = $derived(daily.streak);
</script>

{#if daily.ready}
	<a class="card today" class:strong={strong && !done} class:done href="{resolve(game.path)}?daily">
		<span class="kicker">Today’s game · day {dayNumber(daily.today)}</span>
		<strong>{game.name}</strong>
		<span class="muted">
			{#if done}
				Done: {right} of {done.marks.length} first try. {streak === 1 ? '1 day' : `${streak} days`}
				in a row.
			{:else}
				{game.blurb}
				{streak ? `Keep your ${streak}-day streak going.` : ''}
			{/if}
		</span>
	</a>
{/if}

<style>
	.today {
		border-color: var(--primary);
	}

	.today.done {
		border-color: var(--good);
	}
</style>
