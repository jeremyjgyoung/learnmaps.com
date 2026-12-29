<script lang="ts">
	// The end of a round of naming them all: how many were named, what was not, and what
	// to do next. A page adds its own buttons as content.
	import { onMount, type Snippet } from 'svelte';
	import { page } from '$app/state';
	import ScoreRing from '#lib/components/ScoreRing.svelte';
	import { clock } from '#lib/games/naming.ts';
	import { byName } from '#lib/i18n/format.ts';
	import { m } from '#lib/i18n/index.ts';
	import { timeHeard } from '#lib/spoken.ts';
	import type { Naming } from '#lib/state/naming.svelte.ts';
	import { unlocks } from '#lib/state/unlocks.svelte.ts';
	import { gameAt } from '#lib/unlocks.ts';

	let {
		naming,
		kicker,
		name,
		shown,
		onreview,
		onagain,
		children
	}: {
		naming: Naming;
		kicker: string;
		/** What a place is called in the lists. */
		name: (id: string) => string;
		/** How the map shows what was not named, said under the list of them. Outlined, if not given. */
		shown?: string;
		/** Play again with only the ones not named outright. */
		onreview: () => void;
		onagain: () => void;
		children?: Snippet;
	} = $props();

	const tally = $derived(naming.tally);
	const named = $derived(tally.named + tally.helped);
	// How the round ended: everything named on the first try, everything done, or cut short.
	const ending = $derived.by(() => {
		const over = naming.over;
		if (!over || over === 'done') return tally.missed.length ? 'complete' : 'perfect';
		return over;
	});
	// A round that ends can unlock a character: for the kind of game, or for the moment.
	// One given up with nothing named is not a round played.
	onMount(() =>
		unlocks.roundDone({
			group: gameAt(page.url.pathname)?.group ?? null,
			review: false,
			right: tally.named,
			total: named > 0 ? tally.total : 0,
			at: new Date()
		})
	);

	// The results are told to a screen reader as they appear: the keyboard goes to the
	// heading, which is read with the score. The box it was in is gone.
	let heading = $state<HTMLHeadingElement>();
	onMount(() => heading?.focus());

	const sorted = (ids: readonly string[]) => ids.map(name).sort(byName);
	const left = $derived(sorted(tally.left));
	const helped = $derived(
		sorted(naming.play.done.filter((id) => naming.play.marks[id] !== 'named'))
	);
</script>

<div class="stack">
	<div class="stack-s">
		<p class="kicker">{kicker}</p>
		<h1 bind:this={heading} tabindex="-1">
			<span aria-hidden="true">{m.naming.results.titles[ending]}</span>
			<span class="visually-hidden">{m.naming.results.heard[ending](named, tally.total)}</span>
		</h1>
	</div>

	<ScoreRing value={named} total={tally.total} caption={m.naming.results.ring} />

	<dl class="grid-2">
		<div class="tile">
			<dt class="kicker">{m.naming.results.firstTry}</dt>
			<dd>{m.naming.results.outOf(tally.named, tally.total)}</dd>
		</div>
		<div class="tile">
			<dt class="kicker">{m.naming.results.time}</dt>
			<dd>
				<span aria-hidden="true">{clock(naming.seconds)}</span>
				<span class="visually-hidden">{timeHeard(naming.seconds)}</span>
			</dd>
		</div>
	</dl>

	{#if left.length}
		<div class="stack-s">
			<h2 class="kicker">{m.naming.results.notNamed(left.length)}</h2>
			<ul class="row">
				{#each left as text (text)}<li class="chip">{text}</li>{/each}
			</ul>
			<p class="muted fine">{shown ?? m.naming.results.outlined(left.length)}</p>
		</div>
	{/if}

	{#if helped.length}
		<div class="stack-s">
			<h2 class="kicker">{m.naming.results.helped(helped.length)}</h2>
			<ul class="row">
				{#each helped as text (text)}<li class="chip">{text}</li>{/each}
			</ul>
		</div>
	{/if}

	<div class="stack-s">
		{#if tally.missed.length}
			<button class="btn primary" onclick={onreview}>
				{m.naming.results.playMissed(tally.missed.length)}
			</button>
		{/if}
		<button class={['btn', { primary: !tally.missed.length }]} onclick={onagain}>
			{m.naming.results.playAgain}
		</button>
		{@render children?.()}
	</div>
</div>

<style>
	.chip {
		font-size: 14px;
		font-weight: 600;
		white-space: normal;
	}
</style>
