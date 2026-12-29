<script lang="ts">
	// A text box for a name typed in full, with nothing offered to choose from. Enter
	// gives what was typed as the answer; a page may also take it sooner, as it is typed.
	import { onMount } from 'svelte';
	import { m } from '#lib/i18n/index.ts';

	let {
		placeholder,
		label = m.quiz.guessBox.yourAnswer,
		onenter,
		ontyped
	}: {
		placeholder: string;
		/** What a screen reader calls the box: what is to be typed, or the question itself. */
		label?: string;
		onenter: (text: string) => void;
		/** Told what has been typed so far. True takes it as given, and the box is emptied. */
		ontyped?: (text: string) => boolean;
	} = $props();

	let text = $state('');
	let input = $state<HTMLInputElement>();

	onMount(() => input?.focus());

	// A Chinese, Japanese or Korean keyboard puts a word together from several keys: a
	// composition. Until it ends, what is in the box is not yet what the learner means, and
	// to empty the box under the keyboard would leave half a word in it. A phone's keyboard
	// that offers words as they are typed composes too, in every script; in Latin letters
	// what is in the box is what was typed, and it is taken as before.
	let composing = false;
	const LATIN = /^[\p{Script=Latin}\p{Mark}\p{Punctuation}\p{Separator}\p{Number}]*$/u;

	function oncompositionupdate(e: CompositionEvent) {
		composing = !LATIN.test(e.data);
	}

	function oninput() {
		if (composing) return;
		if (ontyped?.(text)) text = '';
	}

	// The word is in the box now. Some browsers send the last `input` before this, so the
	// box itself is read, not what the last `input` left.
	function oncompositionend() {
		composing = false;
		if (input && ontyped?.(input.value)) text = '';
	}

	function onkeydown(e: KeyboardEvent) {
		// A key the keyboard takes for a composition comes with the key code 229, in every
		// browser: Enter that takes a word from the keyboard's list is not an answer. (Safari
		// sends that Enter after the composition has ended, so `isComposing` is not enough;
		// a phone's Enter comes with its own code while a Latin word is still composed.)
		if (e.keyCode === 229 || (composing && e.isComposing)) return;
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
	aria-label={label}
	autocomplete="off"
	autocapitalize="off"
	spellcheck="false"
	enterkeyhint="go"
	{placeholder}
	{oninput}
	{onkeydown}
	{oncompositionupdate}
	{oncompositionend}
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
