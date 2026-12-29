<script lang="ts">
	// What a round's results end with, in the games that have a fixed round: the daily
	// streak, the score sent to the leaderboard, a friend's score to compare with, and
	// one way to share. After an ordinary round it only offers the leaderboard round.
	import { onMount } from 'svelte';
	import { m } from '#lib/i18n/index.ts';
	import { resolve } from '#lib/i18n/paths.ts';
	import DailyDone from '#lib/components/DailyDone.svelte';
	import ShareButton from '#lib/components/ShareButton.svelte';
	import type { ScoreAnswer, ScoreSent } from '#lib/account.ts';
	import { beats, clock } from '#lib/games/ranked.ts';
	import { GAMES } from '#lib/games/registry.ts';
	import { isFirstTry } from '#lib/quiz.ts';
	import { encodeShare } from '#lib/sharecode.ts';
	import { account } from '#lib/state/account.svelte.ts';
	import type { DailyRound } from '#lib/state/daily.svelte.ts';
	import type { Round } from '#lib/state/round.svelte.ts';

	let { game, link, round }: { game: string; link: DailyRound; round: Round } = $props();

	const name = $derived(GAMES.find((g) => g.id === game)?.name ?? game);
	const kind = $derived(link.kind);
	const right = $derived(round.state.results.filter(isFirstTry).length);
	const total = $derived(round.state.results.length);
	const seconds = $derived(round.seconds);
	const friend = $derived(kind === 'challenge' ? link.challenge : null);

	// The link a friend opens to play this same round: the score is in the link itself.
	const code = $derived(
		kind
			? encodeShare({
					game,
					seed: link.seed,
					right,
					total,
					seconds,
					name: account.profile?.name ?? '',
					character: account.profile?.picture === 'character' ? account.profile.character : null
				})
			: null
	);
	const path = $derived(code ? `/s/${code}` : '');
	const words = $derived(m.round.after.shareWords(right, total, name));

	const verdict = $derived.by(() => {
		if (!friend) return '';
		const me = { right, seconds };
		if (beats(me, friend)) return m.round.after.youWin;
		return beats(friend, me) ? m.round.after.theyWin : m.round.after.tie;
	});

	// What the leaderboard made of the score.
	let sent = $state<'no' | 'sending' | 'kept' | 'not-best' | 'failed'>('no');

	onMount(() => {
		// A challenge is a round whose questions a friend has already seen: it stays
		// between the two of them. Only the day's round and a ranked one are sent.
		if ((kind !== 'daily' && kind !== 'ranked') || !account.signedIn) return;
		const score: ScoreSent = { kind, game, right, total, seconds: Math.max(seconds, total) };
		if (kind === 'daily' && link.day) score.day = link.day;
		sent = 'sending';
		fetch('/api/scores', {
			method: 'POST',
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify(score)
		})
			.then(async (response) => {
				if (!response.ok) throw new Error(`scores answered ${response.status}`);
				sent = ((await response.json()) as ScoreAnswer).kept ? 'kept' : 'not-best';
			})
			.catch(() => {
				sent = 'failed';
			});
	});
</script>

{#if kind === 'daily' && link.day}
	<DailyDone {game} day={link.day} results={round.state.results} {seconds} link={path} />
{:else if kind === 'ranked'}
	<div class="stack-s box">
		<p class="kicker">{m.round.after.leaderboardRound}</p>
		<p>
			<strong>{m.round.after.score(right, total, clock(seconds))}</strong>
			{m.round.after.sendToFriend}
		</p>
		{#if path}
			<ShareButton {path} text={words} label={m.round.after.challengeFriend} />
		{/if}
		<button class="btn" onclick={() => link.rank()}>
			{m.round.after.anotherLeaderboardRound}
		</button>
	</div>
{:else if friend}
	<div class="stack-s box">
		<p class="kicker">{m.round.after.challenge}</p>
		<p>
			{m.round.after.friendScore(friend.name, friend.right, friend.total, clock(friend.seconds))}
			{m.round.after.yourScore(right, total, clock(seconds))}
			<strong>{verdict}</strong>
		</p>
		{#if path}
			<ShareButton {path} text={words} label={m.round.after.sendScoreBack} />
		{/if}
	</div>
{:else if !kind}
	<button class="btn" onclick={() => link.rank()}>{m.round.after.playLeaderboardRound}</button>
	<!-- Said where a visitor first meets a leaderboard round, when it is true of them. -->
	{#if account.signedIn}
		<p class="muted fine board">{m.round.after.countsForLeaderboard}</p>
	{/if}
{/if}

{#if account.exist && (kind === 'daily' || kind === 'ranked')}
	<p class="muted fine board" role="status">
		{#if sent === 'kept'}
			{kind === 'daily' ? m.round.after.todayKept : m.round.after.bestThisWeek}
			<a href={resolve('/leaderboard')}>{m.round.after.seeLeaderboard}</a>
		{:else if sent === 'not-best'}
			{kind === 'daily' ? m.round.after.firstTryCounts : m.round.after.notBest}
			<a href={resolve('/leaderboard')}>{m.round.after.seeLeaderboard}</a>
		{:else if sent === 'failed'}
			{m.round.after.notSent}
		{:else if account.status === 'signed-out'}
			<a href={resolve('/account')}>{m.round.after.signIn}</a>
		{/if}
	</p>
{/if}

<style>
	.box {
		padding: 14px 16px;
		border: var(--bw) solid var(--line);
		border-radius: var(--r2);
		background: var(--paper);
	}

	.board {
		text-align: center;
	}

	.board:empty {
		display: none;
	}
</style>
