<script lang="ts">
	// The end of a round: the score, what was missed and what to do next. A page adds
	// its own links (change the settings, go and learn) as content.
	import type { Snippet } from 'svelte';
	import ScoreRing from '#lib/components/ScoreRing.svelte';
	import { nameOf } from '#lib/geo.ts';
	import type { summarize } from '#lib/quiz.ts';

	let {
		kicker,
		summary,
		seconds,
		onreview,
		onagain,
		children
	}: {
		kicker: string;
		summary: ReturnType<typeof summarize>;
		seconds: number;
		/** Play again with only the missed ones. */
		onreview: () => void;
		onagain: () => void;
		children?: Snippet;
	} = $props();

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
				{#each summary.missed as miss (miss.target)}
					<li class="tile miss">
						<strong>{nameOf(miss.target)}</strong>
						<span class="muted">
							{miss.wrong.length
								? `you picked ${miss.wrong.map((id) => nameOf(id)).join(', ')}`
								: 'you asked for the answer'}
						</span>
					</li>
				{/each}
			</ul>
		</div>
	{/if}

	<div class="stack-s">
		{#if summary.missed.length}
			<button class="btn primary" onclick={onreview}>
				Review the {summary.missed.length} you missed
			</button>
		{/if}
		<button class="btn" class:primary={!summary.missed.length} onclick={onagain}>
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
