<script lang="ts">
	// The game of the day, first thing on the home page. It is drawn only in the browser,
	// once the day and what has been played are known, so a page built ahead of time
	// never shows a stale day.
	import { m } from '#lib/i18n/index.ts';
	import { resolve } from '#lib/i18n/paths.ts';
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
		<span class="kicker">{m.round.daily.kicker(dayNumber(daily.today))}</span>
		<strong>{game.name}</strong>
		<span class="muted">
			{#if done}
				{m.round.daily.done(right, done.marks.length, streak)}
			{:else if streak}
				{m.round.daily.continueStreak(game.blurb, streak)}
			{:else}
				{game.blurb}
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
