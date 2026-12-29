<script lang="ts">
	// A round of naming them all being played: the question, the box to type in, what was
	// made of the last answer, the ways out of a place that will not come, and the score.
	// The page says what is asked and draws the map; the rules are in games/naming.ts.
	import type { Snippet } from 'svelte';
	import GuessBox from '#lib/components/GuessBox.svelte';
	import TypeBox from '#lib/components/TypeBox.svelte';
	import { clock, hintFor, hintHeard, oneOfEach } from '#lib/games/naming.ts';
	import { m } from '#lib/i18n/index.ts';
	import { livesHeard, secondsLeft, timeLeft } from '#lib/spoken.ts';
	import type { Naming } from '#lib/state/naming.svelte.ts';

	let {
		naming,
		kicker,
		heading,
		lead,
		typing,
		placeholder,
		correct,
		revealed,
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
		/** What is said of a correct answer: "Correct. That is Chad." */
		correct: (id: string) => string;
		/** What is said of an answer the game shows: "That is Chad." */
		revealed: (id: string) => string;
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
			naming.note = { tone: 'good', text: correct(out.id) };
		} else if (out.verdict === 'wrong') {
			naming.note = {
				tone: 'bad',
				text:
					id === null
						? m.naming.play.notCorrectTyped(typed.trim())
						: m.naming.play.notCorrect(naming.item(id)?.name ?? ''),
				// The lives left are shown beside the score; a screen reader is told them here.
				heard: naming.lives === null ? undefined : livesHeard(naming.lives)
			};
		}
	}

	function entered(typed: string) {
		const id = naming.read(typed);
		if (any && id === null) {
			const done = naming.already(typed);
			naming.note = {
				tone: 'bad',
				text: done
					? m.naming.play.alreadyDone(naming.item(done)?.name ?? '')
					: m.naming.play.notInRound(typed.trim())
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

	// What a screen reader is told that is no verdict on an answer: a hint that has come
	// up, and the clock when little time is left. Apart from the verdict, so that neither
	// is read again with the other.
	let aside = $state('');

	// A new place starts with nothing said, so that the same hint twice is still a change.
	$effect(() => {
		void target;
		aside = '';
	});

	// The clock is told twice, not every second: as it turns to the colour of little time
	// left, and near the end.
	const WARN_AT = [30, 10];
	$effect(() => {
		const left = naming.left;
		if (left !== null && WARN_AT.includes(left)) aside = secondsLeft(left);
	});

	function hint() {
		naming.hint();
		if (target !== null) aside = hintHeard(naming.item(target)?.name ?? '');
		box?.querySelector('input')?.focus();
	}

	function reveal() {
		const id = naming.reveal();
		if (id) naming.note = { tone: 'bad', text: revealed(id) };
	}
</script>

<div class="stack">
	<div class="stack-s">
		<div class="top">
			<p class="kicker">{kicker}</p>
			<button class="btn small" onclick={() => naming.quit()}>{m.naming.play.quit}</button>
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
						label={heading}
					/>
				{:else}
					<TypeBox {placeholder} label={heading} onenter={entered} ontyped={typed} />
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
		{#if naming.note?.heard}<span class="visually-hidden">{naming.note.heard}</span>{/if}
	</p>
	<p class="visually-hidden" role="status">{aside}</p>

	{#if target !== null}
		<div class="row">
			<button class="btn" disabled={naming.play.hinted} onclick={hint}>
				{m.naming.play.firstLetter}
			</button>
			<button class="btn" onclick={reveal}>{m.naming.play.showAnswer}</button>
		</div>
	{/if}

	<div class="row">
		<span class="chip kicker">{m.naming.play.named(named, naming.tally.total)}</span>
		{#if naming.tally.shown}
			<span class="chip kicker">{m.naming.play.shown(naming.tally.shown)}</span>
		{/if}
		{#if naming.left !== null}
			<span class="chip kicker" class:low={naming.left <= 30} role="timer">
				<span aria-hidden="true">{m.naming.play.timeLeft(clock(naming.left))}</span>
				<span class="visually-hidden">{timeLeft(naming.left)}</span>
			</span>
		{/if}
		{#if naming.lives !== null}
			<span class="chip kicker" class:low={naming.lives === 1}>
				{m.naming.play.livesLeft(naming.lives)}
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
