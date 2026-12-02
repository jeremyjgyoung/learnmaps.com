<script lang="ts">
	// A question being played. The page gives the question and the way to answer it as
	// content; under that come the verdict on the last answer, the way on, and the score.
	import type { Snippet } from 'svelte';
	import ProgressDots from '#lib/components/ProgressDots.svelte';
	import { isFirstTry } from '#lib/quiz.ts';
	import type { Round } from '#lib/state/round.svelte.ts';

	let {
		round,
		onnext = () => round.next(),
		children,
		pending
	}: {
		round: Round;
		/** What the Next button does, when a page has more to do than move on. */
		onnext?: () => void;
		children: Snippet;
		/** Shown where the Next button will be, until the question is answered. */
		pending?: Snippet;
	} = $props();

	let nextButton = $state<HTMLButtonElement>();

	$effect(() => {
		if (round.state.answered) nextButton?.focus();
	});
</script>

<div class="stack">
	{@render children()}

	<p
		class="feedback"
		class:good={round.note?.tone === 'good'}
		class:bad={round.note?.tone === 'bad'}
		role="status"
	>
		{round.note?.text ?? ''}
	</p>

	{#if round.state.answered}
		<button class="btn primary" bind:this={nextButton} onclick={onnext}>
			{round.state.index + 1 === round.questions.length ? 'See results' : 'Next ›'}
		</button>
	{:else}
		{@render pending?.()}
	{/if}

	<div class="foot">
		<ProgressDots total={round.questions.length} results={round.state.results.map(isFirstTry)} />
		<span class="chip kicker">{round.summary.firstTry}/{round.state.results.length} first try</span>
	</div>
</div>

<style>
	.feedback {
		min-height: 2.8em;
		font-weight: 700;
	}

	.good {
		color: var(--good);
	}

	.bad {
		color: var(--bad);
	}

	.foot {
		display: flex;
		align-items: center;
		gap: 12px;
	}
</style>
