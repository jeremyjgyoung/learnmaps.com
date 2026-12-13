<script lang="ts">
	// A place's flag, from static/flags (copied there by `pnpm flags`). Nothing is drawn for
	// the few places with no flag file. The file is fetched only when the flag is shown.
	import { asset } from '$app/paths';
	import { flagPath, hasFlag } from '#lib/data/codes.ts';
	import { nameOf } from '#lib/geo.ts';

	let {
		id,
		width = 64,
		alt
	}: {
		id: string;
		/** In CSS pixels; the height follows at 3:2. */
		width?: number;
		/** What a screen reader hears. Set it when the name would give an answer away. */
		alt?: string;
	} = $props();
</script>

{#if hasFlag(id)}
	<img
		class="flag"
		src={asset(flagPath(id) as Parameters<typeof asset>[0])}
		alt={alt ?? `Flag of ${nameOf(id)}`}
		{width}
		height={Math.round((width * 2) / 3)}
		loading="lazy"
		decoding="async"
	/>
{/if}

<style>
	.flag {
		display: block;
		max-width: 100%;
		height: auto;
		aspect-ratio: 3 / 2;
		object-fit: cover;
		border: 1px solid var(--line);
		border-radius: 3px;
		background: var(--off);
	}
</style>
