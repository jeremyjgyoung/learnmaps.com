<script lang="ts">
	import { resolve } from '#lib/i18n/paths.ts';
	import FactSheet from '#lib/components/FactSheet.svelte';
	import Flag from '#lib/components/Flag.svelte';
	import ShareButton from '#lib/components/ShareButton.svelte';
	import { COUNTRY, continentName, MEMBER } from '#lib/data/countries.ts';
	import { landOfCountry } from '#lib/data/lands/index.ts';
	import { GROUPS, layersIn, type GroupId, type Measure } from '#lib/data/layers.ts';
	import { OWID } from '#lib/data/sources.ts';
	import { around, sayCardYears, spanOf } from '#lib/figures.ts';
	import { coordsOf, nameInSentence, nameOf, neighboursOf } from '#lib/geo.ts';
	import { m } from '#lib/i18n/index.ts';
	import { english } from '#lib/i18n/overlay.ts';
	import { blurbs } from '#lib/state/blurbs.svelte.ts';
	import { figures } from '#lib/state/figures.svelte.ts';

	let { id, onpick, onclose }: { id: string; onpick: (id: string) => void; onclose: () => void } =
		$props();

	const country = $derived(COUNTRY[id]);
	// The map of its own it has, if it is one of the lands.
	const land = $derived(landOfCountry(id));
	const neighbours = $derived(neighboursOf(id));
	// Everything known about the place: its figures, where each puts it, what it is like.
	const profile = $derived(figures.profile(id));
	// The years most of the figures are for. A figure for another year shows its year.
	const span = $derived(figures.all ? spanOf(figures.all) : null);
	// What the place is like, in a few sentences. Each continent's are fetched when first shown.
	const blurb = $derived(blurbs.all[id]);
	$effect(() => {
		if (country) blurbs.load(country.continent);
	});
	// The groups left open stay open from one place to the next.
	let open = $state<Record<string, boolean>>({ about: true, people: true });

	// "Our World in Data supplies the figures." is one message; the name in it is a link.
	const supplied = around(m.atlas.card.suppliedBy(OWID.name), OWID.name);

	const atlas = (l: Measure) => resolve(`/atlas/[figure]?at=${id}`, { figure: l.id });
</script>

<div class="stack">
	<div class="stack-s">
		<div class="top">
			<button class="btn small" onclick={onclose}>‹ {m.atlas.common.world}</button>
			<span class="kicker where">
				{country?.kind === 'country' ? m.atlas.common.country : m.atlas.common.territory} ·
				<bdi>{coordsOf(id)}</bdi>
			</span>
			{#if country}
				<ShareButton
					path="/s/place/{id}"
					title={nameOf(id)}
					label={m.atlas.card.share(nameOf(id))}
					icon
				/>
			{/if}
		</div>
		<div class="named">
			<h1>{nameOf(id)}</h1>
			<Flag {id} width={72} />
		</div>
	</div>

	{#if country}
		<dl class="grid-2">
			<div class="tile">
				<dt class="kicker">{m.atlas.card.capital}</dt>
				<dd>{country.capital}</dd>
			</div>
			<div class="tile">
				<dt class="kicker">{m.atlas.card.continent}</dt>
				<dd>{continentName(country.continent)}</dd>
			</div>
			{#if country.landlocked}
				<div class="tile wide">
					<dt class="kicker">{m.atlas.card.coast}</dt>
					<dd class="detail">{m.atlas.card.landlocked}</dd>
				</div>
			{/if}
			{#if english(country, 'status') !== MEMBER}
				<div class="tile wide">
					<dt class="kicker">{m.atlas.card.status}</dt>
					<dd class="detail">{country.status}</dd>
				</div>
			{/if}
			{#if country.ownName}
				<div class="tile wide">
					<dt class="kicker">{m.atlas.card.ownName}</dt>
					<dd class="detail">{country.ownName}</dd>
				</div>
			{/if}
		</dl>

		{#if land}
			<!-- A country with a map of its own. -->
			<a class="btn" href={resolve(`/[land]`, { land: land.id })}>{land.tagline} ›</a>
		{/if}

		<details class="fold" bind:open={open.about}>
			<summary><strong>{m.atlas.card.about(nameInSentence(id))}</strong></summary>
			{#if blurb}
				<p class="about">{blurb}</p>
			{:else}
				<p class="about muted" role="status">{blurbs.waiting}</p>
			{/if}
		</details>
	{/if}

	{#if country && profile}
		<FactSheet
			{profile}
			groups={GROUPS}
			layersIn={(group) => layersIn(group as GroupId)}
			href={atlas}
			{onpick}
			bind:open
			others={country.kind === 'country' ? '' : 'places'}
			nearby={{ kind: 'continent', name: profile.continentName }}
			{span}
		/>

		<p class="muted fine">
			{#if span}{sayCardYears(span)}{/if}
			{supplied[0]}<a href={OWID.url} rel="external">{OWID.name}</a>{supplied[1]}
			{m.atlas.card.rankOne}
			{m.atlas.card.line}
			<a href={resolve('/sources')}>{m.atlas.common.sources}</a>
		</p>
	{:else if country}
		<p class="kicker" role="status">{figures.waiting}</p>
	{/if}

	<div class="stack-s">
		<h2 class="kicker">
			{neighbours.length ? m.atlas.card.neighbours(neighbours.length) : m.atlas.card.noNeighbours}
		</h2>
		<div class="row">
			{#each neighbours as nb (nb)}
				<button class="btn small" onclick={() => onpick(nb)}>{nameOf(nb)}</button>
			{/each}
		</div>
	</div>

	<hr class="rule" />

	{#if country}
		{@const continent = continentName(country.continent)}
		<div class="stack-s">
			<a
				class="btn primary"
				href={resolve(`/learn/[continent]?at=${id}`, { continent: country.continent })}
			>
				{m.atlas.card.learn(continent)}
			</a>
			<a class="btn" href={resolve('/quiz/[scope]', { scope: country.continent })}>
				{m.atlas.card.quiz(continent)}
			</a>
		</div>
	{:else}
		<p class="muted">
			{m.atlas.card.notInLesson}
		</p>
	{/if}
</div>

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

	/* Between the way back and the share button: it takes the room left, at the end. */
	.where {
		flex: 1;
		text-align: end;
	}
</style>
