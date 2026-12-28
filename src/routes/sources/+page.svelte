<script lang="ts">
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import SourceList from '#lib/components/SourceList.svelte';
	import { GROUPS, LAYERS, layersIn } from '#lib/data/layers.ts';
	import { LICENCES, OWID, PROCESSING, SOURCES, type SourceId } from '#lib/data/sources.ts';
	import { STATE_GROUPS, STATE_LAYERS, stateLayersIn } from '#lib/data/state-layers.ts';
	import { figures, stateFigures } from '#lib/state/figures.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';

	onMount(() => {
		figures.load();
		stateFigures.load();
	});

	$effect(() => setMap({ view: 'world', colour: 'plain' }));

	// Every work behind a figure, each once, in the order the figures are listed.
	const behind = [
		...new Set(
			GROUPS.flatMap((g) => layersIn(g.id))
				.flatMap((l) => l.sources)
				.filter((id) => id !== 'natural-earth')
		)
	] satisfies SourceId[];

	// Every work behind a figure of the states, each once.
	const behindStates = [...new Set(STATE_LAYERS.flatMap((l) => l.sources))] satisfies SourceId[];

	// "29 November 2026" from "2026-11-29".
	const day = (date: string | null) =>
		date &&
		new Date(date).toLocaleDateString('en-GB', {
			day: 'numeric',
			month: 'long',
			year: 'numeric',
			// The day is written without a time, so it is read as midnight in UTC.
			timeZone: 'UTC'
		});

	const fetched = $derived(day(figures.fetched));
	const statesFetched = $derived(day(stateFigures.fetched));
</script>

<svelte:head><title>Sources — Learn Maps</title></svelte:head>

<div class="stack">
	<div class="stack-s">
		<p class="kicker">Sources</p>
		<h1>Where the data comes from</h1>
		<p class="muted">
			Learn Maps gathers no data of its own. This page credits the people who did, and names the
			licence each shares it under.
		</p>
	</div>

	<div class="stack-s">
		<h2>The map</h2>
		<SourceList ids={['natural-earth', 'natural-earth-places']} />
		<p class="fine muted">
			Learn Maps redraws it in one projection, leaves out Antarctica, and cuts a few territories out
			of the country they are drawn in. Areas are measured from it.
		</p>
	</div>

	<div class="stack-s">
		<h2>The United States</h2>
		<SourceList ids={['us-census']} />
		<p class="fine muted">
			The map of the states is drawn the usual way, with Alaska and Hawaii moved in under the
			south-west; Alaska is drawn smaller than the other states. The four regions are the Census
			Bureau’s.
		</p>
	</div>

	<div class="stack-s">
		<h2>Land and water</h2>
		<SourceList ids={['natural-earth-physical']} />
		<p class="fine muted">
			Learn Maps keeps a hundred or so of the best-known features, simplifies their outlines and
			redraws them in the map’s projection.
		</p>
	</div>

	<div class="stack-s">
		<h2>Flags</h2>
		<SourceList ids={['country-flag-icons', 'commons-state-flags']} />
	</div>

	<div class="stack-s">
		<h2>The figures</h2>
		<p class="fine">
			All {LAYERS.length} were downloaded from
			<a href={OWID.url} rel="external">{OWID.name}</a>{fetched ? ` on ${fetched}` : ''}. It gathers
			them from the publishers below and shares its own work under
			<a href={LICENCES[OWID.licence]} rel="external license">{OWID.licence}</a>.
		</p>
		{#each GROUPS as group (group.id)}
			<h3 class="kicker">{group.name}</h3>
			<dl class="fine">
				{#each layersIn(group.id) as l (l.id)}
					<div>
						<dt><a href={resolve('/atlas/[figure]', { figure: l.id })}>{l.name}</a></dt>
						<dd class="muted">
							{l.cite} – {PROCESSING[l.processing]}
							<a href="{OWID.url}/grapher/{l.chart}" rel="external">{OWID.name}</a>
						</dd>
					</div>
				{/each}
			</dl>
		{/each}
	</div>

	<div class="stack-s">
		<h2>Who published them first</h2>
		<p class="fine muted">
			Our World in Data lists every work a chart has ever drawn on. These are the ones the figures
			here, all from 2010 or later, come from.
		</p>
		<SourceList ids={behind} />
		<p class="fine muted">
			The share of land that is protected rests on {SOURCES['protected-planet'].by}’s data, which
			may not be put to commercial use without their leave.
		</p>
	</div>

	<div class="stack-s">
		<h2>The figures of the states</h2>
		<p class="fine">
			All {STATE_LAYERS.length} were downloaded from the agencies of the United States that publish them{statesFetched
				? ` on ${statesFetched}`
				: ''}. Works of the national government are in the public domain.
		</p>
		{#each STATE_GROUPS as group (group.id)}
			<h3 class="kicker">{group.name}</h3>
			<dl class="fine">
				{#each stateLayersIn(group.id) as l (l.id)}
					{@const year = stateFigures.of(l.id)?.year}
					<div>
						<dt><a href={resolve(`/usa?show=${l.id}`)}>{l.name}</a></dt>
						<dd class="muted">{l.cite}{year ? `, ${year}` : ''}.</dd>
					</div>
				{/each}
			</dl>
		{/each}
		<SourceList ids={behindStates} />
		<p class="fine muted">
			Learn Maps works out four of them from the others: how crowded a state is, its growth since
			2020, the share of it that is water, and its output for each person. The temperature and the
			rain and snow are averages of 30 years. The descriptions of the states are its own.
		</p>
	</div>

	<div class="stack-s">
		<h2>What Learn Maps changes</h2>
		<p class="fine muted">
			It keeps the latest figure for each place, rounds it, ranks the places and sorts them into
			five shades. None of the publishers has checked or endorsed the result; any mistake in it is
			this app’s.
		</p>
	</div>
</div>

<style>
	h3 {
		margin: 6px 0 0;
		font-weight: 400;
	}

	dl {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	dt {
		font-weight: 700;
	}

	dt a {
		color: inherit;
	}
</style>
