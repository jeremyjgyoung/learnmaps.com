<script lang="ts">
	// The answer choices of a question. A wrong pick is struck out; once the question is
	// answered, only the right one stays lit.
	import type { Snippet } from 'svelte';
	import { nameOf } from '#lib/geo.ts';
	import type { Round } from '#lib/state/round.svelte.ts';

	let {
		round,
		onpick,
		label = nameOf,
		show
	}: {
		round: Round;
		onpick: (id: string) => void;
		/** What a choice is called, when the choices are not places. */
		label?: (id: string) => string;
		/**
		 * Draw each choice instead of writing it, two to a row (the flags). `label` is then
		 * what a screen reader hears for it.
		 */
		show?: Snippet<[string]>;
	} = $props();
</script>

<div class={show ? 'grid-2' : 'stack-s'}>
	{#each round.question?.options ?? [] as option (option)}
		{const right = $derived(round.state.answered && option === round.question?.target)}
		{const struck = $derived(round.state.wrong.includes(option))}
		<button
			class={['btn', { right, struck, drawn: show }]}
			aria-label={show ? label(option) : undefined}
			disabled={struck || (round.state.answered && !right)}
			onclick={() => onpick(option)}
		>
			{#if show}{@render show(option)}{:else}{label(option)}{/if}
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

	.btn.drawn {
		justify-content: center;
		height: auto;
		padding: 10px;
	}

	.btn.drawn.struck {
		opacity: 0.3;
	}
</style>
