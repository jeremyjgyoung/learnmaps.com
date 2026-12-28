<script lang="ts">
	import '../app.css';
	import headingFont from '@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2?url';
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { countView } from '#lib/analytics.ts';
	import favicon from '#lib/assets/favicon.svg';
	import MapView from '#lib/components/MapView.svelte';
	import Showing from '#lib/components/Showing.svelte';
	import { GAME_PAGE } from '#lib/data/lands/types.ts';
	import { GAMES } from '#lib/games/registry.ts';
	import { canonical } from '#lib/site.ts';
	import { daily } from '#lib/state/daily.svelte.ts';
	import { motion } from '#lib/state/motion.svelte.ts';
	import { progress } from '#lib/state/progress.svelte.ts';
	import { recent } from '#lib/state/recent.svelte.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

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
	const path = $derived(page.url.pathname);
	$effect(() => {
		if (route) countView(route, path);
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
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="preload" as="font" type="font/woff2" href={headingFont} crossorigin="anonymous" />
	<!-- One address per page for search engines: a quiz's settings in the query are left off. -->
	<link rel="canonical" href={canonical(path)} />
	<meta
		name="description"
		content="Learn the countries of the world on a map, one continent at a time, then quiz yourself, name them from their shapes or compare them in the atlas."
	/>
</svelte:head>

<div class="shell">
	<header>
		<a class="wordmark" href={resolve('/')}>LEARN <span>MAPS</span></a>
		<nav aria-label="Main">
			<a href={resolve('/')} aria-current={atlas ? 'page' : undefined}>Atlas</a>
			<a href={resolve('/learn')} aria-current={learning ? 'page' : undefined}>Learn</a>
			<a href={resolve('/play')} aria-current={playing ? 'page' : undefined}>Play</a>
		</nav>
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
		Made with Natural Earth. Figures from the UN, the FAO, the World Bank, Copernicus and others, by
		way of Our World in Data.
		<a href={resolve('/sources')} aria-current={section === 'sources' ? 'page' : undefined}>
			Sources and licences
		</a>
	</footer>
</div>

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

	nav {
		display: flex;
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
