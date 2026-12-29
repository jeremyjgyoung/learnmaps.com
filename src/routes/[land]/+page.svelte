<script lang="ts">
	// A land, closer in: its own map of its states or provinces. Click one for its flag,
	// capital and figures, colour the map by a figure, or go on to the lesson and the
	// games about them.
	import { onMount, untrack } from 'svelte';
	import { m } from '#lib/i18n/index.ts';
	import { resolve } from '#lib/i18n/paths.ts';
	import { page } from '$app/state';
	import UnitCard from '#lib/components/UnitCard.svelte';
	import { gamesOf } from '#lib/data/lands/index.ts';
	import { ranked, shadeBy, write } from '#lib/figures.ts';
	import { nameInSentence, nameOf } from '#lib/geo.ts';
	import { byRegion, layersIn } from '#lib/lands.ts';
	import { landCapitals } from '#lib/state/capitals.svelte.ts';
	import { landFigures } from '#lib/state/figures.svelte.ts';
	import { here } from '#lib/state/land.svelte.ts';
	import { setMap, type Feature } from '#lib/state/map.svelte.ts';
	import { progress } from '#lib/state/progress.svelte.ts';

	const land = here();
	const ids = land.units.map((u) => u.id);
	const regions = byRegion(land);
	const games = gamesOf(land);
	const capitals = landCapitals(land.id);
	const figures = landFigures(land.id);
	const say = m.learn.land;

	let selected = $state<string | null>(null);
	// The region pointed at in the list: its units are outlined.
	let hovered = $state<string | null>(null);

	const place = $derived(selected ? land.unit[selected] : undefined);
	const seen = $derived(progress.seenOf(ids));
	// The lesson opens on the first unit not yet seen.
	const next = $derived(land.units.find((u) => !progress.get(u.id).seen));

	// The figure the map is coloured by, named in `?show=`: none for the plain map.
	// Set by an effect, so it is read in the browser only: a page built ahead of time has
	// no query to read, and reading one there stops the build.
	// eslint-disable-next-line svelte/prefer-writable-derived
	let show = $state<string | null>(null);
	$effect(() => {
		show = page.url.searchParams.get('show');
	});
	const layer = $derived(show ? land.layer[show] : undefined);
	const shown = $derived(layer ? figures.of(layer.id) : null);
	// The units at each end of that figure, the most extreme first.
	const ENDS = 3;
	const rows = $derived(shown ? ranked(shown.values, ids) : []);

	onMount(() => capitals.load());

	$effect(() => {
		if (layer) figures.load();
	});

	// Open the unit named in `?at=`, e.g. when arriving from a lesson.
	$effect(() => {
		const at = page.url.searchParams.get('at');
		if (at && land.unit[at]) untrack(() => (selected = at));
	});

	$effect(() => {
		if (selected) progress.markSeen(selected);
	});

	$effect(() => {
		const outlined = place?.region ?? hovered;
		setMap({
			sheet: land.id,
			view: land.id,
			colour: 'progress',
			// A figure takes the place of the colours of progress, and the key says what its shades mean.
			shade: layer && shown ? shadeBy(layer, shown) : null,
			key: true,
			selected,
			// The heading names the unit, so the map can name its capital instead: the two
			// names would sit on top of each other in a small one.
			labels: selected && !capitals.all?.[selected] ? [selected] : [],
			features: capitalOf(selected),
			outline:
				(outlined && regions.find((r) => r.region.id === outlined)?.units.map((u) => u.id)) || [],
			clickable: true,
			onpick: pick
		});
	});

	function pick(id: string) {
		selected = id;
	}

	// The capital is named on the map: where it is in the unit is half of knowing it.
	function capitalOf(id: string | null): Feature[] {
		const at = id ? capitals.all?.[id] : undefined;
		return at ? [{ id: 'capital', kind: 'point', x: at.x, y: at.y, label: at.name }] : [];
	}
</script>

<svelte:head>
	<title>{m.shell.title(say.title(land.the, land.count, land.many))}</title>
</svelte:head>

{#if place}
	<UnitCard id={place.id} onpick={pick} onclose={() => (selected = null)} shown={layer?.id} />
	<p class="visually-hidden" role="status">{say.chosen(nameInSentence(place.id))}</p>
{:else}
	<div class="stack">
		<div class="stack-s">
			<div class="top">
				<a class="btn small" href={resolve('/learn')}>{m.learn.common.backToLearn}</a>
				<span class="kicker">{say.seen(seen, land.count, land.many)}</span>
			</div>
			<h1>{say.heading(land.the)}</h1>
			<p class="muted">{say.intro(land.tagline, land.one)}</p>
		</div>

		<a
			class="card strong"
			href={seen && next
				? resolve(`/[land]/learn?at=${next.id}`, { land: land.id })
				: resolve(`/[land]/learn`, { land: land.id })}
		>
			<span class="kicker">
				{seen && next ? m.learn.common.lastLesson : m.learn.common.noScores}
			</span>
			<strong>
				{seen && next
					? m.learn.common.continueWith(next.name)
					: say.learnUnits(land.count, land.many)}
			</strong>
			<span class="muted">
				{land.games.capitals ? say.lessonWithCapitals(land.one) : say.lessonNoCapitals(land.one)}
			</span>
		</a>

		{#if land.regions.length}
			<section class="stack-s">
				<h2 class="kicker">{say.byRegion(land.many, land.regionLabel)}</h2>
				<ul class="grid-2">
					{#each regions as r (r.region.id)}
						{const done = $derived(progress.seenOf(r.units.map((u) => u.id)))}
						<li>
							<a
								class="card"
								href={resolve(`/[land]/learn?at=${r.units[0].id}`, { land: land.id })}
								onpointerenter={() => (hovered = r.region.id)}
								onpointerleave={() => (hovered = null)}
								onfocus={() => (hovered = r.region.id)}
								onblur={() => (hovered = null)}
							>
								<strong>{r.region.name}</strong>
								<span class="muted">{m.learn.common.seen(done, r.units.length)}</span>
								<span class="bar">
									<span style:width="{(done / r.units.length) * 100}%"></span>
								</span>
							</a>
						</li>
					{/each}
				</ul>
			</section>
		{/if}

		{#if land.layers.length}
			<section class="stack-s">
				<div class="top">
					<h2 class="kicker">{say.figures(land.many)}</h2>
					<span class="muted fine">{say.chooseFigure}</span>
				</div>
				{#if layer}
					<div class="tile">
						<div class="top">
							<span class="kicker">{say.onTheMap(layer.unit)}</span>
							<a
								class="btn small"
								href={resolve(`/[land]`, { land: land.id })}
								data-sveltekit-noscroll
							>
								{say.plainMap}
							</a>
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
							<p class="kicker" role="status">{figures.waiting}</p>
						{/if}
					</div>
				{/if}
				{#each land.groups as group (group.id)}
					<div class="figures">
						<span class="kicker">{group.name}</span>
						<ul class="row">
							{#each layersIn(land, group.id) as l (l.id)}
								<li>
									<a
										class="btn small"
										href={resolve(`/[land]?show=${l.id}`, { land: land.id })}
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
		{/if}

		<section class="stack-s">
			<h2 class="kicker">{say.games}</h2>
			<ul class="games">
				{#each games as game (game.id)}
					<li>
						<a href={resolve(`/[land]/${game.page}`, { land: land.id })}>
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

	/* The units at the top and at the bottom of the figure on the map. */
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
		text-align: start;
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
		line-height: calc(1.2 * var(--leading));
	}

	.words .muted {
		font-size: 13px;
	}

	.go {
		color: var(--ink-2);
		font-weight: 900;
	}
</style>
