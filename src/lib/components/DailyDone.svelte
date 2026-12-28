<script lang="ts">
	// The end of a daily challenge round: the streak, tomorrow's game and a way to share.
	// It keeps the day's result as it appears; only the first go of a day counts.
	import { onMount } from 'svelte';
	import { dayNumber, gameOf, shareText } from '#lib/daily.ts';
	import { GAMES } from '#lib/games/registry.ts';
	import { isFirstTry, type Result } from '#lib/quiz.ts';
	import { addDays } from '#lib/review.ts';
	import { daily } from '#lib/state/daily.svelte.ts';

	let {
		game,
		day,
		results,
		seconds,
		link = ''
	}: {
		game: string;
		day: string;
		results: readonly Result[];
		/** How long the round took. */
		seconds?: number;
		/** A challenge link for this round, shared along with the squares. */
		link?: string;
	} = $props();

	let said = $state('');

	onMount(() => daily.record(day, { game, marks: results.map(isFirstTry), seconds }));

	const kept = $derived(daily.days[day]);
	const name = $derived(GAMES.find((g) => g.id === game)?.name ?? game);
	const tomorrow = $derived(gameOf(addDays(day, 1), GAMES).name);
	const streak = $derived(daily.streak);

	async function share() {
		if (!kept) return;
		const text = shareText({ day, game: name, marks: kept.marks, streak });
		const url = link ? new URL(link, location.origin).href : undefined;
		try {
			if (navigator.share) {
				await navigator.share({ text, url });
				return;
			}
			await navigator.clipboard.writeText(url ? `${text}\n${url}` : text);
			said = 'Copied. Paste it wherever you like.';
		} catch (error) {
			// Closing the share sheet is not a failure.
			if ((error as Error).name !== 'AbortError') said = 'Could not share from this browser.';
		}
	}
</script>

<div class="stack-s daily">
	<p class="kicker">Daily challenge · day {dayNumber(day)}</p>
	<p>
		<strong>{streak === 1 ? '1 day' : `${streak} days`} in a row.</strong>
		Tomorrow’s game is {tomorrow}.
	</p>
	{#if kept && kept.game === game}
		<button class="btn primary" onclick={share}>Share</button>
	{/if}
	<p class="muted fine" role="status">{said}</p>
</div>

<style>
	.daily {
		padding: 14px 16px;
		border: var(--bw) solid var(--primary);
		border-radius: var(--r2);
		background: var(--paper);
	}
</style>
