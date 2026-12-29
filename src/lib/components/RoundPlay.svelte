<script lang="ts">
	// A question being played. The page gives the question and the way to answer it as
	// content; under that come the verdict on the last answer, the way on, and the score.
	import { tick, type Snippet } from 'svelte';
	import ProgressDots from '#lib/components/ProgressDots.svelte';
	import { m } from '#lib/i18n/index.ts';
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

	let panel = $state<HTMLElement>();
	let nextButton = $state<HTMLButtonElement>();
	// The question, said through a live region when the keyboard could not go to its heading.
	let asked = $state('');

	$effect(() => {
		if (!round.state.answered) return;
		// Emptied here, so that the next question is a change even when its words are the same.
		asked = '';
		nextButton?.focus();
	});

	// Which question is being asked. Its own value, so that what follows runs when the
	// question changes and not at every answer to it.
	const index = $derived(round.state.index);

	// A new question is told to a screen reader. The keyboard goes to the question's
	// heading (the page's <h1>), which is then read, and Tab goes on from there: the Next
	// button it was on is gone. A box to type in takes the keyboard for itself as it
	// appears; the question is then said through the live region below instead.
	$effect(() => {
		// Read so that this runs for each question, and for each new round.
		void round.questions;
		void index;
		// Once the page has drawn the question and any box in it has taken the keyboard.
		void tick().then(() => {
			const heading = panel?.querySelector('h1');
			if (!panel || !heading) return;
			const held = document.activeElement;
			if (held instanceof HTMLInputElement && panel.contains(held)) {
				asked = wordsOf(heading);
			} else {
				heading.tabIndex = -1;
				heading.focus();
			}
		});
	});

	// A heading's words, and those of what it is described by (`aria-describedby`).
	function wordsOf(heading: Element): string {
		const more = heading.getAttribute('aria-describedby');
		const described = more ? document.getElementById(more) : null;
		return [heading, described]
			.map((el) => el?.textContent?.trim())
			.filter(Boolean)
			.join(' ');
	}
</script>

<div class="stack" bind:this={panel}>
	{@render children()}

	<p class="visually-hidden" role="status">{asked}</p>

	<p
		class="feedback"
		class:good={round.note?.tone === 'good'}
		class:bad={round.note?.tone === 'bad'}
		role="status"
	>
		{round.note?.text ?? ''}
		{#if round.note?.heard}<span class="visually-hidden">{round.note.heard}</span>{/if}
	</p>

	{#if round.state.answered}
		<button class="btn primary" bind:this={nextButton} onclick={onnext}>
			{#if round.state.index + 1 === round.questions.length}
				{m.round.play.seeResults}
			{:else}
				{m.round.play.next} <span aria-hidden="true">›</span>
			{/if}
		</button>
	{:else}
		{@render pending?.()}
	{/if}

	<div class="foot">
		<ProgressDots total={round.questions.length} results={round.state.results.map(isFirstTry)} />
		<span class="chip kicker">
			{m.round.score.firstTry(round.summary.firstTry, round.state.results.length)}
		</span>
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

	/* The score is a whole sentence: where it does not fit beside the dots, it goes under them. */
	.foot {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 12px;
	}

	.foot :global(.dots) {
		flex-basis: 140px;
	}
</style>
