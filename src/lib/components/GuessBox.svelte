<script lang="ts">
	// A text box that offers the places matching what has been typed. Enter or a click
	// makes the guess; nothing is guessed until a listed place is chosen.
	import { onMount } from 'svelte';
	import { suggest } from '#lib/guess.ts';
	import { m } from '#lib/i18n/index.ts';
	import { matchesHeard } from '#lib/spoken.ts';

	let {
		places,
		tried,
		onpick,
		placeholder = m.quiz.guessBox.typeCountry,
		label = m.quiz.guessBox.yourGuess,
		min = 1
	}: {
		/** What can be guessed. `also` lists a place's other names, when not a country's. */
		places: readonly { id: string; name: string; also?: readonly string[] }[];
		/** Ids already guessed; they are not offered again. */
		tried: readonly string[];
		onpick: (id: string) => void;
		placeholder?: string;
		/** What a screen reader calls the box: what is to be typed, or the question itself. */
		label?: string;
		/** Letters to type before anything is offered: more makes the list less of a crib. */
		min?: number;
	} = $props();

	let text = $state('');
	let active = $state(0);
	let input = $state<HTMLInputElement>();

	const names = $derived(new Map(places.map((p) => [p.id, p.name])));
	const ready = $derived(text.trim().length >= min);
	const matches = $derived(
		ready
			? suggest(
					text,
					places.filter((p) => !tried.includes(p.id))
				)
			: []
	);

	onMount(() => input?.focus());

	function choose(id: string) {
		text = '';
		active = 0;
		onpick(id);
		input?.focus();
	}

	function onkeydown(e: KeyboardEvent) {
		// A key pressed while a Chinese, Japanese or Korean word is put together belongs to
		// the keyboard: Enter there takes the word, and is not a guess. Such a key comes with
		// the key code 229 in every browser. (`isComposing` is not the test: Safari sends that
		// Enter after the composition has ended, and a phone composes plain Latin words too.)
		if (e.keyCode === 229) return;
		if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
			e.preventDefault();
			if (!matches.length) return;
			const step = e.key === 'ArrowDown' ? 1 : -1;
			active = (active + step + matches.length) % matches.length;
		} else if (e.key === 'Enter') {
			e.preventDefault();
			if (matches[active]) choose(matches[active]);
		} else if (e.key === 'Escape') {
			text = '';
		}
	}
</script>

<div class="guess">
	<input
		bind:this={input}
		bind:value={text}
		type="text"
		role="combobox"
		aria-label={label}
		aria-autocomplete="list"
		aria-expanded={matches.length > 0}
		aria-controls="guess-list"
		aria-activedescendant={matches[active] ? `guess-${matches[active]}` : undefined}
		autocomplete="off"
		autocapitalize="off"
		spellcheck="false"
		enterkeyhint="go"
		{placeholder}
		oninput={() => (active = 0)}
		{onkeydown}
	/>
	{#if ready}
		<ul id="guess-list" role="listbox" aria-label={m.quiz.guessBox.matches}>
			{#each matches as id, i (id)}
				<!-- The keyboard works the list from the text box (arrows and Enter), so an
				     option needs no key handler of its own. Pointer down is cancelled because
				     it would take focus from the text box. -->
				<!-- svelte-ignore a11y_click_events_have_key_events -->
				<li
					id="guess-{id}"
					role="option"
					aria-selected={i === active}
					tabindex="-1"
					onpointerdown={(e) => e.preventDefault()}
					onpointerenter={() => (active = i)}
					onclick={() => choose(id)}
				>
					{names.get(id)}
				</li>
			{:else}
				<li class="none muted" role="option" aria-selected="false" aria-disabled="true">
					{m.quiz.guessBox.noMatch}
				</li>
			{/each}
		</ul>
	{/if}
	<!-- The list is seen as it changes; a screen reader is told how many names are in it. -->
	<p class="visually-hidden" role="status">{ready ? matchesHeard(matches.length) : ''}</p>
</div>

<style>
	.guess {
		position: relative;
	}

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

	ul {
		position: absolute;
		top: calc(100% + 6px);
		inset-inline: 0;
		z-index: 3;
		padding: 6px;
		border: var(--bw) solid var(--line);
		border-radius: var(--r2);
		background: var(--card);
		box-shadow: 0 10px 24px rgb(35 33 28 / 0.14);
	}

	li {
		display: flex;
		align-items: center;
		min-height: 44px;
		padding: 0 12px;
		border-radius: 10px;
		font-weight: 700;
		cursor: pointer;
	}

	li[aria-selected='true'] {
		background: var(--primary);
		color: var(--on-primary);
	}

	li.none {
		font-weight: 400;
		cursor: default;
	}
</style>
