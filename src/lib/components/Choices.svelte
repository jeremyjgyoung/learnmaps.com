<script lang="ts">
	// The answer choices of a question. A wrong pick is struck out; once the question is
	// answered, only the right one stays lit.
	import { nameOf } from '#lib/geo.ts';
	import type { Round } from '#lib/state/round.svelte.ts';

	let {
		round,
		onpick,
		label = nameOf
	}: {
		round: Round;
		onpick: (id: string) => void;
		/** What a choice is called, when the choices are not places. */
		label?: (id: string) => string;
	} = $props();
</script>

<div class="stack-s">
	{#each round.question?.options ?? [] as option (option)}
		{@const right = round.state.answered && option === round.question?.target}
		{@const struck = round.state.wrong.includes(option)}
		<button
			class="btn"
			class:right
			class:struck
			disabled={struck || (round.state.answered && !right)}
			onclick={() => onpick(option)}
		>
			{label(option)}
		</button>
	{/each}
</div>

<style>
	.btn {
		justify-content: flex-start;
		font-size: 16px;
	}

	/* Lit at full strength, although it is disabled like the others. */
	.btn.right {
		background: var(--good);
		border-color: var(--good);
		color: #fff;
		opacity: 1;
	}

	.struck {
		text-decoration: line-through;
	}
</style>
