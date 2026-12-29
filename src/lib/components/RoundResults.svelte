<script lang="ts">
	// The end of a round: the score, what was missed and what to do next. A page adds
	// its own links (change the settings, go and learn) as content.
	import { onMount, type Snippet } from 'svelte';
	import { page } from '$app/state';
	import ScoreRing from '#lib/components/ScoreRing.svelte';
	import { nameOf } from '#lib/geo.ts';
	import type { Result, summarize } from '#lib/quiz.ts';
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
		/** The line under a missed answer, when "you picked…" does not fit the game. */
		said?: (miss: Result) => string;
		children?: Snippet;
	} = $props();

	function picked(miss: Result) {
		if (miss.wrong.length) return `you picked ${miss.wrong.map((id) => label(id)).join(', ')}`;
		return miss.shown ? 'you asked for the answer' : 'not right first time';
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
</script>

<div class="stack">
	<div class="stack-s">
		<p class="kicker">{kicker}</p>
		<h1>{summary.missed.length ? 'Round complete' : 'Perfect round'}</h1>
	</div>

	<ScoreRing value={summary.firstTry} total={summary.total} />

	<dl class="grid-2">
		<div class="tile">
			<dt class="kicker">Accuracy</dt>
			<dd>{Math.round(summary.accuracy * 100)}%</dd>
		</div>
		<div class="tile">
			<dt class="kicker">Time</dt>
			<dd>{clock(seconds)}</dd>
		</div>
	</dl>

	{#if summary.missed.length}
		<div class="stack-s">
			<h2 class="kicker">Worth another look</h2>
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
				Review the {summary.missed.length} you missed
			</button>
		{/if}
		<button class="btn" class:primary={!summary.missed.length || !onreview} onclick={onagain}>
			Play again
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
