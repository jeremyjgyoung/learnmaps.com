<script lang="ts">
	import { onMount, untrack } from 'svelte';
	import { resolve } from '#lib/i18n/paths.ts';
	import { page } from '$app/state';
	import CarryOn from '#lib/components/CarryOn.svelte';
	import CountryCard from '#lib/components/CountryCard.svelte';
	import FindBox from '#lib/components/FindBox.svelte';
	import ReviewLink from '#lib/components/ReviewLink.svelte';
	import TodayCard from '#lib/components/TodayCard.svelte';
	import { COUNTRIES, COUNTRY, continentName, countriesIn } from '#lib/data/countries.ts';
	import { GAMES } from '#lib/games/registry.ts';
	import { nameInSentence } from '#lib/geo.ts';
	import { FEATURE, kindName, PHYSICAL } from '#lib/data/physical.ts';
	import { byName } from '#lib/i18n/format.ts';
	import { m } from '#lib/i18n/index.ts';
	import { capitals } from '#lib/state/capitals.svelte.ts';
	import { featureOf, physical } from '#lib/state/physical.svelte.ts';
	import { figures } from '#lib/state/figures.svelte.ts';
	import { setMap, type Feature } from '#lib/state/map.svelte.ts';
	import { progress } from '#lib/state/progress.svelte.ts';

	let selected = $state<string | null>(null);
	// The rivers, lakes, ranges, deserts and seas drawn over the map, and the one picked.
	// The map's Showing menu turns them on, with `?show=water`.
	let water = $state(false);
	let picked = $state<string | null>(null);

	const oceans = PHYSICAL.filter((p) => p.kind === 'ocean').length;
	// The game that tests the rivers and mountains.
	const waterGame = GAMES.find((g) => g.id === 'land-and-water')!;

	// The country card shows the figures, and the map its capital.
	onMount(() => {
		figures.load();
		capitals.load();
	});

	// Open the card of the place named in `?at=`, e.g. when arriving from the Atlas.
	$effect(() => {
		const at = page.url.searchParams.get('at');
		if (at && COUNTRY[at]) untrack(() => (selected = at));
	});

	$effect(() => {
		const on = page.url.searchParams.get('show') === 'water';
		untrack(() => {
			if (on === water) return;
			water = on;
			picked = null;
			if (on) {
				selected = null;
				physical.load();
			}
		});
	});

	// Every place by name, with its continent beside it, for the Find box.
	const places = COUNTRIES.map((c) => ({
		id: c.id,
		name: c.name,
		note: continentName(c.continent)
	})).sort((a, b) => byName(a.name, b.name));

	// Outline the continent the selected country belongs to.
	const outlined = $derived(selected ? (COUNTRY[selected]?.continent ?? null) : null);

	$effect(() => {
		setMap({
			view: 'world',
			colour: 'progress',
			selected,
			labels: selected ? [selected] : [],
			features: [...capitalOf(selected), ...landAndWater(water, picked)],
			onfeature: water ? pickFeature : null,
			outline: outlined ? countriesIn(outlined).map((c) => c.id) : [],
			clickable: true,
			onpick: pickCountry
		});
	});

	function landAndWater(on: boolean, lit: string | null): Feature[] {
		const all = physical.all;
		if (!on || !all) return [];
		return PHYSICAL.map((p) =>
			featureOf(p.id, all[p.id], {
				tone: p.id === lit ? 'lit' : undefined,
				// The oceans are always named: they are what the map is drawn on.
				label: p.id === lit || p.kind === 'ocean' ? p.name : undefined
			})
		);
	}

	// A country and a feature are never named at once: picking one puts the other away.
	function pickCountry(id: string) {
		selected = id;
		picked = null;
	}

	function pickFeature(id: string) {
		picked = id;
		selected = null;
	}

	function capitalOf(id: string | null): Feature[] {
		const at = id ? capitals.all?.[id] : undefined;
		// A dot without a name: the country's own name is written beside it, and the card
		// names the capital.
		return at ? [{ id: 'capital', kind: 'point', x: at.x, y: at.y }] : [];
	}
</script>

<svelte:head><title>{m.shell.title(m.atlas.home.title)}</title></svelte:head>

{#if selected}
	<CountryCard id={selected} onpick={pickCountry} onclose={() => (selected = null)} />
	<p class="visually-hidden" role="status">{m.atlas.common.selected(nameInSentence(selected))}</p>
{:else if water}
	<div class="stack">
		<div class="stack-s">
			<div class="top">
				<a class="btn small" href={resolve('/')} data-sveltekit-noscroll>
					‹ {m.atlas.common.countries}
				</a>
				<span class="kicker">{m.atlas.home.waterCount(PHYSICAL.length - oceans, oceans)}</span>
			</div>
			<h1>{m.atlas.common.riversAndMountains}</h1>
			<p class="muted" role="status">
				{physical.all ? m.atlas.home.waterHint : physical.waiting}
			</p>
		</div>

		{#if picked}
			{const p = $derived(FEATURE[picked])}
			<div class="tile" role="status">
				<span class="kicker">
					{kindName(p.kind)} · {p.region === 'oceans'
						? m.atlas.home.theOceans
						: continentName(p.region)}
				</span>
				<strong>{p.name}</strong>
			</div>
		{/if}

		<a class="btn" href={resolve('/play/land-and-water')}>
			{m.atlas.common.test(waterGame.name)}
		</a>
	</div>
{:else}
	<div class="stack">
		<div class="stack-s">
			<p class="kicker">{m.atlas.home.seen(progress.seenTotal, COUNTRIES.length)}</p>
			<h1>{m.atlas.home.heading}</h1>
			<p class="muted">{m.atlas.home.intro}</p>
		</div>

		<div class="find">
			<label class="kicker" for="find">{m.atlas.home.find}</label>
			<FindBox id="find" {places} onpick={pickCountry} />
		</div>

		<div class="stack-s">
			<h2 class="kicker">{m.atlas.home.startHere}</h2>
			<TodayCard />
			<CarryOn />
			<ReviewLink />
		</div>
	</div>
{/if}

<style>
	.find {
		display: flex;
		align-items: center;
		gap: 12px;
	}
</style>
