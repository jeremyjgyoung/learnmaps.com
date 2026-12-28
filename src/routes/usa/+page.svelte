<script lang="ts">
	// The United States, closer in: its own map of the 50 states. Click a state for its
	// capital and neighbours, or go on to the lesson and the games about the states.
	import { onMount, untrack } from 'svelte';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import {
		STATE,
		STATES,
		statesByRegion,
		USA,
		usRegionName,
		type UsRegionId
	} from '#lib/data/states.ts';
	import { ordinal } from '#lib/figures.ts';
	import { GAMES } from '#lib/games/registry.ts';
	import { coordsOf, nameOf, neighboursOf } from '#lib/geo.ts';
	import { stateCapitals } from '#lib/state/capitals.svelte.ts';
	import { setMap, type Feature } from '#lib/state/map.svelte.ts';
	import { progress } from '#lib/state/progress.svelte.ts';

	const ids = STATES.map((s) => s.id);
	const regions = statesByRegion();
	const games = GAMES.filter((g) => g.group === 'usa');

	let selected = $state<string | null>(null);
	// The region pointed at in the list: its states are outlined.
	let hovered = $state<UsRegionId | null>(null);

	const place = $derived(selected ? STATE[selected] : undefined);
	const seen = $derived(progress.seenOf(ids));
	// The lesson opens on the first state not yet seen.
	const next = $derived(STATES.find((s) => !progress.get(s.id).seen));

	onMount(() => stateCapitals.load());

	// Open the state named in `?at=`, e.g. when arriving from a lesson.
	$effect(() => {
		const at = page.url.searchParams.get('at');
		if (at && STATE[at]) untrack(() => (selected = at));
	});

	$effect(() => {
		if (selected) progress.markSeen(selected);
	});

	$effect(() => {
		const outlined = place?.region ?? hovered;
		setMap({
			sheet: 'usa',
			view: USA,
			colour: 'progress',
			selected,
			// The heading names the state, so the map can name its capital instead: the two
			// names would sit on top of each other in a small state.
			labels: selected && !stateCapitals.all ? [selected] : [],
			features: capitalOf(selected),
			outline: outlined ? regions.find((r) => r.region === outlined)!.states.map((s) => s.id) : [],
			clickable: true,
			onpick: (id) => (selected = id)
		});
	});

	// The capital is named on the map: where it is in the state is half of knowing it.
	function capitalOf(id: string | null): Feature[] {
		const at = id ? stateCapitals.all?.[id] : undefined;
		return at ? [{ id: 'capital', kind: 'point', x: at.x, y: at.y, label: at.name }] : [];
	}
</script>

<svelte:head><title>The United States: its 50 states — Learn Maps</title></svelte:head>

{#if place}
	{@const neighbours = neighboursOf(place.id)}
	<div class="stack">
		<div class="stack-s">
			<div class="top">
				<button class="btn small" onclick={() => (selected = null)}>‹ All states</button>
				<span class="kicker">State · {coordsOf(place.id)}</span>
			</div>
			<div class="named">
				<h1>{place.name}</h1>
				<span class="chip kicker">{place.code}</span>
			</div>
		</div>

		<dl class="grid-2">
			<div class="tile">
				<dt class="kicker">Capital</dt>
				<dd>{place.capital}</dd>
			</div>
			<div class="tile">
				<dt class="kicker">Region</dt>
				<dd>{usRegionName(place.region)}</dd>
			</div>
			<div class="tile wide">
				<dt class="kicker">Became a state</dt>
				<dd class="detail">In {place.joined}, the {ordinal(place.order)} of the 50</dd>
			</div>
		</dl>

		<div class="stack-s">
			<h2 class="kicker">Borders</h2>
			{#if neighbours.length}
				<ul class="row">
					{#each neighbours as id (id)}
						<li>
							{#if STATE[id]}
								<button class="btn small" onclick={() => (selected = id)}>{nameOf(id)}</button>
							{:else}
								<span class="chip">{nameOf(id)}</span>
							{/if}
						</li>
					{/each}
				</ul>
			{:else}
				<p class="muted">No other state</p>
			{/if}
		</div>

		<a class="btn primary" href={resolve(`/usa/learn?at=${place.id}`)}>Learn from here ›</a>
	</div>
	<p class="visually-hidden" role="status">{place.name} selected</p>
{:else}
	<div class="stack">
		<div class="stack-s">
			<div class="top">
				<a class="btn small" href={resolve('/learn')}>‹ Learn</a>
				<span class="kicker">{seen} of {STATES.length} states seen</span>
			</div>
			<h1>The United States</h1>
			<p class="muted">
				Its 50 states and their capitals. Click any state on the map, take the lesson, or test
				yourself.
			</p>
		</div>

		<a
			class="card strong"
			href={seen && next ? resolve(`/usa/learn?at=${next.id}`) : resolve('/usa/learn')}
		>
			<span class="kicker">{seen && next ? 'Where you left off' : 'Learn · no scores here'}</span>
			<strong>{seen && next ? `Carry on with ${next.name}` : 'Learn the 50 states'}</strong>
			<span class="muted">One at a time: where each is, its capital and who it borders.</span>
		</a>

		<section class="stack-s">
			<h2 class="kicker">Region by region</h2>
			<ul class="grid-2">
				{#each regions as r (r.region)}
					{@const done = progress.seenOf(r.states.map((s) => s.id))}
					<li>
						<a
							class="card"
							href={resolve(`/usa/learn?at=${r.states[0].id}`)}
							onpointerenter={() => (hovered = r.region)}
							onpointerleave={() => (hovered = null)}
							onfocus={() => (hovered = r.region)}
							onblur={() => (hovered = null)}
						>
							<strong>{r.name}</strong>
							<span class="muted">{done} of {r.states.length} seen</span>
							<span class="bar"><span style:width="{(done / r.states.length) * 100}%"></span></span>
						</a>
					</li>
				{/each}
			</ul>
		</section>

		<section class="stack-s">
			<h2 class="kicker">Test yourself</h2>
			<ul class="games">
				{#each games as game (game.id)}
					<li>
						<a href={resolve(game.path)}>
							<span class="words">
								<strong>{game.name}</strong>
								<span class="muted">{game.blurb}</span>
							</span>
							<span class="go" aria-hidden="true">›</span>
						</a>
					</li>
				{/each}
			</ul>
		</section>
	</div>
{/if}

<style>
	.named {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
	}

	.wide {
		grid-column: 1 / -1;
	}

	.bar {
		margin-top: auto;
	}

	/* The games, listed as the Play page lists a group of them. */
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
		line-height: 1.2;
	}

	.words .muted {
		font-size: 13px;
	}

	.go {
		color: var(--ink-2);
		font-weight: 900;
	}
</style>
