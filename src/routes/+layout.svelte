<script lang="ts">
	import '../app.css';
	import headingFont from '@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2?url';
	import { onMount, untrack } from 'svelte';
	import { beforeNavigate } from '$app/navigation';
	import { resolve } from '#lib/i18n/paths.ts';
	import { page } from '$app/state';
	import { countView } from '#lib/analytics.ts';
	import favicon from '#lib/assets/favicon.svg';
	import AccountButton from '#lib/components/AccountButton.svelte';
	import LanguagePicker from '#lib/components/LanguagePicker.svelte';
	import MapView from '#lib/components/MapView.svelte';
	import ShareButton from '#lib/components/ShareButton.svelte';
	import Showing from '#lib/components/Showing.svelte';
	import { GAME_PAGE } from '#lib/data/lands/types.ts';
	import { GAMES } from '#lib/games/registry.ts';
	import { hasLanguage, m, use } from '#lib/i18n/index.ts';
	import { hreflang, inLocale, LOCALES, SOURCE, split } from '#lib/i18n/locales.ts';
	import { shareCardFor, shareImageFor } from '#lib/share.ts';
	import { canonical, SITE } from '#lib/site.ts';
	import { account } from '#lib/state/account.svelte.ts';
	import { daily } from '#lib/state/daily.svelte.ts';
	import { motion } from '#lib/state/motion.svelte.ts';
	import { progress } from '#lib/state/progress.svelte.ts';
	import { recent } from '#lib/state/recent.svelte.ts';
	import { unlocks } from '#lib/state/unlocks.svelte.ts';
	import { earnedByStanding } from '#lib/unlocks.ts';
	import type { LayoutProps } from './$types';

	let { children, data }: LayoutProps = $props();

	// The language of the page, in use before anything below is drawn. A page is in one
	// language from start to end: a change of language loads the page again.
	untrack(() => use(data.code, data.language));

	// The last part of the address of each game about a land's units.
	const LAND_PAGES: readonly string[] = Object.values(GAME_PAGE);
	const section = $derived(page.route.id?.split('/')[1] ?? '');

	// A land's pages: its map and lesson, and the games about its units.
	const inLand = $derived(section === '[land]');
	// Every game counts as Play, wherever it lives: the Quiz and Shapes kept their
	// addresses, and the games about a land's units live with the land. So does Review,
	// which is played as a round.
	const playing = $derived(
		section === 'play' ||
			section === 'review' ||
			(inLand && LAND_PAGES.includes(page.route.id?.split('/')[2] ?? '')) ||
			GAMES.some((g) => page.route.id === g.path || page.route.id?.startsWith(`${g.path}/`))
	);
	// A land is a lesson of its own; what is not a game there is Learn.
	const learning = $derived(section === 'learn' || (inLand && !playing));
	// The home page is the Atlas: the map, and whatever it is asked to show.
	const atlas = $derived(section === '' || section === 'atlas');
	// The map's own menu, on the pages where the map is the subject.
	const choosing = $derived(
		['/', '/atlas/[figure]', '/atlas/compare'].includes(page.route.id ?? '')
	);

	// A page is counted once per address: setting up a quiz only changes the query, and
	// that is neither counted again nor sent.
	const route = $derived(page.route.id);
	const address = $derived(page.url.pathname);
	// The page as it is in every language: "/es/play" is "/play".
	const path = $derived(split(address).path);
	$effect(() => {
		if (route) countView(route, address);
	});

	// Written on the root for the stylesheet: no motion at all, or all of it slowed.
	$effect(() => {
		const root = document.documentElement;
		root.dataset.motion = motion.level;
		root.style.setProperty('--slow', String(motion.scale || 1));
	});

	onMount(() => {
		motion.load();
		progress.load();
		daily.load();
		recent.load();
		unlocks.load();
		// Asks who is signed in only on a browser someone has signed in from.
		account.wake();
	});

	// Every tab holds the progress and saves all of it. One that did not hear of what
	// another saved would write over it.
	const stores = [progress, daily, recent, unlocks];
	function onstorage(event: StorageEvent) {
		stores.find((store) => store.key === event.key)?.reread();
	}
	/** A page the browser had put away hears nothing while it is: it reads everything again. */
	function onpageshow(event: PageTransitionEvent) {
		if (event.persisted) for (const store of stores) store.reread();
	}

	// The sync code is fetched once someone is signed in, and never by anyone else.
	$effect(() => {
		if (account.signedIn) void import('#lib/state/sync.svelte.ts').then((m) => m.sync.start());
	});
	// Asked once, after the first sign-in.
	const asking = $derived(account.signedIn && account.profile?.asked === false);

	// A character is unlocked as soon as the learner's progress has earned it. The ones a
	// round earns as it ends are unlocked by the round's results.
	$effect(() => {
		if (!progress.ready || !daily.ready || !unlocks.ready) return;
		const knows = (place: string) => progress.mastery(place) === 1;
		const earned = earnedByStanding({
			knows,
			known: Object.keys(progress.countries).filter(knows).length,
			dailies: Object.keys(daily.days).length,
			streak: daily.streak
		});
		untrack(() => unlocks.earn(earned));
	});
	// A round that was left by going to another page is over.
	beforeNavigate(({ from, to }) => {
		if (to && from?.url.pathname !== to.url.pathname) unlocks.busy = false;
	});

	// What a pasted link to this page shows. The pages under /s/ are links made to be
	// shared, and write tags of their own.
	const shared = $derived(page.route.id?.startsWith('/s/') ?? false);
	const card = $derived(shareCardFor(path));
</script>

<svelte:window {onstorage} {onpageshow} />

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="preload" as="font" type="font/woff2" href={headingFont} crossorigin="anonymous" />
	<!-- One address per page for search engines: a quiz's settings in the query are left off. -->
	<link rel="canonical" href={canonical(address)} />
	<!-- The same page in every language, and English for a reader of none of them. -->
	{#if !shared}
		{#each LOCALES.filter((l) => hasLanguage(l.code)) as l (l.code)}
			<link rel="alternate" hreflang={hreflang(l)} href={canonical(inLocale(path, l.code))} />
		{/each}
		<link rel="alternate" hreflang="x-default" href={canonical(inLocale(path, SOURCE))} />
	{/if}
	<meta name="description" content={card.line} />
	{#if !shared}
		<meta property="og:type" content="website" />
		<meta property="og:site_name" content="Learn Maps" />
		<meta property="og:title" content={card.title} />
		<meta property="og:description" content={card.line} />
		<meta property="og:url" content={canonical(address)} />
		<meta property="og:image" content={SITE + shareImageFor(path)} />
		<meta property="og:image:width" content="1200" />
		<meta property="og:image:height" content="630" />
		<meta name="twitter:card" content="summary_large_image" />
		<meta name="twitter:title" content={card.title} />
		<meta name="twitter:description" content={card.line} />
		<meta name="twitter:image" content={SITE + shareImageFor(path)} />
	{/if}
</svelte:head>

<div class="shell">
	<header>
		<a class="wordmark" href={resolve('/')}>LEARN <span>MAPS</span></a>
		<div class="tools">
			<nav aria-label={m.shell.mainMenu}>
				<a href={resolve('/')} aria-current={atlas ? 'page' : undefined}>{m.shell.atlas}</a>
				<a href={resolve('/learn')} aria-current={learning ? 'page' : undefined}>{m.shell.learn}</a>
				<a href={resolve('/play')} aria-current={playing ? 'page' : undefined}>{m.shell.play}</a>
			</nav>
			<AccountButton />
			<LanguagePicker />
		</div>
	</header>

	<div class="frame">
		<main class="panel">
			{@render children()}
		</main>
		<!-- Outside the page content on purpose: the map survives every navigation. -->
		<div class="mapcol">
			<MapView />
			{#if choosing}<Showing />{/if}
		</div>
	</div>

	<footer class="muted fine">
		{m.shell.credit}
		<a href={resolve('/sources')} aria-current={section === 'sources' ? 'page' : undefined}>
			{m.shell.sources}
		</a>
		<span aria-hidden="true">·</span>
		{#if account.exist}
			<a
				href={resolve('/leaderboard')}
				aria-current={section === 'leaderboard' ? 'page' : undefined}
			>
				{m.shell.leaderboard}
			</a>
			<span aria-hidden="true">·</span>
		{/if}
		<a href={resolve('/privacy')} aria-current={section === 'privacy' ? 'page' : undefined}>
			{m.shell.privacy}
		</a>
		<span aria-hidden="true">·</span>
		<a href={resolve('/terms')} aria-current={section === 'terms' ? 'page' : undefined}>
			{m.shell.terms}
		</a>
		<span aria-hidden="true">·</span>
		<ShareButton path="/" text={m.shell.shareText} label={m.shell.share} quiet />
	</footer>
</div>

<!-- One window at a time: a new character waits for the answer to "Join the leaderboard?". -->
{#if asking}
	{#await import('#lib/components/JoinBoard.svelte') then { default: JoinBoard }}
		<JoinBoard />
	{/await}
{:else if unlocks.next}
	{#await import('#lib/components/Unlocked.svelte') then { default: Unlocked }}
		{#key unlocks.next}
			{#if unlocks.next}
				<Unlocked id={unlocks.next} more={unlocks.waiting.length - 1} />
			{/if}
		{/key}
	{/await}
{/if}

<style>
	.shell {
		min-height: 100vh;
		padding: 20px var(--gutter) 40px;
	}

	header {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 8px 24px;
		padding-bottom: 20px;
	}

	.wordmark {
		font-weight: 900;
		font-size: 22px;
		letter-spacing: 0.04em;
		text-decoration: none;
	}

	.wordmark span {
		color: var(--primary);
	}

	/* As wide as what is left of its line, with the language at the far end, also when long
	   words send the menu to a line of its own. */
	.tools {
		display: flex;
		flex: 1;
		flex-wrap: wrap;
		align-items: center;
		justify-content: flex-end;
		gap: 8px 16px;
	}

	nav {
		display: flex;
		flex-wrap: wrap;
		gap: 4px;
	}

	nav a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		padding: 0 16px;
		border: var(--bw) solid transparent;
		border-radius: var(--r1);
		font-weight: 700;
		text-decoration: none;
	}

	nav a:hover {
		border-color: var(--line);
	}

	nav a[aria-current='page'] {
		background: var(--primary);
		color: var(--on-primary);
	}

	.frame {
		display: grid;
		grid-template-columns: minmax(340px, 420px) minmax(0, 1fr);
		gap: 32px;
		align-items: start;
	}

	.panel {
		min-width: 0;
		background: var(--card);
		border: var(--bw) solid var(--line);
		border-radius: var(--r3);
		padding: clamp(18px, 2vw, 28px);
	}

	footer {
		padding-top: 24px;
	}

	.mapcol {
		position: sticky;
		top: 20px;
		min-width: 0;
	}

	/* On a phone the language is at the end of the first line, across from the name of the
	   site, and the menu has a line of its own under them. The account ends its line too, so
	   that its sheet, which opens from that end, stays on the screen. */
	@media (max-width: 660px) {
		header {
			justify-content: flex-start;
			column-gap: 16px;
		}

		.tools {
			display: contents;
		}

		.tools > :global(:not(nav)) {
			margin-inline-start: auto;
		}

		/* Ends the first line. It takes back the space that a line leaves under itself. */
		header::after {
			content: '';
			order: 1;
			flex-basis: 100%;
			margin-top: -8px;
		}

		.tools > :global(:not(:last-child)) {
			order: 2;
		}
	}

	@media (max-width: 900px) {
		.frame {
			grid-template-columns: minmax(0, 1fr);
			gap: 16px;
		}

		/* On a phone the map goes first and stays in view while the panel scrolls. */
		.mapcol {
			order: -1;
			top: 0;
			z-index: 2;
			padding: 8px 0;
			background: var(--paper);
		}
	}
</style>
