<script lang="ts">
	import { onMount, untrack } from 'svelte';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import ContinentPicker from '#lib/components/ContinentPicker.svelte';
	import CountryCard from '#lib/components/CountryCard.svelte';
	import ReviewLink from '#lib/components/ReviewLink.svelte';
	import TodayCard from '#lib/components/TodayCard.svelte';
	import {
		COUNTRIES,
		COUNTRY,
		continentName,
		countriesIn,
		type ContinentId
	} from '#lib/data/countries.ts';
	import { nameOf } from '#lib/geo.ts';
	import { FEATURE, kindName, PHYSICAL } from '#lib/data/physical.ts';
	import { capitals } from '#lib/state/capitals.svelte.ts';
	import { featureOf, physical } from '#lib/state/physical.svelte.ts';
	import { figures } from '#lib/state/figures.svelte.ts';
	import { setMap, type Feature } from '#lib/state/map.svelte.ts';
	import { progress } from '#lib/state/progress.svelte.ts';

	let selected = $state<string | null>(null);
	let hovered = $state<ContinentId | null>(null);
	// The rivers, lakes, ranges, deserts and seas drawn over the map, and the one picked.
	let water = $state(false);
	let picked = $state<string | null>(null);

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

	const names = COUNTRIES.map((c) => c.name).sort();

	// Outline the continent the selected country (or hovered card) belongs to.
	const outlined = $derived(hovered ?? (selected ? COUNTRY[selected]?.continent : null) ?? null);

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

	function showWater() {
		water = !water;
		picked = null;
		if (water) physical.load();
	}

	function capitalOf(id: string | null): Feature[] {
		const at = id ? capitals.all?.[id] : undefined;
		// A dot without a name: the country's own name is written beside it, and the card
		// names the capital.
		return at ? [{ id: 'capital', kind: 'point', x: at.x, y: at.y }] : [];
	}

	function find(e: Event) {
		const value = (e.currentTarget as HTMLInputElement).value.trim().toLowerCase();
		const match = COUNTRIES.find((c) => c.name.toLowerCase() === value);
		if (match) pickCountry(match.id);
	}
</script>

<svelte:head><title>Learn Maps — explore the world</title></svelte:head>

{#if selected}
	<CountryCard id={selected} onpick={pickCountry} onclose={() => (selected = null)} />
	<p class="visually-hidden" role="status">{nameOf(selected)} selected</p>
{:else}
	<div class="stack">
		<div class="stack-s">
			<p class="kicker">
				{progress.seenTotal} of {COUNTRIES.length} countries and territories seen
			</p>
			<h1>Click any country to start learning it</h1>
		</div>

		<label class="find kicker">
			Find
			<input type="search" list="countries" placeholder="Type a country" oninput={find} />
		</label>
		<datalist id="countries">
			{#each names as name (name)}<option value={name}></option>{/each}
		</datalist>

		<div class="stack-s">
			<button class="btn" aria-pressed={water} onclick={showWater}>
				{water ? 'Hide land and water' : 'Show land and water'}
			</button>
			{#if water && picked}
				{@const p = FEATURE[picked]}
				<div class="tile" role="status">
					<span class="kicker">
						{kindName(p.kind)} · {p.region === 'oceans' ? 'The oceans' : continentName(p.region)}
					</span>
					<strong>{p.name}</strong>
				</div>
			{:else if water}
				<p class="muted fine" role="status">
					{physical.all
						? 'Tap a river, lake, mountain range, desert or sea on the map to name it.'
						: physical.waiting}
				</p>
			{/if}
		</div>

		<TodayCard />
		<ReviewLink />

		<div class="grid-3">
			<a class="btn primary" href={resolve('/atlas')}>Atlas</a>
			<a class="btn primary" href={resolve('/learn')}>Learn</a>
			<a class="btn primary" href={resolve('/play')}>Play</a>
		</div>

		<hr class="rule" />

		<div class="stack-s">
			<h2 class="kicker">Learn a continent</h2>
			<ContinentPicker onhover={(c: ContinentId | null) => (hovered = c)} />
		</div>
	</div>
{/if}

<style>
	.find {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	input {
		flex: 1;
		min-width: 0;
		height: 44px;
		padding: 0 14px;
		border: var(--bw) solid var(--line);
		border-radius: var(--r1);
		background: var(--paper);
		font-family: var(--font);
		font-size: 15px;
		font-weight: 600;
		letter-spacing: 0;
		text-transform: none;
	}
</style>
