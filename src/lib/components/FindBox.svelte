<script lang="ts">
	// A text box that finds a place by name. Opened, it lists every place in a short
	// menu that scrolls; typing narrows the list to the names that match. Enter or a
	// click picks the place.
	import { tick } from 'svelte';
	import { suggest } from '#lib/guess.ts';
	import { m } from '#lib/i18n/index.ts';

	type Place = { id: string; name: string; note?: string };

	let {
		id,
		places,
		placeholder = m.atlas.find.placeholder,
		onpick
	}: {
		/** The text box's id, for a label; the list's id is made from it. */
		id: string;
		/** In the order they are listed when nothing is typed. `note` is set beside a name. */
		places: readonly Place[];
		placeholder?: string;
		onpick: (id: string) => void;
	} = $props();

	let text = $state('');
	let open = $state(false);
	// The row Enter would pick. None until something is typed or an arrow is pressed, so
	// Enter in an empty box picks nothing.
	let active = $state(-1);
	let root = $state<HTMLElement>();
	let input = $state<HTMLInputElement>();
	let list = $state<HTMLElement>();

	const byId = $derived(new Map(places.map((p) => [p.id, p])));
	const matches = $derived(
		text.trim() ? suggest(text, places, places.length).map((id) => byId.get(id)!) : places
	);

	function choose(place: Place) {
		text = '';
		open = false;
		active = -1;
		onpick(place.id);
	}

	function typed() {
		open = true;
		active = text.trim() ? 0 : -1;
		if (list) list.scrollTop = 0;
	}

	async function move(to: number) {
		active = to;
		await tick();
		list?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
	}

	function onkeydown(e: KeyboardEvent) {
		if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
			e.preventDefault();
			if (!open) {
				open = true;
				return;
			}
			if (!matches.length) return;
			const last = matches.length - 1;
			if (e.key === 'ArrowDown') void move(active >= last ? 0 : active + 1);
			else void move(active <= 0 ? last : active - 1);
		} else if (e.key === 'Enter') {
			if (open && matches[active]) {
				e.preventDefault();
				choose(matches[active]);
			}
		} else if (e.key === 'Escape') {
			// The first press puts the list away; the next one empties the box.
			if (open) open = false;
			else text = '';
		}
	}

	function onfocusout(e: FocusEvent) {
		if (!root?.contains(e.relatedTarget as Node | null)) open = false;
	}

	function toggle() {
		open = !open;
		input?.focus();
	}
</script>

<div class={['find', { open }]} bind:this={root} {onfocusout}>
	<input
		bind:this={input}
		bind:value={text}
		{id}
		type="text"
		role="combobox"
		aria-autocomplete="list"
		aria-expanded={open}
		aria-controls="{id}-list"
		aria-activedescendant={open && matches[active] ? `${id}-${matches[active].id}` : undefined}
		autocomplete="off"
		autocapitalize="off"
		spellcheck="false"
		enterkeyhint="go"
		{placeholder}
		oninput={typed}
		onclick={() => (open = true)}
		{onkeydown}
	/>
	<!-- The keyboard opens the list from the text box, so the arrow is for a pointer
	     only. Mouse down is cancelled because it would take focus from the text box. -->
	<button
		type="button"
		class="toggle"
		tabindex="-1"
		aria-label={open ? m.atlas.find.hide : m.atlas.find.show}
		onmousedown={(e) => e.preventDefault()}
		onclick={toggle}
	>
		<svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12">
			<path d="M2 4l4 4 4-4" />
		</svg>
	</button>

	{#if open}
		<!-- The frame cuts the list's scrollbar to the rounded corners. -->
		<div class="menu">
			<ul
				id="{id}-list"
				role="listbox"
				aria-label={m.atlas.find.list}
				bind:this={list}
				onmousedown={(e) => e.preventDefault()}
			>
				{#each matches as place, i (place.id)}
					<!-- svelte-ignore a11y_click_events_have_key_events -->
					<li
						id="{id}-{place.id}"
						role="option"
						aria-selected={i === active}
						tabindex="-1"
						onpointermove={() => (active = i)}
						onclick={() => choose(place)}
					>
						<span>{place.name}</span>
						{#if place.note}<span class="note">{place.note}</span>{/if}
					</li>
				{:else}
					<li class="none muted" role="option" aria-selected="false" aria-disabled="true">
						{m.atlas.find.none}
					</li>
				{/each}
			</ul>
		</div>
	{/if}
</div>

<style>
	.find {
		position: relative;
		flex: 1;
		min-width: 0;
	}

	input {
		width: 100%;
		height: 44px;
		padding-block: 0;
		padding-inline: 14px 42px;
		border: var(--bw) solid var(--line);
		border-radius: var(--r1);
		background: var(--paper);
		/* 16px, or a phone zooms in on the box when it is tapped. */
		font-size: 16px;
		font-weight: 600;
	}

	input::placeholder {
		color: var(--ink-2);
		font-weight: 400;
		opacity: 1;
	}

	.open input {
		border-color: var(--ink);
	}

	.toggle {
		position: absolute;
		top: 0;
		inset-inline-end: 0;
		display: grid;
		place-items: center;
		width: 42px;
		height: 44px;
		padding: 0;
		border: 0;
		background: none;
		color: var(--ink-2);
	}

	svg {
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.open svg {
		transform: rotate(180deg);
	}

	.menu {
		position: absolute;
		top: calc(100% + 6px);
		inset-inline: 0;
		z-index: 4;
		overflow: hidden;
		border: var(--bw) solid var(--ink);
		border-radius: var(--r1);
		background: var(--card);
		box-shadow: 0 10px 24px rgb(35 33 28 / 0.14);
	}

	ul {
		/* Six rows and half of the next, to show that there is more to scroll to. */
		max-height: 241px;
		overflow-y: auto;
		overscroll-behavior: contain;
		padding: 4px;
		scrollbar-width: thin;
		scrollbar-color: var(--line) transparent;
	}

	li {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		min-height: 36px;
		padding: 6px 10px;
		border-radius: 8px;
		font-weight: 600;
		line-height: calc(1.25 * var(--leading));
		cursor: pointer;
	}

	.note {
		flex: none;
		font-family: var(--mono);
		font-size: 11px;
		font-weight: 400;
		letter-spacing: calc(0.06em * var(--tracking));
		text-transform: uppercase;
		color: var(--ink-2);
	}

	li[aria-selected='true'] {
		background: var(--primary);
		color: var(--on-primary);
	}

	li[aria-selected='true'] .note {
		color: var(--on-primary-2);
	}

	li.none {
		font-weight: 400;
		cursor: default;
	}

	/* A finger needs a taller row than a mouse does. */
	@media (pointer: coarse) {
		ul {
			max-height: 247px;
		}

		li {
			min-height: 44px;
		}
	}
</style>
