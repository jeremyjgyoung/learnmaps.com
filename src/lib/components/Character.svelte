<script lang="ts">
	// One of the pixel characters, drawn square by square. `size` should be a multiple of
	// 16, so that every square of the drawing is a whole number of pixels.
	import { CHARACTER, CHARACTERS, runsOf, SIZE } from '#lib/data/characters.ts';

	let {
		id,
		size = 32,
		locked = false,
		label
	}: {
		id: string;
		size?: number;
		/** Drawn greyed out: not yet unlocked. */
		locked?: boolean;
		/** What a screen reader calls it. Left out, it is decoration. */
		label?: string;
	} = $props();

	const character = $derived(CHARACTER[id] ?? CHARACTERS[0]);
	const runs = $derived(runsOf(character));
</script>

<svg
	class={{ locked }}
	width={size}
	height={size}
	viewBox="0 0 {SIZE} {SIZE}"
	shape-rendering="crispEdges"
	role={label ? 'img' : undefined}
	aria-label={label}
	aria-hidden={label ? undefined : 'true'}
>
	<rect width={SIZE} height={SIZE} fill={character.bg} />
	{#each runs as run (`${run.x},${run.y}`)}
		<rect x={run.x} y={run.y} width={run.w} height="1" fill={run.fill} />
	{/each}
</svg>

<style>
	svg {
		display: block;
		flex: none;
		border-radius: 22%;
	}

	.locked {
		filter: grayscale(1);
		opacity: 0.45;
	}
</style>
