<script lang="ts">
	// The end of a round of naming them all: how many were named, what was not, and what
	// to do next. A page adds its own buttons as content.
	import { onMount, type Snippet } from 'svelte';
	import { page } from '$app/state';
	import ScoreRing from '#lib/components/ScoreRing.svelte';
	import { clock } from '#lib/games/naming.ts';
	import type { Naming } from '#lib/state/naming.svelte.ts';
	import { unlocks } from '#lib/state/unlocks.svelte.ts';
	import { gameAt } from '#lib/unlocks.ts';

	let {
		naming,
		kicker,
		name,
		shown = 'They are outlined on the map. Point at one to see its name.',
		onreview,
		onagain,
		children
	}: {
		naming: Naming;
		kicker: string;
		/** What a place is called in the lists. */
		name: (id: string) => string;
		/** How the map shows what was not named, said under the list of them. */
		shown?: string;
		/** Play again with only the ones not named outright. */
		onreview: () => void;
		onagain: () => void;
		children?: Snippet;
	} = $props();

	const TITLES = { quit: 'Round over', time: 'Out of time', lives: 'Out of lives' };

	const tally = $derived(naming.tally);
	const named = $derived(tally.named + tally.helped);
	const title = $derived.by(() => {
		const over = naming.over;
		if (!over || over === 'done') return tally.missed.length ? 'Map complete' : 'Perfect round';
		return TITLES[over];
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

	const sorted = (ids: readonly string[]) => ids.map(name).sort((a, b) => a.localeCompare(b, 'en'));
	const left = $derived(sorted(tally.left));
	const helped = $derived(
		sorted(naming.play.done.filter((id) => naming.play.marks[id] !== 'named'))
	);
</script>

<div class="stack">
	<div class="stack-s">
		<p class="kicker">{kicker}</p>
		<h1>{title}</h1>
	</div>

	<ScoreRing value={named} total={tally.total} caption="named" />

	<dl class="grid-2">
		<div class="tile">
			<dt class="kicker">With no help</dt>
			<dd>{tally.named} of {tally.total}</dd>
		</div>
		<div class="tile">
			<dt class="kicker">Time</dt>
			<dd>{clock(naming.seconds)}</dd>
		</div>
	</dl>

	{#if left.length}
		<div class="stack-s">
			<h2 class="kicker">Not named · {left.length}</h2>
			<ul class="row">
				{#each left as text (text)}<li class="chip">{text}</li>{/each}
			</ul>
			<p class="muted fine">{shown}</p>
		</div>
	{/if}

	{#if helped.length}
		<div class="stack-s">
			<h2 class="kicker">With a hint, a wrong name first, or shown · {helped.length}</h2>
			<ul class="row">
				{#each helped as text (text)}<li class="chip">{text}</li>{/each}
			</ul>
		</div>
	{/if}

	<div class="stack-s">
		{#if tally.missed.length}
			<button class="btn primary" onclick={onreview}>
				Play the {tally.missed.length} you missed
			</button>
		{/if}
		<button class="btn" class:primary={!tally.missed.length} onclick={onagain}>Play again</button>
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
