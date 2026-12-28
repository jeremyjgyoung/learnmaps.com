<script lang="ts">
	// A friend's challenge, opened: their score, and Play, which deals the same round.
	import { resolve } from '$app/paths';
	import Character from '#lib/components/Character.svelte';
	import { clock } from '#lib/games/ranked.ts';
	import { SITE } from '#lib/site.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	$effect(() => {
		setMap({ view: 'world', colour: 'plain' });
	});

	const shared = $derived(data.shared);
	const who = $derived(shared.name || 'A friend');
	const address = $derived(`${SITE}/s/${data.code}`);
	const picture = $derived(`${address}/card.png`);
</script>

<svelte:head>
	<title>{data.words.title} — Learn Maps</title>
	<meta name="robots" content="noindex" />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="Learn Maps" />
	<meta property="og:title" content={data.words.title} />
	<meta property="og:description" content={data.words.line} />
	<meta property="og:url" content={address} />
	<meta property="og:image" content={picture} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={data.words.title} />
	<meta name="twitter:description" content={data.words.line} />
	<meta name="twitter:image" content={picture} />
</svelte:head>

<div class="stack">
	<div class="stack-s">
		<p class="kicker">Challenge · {data.game.name}</p>
		<h1>Can you beat {shared.right} of {shared.total}?</h1>
	</div>

	<div class="tile who">
		{#if shared.character}<Character id={shared.character} size={64} />{/if}
		<div>
			<strong>{who} · {shared.right} of {shared.total}</strong>
			<span class="muted">in {clock(shared.seconds)}, first try</span>
		</div>
	</div>

	<p class="muted">
		{data.game.blurb} You get the very same {shared.total} questions. No account needed.
	</p>

	<div class="stack-s">
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- a game's path, with the code -->
		<a class="btn primary" href="{resolve(data.game.path as '/play')}?c={data.code}">
			Play the round
		</a>
		<a class="btn" href={resolve('/play')}>See every game</a>
	</div>

	<p class="muted fine">
		Learn Maps is a free map of the world to learn from: every country, its flag, capital and
		figures, with lessons and games.
	</p>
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
