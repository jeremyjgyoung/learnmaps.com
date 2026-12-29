<script lang="ts">
	// The end of a round: the score, what was missed and what to do next. A page adds
	// its own links (change the settings, go and learn) as content.
	import { onMount, type Snippet } from 'svelte';
	import { page } from '$app/state';
	import ScoreRing from '#lib/components/ScoreRing.svelte';
	import { m } from '#lib/i18n/index.ts';
	import { nameOf } from '#lib/geo.ts';
	import type { Result, summarize } from '#lib/quiz.ts';
	import { roundOver, timeHeard } from '#lib/spoken.ts';
	import { unlocks } from '#lib/state/unlocks.svelte.ts';
	import { gameAt } from '#lib/unlocks.ts';

	let {
		kicker,
		summary,
		seconds,
		onreview,
		onagain,
		label = nameOf,
		said = picked,
		children
	}: {
		kicker: string;
		summary: ReturnType<typeof summarize>;
		seconds: number;
		/** Play again with only the missed ones. Left out when a game has no such round. */
		onreview?: () => void;
		onagain: () => void;
		/** What an answer is called, when the answers are not places. */
		label?: (id: string) => string;
		/** The line under a missed answer, when "You chose…" does not fit the game. */
		said?: (miss: Result) => string;
		children?: Snippet;
	} = $props();

	function picked(miss: Result) {
		if (miss.wrong.length) return m.round.results.chose(miss.wrong.map((id) => label(id)));
		return miss.shown ? m.round.results.askedForAnswer : m.round.results.notFirstTry;
	}

	// A round that ends can unlock a character: for the kind of game, or for the moment.
	onMount(() =>
		unlocks.roundDone({
			group: gameAt(page.url.pathname)?.group ?? null,
			review: page.route.id === '/review',
			right: summary.firstTry,
			total: summary.total,
			at: new Date()
		})
	);

	const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

	const title = $derived(
		summary.missed.length ? m.round.results.complete : m.round.results.perfect
	);
	// The results are told to a screen reader as they appear: the keyboard goes to the
	// heading, which is read with the score. The button it was on is gone.
	let heading = $state<HTMLHeadingElement>();
	onMount(() => heading?.focus());
</script>

<div class="stack">
	<div class="stack-s">
		<p class="kicker">{kicker}</p>
		<h1 bind:this={heading} tabindex="-1">
			<span aria-hidden="true">{title}</span>
			<span class="visually-hidden">{roundOver(title, summary.firstTry, summary.total)}</span>
		</h1>
	</div>

	<ScoreRing value={summary.firstTry} total={summary.total} />

	<dl class="grid-2">
		<div class="tile">
			<dt class="kicker">{m.round.results.accuracy}</dt>
			<dd>{m.round.results.percent(summary.accuracy)}</dd>
		</div>
		<div class="tile">
			<dt class="kicker">{m.round.results.time}</dt>
			<dd>
				<span aria-hidden="true">{clock(seconds)}</span>
				<span class="visually-hidden">{timeHeard(seconds)}</span>
			</dd>
		</div>
	</dl>

	{#if summary.missed.length}
		<div class="stack-s">
			<h2 class="kicker">{m.round.results.missed}</h2>
			<ul class="stack-s">
				<!-- Keyed by position: outside the Quiz the same answer can be missed twice. -->
				{#each summary.missed as miss, i (i)}
					<li class="tile miss">
						<strong>{label(miss.target)}</strong>
						<span class="muted">{said(miss)}</span>
					</li>
				{/each}
			</ul>
		</div>
	{/if}

	<div class="stack-s">
		{#if summary.missed.length && onreview}
			<button class="btn primary" onclick={onreview}>
				{m.round.results.replayMissed(summary.missed.length)}
			</button>
		{/if}
		<button class={['btn', { primary: !summary.missed.length || !onreview }]} onclick={onagain}>
			{m.round.results.again}
		</button>
		{@render children?.()}
	</div>
</div>

<style>
	.miss {
		display: flex;
		flex-direction: column;
		padding: 10px 14px;
	}

	.miss strong {
		margin: 0;
	}

	.miss .muted {
		font-size: 13px;
	}
</style>
