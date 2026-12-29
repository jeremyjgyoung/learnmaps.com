<script lang="ts">
	// The leaderboards: today's daily challenge, the longest live streaks, and each game's
	// best ranked rounds this week or of all time. Only people who said yes are listed.
	import { resolve } from '#lib/i18n/paths.ts';
	import Face from '#lib/components/Face.svelte';
	import ShareButton from '#lib/components/ShareButton.svelte';
	import type { BoardAnswer, BoardKind, BoardRow, BoardSpan } from '#lib/account.ts';
	import { dayNumber } from '#lib/daily.ts';
	import { clock, RANKED_GAMES } from '#lib/games/ranked.ts';
	import { GAMES } from '#lib/games/registry.ts';
	import { m } from '#lib/i18n/index.ts';
	import { boardHeard, rowHeard, type BoardShown } from '#lib/spoken.ts';
	import { account } from '#lib/state/account.svelte.ts';
	import { daily } from '#lib/state/daily.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';

	$effect(() => {
		setMap({ view: 'world', colour: 'progress' });
	});

	// The three boards. Their names are in the dictionary: m.account.leaderboard.tabs.
	const TABS: readonly BoardKind[] = ['today', 'streaks', 'game'];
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
			? m.account.leaderboard.days(row.streak)
			: m.account.leaderboard.score(row.right ?? 0, row.total ?? 0);

	// What a screen reader is told when a board has come: which board, and how many are on
	// it. The lines themselves are there to read, and are not read out at each change.
	const status = $derived.by(() => {
		if (failed) return m.account.leaderboard.failed;
		if (!board) return '';
		if (!board.rows.length) return m.account.leaderboard.empty;
		const shown: BoardShown =
			tab === 'game' ? { kind: 'game', game: playing.name, span } : { kind: tab };
		return boardHeard(shown, board.players);
	});
</script>

<svelte:head><title>{m.shell.title(m.account.leaderboard.title)}</title></svelte:head>

{#snippet line(row: BoardRow)}
	<!-- A line is figures in columns. A screen reader hears it as one sentence, which says
	     what each figure is. -->
	<li class={['line', { me: row.id === mine }]}>
		<span class="visually-hidden">{rowHeard({ ...row, mine: row.id === mine })}</span>
		<span class="rank kicker" aria-hidden="true">{m.account.leaderboard.rank(row.rank)}</span>
		<Face picture={row.picture} character={row.character} image={row.image} size={32} />
		<span class="who" aria-hidden="true">
			{row.id === mine ? m.account.leaderboard.you(row.name) : row.name}
		</span>
		<strong aria-hidden="true">{score(row)}</strong>
		{#if row.seconds !== undefined}
			<span class="time" aria-hidden="true">{clock(row.seconds)}</span>
		{/if}
	</li>
{/snippet}

<div class="stack">
	<div class="stack-s">
		<div class="top">
			<p class="kicker">{m.account.leaderboard.kicker}</p>
			<ShareButton
				path="/leaderboard"
				title={m.account.leaderboard.shareTitle}
				label={m.account.leaderboard.share}
				icon
			/>
		</div>
		<h1>{m.account.leaderboard.title}</h1>
	</div>

	{#if !account.exist}
		<p class="muted">{m.account.leaderboard.off}</p>
		<a class="btn" href={resolve('/play')}>{m.account.leaderboard.chooseGame}</a>
	{:else}
		<div class="tabs" role="group" aria-label={m.account.leaderboard.whichBoard}>
			{#each TABS as id (id)}
				<button class="btn small" aria-pressed={tab === id} onclick={() => (tab = id)}>
					{m.account.leaderboard.tabs[id]}
				</button>
			{/each}
		</div>

		{#if tab === 'today' && todaysGame && today}
			<div class="stack-s">
				<p>
					<strong>{m.account.leaderboard.dayGame(dayNumber(today), todaysGame.name)}</strong>
					<span class="muted">{m.account.leaderboard.sameRound}</span>
				</p>
				{#if !daily.done}
					<a class="btn primary" href="{resolve(todaysGame.path)}?daily">
						{m.account.leaderboard.playToday}
					</a>
				{/if}
			</div>
		{:else if tab === 'streaks'}
			<p class="muted">{m.account.leaderboard.streaksNote}</p>
		{:else if tab === 'game'}
			<div class="stack-s">
				<div class="pickgame">
					<label class="kicker" for="board-game">{m.account.leaderboard.game}</label>
					<select id="board-game" class="select" bind:value={game}>
						{#each RANKED as g (g.id)}<option value={g.id}>{g.name}</option>{/each}
					</select>
				</div>
				<div class="tabs" role="group" aria-label={m.account.leaderboard.whichScores}>
					<button class="btn small" aria-pressed={span === 'week'} onclick={() => (span = 'week')}>
						{m.account.leaderboard.thisWeek}
					</button>
					<button class="btn small" aria-pressed={span === 'all'} onclick={() => (span = 'all')}>
						{m.account.leaderboard.allTime}
					</button>
				</div>
				<a class="btn" href="{resolve(playing.path)}?ranked">{m.account.leaderboard.playRound}</a>
			</div>
		{/if}

		<p class="visually-hidden" role="status">{status}</p>
		<div class="stack-s">
			{#if failed}
				<p class="muted">{m.account.leaderboard.failed}</p>
			{:else if !board}
				<p class="kicker">{m.account.leaderboard.loading}</p>
			{:else if !board.rows.length}
				<p class="muted">{m.account.leaderboard.empty}</p>
			{:else}
				<ol class="lines">
					{#each board.rows as row (row.id)}{@render line(row)}{/each}
				</ol>
				{#if below}
					<ol class="lines">{@render line(below)}</ol>
				{/if}
				<p class="muted fine">{m.account.leaderboard.players(board.players)}</p>
			{/if}
		</div>

		{#if account.status === 'signed-out'}
			<p class="note">
				{m.account.leaderboard.signInNote.before}<a href={resolve('/account')}>
					{m.account.leaderboard.signInNote.link}
				</a>{m.account.leaderboard.signInNote.after}
			</p>
		{:else if signedIn && account.profile && !account.profile.onBoard}
			<p class="note">
				{m.account.leaderboard.notOn}
				<a href={resolve('/account')}>{m.account.leaderboard.joinIt}</a>
			</p>
		{/if}

		<p class="muted fine">{m.account.leaderboard.rules}</p>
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
		padding-block: 6px;
		padding-inline: 8px 12px;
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
		text-align: end;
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
		text-align: end;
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
