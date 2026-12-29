<script lang="ts">
	// The account: "Save your progress" for someone signed out, and for someone signed in
	// their profile, whether they are on the leaderboards, and the ways out.
	import { page } from '$app/state';
	import { resolve } from '#lib/i18n/paths.ts';
	import Character from '#lib/components/Character.svelte';
	import LockedAnimals from '#lib/components/LockedAnimals.svelte';
	import ProfileFields from '#lib/components/ProfileFields.svelte';
	import type { Picture } from '#lib/account.ts';
	import { CHARACTERS, isOpen } from '#lib/data/characters.ts';
	import { lang, m } from '#lib/i18n/index.ts';
	import { nameProblem } from '#lib/names.ts';
	import { account } from '#lib/state/account.svelte.ts';
	import { daily } from '#lib/state/daily.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { progress } from '#lib/state/progress.svelte.ts';
	import { unlocks } from '#lib/state/unlocks.svelte.ts';

	$effect(() => {
		setMap({ view: 'world', colour: 'progress' });
	});

	let busy = $state(false);
	let said = $state('');
	let saved = $state(false);
	let deleting = $state(false);

	// The form starts as the profile is, and again whenever the profile changes.
	let name = $state('');
	let picture = $state<Picture>('character');
	let character = $state('hedgehog');
	let onBoard = $state(false);
	$effect(() => {
		const p = account.profile;
		if (!p) return;
		({ name, picture, character, onBoard } = p);
	});

	const profile = $derived(account.profile);
	const changed = $derived(
		profile !== null &&
			(name !== profile.name ||
				picture !== profile.picture ||
				character !== profile.character ||
				onBoard !== profile.onBoard)
	);
	// Google sends a failed trip back here with the reason in the address.
	const failed = $derived(page.url.searchParams.has('error'));
	const places = $derived(Object.values(progress.countries).filter((e) => e.seen).length);
	const cards = $derived(Object.keys(progress.cards).length);
	// The animals this browser has: shown to someone who is not signed in.
	const mine = $derived(CHARACTERS.filter((c) => isOpen(c, (id) => unlocks.has(id))));
	const locked = $derived(CHARACTERS.filter((c) => !isOpen(c, (id) => unlocks.has(id))));

	// When this browser last synced. The sync code is loaded only once someone is signed in.
	// A time of day, as the language of the page writes it.
	const timeOf = (at: number) =>
		new Date(at).toLocaleTimeString(lang().tag, { hour: 'numeric', minute: '2-digit' });
	let syncedAt = $state<number | null>(null);
	let syncing = $state<'idle' | 'syncing' | 'ok' | 'error'>('idle');
	$effect(() => {
		if (!account.signedIn) return;
		let stop = () => {};
		void import('#lib/state/sync.svelte.ts').then(({ sync }) => {
			stop = $effect.root(() => {
				$effect(() => {
					syncedAt = sync.lastSyncedAt;
					syncing = sync.health;
				});
			});
		});
		return () => stop();
	});

	async function signIn() {
		busy = true;
		said = '';
		const outcome = await account.signIn('/account');
		// On success the page is on its way to Google.
		if (!outcome.ok) {
			busy = false;
			said = outcome.message;
		}
	}

	async function save() {
		busy = true;
		said = '';
		saved = false;
		// A character just unlocked has to reach the account before it can be worn.
		const { sync } = await import('#lib/state/sync.svelte.ts');
		await sync.now();
		const outcome = await account.saveProfile({ name, picture, character, onBoard });
		busy = false;
		if (outcome.ok) saved = true;
		else said = outcome.message;
	}

	async function remove() {
		busy = true;
		said = '';
		const { sync } = await import('#lib/state/sync.svelte.ts');
		const outcome = await account.remove();
		busy = false;
		deleting = false;
		if (outcome.ok) sync.forget();
		else said = outcome.message;
	}
</script>

<svelte:head>
	<title>{m.shell.title(m.account.common.profile)}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

{#snippet animals()}
	<div class="stack-s">
		<h2>{m.account.animals.yours(mine.length, CHARACTERS.length)}</h2>
		<ul class="row">
			{#each mine as c (c.id)}
				<li title={m.account.animals.titled(c.name, c.homeName)}>
					<Character id={c.id} size={48} label={m.account.animals.from(c.name, c.homeName)} />
				</li>
			{/each}
		</ul>
		{#if locked.length}
			<p class="kicker">{m.account.animals.locked(locked.length)}</p>
			<LockedAnimals {locked} />
		{/if}
	</div>
{/snippet}

{#if !account.exist || account.status === 'off' || account.status === 'no-sign-in'}
	<div class="stack">
		<div class="stack-s">
			<p class="kicker">{m.account.page.kicker}</p>
			<h1>{m.account.page.offTitle}</h1>
			<p class="muted">{m.account.page.offText}</p>
			<a class="btn" href={resolve('/')}>{m.account.page.backToMap}</a>
		</div>
		{@render animals()}
	</div>
{:else if account.status === 'unknown'}
	<p class="kicker" role="status">{m.account.page.checking}</p>
{:else if account.status === 'unreachable'}
	<div class="stack-s">
		<p class="kicker">{m.account.page.kicker}</p>
		<h1>{m.account.page.noConnection}</h1>
		<p class="muted">{m.account.page.unreachable}</p>
		<button class="btn primary" onclick={() => account.refresh()}>
			{m.account.page.tryAgain}
		</button>
	</div>
{:else if account.signedIn && account.user && profile}
	<div class="stack">
		<div class="stack-s">
			<p class="kicker">{m.account.page.signedInAs(account.user.email)}</p>
			<h1>{m.account.common.profile}</h1>
			<p class="muted fine" role="status">
				{#if syncing === 'error'}
					{m.account.page.saveFailed}
				{:else if syncedAt}
					{m.account.page.savedAt(timeOf(syncedAt))}
				{:else}
					{m.account.page.saving}
				{/if}
			</p>
		</div>

		<label class={['board', { on: onBoard }]}>
			<input type="checkbox" bind:checked={onBoard} />
			<span>
				<strong>{m.account.page.onBoard}</strong>
				<span class="muted fine">
					{onBoard ? m.account.page.onBoardYes : m.account.page.onBoardNo}
				</span>
			</span>
		</label>

		<ProfileFields
			bind:name
			bind:picture
			bind:character
			image={account.user.image}
			worn={profile.character}
		/>

		<div class="stack-s">
			<button
				class="btn primary"
				disabled={busy || !changed || nameProblem(name) !== null}
				onclick={save}
			>
				{m.account.page.save}
			</button>
			<p class={['fine status', { bad: said }]} role="status">
				{said || (saved && !changed ? m.account.page.saved : '')}
			</p>
			<a class="btn" href={resolve('/leaderboard')}>{m.account.page.seeLeaderboard}</a>
			<button class="btn" disabled={busy} onclick={() => account.signOut()}>
				{m.account.common.signOut}
			</button>
		</div>

		<hr class="rule" />

		<div class="stack-s">
			<h2>{m.account.page.deleteTitle}</h2>
			<p class="muted fine">{m.account.page.deleteText}</p>
			{#if deleting}
				<p><strong>{m.account.page.deleteAsk}</strong></p>
				<div class="row">
					<button class="btn danger" disabled={busy} onclick={remove}>
						{m.account.page.deleteYes}
					</button>
					<button class="btn" disabled={busy} onclick={() => (deleting = false)}>
						{m.account.page.deleteNo}
					</button>
				</div>
			{:else}
				<button class="btn danger" onclick={() => (deleting = true)}>
					{m.account.page.deleteButton}
				</button>
			{/if}
		</div>
	</div>
{:else}
	<div class="stack">
		<div class="stack-s">
			<p class="kicker">{m.account.page.free}</p>
			<h1>{m.account.page.saveTitle}</h1>
			<p class="muted">{m.account.page.saveText}</p>
		</div>

		<dl class="grid-3">
			<div class="tile">
				<dt class="kicker">{m.account.page.places}</dt>
				<dd>{m.account.common.number(places)}</dd>
			</div>
			<div class="tile">
				<dt class="kicker">{m.account.page.inReview}</dt>
				<dd>{m.account.common.number(cards)}</dd>
			</div>
			<div class="tile">
				<dt class="kicker">{m.account.page.streak}</dt>
				<dd>{m.account.common.number(daily.streak)}</dd>
			</div>
		</dl>
		<p class="muted fine">{m.account.page.holds}</p>

		<div class="stack-s">
			{#if failed}
				<p class="fine bad" role="alert">{m.account.page.signInFailed}</p>
			{/if}
			<button class="btn primary" disabled={busy} onclick={signIn}>
				<svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true">
					<path
						fill="currentColor"
						d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62zM9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 0 0 9 18zM3.97 10.72a5.4 5.4 0 0 1 0-3.44V4.95H.96a9 9 0 0 0 0 8.1l3.01-2.33zM9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .96 4.95l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58z"
					/>
				</svg>
				{m.account.page.withGoogle}
			</button>
			<p class="fine bad" role="alert">{said}</p>
			<a class="btn" href={resolve('/')}>{m.account.common.notNow}</a>
		</div>

		<p class="muted fine">
			{m.account.page.keeps}
			<a href={resolve('/privacy')}>{m.account.page.whatIsKept}</a>
			<span aria-hidden="true">·</span>
			<a href={resolve('/terms')}>{m.account.page.terms}</a>
		</p>

		<hr class="rule" />

		{@render animals()}
	</div>
{/if}

<style>
	.grid-3 {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 10px;
	}

	.board {
		display: flex;
		align-items: center;
		gap: 12px;
		padding: 14px 16px;
		border: var(--bw) solid var(--line);
		border-radius: var(--r2);
		background: var(--paper);
		cursor: pointer;
	}

	.board.on {
		border-color: var(--good);
	}

	.board input {
		width: 22px;
		height: 22px;
		flex: none;
		accent-color: var(--good);
	}

	.board span {
		display: flex;
		flex-direction: column;
	}

	.bad {
		color: var(--bad);
		font-weight: 700;
	}

	.bad:empty,
	.status:empty {
		display: none;
	}

	.status {
		text-align: center;
		color: var(--good);
		font-weight: 700;
	}
</style>
