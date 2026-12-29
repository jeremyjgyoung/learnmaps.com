<script lang="ts">
	import { m } from '#lib/i18n/index.ts';
	import { resolve } from '#lib/i18n/paths.ts';
	import TodayCard from '#lib/components/TodayCard.svelte';
	import { gamesOf, LANDS } from '#lib/data/lands/index.ts';
	import { ALL_GAMES, GAME_GROUPS, GAMES } from '#lib/games/registry.ts';
	import { account } from '#lib/state/account.svelte.ts';
	import { daily } from '#lib/state/daily.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { recent } from '#lib/state/recent.svelte.ts';

	$effect(() => {
		setMap({ view: 'world', colour: 'progress' });
	});

	// The game last started from its setup. It opens on that setup, as it was left.
	const again = $derived(ALL_GAMES.find((g) => g.id === recent.game?.id));
</script>

<svelte:head><title>{m.shell.title(m.round.playPage.title)}</title></svelte:head>

<div class="stack">
	<div class="stack-s">
		<div class="top">
			<p class="kicker">{m.round.playPage.games(ALL_GAMES.length)}</p>
			{#if account.exist}
				<a class="btn small" href={resolve('/leaderboard')}>{m.round.playPage.leaderboard}</a>
			{/if}
		</div>
		<h1>{m.round.playPage.heading}</h1>
	</div>

	<!-- The two games most likely wanted, before the list. -->
	{#if daily.ready || again}
		<div class="first">
			<TodayCard strong />
			{#if again && recent.game}
				<!-- A land's game has its land in its address, which the list of pages cannot name. -->
				<a class="card again" href={resolve(again.path as '/play')}>
					<span class="kicker">{m.round.playPage.again}</span>
					<strong>{again.name}</strong>
					<span class="muted">{recent.game.summary}</span>
				</a>
			{/if}
		</div>
	{/if}

	{#each GAME_GROUPS as group (group.id)}
		<section class="stack-s">
			<h2 class="kicker">{group.name}</h2>
			<ul class="games">
				<!-- A land's games are listed on the land's own page: here is the way there. -->
				{#if group.id === 'lands'}
					{#each LANDS as land (land.id)}
						<li>
							<a href={resolve(`/[land]`, { land: land.id })}>
								<span class="words">
									<strong>{land.name}</strong>
									<span class="muted">
										{m.round.playPage.land(land.count, land.many, gamesOf(land).length)}
									</span>
								</span>
								<span class="go" aria-hidden="true">›</span>
							</a>
						</li>
					{/each}
				{/if}
				{#each GAMES.filter((g) => g.group === group.id) as game (game.id)}
					{const today = $derived(daily.ready && daily.game.id === game.id)}
					<li>
						<!-- Today's game opens straight on the day's round. -->
						<a href="{resolve(game.path)}{today ? '?daily' : ''}">
							<span class="words">
								<strong>{game.name}</strong>
								<span class="muted">{game.blurb}</span>
							</span>
							{#if today}
								<span class="chip kicker mark">
									{daily.done ? m.round.daily.todayDone : m.round.daily.today}
								</span>
							{/if}
							<span class="go" aria-hidden="true">›</span>
						</a>
					</li>
				{/each}
			</ul>
		</section>
	{/each}
</div>

<style>
	.first {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr));
		gap: 10px;
	}

	.again {
		padding: 14px 16px;
		border-radius: var(--r2);
	}

	/* One group of games: a list in a single frame, a rule between one game and the next. */
	.games {
		border: var(--bw) solid var(--line);
		border-radius: var(--r1);
		background: var(--paper);
		overflow: hidden;
	}

	.games li + li {
		border-top: 1px solid var(--off);
	}

	.games a {
		display: flex;
		align-items: center;
		gap: 12px;
		min-height: 58px;
		padding: 10px 14px;
		text-decoration: none;
	}

	.games a:hover {
		background: var(--land);
	}

	.games a:focus-visible {
		outline-offset: -3px;
	}

	.words {
		display: flex;
		flex: 1;
		flex-direction: column;
		gap: 2px;
		min-width: 0;
	}

	.words strong {
		font-weight: 900;
		font-size: 16px;
		line-height: calc(1.2 * var(--leading));
	}

	.words .muted {
		font-size: 13px;
	}

	.mark {
		border-color: var(--primary);
		color: var(--primary);
	}

	.go {
		color: var(--ink-2);
		font-weight: 900;
	}
</style>
