<script lang="ts">
	// A round of naming them all being played: the question, the box to type in, what was
	// made of the last answer, the ways out of a place that will not come, and the score.
	// The page says what is asked and draws the map; the rules are in games/naming.ts.
	import type { Snippet } from 'svelte';
	import GuessBox from '#lib/components/GuessBox.svelte';
	import TypeBox from '#lib/components/TypeBox.svelte';
	import { clock, hintFor, oneOfEach } from '#lib/games/naming.ts';
	import type { Naming } from '#lib/state/naming.svelte.ts';

	let {
		naming,
		kicker,
		heading,
		lead,
		typing,
		placeholder,
		say,
		children
	}: {
		naming: Naming;
		kicker: string;
		/** What is asked: "Which country is this?" */
		heading: string;
		lead?: string;
		/** 'list' offers the names that match what is typed; 'free' leaves the spelling to the learner. */
		typing: 'list' | 'free';
		placeholder: string;
		/** An answer as a sentence says it: "Chad", or "Paris, the capital of France". */
		say: (id: string) => string;
		/** Shown above the box: a flag to name, say. */
		children?: Snippet;
	} = $props();

	// In any order the list is less of a crib if it waits for a few letters.
	const ANY_MIN = 3;

	const rules = $derived(naming.rules);
	const any = $derived(rules?.order === 'any');
	const target = $derived(naming.target);
	const marks = $derived(naming.play.marks);
	const named = $derived(naming.tally.named + naming.tally.helped);
	// What the list offers. In any order only what is still to name; for a place being
	// asked about, everything of its kind, so that the list gives nothing away.
	const choices = $derived.by(() => {
		if (!rules) return [];
		if (!any) return oneOfEach(rules.items);
		const pool = new Set(rules.pool);
		return oneOfEach(rules.items.filter((item) => pool.has(item.id) && !(item.id in marks)));
	});

	function answer(id: string | null, typed = '') {
		const out = naming.give(id);
		if (out.verdict === 'right' && out.id) {
			naming.note = { tone: 'good', text: `Correct — ${say(out.id)}.` };
		} else if (out.verdict === 'wrong') {
			const given = id === null ? `“${typed.trim()}”` : (naming.item(id)?.name ?? '');
			naming.note = { tone: 'bad', text: `Not ${given}. Try again.` };
		}
	}

	function entered(typed: string) {
		const id = naming.read(typed);
		if (any && id === null) {
			const done = naming.already(typed);
			naming.note = {
				tone: 'bad',
				text: done
					? `${naming.item(done)?.name} is already done.`
					: `Nothing here is called “${typed.trim()}”.`
			};
			return;
		}
		answer(id, typed);
	}

	function typed(text: string): boolean {
		const id = naming.finished(text);
		if (id === null) return false;
		answer(id);
		return true;
	}

	// The keyboard goes back to the box after a button beside it has been pressed.
	let box = $state<HTMLElement>();

	function hint() {
		naming.hint();
		box?.querySelector('input')?.focus();
	}

	function reveal() {
		const id = naming.reveal();
		if (id) naming.note = { tone: 'bad', text: `It is ${say(id)}.` };
	}
</script>

<div class="stack">
	<div class="stack-s">
		<div class="top">
			<p class="kicker">{kicker}</p>
			<button class="btn small" onclick={() => naming.quit()}>Give up</button>
		</div>
		<h1>{heading}</h1>
		{#if lead}<p class="muted">{lead}</p>{/if}
	</div>

	{@render children?.()}

	{#if any || target !== null}
		<div class="stack-s" bind:this={box}>
			<!-- A new place gets a new box: empty, and with the keyboard in it. -->
			{#key target}
				{#if typing === 'list'}
					<GuessBox
						places={choices}
						tried={naming.play.tried}
						onpick={answer}
						min={any ? ANY_MIN : 1}
						{placeholder}
					/>
				{:else}
					<TypeBox {placeholder} onenter={entered} ontyped={typed} />
				{/if}
			{/key}
			{#if naming.play.hinted && target !== null}
				<p class="kicker">{hintFor(naming.item(target)?.name ?? '')}</p>
			{/if}
		</div>
	{/if}

	<p
		class="feedback"
		class:good={naming.note?.tone === 'good'}
		class:bad={naming.note?.tone === 'bad'}
		role="status"
	>
		{naming.note?.text ?? ''}
	</p>

	{#if target !== null}
		<div class="row">
			<button class="btn" disabled={naming.play.hinted} onclick={hint}> First letter </button>
			<button class="btn" onclick={reveal}>Show the answer</button>
		</div>
	{/if}

	<div class="row">
		<span class="chip kicker">{named} of {naming.tally.total} named</span>
		{#if naming.tally.shown}
			<span class="chip kicker">{naming.tally.shown} shown</span>
		{/if}
		{#if naming.left !== null}
			<span class="chip kicker" class:low={naming.left <= 30} role="timer">
				{clock(naming.left)} left
			</span>
		{/if}
		{#if naming.lives !== null}
			<span class="chip kicker" class:low={naming.lives === 1}>
				{naming.lives === 1 ? 'Last life' : `${naming.lives} lives left`}
			</span>
		{/if}
	</div>
</div>

<style>
	/* Beside a long kicker the button keeps to one line. */
	.top .btn {
		flex: none;
		white-space: nowrap;
	}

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

	.low {
		border-color: var(--bad);
		color: var(--bad);
	}
</style>
