<script lang="ts">
	// The account, in the header: "Sign in" for a browser nobody is signed in on, and the
	// player's face with a short menu once they are. A site built without accounts shows
	// nothing here.
	import { afterNavigate } from '$app/navigation';
	import { resolve } from '#lib/i18n/paths.ts';
	import Face from '#lib/components/Face.svelte';
	import { m } from '#lib/i18n/index.ts';
	import { account } from '#lib/state/account.svelte.ts';

	let menu = $state<HTMLDetailsElement>();

	// A menu left open would sit over the next page.
	afterNavigate(() => {
		if (menu) menu.open = false;
	});

	// A click anywhere else closes it, and so does Escape.
	function away(event: MouseEvent) {
		if (menu?.open && !menu.contains(event.target as Node | null)) menu.open = false;
	}

	function escape(event: KeyboardEvent) {
		if (event.key !== 'Escape' || !menu?.open) return;
		menu.open = false;
		menu.querySelector('summary')?.focus();
	}
</script>

<svelte:document onclick={away} onkeydown={escape} />

{#if account.exist}
	{#if account.signedIn && account.user && account.profile}
		<details class="menu" bind:this={menu}>
			<summary class="btn small" aria-label={m.account.button.label(account.profile.name)}>
				<Face
					picture={account.profile.picture}
					character={account.profile.character}
					image={account.user.image}
					size={32}
				/>
				<span class="name">{account.profile.name}</span>
			</summary>
			<div class="sheet">
				<a href={resolve('/leaderboard')}>{m.account.common.leaderboard}</a>
				<a href={resolve('/account')}>{m.account.common.profile}</a>
				<button onclick={() => account.signOut()}>{m.account.common.signOut}</button>
			</div>
		</details>
	{:else if account.status !== 'unknown'}
		<a class="btn small" href={resolve('/account')}>{m.account.common.signIn}</a>
	{/if}
{/if}

<style>
	.menu {
		position: relative;
	}

	summary {
		list-style: none;
		padding-block: 4px;
		padding-inline: 5px 12px;
		cursor: pointer;
	}

	summary::-webkit-details-marker {
		display: none;
	}

	.name {
		max-width: 12ch;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.sheet {
		position: absolute;
		top: calc(100% + 6px);
		inset-inline-end: 0;
		z-index: 5;
		display: flex;
		flex-direction: column;
		min-width: 190px;
		padding: 6px;
		border: var(--bw) solid var(--line);
		border-radius: var(--r2);
		background: var(--card);
		box-shadow: 0 8px 24px rgb(35 33 28 / 12%);
	}

	.sheet a,
	.sheet button {
		display: flex;
		align-items: center;
		min-height: 44px;
		padding: 0 12px;
		border: 0;
		border-radius: var(--r1);
		background: none;
		font-weight: 700;
		text-align: start;
		text-decoration: none;
	}

	.sheet a:hover,
	.sheet button:hover {
		background: var(--paper);
	}

	@media (max-width: 520px) {
		.name {
			display: none;
		}

		summary {
			padding-inline-end: 5px;
		}
	}
</style>
