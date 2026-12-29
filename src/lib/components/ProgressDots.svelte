<script lang="ts">
	// One dot per question: filled for first-try answers, ringed for missed ones.
	import { m } from '#lib/i18n/index.ts';

	let { total, results }: { total: number; results: boolean[] } = $props();
</script>

<div
	class="dots"
	role="img"
	aria-label={m.round.play.progress(results.length, total, results.filter(Boolean).length)}
>
	{#if total <= 24}
		{#each { length: total }, i (i)}
			<span
				class={{
					done: results[i] === true,
					miss: results[i] === false,
					current: i === results.length
				}}
			></span>
		{/each}
	{:else}
		<span class="bar"><span style:width="{(results.length / total) * 100}%"></span></span>
	{/if}
</div>

<style>
	.dots {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 5px;
		flex: 1;
	}

	.dots > span:not(.bar) {
		width: 10px;
		height: 10px;
		border-radius: 50%;
		border: 1.5px solid var(--line);
	}

	.done {
		background: var(--good);
		border-color: var(--good) !important;
	}

	/* Missed is a hollow ring, so it differs from "done" by shape as well as colour. */
	.miss {
		border: 3px solid var(--bad) !important;
	}

	.current {
		border: 3px solid var(--primary) !important;
	}

	.bar {
		flex: 1;
	}
</style>
