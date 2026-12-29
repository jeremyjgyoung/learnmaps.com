<script lang="ts">
	// A friend's challenge, opened: their score, and Play, which deals the same round.
	import { resolve } from '#lib/i18n/paths.ts';
	import Character from '#lib/components/Character.svelte';
	import { clock } from '#lib/games/ranked.ts';
	import { ALL_GAMES } from '#lib/games/registry.ts';
	import { m } from '#lib/i18n/index.ts';
	import { SITE } from '#lib/site.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	$effect(() => {
		setMap({ view: 'world', colour: 'plain' });
	});

	const shared = $derived(data.shared);
	// The game's name and what it is, in the language of the page: the server's are in
	// English, as are its words for the tags (`data.words`), so the page says its own.
	const game = $derived(ALL_GAMES.find((g) => g.id === shared.game) ?? data.game);
	const who = $derived(shared.name || m.account.shared.friend);
	const time = $derived(clock(shared.seconds));
	const title = $derived(m.account.shared.title(shared.right, shared.total, game.name));
	const line = $derived(
		shared.name
			? m.account.shared.line(shared.name, shared.right, shared.total, time)
			: m.account.shared.lineFriend(shared.right, shared.total, time)
	);
	const address = $derived(`${SITE}/s/${data.code}`);
	const picture = $derived(`${address}/card.png`);
</script>

<svelte:head>
	<title>{m.shell.title(title)}</title>
	<meta name="robots" content="noindex" />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="Learn Maps" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={line} />
	<meta property="og:url" content={address} />
	<meta property="og:image" content={picture} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={line} />
	<meta name="twitter:image" content={picture} />
</svelte:head>

<div class="stack">
	<div class="stack-s">
		<p class="kicker">{m.account.shared.kicker(game.name)}</p>
		<h1>{m.account.shared.heading(shared.right, shared.total)}</h1>
	</div>

	<div class="tile who">
		{#if shared.character}<Character id={shared.character} size={64} />{/if}
		<div>
			<strong>{m.account.shared.score(who, shared.right, shared.total)}</strong>
			<span class="muted">{m.account.shared.inTime(time)}</span>
		</div>
	</div>

	<p class="muted">{m.account.shared.same(game.blurb, shared.total)}</p>

	<div class="stack-s">
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- a game's path, with the code -->
		<a class="btn primary" href="{resolve(data.game.path as '/play')}?c={data.code}">
			{m.account.shared.play}
		</a>
		<a class="btn" href={resolve('/play')}>{m.account.shared.allGames}</a>
	</div>

	<p class="muted fine">{m.account.shared.aboutSite}</p>
</div>

<style>
	.who {
		display: flex;
		align-items: center;
		gap: 14px;
	}

	.who div {
		display: flex;
		flex-direction: column;
	}

	.who strong {
		font-size: 20px;
	}
</style>
