<script lang="ts">
	// A text box for a name typed in full, with nothing offered to choose from. Enter
	// gives what was typed as the answer; a page may also take it sooner, as it is typed.
	import { onMount } from 'svelte';

	let {
		placeholder,
		onenter,
		ontyped
	}: {
		placeholder: string;
		onenter: (text: string) => void;
		/** Told what has been typed so far. True takes it as given, and the box is emptied. */
		ontyped?: (text: string) => boolean;
	} = $props();

	let text = $state('');
	let input = $state<HTMLInputElement>();

	onMount(() => input?.focus());

	function oninput() {
		if (ontyped?.(text)) text = '';
	}

	function onkeydown(e: KeyboardEvent) {
		if (e.key === 'Enter') {
			e.preventDefault();
			const typed = text;
			if (!typed.trim()) return;
			text = '';
			onenter(typed);
		} else if (e.key === 'Escape') {
			text = '';
		}
	}
</script>

<input
	bind:this={input}
	bind:value={text}
	type="text"
	aria-label="Your answer"
	autocomplete="off"
	autocapitalize="off"
	spellcheck="false"
	enterkeyhint="go"
	{placeholder}
	{oninput}
	{onkeydown}
/>

<style>
	input {
		width: 100%;
		height: 52px;
		padding: 0 16px;
		border: var(--bw) solid var(--ink);
		border-radius: var(--r2);
		background: var(--paper);
		font-size: 17px;
		font-weight: 700;
	}
</style>
