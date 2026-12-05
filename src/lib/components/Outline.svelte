<script lang="ts" module>
	type Outlines = { size: number; paths: Record<string, string> };

	// Loaded the first time a shape is shown, then kept: only the Shapes game needs it.
	let loading: Promise<Outlines> | undefined;
</script>

<script lang="ts">
	// One country drawn on its own, filling the frame: no map, no neighbours, no scale.
	import { onMount } from 'svelte';
	import { fade } from 'svelte/transition';

	let {
		id,
		label = 'Outline of the country to name'
	}: {
		id: string;
		/** What a screen reader is told, when the outline is not a secret. */
		label?: string;
	} = $props();

	let outlines = $state.raw<Outlines | null>(null);
	let failed = $state(false);

	onMount(() => {
		loading ??= import('#lib/data/generated/outlines.json').then((m) => m.default);
		loading
			.then((loaded) => (outlines = loaded))
			.catch(() => {
				loading = undefined;
				failed = true;
			});
	});
</script>

{#if outlines}
	{#key id}
		<svg
			viewBox="0 0 {outlines.size} {outlines.size}"
			role="img"
			aria-label={label}
			in:fade={{ duration: 200 }}
		>
			<path d={outlines.paths[id]} />
		</svg>
	{/key}
{:else}
	<p class="kicker" role="status">
		{failed ? 'Could not load the outline. Reload to try again.' : 'Drawing the outline…'}
	</p>
{/if}

<style>
	svg {
		position: absolute;
		inset: 12px;
		width: calc(100% - 24px);
		height: calc(100% - 24px);
	}

	/* The stroke keeps islands too small to fill visible as dots. */
	path {
		fill: var(--primary);
		stroke: var(--primary);
		stroke-width: 2px;
		stroke-linejoin: round;
		vector-effect: non-scaling-stroke;
	}

	p {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
	}
</style>
