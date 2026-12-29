<script lang="ts">
	// The start of every game: its name, what you do, and Start before anything else. The
	// choices come after, as the page's content, already set as they were last time, so
	// playing again is one press.
	import type { Snippet } from 'svelte';
	import { m } from '#lib/i18n/index.ts';
	import { resolve } from '#lib/i18n/paths.ts';
	import { ALL_GAMES, GAME_GROUPS, type GameId } from '#lib/games/registry.ts';
	import { recent, type Setup } from '#lib/state/recent.svelte.ts';

	let {
		game,
		about,
		label,
		summary,
		settings,
		onstart,
		href,
		disabled = false,
		waiting = null,
		children
	}: {
		game: GameId;
		/** A sentence or two on what you do. */
		about: string;
		/** What the Start button says: "Start — 10 questions". */
		label: string;
		/** The choices as they stand, in words: "Europe · countries only · easy". */
		summary: string;
		/** The choices as they stand, to be kept for next time. */
		settings: Setup;
		onstart?: () => void;
		/** Where Start goes, for a game whose round is a page of its own. */
		href?: string;
		disabled?: boolean;
		/** Said in place of Start while the game's data is on its way. */
		waiting?: string | null;
		children: Snippet;
	} = $props();

	const info = $derived(ALL_GAMES.find((g) => g.id === game)!);
	// A game about a land's units is filed under the land.
	const group = $derived(info.land ?? GAME_GROUPS.find((g) => g.id === info.group)!.name);

	function keep() {
		recent.played(game, settings, summary);
	}

	function start() {
		keep();
		onstart?.();
	}
</script>

<div class="stack">
	<div class="stack-s">
		<div class="top">
			<a class="btn small" href={resolve('/play')}>‹ {m.round.setup.games}</a>
			<span class="kicker">{group}</span>
		</div>
		<h1>{info.name}</h1>
		<p class="muted">{about}</p>
	</div>

	<div class="stack-s">
		{#if waiting}
			<p class="kicker" role="status">{waiting}</p>
		{:else if href}
			<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- resolved by the page -->
			<a class="btn primary" {href} onclick={keep}>{label}</a>
		{:else}
			<button class="btn primary" {disabled} onclick={start}>{label}</button>
		{/if}
		<p class="muted fine summary">{summary}</p>
	</div>

	<hr class="rule" />

	<div class="choices">
		<div class="top">
			<h2>{m.round.setup.change}</h2>
			<span class="muted fine">{m.round.setup.kept}</span>
		</div>
		{@render children()}
	</div>
</div>

<style>
	.summary {
		text-align: center;
	}

	.choices {
		display: flex;
		flex-direction: column;
		gap: 20px;
	}
</style>
