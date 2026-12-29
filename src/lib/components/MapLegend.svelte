<script lang="ts">
	// The key under the map: what the shades of a data layer stand for, or what the
	// colours say about the learner's progress. A plain map has no key.
	import { m } from '#lib/i18n/index.ts';
	import { map } from '#lib/state/map.svelte.ts';
</script>

{#if map.shade && !map.key}
	<!-- The scale is a row of colours: a screen reader gets what it means in one line. -->
	<ul class="kicker">
		<li class="visually-hidden">{m.atlas.legend.scale}</li>
		<li class="of" aria-hidden="true">{m.atlas.legend.less}</li>
		{#each map.shade.key, i (i)}
			<li aria-hidden="true"><i style:background="var(--shade-{i + 1})"></i></li>
		{/each}
		<li class="of" aria-hidden="true">{m.atlas.legend.more}</li>
		{#if !map.shade.bare}<li><i class="none"></i>{m.atlas.common.noData}</li>{/if}
	</ul>
{:else if map.shade}
	<ul class="kicker">
		<li class="of">{map.shade.title}</li>
		<!-- A shade a game does not use has no words and is left out of the key. -->
		{#each map.shade.key as text, i (i)}
			{#if text}<li><i style:background="var(--shade-{i + 1})"></i>{text}</li>{/if}
		{/each}
		{#if !map.shade.bare}<li><i class="none"></i>{m.atlas.common.noData}</li>{/if}
	</ul>
{:else if map.colour === 'progress'}
	<ul class="kicker">
		<li><i style:background="var(--land)"></i>{m.atlas.legend.notStarted}</li>
		<li><i style:background="var(--mid)"></i>{m.atlas.legend.seen}</li>
		<li><i style:background="var(--primary)"></i>{m.atlas.legend.known}</li>
		<li><i class="sel" style:background="var(--select)"></i>{m.atlas.legend.selected}</li>
	</ul>
{/if}

<style>
	ul {
		display: flex;
		flex-wrap: wrap;
		gap: 8px 20px;
		padding: 0 4px;
		text-transform: none;
		letter-spacing: 0;
	}

	li {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	i {
		width: 14px;
		height: 14px;
		border-radius: 3px;
		border: 1px solid var(--stroke);
	}

	.sel {
		border: 2px solid var(--ink);
	}

	.of {
		color: var(--ink);
		font-weight: 600;
	}

	.none {
		background: repeating-linear-gradient(45deg, var(--off) 0 3px, var(--hatch) 3px 4.5px);
	}
</style>
