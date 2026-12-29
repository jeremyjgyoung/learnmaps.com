<script lang="ts">
	// The end of a round of today's game: the streak, tomorrow's game and a way to share.
	// It keeps the day's result as it appears; only the first try of a day counts.
	import { onMount } from 'svelte';
	import { copyOrShare } from '#lib/copy.ts';
	import { dayNumber, gameOf, shareText } from '#lib/daily.ts';
	import { GAMES } from '#lib/games/registry.ts';
	import { m } from '#lib/i18n/index.ts';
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
		/** A challenge link for this round: what Share copies. */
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
		// The address alone: the page it opens shows the score. The squares go when there is none.
		const sent = await copyOrShare(url ?? text, { text, url });
		if (sent === 'copied') said = url ? m.round.daily.linkCopied : m.round.daily.resultCopied;
		else if (sent === 'failed') said = m.round.daily.notCopied;
	}
</script>

<div class="stack-s daily">
	<p class="kicker">{m.round.daily.kicker(dayNumber(day))}</p>
	<p>
		<strong>{m.round.daily.streak(streak)}</strong>
		{m.round.daily.tomorrow(tomorrow)}
	</p>
	{#if kept && kept.game === game}
		<button class="btn primary" onclick={share}>{m.round.daily.share}</button>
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
