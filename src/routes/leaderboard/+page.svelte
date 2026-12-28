<script lang="ts">
	// The leaderboards: today's daily challenge, the longest live streaks, and each game's
	// best ranked rounds this week or of all time. Only people who said yes are listed.
	import { resolve } from '$app/paths';
	import Face from '#lib/components/Face.svelte';
	import ShareButton from '#lib/components/ShareButton.svelte';
	import type { BoardAnswer, BoardKind, BoardRow, BoardSpan } from '#lib/account.ts';
	import { dayNumber } from '#lib/daily.ts';
	import { clock, RANKED_GAMES } from '#lib/games/ranked.ts';
	import { GAMES } from '#lib/games/registry.ts';
	import { account } from '#lib/state/account.svelte.ts';
	import { daily } from '#lib/state/daily.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';

	$effect(() => {
		setMap({ view: 'world', colour: 'progress' });
	});

	const TABS: { id: BoardKind; name: string }[] = [
		{ id: 'today', name: 'Today' },
		{ id: 'streaks', name: 'Streaks' },
		{ id: 'game', name: 'Games' }
	];
	// The games with a ranked round, in the order the Play page lists them.
	const RANKED = GAMES.filter((g) => RANKED_GAMES.some((r) => r.id === g.id));

	let tab = $state<BoardKind>('today');
	let game = $state<string>(RANKED[0].id);
	let span = $state<BoardSpan>('week');

	let board = $state<BoardAnswer | null>(null);
	let failed = $state(false);

	const today = $derived(daily.ready ? daily.today : null);
	const todaysGame = $derived(daily.ready ? daily.game : null);
	const playing = $derived(GAMES.find((g) => g.id === game)!);
	// Which board to ask for, as the address's query. Null until the day is known.
	const query = $derived.by(() => {
		if (tab === 'streaks') return 'board=streaks';
		if (tab === 'game') return `board=game&game=${game}&span=${span}`;
		return today ? `board=today&day=${today}` : null;
	});
	const signedIn = $derived(account.signedIn);
	const mine = $derived(account.user?.id ?? null);
	// The asker's own line is added under the list when it is not already in it.
	const below = $derived(
		board?.me && !board.rows.some((r) => r.id === board?.me?.id) ? board.me : null
	);

	$effect(() => {
		if (!account.exist || !query || account.status === 'unknown') return;
		// A signed-in browser also asks for its own line, which no network keeps.
		const address = `/api/boards?${query}${signedIn ? '&me=1' : ''}`;
		let stale = false;
		board = null;
		failed = false;
		fetch(address, { headers: { accept: 'application/json' } })
			.then(async (response) => {
				if (!response.ok) throw new Error(`boards answered ${response.status}`);
				const answer = (await response.json()) as BoardAnswer;
				if (!stale) board = answer;
			})
			.catch(() => {
				if (!stale) failed = true;
			});
		return () => {
			stale = true;
		};
	});

	const score = (row: BoardRow) =>
		row.streak !== undefined
			? `${row.streak} ${row.streak === 1 ? 'day' : 'days'}`
			: `${row.right}/${row.total}`;
</script>

<svelte:head><title>Leaderboard — Learn Maps</title></svelte:head>

{#snippet line(row: BoardRow)}
	<li class="line" class:me={row.id === mine}>
		<span class="rank kicker">{row.rank}</span>
		<Face picture={row.picture} character={row.character} image={row.image} size={32} />
		<span class="who">{row.name}{row.id === mine ? ' (you)' : ''}</span>
		<strong>{score(row)}</strong>
		{#if row.seconds !== undefined}<span class="time">{clock(row.seconds)}</span>{/if}
	</li>
{/snippet}

<div class="stack">
	<div class="stack-s">
		<div class="top">
			<p class="kicker">Play · leaderboard</p>
			<ShareButton path="/leaderboard" title="Learn Maps leaderboard" label="Share" icon />
		</div>
		<h1>Leaderboard</h1>
	</div>

	{#if !account.exist}
		<p class="muted">
			Leaderboards are not switched on for this site yet. Your own scores and streak are kept in
			this browser.
		</p>
		<a class="btn" href={resolve('/play')}>Pick a game</a>
	{:else}
		<div class="tabs" role="group" aria-label="Which board">
			{#each TABS as t (t.id)}
				<button class="btn small" aria-pressed={tab === t.id} onclick={() => (tab = t.id)}>
					{t.name}
				</button>
			{/each}
		</div>

		{#if tab === 'today' && todaysGame && today}
			<div class="stack-s">
				<p>
					<strong>Day {dayNumber(today)} · {todaysGame.name}.</strong>
					<span class="muted">The same round for everyone. Your first go counts.</span>
				</p>
				{#if !daily.done}
					<a class="btn primary" href="{resolve(todaysGame.path)}?daily">Play today’s game</a>
				{/if}
			</div>
		{:else if tab === 'streaks'}
			<p class="muted">Days in a row of the daily challenge, for streaks still going.</p>
		{:else if tab === 'game'}
			<div class="stack-s">
				<div class="pickgame">
					<label class="kicker" for="board-game">Game</label>
					<select id="board-game" class="select" bind:value={game}>
						{#each RANKED as g (g.id)}<option value={g.id}>{g.name}</option>{/each}
					</select>
				</div>
				<div class="tabs" role="group" aria-label="Which scores">
					<button class="btn small" aria-pressed={span === 'week'} onclick={() => (span = 'week')}>
						This week
					</button>
					<button class="btn small" aria-pressed={span === 'all'} onclick={() => (span = 'all')}>
						All time
					</button>
				</div>
				<a class="btn" href="{resolve(playing.path)}?ranked">Play a ranked round</a>
			</div>
		{/if}

		<div class="stack-s" aria-live="polite">
			{#if failed}
				<p class="muted">The board could not be loaded. Check your connection and try again.</p>
			{:else if !board}
				<p class="kicker">Loading…</p>
			{:else if !board.rows.length}
				<p class="muted">Nobody is on this board yet. Be the first.</p>
			{:else}
				<ol class="lines">
					{#each board.rows as row (row.id)}{@render line(row)}{/each}
				</ol>
				{#if below}
					<ol class="lines">{@render line(below)}</ol>
				{/if}
				<p class="muted fine">
					{board.players === 1 ? '1 player' : `${board.players} players`} on this board.
				</p>
			{/if}
		</div>

		{#if account.status === 'signed-out'}
			<p class="note">
				<a href={resolve('/account')}>Sign in</a> to save your progress and put your scores here.
			</p>
		{:else if signedIn && account.profile && !account.profile.onBoard}
			<p class="note">
				You are not on the leaderboard, so nobody sees your scores.
				<a href={resolve('/account')}>Join it</a>.
			</p>
		{/if}

		<p class="muted fine">
			Ranked by answers right first time, then by time. Scores are sent by each player’s own
			browser.
		</p>
	{/if}
</div>

<style>
	.tabs {
		display: flex;
		gap: 6px;
	}

	.tabs .btn {
		flex: 1;
	}

	.pickgame {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.select {
		flex: 1;
		min-width: 0;
		min-height: 44px;
		padding: 0 12px;
		border: var(--bw) solid var(--line);
		border-radius: var(--r1);
		background: var(--paper);
		font-weight: 700;
	}

	.lines {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.line {
		display: grid;
		grid-template-columns: 28px 32px minmax(0, 1fr) auto;
		align-items: center;
		gap: 10px;
		padding: 6px 12px 6px 8px;
		border: var(--bw) solid var(--line);
		border-radius: var(--r1);
		background: var(--paper);
	}

	.line:has(.time) {
		grid-template-columns: 28px 32px minmax(0, 1fr) auto 44px;
	}

	.line.me {
		border-color: var(--primary);
		background: var(--lo);
	}

	.rank {
		text-align: right;
	}

	.who {
		overflow: hidden;
		font-weight: 700;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.time {
		font-family: var(--mono);
		font-size: 13px;
		color: var(--ink-2);
		text-align: right;
	}

	.note {
		padding: 12px 14px;
		border: var(--bw) dashed var(--line);
		border-radius: var(--r2);
	}

	.note a {
		color: var(--primary);
		font-weight: 700;
	}
</style>
