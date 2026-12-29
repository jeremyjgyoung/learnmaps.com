<script lang="ts">
	// A place's flag. A country's comes from static/flags (copied there by `pnpm flags`)
	// and is 3:2; a state's or a province's comes from static/state-flags (`pnpm
	// usa:flags`, `pnpm land:flags`) and keeps its own shape. Nothing is drawn for the few places with no flag file. The file is fetched
	// only when the flag is shown.
	import { asset } from '$app/paths';
	import { flagPath, hasFlag } from '#lib/data/codes.ts';
	import { nameInSentence } from '#lib/geo.ts';
	import { m } from '#lib/i18n/index.ts';
	import { landHolding } from '#lib/lands.ts';

	let {
		id,
		width = 64,
		alt
	}: {
		id: string;
		/** In CSS pixels; a country's height follows at 3:2, a state's at its flag's own shape. */
		width?: number;
		/** What a screen reader hears. Set it when the name would give an answer away. */
		alt?: string;
	} = $props();

	// The flag of a land's unit, by how wide and high its picture is.
	const own = $derived(landHolding(id)?.flags[id]);
	const path = $derived(own ? `/state-flags/${id}.webp` : hasFlag(id) ? flagPath(id) : null);
	const [across, up] = $derived(own ?? [3, 2]);
</script>

{#if path}
	<img
		class="flag"
		src={asset(path as Parameters<typeof asset>[0])}
		alt={alt ?? m.quiz.flags.flagOf(nameInSentence(id))}
		{width}
		height={Math.round((width * up) / across)}
		style:aspect-ratio="{across} / {up}"
		loading="lazy"
		decoding="async"
	/>
{/if}

<style>
	.flag {
		display: block;
		max-width: 100%;
		height: auto;
		object-fit: cover;
		border: 1px solid var(--line);
		border-radius: 3px;
		background: var(--off);
	}
</style>
