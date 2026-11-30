<script lang="ts">
	// The figures the map can be shaded by, a group at a time.
	import { GROUPS, LAYER, layersIn, type GroupId } from '#lib/data/layers.ts';

	let { current, onpick }: { current: string | null; onpick: (id: string | null) => void } =
		$props();

	// The group on show is the one the map's layer belongs to, until another is chosen.
	let chosen = $state<GroupId | null>(null);
	const group = $derived(chosen ?? (current ? LAYER[current].group : GROUPS[0].id));
</script>

<div class="stack-s">
	<div class="row">
		{#each GROUPS as g (g.id)}
			<button class="btn small" aria-pressed={g.id === group} onclick={() => (chosen = g.id)}>
				{g.name}
			</button>
		{/each}
	</div>
	<div class="grid-2">
		{#each layersIn(group) as layer (layer.id)}
			<button
				class="option"
				aria-pressed={layer.id === current}
				onclick={() => onpick(layer.id === current ? null : layer.id)}
			>
				<strong>{layer.name}</strong>
				<span class="muted">{layer.unit}</span>
			</button>
		{/each}
	</div>
</div>
