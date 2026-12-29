<script lang="ts">
	import { onMount } from 'svelte';
	import { lang, m } from '#lib/i18n/index.ts';
	import { resolve } from '#lib/i18n/paths.ts';
	import SourceList from '#lib/components/SourceList.svelte';
	import { GROUPS, LAYERS, layersIn } from '#lib/data/layers.ts';
	import { LICENCES, OWID, SOURCES, type SourceId } from '#lib/data/sources.ts';
	import { LANDS } from '#lib/data/lands/index.ts';
	import { land, layersIn as landLayersIn } from '#lib/lands.ts';
	import { figures, landFigures } from '#lib/state/figures.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';

	onMount(() => {
		figures.load();
		for (const l of lands) landFigures(l.id).load();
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

	// Every land (+page.ts has fetched them), and every work behind its figures, each once.
	const lands = LANDS.map((l) => land(l.id));
	const behindLand = (id: string): SourceId[] => [
		...new Set(land(id).layers.flatMap((l) => l.sources))
	];

	// "29 November 2026" from "2026-11-29", as the language of the page writes it.
	const day = (date: string | null) =>
		date &&
		new Date(date).toLocaleDateString(lang().tag, {
			day: 'numeric',
			month: 'long',
			year: 'numeric',
			// The day is written without a time, so it is read as midnight in UTC.
			timeZone: 'UTC'
		});

	const fetched = $derived(day(figures.fetched));
	// The sentence on where the figures were downloaded, around its two links.
	const downloaded = $derived(
		fetched
			? m.account.sources.downloadedOn(LAYERS.length, fetched)
			: m.account.sources.downloaded(LAYERS.length)
	);
</script>

<svelte:head><title>{m.shell.title(m.account.sources.title)}</title></svelte:head>

<div class="stack">
	<div class="stack-s">
		<p class="kicker">{m.account.sources.title}</p>
		<h1>{m.account.sources.heading}</h1>
		<p class="muted">{m.account.sources.intro}</p>
	</div>

	<div class="stack-s">
		<h2>{m.account.sources.mapTitle}</h2>
		<SourceList ids={['natural-earth', 'natural-earth-places']} />
		<p class="fine muted">{m.account.sources.mapChanges}</p>
		<p class="fine muted">{m.account.sources.borders}</p>
		<p class="fine muted">{m.account.sources.countries}</p>
	</div>

	<div class="stack-s">
		<h2>{m.account.sources.usaTitle}</h2>
		<SourceList ids={['us-census']} />
		<p class="fine muted">{m.account.sources.usaMap}</p>
	</div>

	<div class="stack-s">
		<h2>{m.account.sources.physicalTitle}</h2>
		<SourceList ids={['natural-earth-physical']} />
		<p class="fine muted">{m.account.sources.physical}</p>
	</div>

	<div class="stack-s">
		<h2>{m.account.sources.flagsTitle}</h2>
		<SourceList ids={['country-flag-icons', 'commons-state-flags']} />
	</div>

	<div class="stack-s">
		<h2>{m.account.sources.figuresTitle}</h2>
		<p class="fine">
			{downloaded.before}<a href={OWID.url} rel="external">{OWID.name}</a>{downloaded.between}<a
				href={LICENCES[OWID.licence]}
				rel="external license"
			>
				{OWID.licence}
			</a>{downloaded.after}
		</p>
		{#each GROUPS as group (group.id)}
			<h3 class="kicker">{group.name}</h3>
			<dl class="fine">
				{#each layersIn(group.id) as l (l.id)}
					{const credit = $derived(m.account.sources.credit[l.processing](l.cite))}
					<div>
						<dt><a href={resolve('/atlas/[figure]', { figure: l.id })}>{l.name}</a></dt>
						<dd class="muted">
							{credit.before}<a href="{OWID.url}/grapher/{l.chart}" rel="external">
								{OWID.name}
							</a>{credit.after}
						</dd>
					</div>
				{/each}
			</dl>
		{/each}
	</div>

	<div class="stack-s">
		<h2>{m.account.sources.firstTitle}</h2>
		<p class="fine muted">{m.account.sources.first}</p>
		<SourceList ids={behind} />
		<p class="fine muted">
			{m.account.sources.protectedLand(SOURCES['protected-planet'].by)}
		</p>
	</div>

	{#each lands as l (l.id)}
		{const store = $derived(landFigures(l.id))}
		{const fetchedOn = $derived(day(store.fetched))}
		<div class="stack-s">
			<h2>{l.figuresTitle}</h2>
			{#if l.layers.length}
				<p class="fine">
					{m.account.sources.landFigures(l.layers.length)}
					{l.figuresIntro}
					{#if fetchedOn}{m.account.sources.landFiguresOn(fetchedOn)}{/if}
					{l.figuresLicence}
				</p>
			{/if}
			{#each l.groups as group (group.id)}
				<h3 class="kicker">{group.name}</h3>
				<dl class="fine">
					{#each landLayersIn(l, group.id) as layer (layer.id)}
						{const year = $derived(store.of(layer.id)?.year)}
						<div>
							<dt>
								<a href={resolve(`/[land]?show=${layer.id}`, { land: l.id })}>{layer.name}</a>
							</dt>
							<dd class="muted">
								{year
									? m.account.sources.citedYear(layer.cite, year)
									: m.account.sources.cited(layer.cite)}
							</dd>
						</div>
					{/each}
				</dl>
			{/each}
			{#if l.layers.length}<SourceList ids={behindLand(l.id)} />{/if}
			<p class="fine muted">{l.figuresNote}</p>
		</div>
	{/each}

	<div class="stack-s">
		<h2>{m.account.sources.changesTitle}</h2>
		<p class="fine muted">{m.account.sources.changes}</p>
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
