<script lang="ts">
	// The United States, closer in: its own map of the 50 states. Click a state for its
	// flag, capital and figures, colour the map by a figure, or go on to the lesson and
	// the games about the states.
	import { onMount, untrack } from 'svelte';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import StateCard from '#lib/components/StateCard.svelte';
	import { STATE_GROUPS, STATE_LAYER, stateLayersIn } from '#lib/data/state-layers.ts';
	import { STATE, STATES, statesByRegion, USA, type UsRegionId } from '#lib/data/states.ts';
	import { ranked, shadeBy, write } from '#lib/figures.ts';
	import { GAMES } from '#lib/games/registry.ts';
	import { nameOf } from '#lib/geo.ts';
	import { stateCapitals } from '#lib/state/capitals.svelte.ts';
	import { stateFigures } from '#lib/state/figures.svelte.ts';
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

	// The figure the map is coloured by, named in `?show=`: none for the plain map.
	// Set by an effect, so it is read in the browser only: a page built ahead of time has
	// no query to read, and reading one there stops the build.
	// eslint-disable-next-line svelte/prefer-writable-derived
	let show = $state<string | null>(null);
	$effect(() => {
		show = page.url.searchParams.get('show');
	});
	const layer = $derived(show ? STATE_LAYER[show] : undefined);
	const shown = $derived(layer ? stateFigures.of(layer.id) : null);
	// The states at each end of that figure, the most extreme first.
	const ENDS = 3;
	const rows = $derived(shown ? ranked(shown.values, ids) : []);

	onMount(() => stateCapitals.load());

	$effect(() => {
		if (layer) stateFigures.load();
	});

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
			// A figure takes the place of the colours of progress, and the key says what its shades mean.
			shade: layer && shown ? shadeBy(layer, shown) : null,
			key: true,
			selected,
			// The heading names the state, so the map can name its capital instead: the two
			// names would sit on top of each other in a small state.
			labels: selected && !stateCapitals.all ? [selected] : [],
			features: capitalOf(selected),
			outline: outlined ? regions.find((r) => r.region === outlined)!.states.map((s) => s.id) : [],
			clickable: true,
			onpick: pick
		});
	});

	function pick(id: string) {
		selected = id;
	}

	// The capital is named on the map: where it is in the state is half of knowing it.
	function capitalOf(id: string | null): Feature[] {
		const at = id ? stateCapitals.all?.[id] : undefined;
		return at ? [{ id: 'capital', kind: 'point', x: at.x, y: at.y, label: at.name }] : [];
	}
</script>

<svelte:head><title>The United States: its 50 states — Learn Maps</title></svelte:head>

{#if place}
	<StateCard id={place.id} onpick={pick} onclose={() => (selected = null)} shown={layer?.id} />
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
			<div class="top">
				<h2 class="kicker">The states in figures</h2>
				<span class="muted fine">Pick one to colour the map</span>
			</div>
			{#if layer}
				<div class="tile">
					<div class="top">
						<span class="kicker">On the map · {layer.unit}</span>
						<a class="btn small" href={resolve('/usa')} data-sveltekit-noscroll>Plain map</a>
					</div>
					<strong>{layer.name}</strong>
					<p class="muted fine">{layer.about}</p>
					{#if shown}
						<div class="grid-2 ends">
							{#each [{ title: layer.most, list: rows.slice(0, ENDS) }, { title: layer.least, list: rows
										.slice(-ENDS)
										.reverse() }] as end (end.title)}
								<div>
									<h3 class="kicker">{end.title}</h3>
									<ol>
										{#each end.list as row (row.id)}
											<li>
												<button class="plain" onclick={() => (selected = row.id)}>
													{nameOf(row.id)}
												</button>
												<span class="number">{write(layer, row.value)}</span>
											</li>
										{/each}
									</ol>
								</div>
							{/each}
						</div>
					{:else}
						<p class="kicker" role="status">{stateFigures.waiting}</p>
					{/if}
				</div>
			{/if}
			{#each STATE_GROUPS as group (group.id)}
				<div class="figures">
					<span class="kicker">{group.name}</span>
					<ul class="row">
						{#each stateLayersIn(group.id) as l (l.id)}
							<li>
								<a
									class="btn small"
									href={resolve(`/usa?show=${l.id}`)}
									aria-current={l.id === layer?.id ? 'true' : undefined}
									data-sveltekit-noscroll
								>
									{l.name}
								</a>
							</li>
						{/each}
					</ul>
				</div>
			{/each}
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
	/* The figures of one kind: its name, then a button for each. */
	.figures {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.figures .btn[aria-current] {
		background: var(--select);
		border-color: var(--ink);
		color: #fff;
	}

	/* The states at the top and at the bottom of the figure on the map. */
	.ends {
		column-gap: 24px;
		margin-top: 10px;
	}

	.ends ol {
		display: flex;
		flex-direction: column;
		gap: 2px;
		margin-top: 4px;
		font-size: 14px;
	}

	.ends li {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0 8px;
	}

	.plain {
		padding: 0;
		border: 0;
		background: none;
		color: inherit;
		font: inherit;
		font-weight: 700;
		text-align: left;
		text-decoration: underline;
		text-decoration-color: var(--line);
		text-underline-offset: 3px;
		cursor: pointer;
	}

	.plain:hover {
		text-decoration-color: var(--ink);
	}

	.number {
		font-family: var(--mono);
		font-size: 13px;
		white-space: nowrap;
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
