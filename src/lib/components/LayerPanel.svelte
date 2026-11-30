<script lang="ts">
	// Explore with a data layer on: what the map is showing and the countries at each end.
	import LayerPicker from '#lib/components/LayerPicker.svelte';
	import { COUNTRIES } from '#lib/data/countries.ts';
	import type { Layer } from '#lib/data/layers.ts';
	import { endsOf, say } from '#lib/figures.ts';
	import { nameOf } from '#lib/geo.ts';
	import { figures } from '#lib/state/figures.svelte.ts';

	let {
		layer,
		onlayer,
		onpick
	}: { layer: Layer; onlayer: (id: string | null) => void; onpick: (id: string) => void } =
		$props();

	const shown = $derived(figures.of(layer.id));
	const ends = $derived(shown ? endsOf(shown.values) : null);
	const when = $derived.by(() => {
		if (!shown?.year) return '';
		const mixed = Object.keys(shown.years).length > 0;
		return `Figures for ${shown.year}${mixed ? ' or the latest year before it' : ''}. `;
	});
</script>

<div class="stack">
	<div class="stack-s">
		<div class="top">
			<p class="kicker">The map is showing</p>
			<button class="btn small" onclick={() => onlayer(null)}>Hide data</button>
		</div>
		<h1>{layer.name}</h1>
		<p class="muted">{layer.about}</p>
	</div>

	<div class="stack-s">
		<h2 class="kicker">Show something else</h2>
		<LayerPicker current={layer.id} onpick={onlayer} />
	</div>

	<hr class="rule" />

	{#if shown && ends}
		<div class="grid-2">
			{#each [{ title: layer.most, ids: ends.most }, { title: layer.least, ids: ends.least }] as end (end.title)}
				<div class="stack-s">
					<h2 class="kicker">{end.title}</h2>
					{#each end.ids as id (id)}
						<button class="btn small end" onclick={() => onpick(id)}>
							<span>{nameOf(id)}</span>
							<span class="figure">{say(shown.values[id], layer.digits)}</span>
						</button>
					{/each}
				</div>
			{/each}
		</div>

		<p class="muted source">
			{when}{Object.keys(shown.values).length} of the {COUNTRIES.length} places on the map have one. From
			{layer.source}, by way of
			<a href="https://ourworldindata.org/grapher/{layer.chart}" rel="external">
				Our World in Data
			</a>.
		</p>
	{:else}
		<p class="kicker" role="status">
			{figures.failed
				? 'Could not load the figures. Reload to try again.'
				: 'Fetching the figures…'}
		</p>
	{/if}
</div>

<style>
	.top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
	}

	.end {
		justify-content: space-between;
		text-align: left;
	}

	.figure {
		font-family: var(--mono);
		font-weight: 600;
		white-space: nowrap;
	}

	.source {
		font-size: 13px;
	}

	.source a {
		color: var(--primary);
		font-weight: 700;
	}
</style>
