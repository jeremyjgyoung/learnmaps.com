<script lang="ts">
	// The name and picture someone goes by on the leaderboards. The account page and the
	// "Join the leaderboard?" question both ask with this.
	import Character from '#lib/components/Character.svelte';
	import Face from '#lib/components/Face.svelte';
	import LockedAnimals from '#lib/components/LockedAnimals.svelte';
	import type { Picture } from '#lib/account.ts';
	import { CHARACTER, CHARACTERS, isOpen } from '#lib/data/characters.ts';
	import { m } from '#lib/i18n/index.ts';
	import { NAME_MAX, NAME_MIN, nameFault } from '#lib/names.ts';
	import { unlocks } from '#lib/state/unlocks.svelte.ts';

	let {
		name = $bindable(),
		picture = $bindable(),
		character = $bindable(),
		image,
		worn,
		all = true
	}: {
		name: string;
		picture: Picture;
		character: string;
		/** Their Google photo, when they have one. */
		image: string | null;
		/** The character they wear already: theirs whether or not it is unlocked. */
		worn: string;
		/** Show the locked characters too, each with what unlocks it. */
		all?: boolean;
	} = $props();

	const open = (id: string) => id === worn || isOpen(CHARACTER[id], (c) => unlocks.has(c));
	const mine = $derived(CHARACTERS.filter((c) => open(c.id)));
	const locked = $derived(CHARACTERS.filter((c) => !open(c.id)));
	// What is wrong with the name, said in the language of the page.
	const problem = $derived.by(() => {
		const fault = name.trim() ? nameFault(name) : null;
		if (!fault) return null;
		const say = m.account.profile.name;
		if (fault === 'short') return say.short(NAME_MIN);
		return fault === 'long' ? say.long(NAME_MAX) : say[fault];
	});
	const chosen = $derived(CHARACTER[character]);
</script>

<div class="stack-s">
	<label class="kicker" for="profile-name">{m.account.profile.nameLabel}</label>
	<input
		id="profile-name"
		class="field"
		type="text"
		bind:value={name}
		maxlength={NAME_MAX}
		autocomplete="nickname"
		aria-describedby="profile-name-note"
		aria-invalid={problem ? 'true' : undefined}
	/>
	<p id="profile-name-note" class="fine" class:bad={problem} class:muted={!problem}>
		{problem ?? m.account.profile.nameNote}
	</p>
</div>

<fieldset class="stack-s">
	<legend class="kicker">{m.account.profile.picture}</legend>
	<div class="grid-2">
		<label class="pick" class:on={picture === 'character'}>
			<input type="radio" bind:group={picture} value="character" />
			<Character id={character} size={48} />
			<span>
				<strong>{m.account.profile.animal}</strong>
				<span class="muted fine">{chosen?.name}</span>
			</span>
		</label>
		{#if image}
			<label class="pick" class:on={picture === 'photo'}>
				<input type="radio" bind:group={picture} value="photo" />
				<Face picture="photo" {character} {image} size={48} />
				<span>
					<strong>{m.account.profile.photo}</strong>
					<span class="muted fine">{m.account.profile.fromGoogle}</span>
				</span>
			</label>
		{/if}
	</div>
</fieldset>

{#if picture === 'character'}
	<fieldset class="stack-s">
		<legend class="kicker">{m.account.animals.yours(mine.length, CHARACTERS.length)}</legend>
		<div class="faces">
			{#each mine as c (c.id)}
				<label
					class="face"
					class:on={character === c.id}
					title={m.account.animals.titled(c.name, c.homeName)}
				>
					<input type="radio" bind:group={character} value={c.id} />
					<Character id={c.id} size={48} label={m.account.animals.from(c.name, c.homeName)} />
				</label>
			{/each}
		</div>
		{#if chosen}
			<!-- Where the one picked lives: read out when another is picked. -->
			<p class="about" aria-live="polite">
				<strong>{m.account.animals.heading(chosen.name, chosen.homeName)}</strong>
				{chosen.about}
			</p>
		{/if}
		{#if all && locked.length}
			<p class="kicker">{m.account.animals.locked(locked.length)}</p>
			<LockedAnimals {locked} />
			<p class="muted fine">{m.account.profile.learntMeans}</p>
		{/if}
	</fieldset>
{/if}

<style>
	fieldset {
		margin: 0;
		padding: 0;
		border: 0;
		min-width: 0;
	}

	legend {
		padding: 0 0 10px;
	}

	.field {
		min-height: 48px;
		padding: 10px 14px;
		border: var(--bw) solid var(--line);
		border-radius: var(--r1);
		background: var(--paper);
		font-weight: 700;
		font-size: 17px;
	}

	.bad {
		color: var(--bad);
		font-weight: 700;
	}

	.pick {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 10px;
		border: var(--bw) solid var(--line);
		border-radius: var(--r2);
		background: var(--paper);
		cursor: pointer;
	}

	.pick span {
		display: flex;
		flex-direction: column;
		min-width: 0;
	}

	.pick.on,
	.face.on {
		border-color: var(--primary);
		box-shadow: inset 0 0 0 1.5px var(--primary);
	}

	/* The radio is there for the keyboard and for screen readers; the card is what shows. */
	input[type='radio'] {
		position: absolute;
		opacity: 0;
		pointer-events: none;
	}

	.pick:has(:focus-visible),
	.face:has(:focus-visible) {
		outline: 2.5px solid var(--primary);
		outline-offset: 2px;
	}

	.faces {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(64px, 1fr));
		gap: 8px;
	}

	.face {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 4px;
		padding: 7px 4px;
		border: var(--bw) solid var(--line);
		border-radius: var(--r1);
		background: var(--paper);
		cursor: pointer;
		text-decoration: none;
		text-align: center;
	}

	.about {
		padding: 10px 12px;
		border-inline-start: 3px solid var(--primary);
		border-start-end-radius: var(--r1);
		border-end-end-radius: var(--r1);
		background: var(--paper);
		color: var(--ink-2);
		font-size: 14px;
		line-height: calc(1.4 * var(--leading));
	}

	.about strong {
		color: var(--ink);
	}
</style>
