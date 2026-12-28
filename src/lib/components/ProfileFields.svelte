<script lang="ts">
	// The name and picture someone goes by on the leaderboards. The account page and the
	// "Join the leaderboard?" question both ask with this.
	import { resolve } from '$app/paths';
	import Character from '#lib/components/Character.svelte';
	import Face from '#lib/components/Face.svelte';
	import type { Picture } from '#lib/account.ts';
	import { CHARACTER, CHARACTERS, isOpen } from '#lib/data/characters.ts';
	import { NAME_MAX, nameProblem } from '#lib/names.ts';
	import { progress } from '#lib/state/progress.svelte.ts';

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
		/** The character they wear already: theirs whatever else is unlocked. */
		worn: string;
		/** Show the locked characters too, each with the place that unlocks it. */
		all?: boolean;
	} = $props();

	const open = (id: string) =>
		id === worn || isOpen(CHARACTER[id], (place) => progress.mastery(place) === 1);
	const mine = $derived(CHARACTERS.filter((c) => open(c.id)));
	const locked = $derived(CHARACTERS.filter((c) => !open(c.id)));
	const problem = $derived(name.trim() ? nameProblem(name) : null);
	const chosen = $derived(CHARACTER[character]);
</script>

<div class="stack-s">
	<label class="kicker" for="profile-name">Name on the leaderboard</label>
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
		{problem ?? 'A first name or a nickname. Others see it.'}
	</p>
</div>

<fieldset class="stack-s">
	<legend class="kicker">Picture</legend>
	<div class="grid-2">
		<label class="pick" class:on={picture === 'character'}>
			<input type="radio" bind:group={picture} value="character" />
			<Character id={character} size={48} />
			<span><strong>Character</strong><span class="muted fine">{chosen?.name}</span></span>
		</label>
		{#if image}
			<label class="pick" class:on={picture === 'photo'}>
				<input type="radio" bind:group={picture} value="photo" />
				<Face picture="photo" {character} {image} size={48} />
				<span><strong>Photo</strong><span class="muted fine">From Google</span></span>
			</label>
		{/if}
	</div>
</fieldset>

{#if picture === 'character'}
	<fieldset class="stack-s">
		<legend class="kicker">Your characters · {mine.length} of {CHARACTERS.length}</legend>
		<div class="faces">
			{#each mine as c (c.id)}
				<label class="face" class:on={character === c.id} title="{c.name}, {c.homeName}">
					<input type="radio" bind:group={character} value={c.id} />
					<Character id={c.id} size={48} label="{c.name}, from {c.homeName}" />
				</label>
			{/each}
		</div>
		{#if chosen}
			<!-- Where the one picked lives: read out when another is picked. -->
			<p class="about" aria-live="polite">
				<strong>{chosen.name} · {chosen.homeName}.</strong>
				{chosen.about}
			</p>
		{/if}
		{#if all && locked.length}
			<p class="kicker">Rare · learn their home to unlock</p>
			<ul class="faces">
				{#each locked as c (c.id)}
					<li>
						<a
							class="face locked"
							href="{resolve('/')}?at={c.home}"
							title="{c.name}: learn {c.homeName}. {c.about}"
						>
							<Character id={c.id} size={48} locked label="{c.name}, locked" />
							<span class="fine muted">{c.homeName}</span>
						</a>
					</li>
				{/each}
			</ul>
			<p class="muted fine">
				A place counts as learned once you have answered it right at least as often as wrong.
			</p>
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
		border-left: 3px solid var(--primary);
		border-radius: 0 var(--r1) var(--r1) 0;
		background: var(--paper);
		color: var(--ink-2);
		font-size: 14px;
		line-height: 1.4;
	}

	.about strong {
		color: var(--ink);
	}

	.face.locked {
		border-style: dashed;
		background: none;
	}

	.face.locked span {
		font-size: 11px;
		line-height: 1.2;
	}

	.face.locked:hover {
		border-color: var(--ink);
	}
</style>
