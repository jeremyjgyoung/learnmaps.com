<script lang="ts">
	// A place's figures, as its card lists them: what it stands out for, every figure by
	// kind with where each puts it among the others, and the places most like it. The same
	// for a country among the countries and a state among the states.
	import type { Measure } from '#lib/data/layers.ts';
	import { ordinal, sayShare, write } from '#lib/figures.ts';
	import { nameOf } from '#lib/geo.ts';
	import { sayStandout, type Fact, type Profile, type Standout } from '#lib/profile.ts';

	let {
		profile,
		groups,
		layersIn,
		href,
		onpick,
		open = $bindable(),
		others = '',
		nearby
	}: {
		profile: Profile;
		/** The kinds of figure, in the order they are listed. */
		groups: readonly { id: string; name: string }[];
		layersIn: (group: string) => readonly Measure[];
		/** Where a figure leads: the map coloured by it, with this place picked. */
		href: (layer: Measure) => string;
		onpick: (id: string) => void;
		/** Which kinds are unfolded, by id. They stay so from one place to the next. */
		open: Record<string, boolean>;
		/** What it is ranked among, when that needs saying: " places" for a territory. */
		others?: string;
		/** Where it stands out when not among them all: "in Africa", "in the Midwest". */
		nearby: string;
	} = $props();

	// How many of the things a place stands out for are shown.
	const STANDOUTS = 4;

	const layers = $derived(groups.flatMap((g) => layersIn(g.id)));
	const standouts = $derived(profile.standouts.filter((s) => s.notable).slice(0, STANDOUTS));

	// "26th of 197" for a country; a territory is placed among every place on the map.
	function rank(fact: Fact): string {
		return `${ordinal(fact.rank.place)} of ${fact.rank.of}${others}`;
	}

	// "the 2nd highest of 197", "the lowest in Africa".
	function among(standout: Standout): string {
		return `${sayStandout(standout, ordinal)} ${standout.within === 'world' ? `of ${standout.of}` : nearby}`;
	}
</script>

{#if standouts.length}
	<div class="stack-s">
		<h2 class="kicker">Stands out for</h2>
		<div class="grid-2">
			{#each standouts as standout (standout.layer)}
				{@const l = layers.find((layer) => layer.id === standout.layer)}
				{#if l}
					<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- resolved by the card -->
					<a class="tile fact" href={href(l)}>
						<span class="kicker">{l.name}</span>
						<strong>{write(l, profile.facts[l.id].value)}</strong>
						<span class="muted fine">{among(standout)}</span>
					</a>
				{/if}
			{/each}
		</div>
	</div>
{/if}

<div class="stack-s">
	<div class="top">
		<h2 class="kicker">All its figures</h2>
		<span class="muted fine">Pick one to see it on the map</span>
	</div>
	{#each groups as group (group.id)}
		<!-- A crop the place doesn't grow is left out, and so is a group left with nothing. -->
		{@const listed = layersIn(group.id).filter((l) => l.id in profile.facts || !l.sparse)}
		{#if listed.length}
			<details class="fold" bind:open={open[group.id]}>
				<summary><strong>{group.name}</strong></summary>
				<ul>
					{#each listed as l (l.id)}
						{@const fact = profile.facts[l.id]}
						<li>
							<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- resolved by the card -->
							<a class="line" href={href(l)}>
								<span class="what">{l.name}</span>
								{#if fact}
									<span class="number">{write(l, fact.value)}</span>
									<!-- Where it stands among the others: the lowest at the left. -->
									<span class="track" aria-hidden="true">
										<i style:left="{fact.percentile * 100}%"></i>
									</span>
									<span class="muted fine">
										{rank(fact)}{fact.share !== null
											? ` · ${sayShare(fact.share)} of the total`
											: ''}
									</span>
								{:else}
									<span class="number muted">No figure</span>
								{/if}
							</a>
						</li>
					{/each}
				</ul>
			</details>
		{/if}
	{/each}
</div>

{#if profile.peers.length}
	<div class="stack-s">
		<div class="top">
			<h2 class="kicker">Most like it</h2>
			<span class="muted fine">Across all the figures</span>
		</div>
		<div class="row">
			{#each profile.peers as peer (peer)}
				<button class="btn small" onclick={() => onpick(peer)}>{nameOf(peer)}</button>
			{/each}
		</div>
	</div>
{/if}

<style>
	/* A figure is a link: it opens the map coloured by that figure, with this place picked. */
	.fact {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 4px;
		text-decoration: none;
	}

	.fact strong {
		margin: 0;
	}

	.fact:hover {
		border-color: var(--ink);
	}

	.fold li {
		border-top: 1px solid var(--off);
	}

	.line {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		gap: 2px 12px;
		align-items: center;
		padding: 8px 14px;
		text-decoration: none;
	}

	.line:hover {
		background: var(--land);
	}

	.what {
		font-weight: 700;
		line-height: 1.2;
	}

	.number {
		font-family: var(--mono);
		font-weight: 600;
		text-align: right;
		white-space: nowrap;
	}

	.number.muted {
		font-weight: 400;
		font-size: 13px;
	}

	.track {
		position: relative;
		height: 2px;
		margin: 6px 5px;
		background: var(--line);
	}

	.track i {
		position: absolute;
		top: 50%;
		width: 10px;
		height: 10px;
		border: 2px solid var(--card);
		border-radius: 50%;
		background: var(--primary);
		translate: -50% -50%;
	}

	.line .fine {
		text-align: right;
		white-space: nowrap;
	}
</style>
