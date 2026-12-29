<script lang="ts">
	// Asked once, after someone first signs in: do they want to be on the leaderboards,
	// and under what name and picture? Either answer is kept; the account page changes it.
	import { onMount } from 'svelte';
	import { resolve } from '#lib/i18n/paths.ts';
	import ProfileFields from '#lib/components/ProfileFields.svelte';
	import { m } from '#lib/i18n/index.ts';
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
			<p class="kicker">{m.account.join.kicker}</p>
			<h1 id="join-title">{m.account.join.title}</h1>
			<p class="muted">{m.account.join.text}</p>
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
				{m.account.join.yes}
			</button>
			<button class="btn" disabled={busy} onclick={() => answer(false)}>
				{m.account.common.notNow}
			</button>
			<p class="fine bad" role="alert">{said}</p>
			<p class="muted fine">
				{m.account.join.change.before}<a href={resolve('/account')}>
					{m.account.join.change.link}
				</a>{m.account.join.change.after}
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
