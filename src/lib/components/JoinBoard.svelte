<script lang="ts">
	// Asked once, after someone first signs in: do they want to be on the leaderboards,
	// and under what name and picture? Either answer is kept; the account page changes it.
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import ProfileFields from '#lib/components/ProfileFields.svelte';
	import { nameProblem } from '#lib/names.ts';
	import { account } from '#lib/state/account.svelte.ts';

	let dialog = $state<HTMLDialogElement>();
	let name = $state(account.profile?.name ?? '');
	let picture = $state(account.profile?.picture ?? 'character');
	let character = $state(account.profile?.character ?? 'hedgehog');
	const worn = account.profile?.character ?? 'hedgehog';
	let busy = $state(false);
	let said = $state('');

	onMount(() => dialog?.showModal());

	async function answer(onBoard: boolean) {
		busy = true;
		said = '';
		// "Not now" must always work, even with a name that will not do.
		const kept = !onBoard && nameProblem(name) ? (account.profile?.name ?? 'Explorer') : name;
		const outcome = await account.saveProfile({ name: kept, picture, character, onBoard });
		busy = false;
		if (outcome.ok) dialog?.close();
		else said = outcome.message;
	}
</script>

<!-- Escape answers "Not now": the question is not asked again. -->
<dialog
	bind:this={dialog}
	aria-labelledby="join-title"
	oncancel={(event) => {
		event.preventDefault();
		void answer(false);
	}}
>
	<div class="stack">
		<div class="stack-s">
			<p class="kicker">Signed in · your progress is saved</p>
			<h1 id="join-title">Join the leaderboard?</h1>
			<p class="muted">
				Your daily challenge scores, your streak and your best ranked rounds would be listed under
				this name and picture. Nothing else about you is shown.
			</p>
		</div>

		<ProfileFields
			bind:name
			bind:picture
			bind:character
			image={account.user?.image ?? null}
			{worn}
			all={false}
		/>

		<div class="stack-s">
			<button
				class="btn primary"
				disabled={busy || nameProblem(name) !== null}
				onclick={() => answer(true)}
			>
				Join the leaderboard
			</button>
			<button class="btn" disabled={busy} onclick={() => answer(false)}>Not now</button>
			<p class="fine bad" role="alert">{said}</p>
			<p class="muted fine">
				You can change this at any time under <a href={resolve('/account')}>Your profile</a>.
			</p>
		</div>
	</div>
</dialog>

<style>
	dialog {
		width: min(440px, calc(100vw - 24px));
		max-height: calc(100dvh - 24px);
		padding: clamp(18px, 4vw, 28px);
		border: var(--bw) solid var(--line);
		border-radius: var(--r3);
		background: var(--card);
		color: var(--ink);
		overflow-y: auto;
	}

	dialog::backdrop {
		background: rgb(35 33 28 / 45%);
	}

	.bad {
		color: var(--bad);
		font-weight: 700;
	}

	.bad:empty {
		display: none;
	}
</style>
