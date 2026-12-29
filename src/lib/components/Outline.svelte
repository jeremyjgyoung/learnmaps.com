<script lang="ts" module>
	import { sheetFor, type Outlines, type SheetId } from '#lib/sheets.ts';

	// A sheet's outlines are loaded the first time one is shown, then kept: only the
	// games that show a bare outline need them.
	const loading: Partial<Record<SheetId, Promise<Outlines>>> = {};
</script>

<script lang="ts">
	// One place drawn on its own, filling the frame: no map, no neighbours, no scale.
	import { fade } from 'svelte/transition';
	import { m } from '#lib/i18n/index.ts';

	let {
		id,
		sheet = 'world',
		label = m.quiz.map.outlineToName(m.quiz.noun.country)
	}: {
		id: string;
		/** The sheet the place is on. */
		sheet?: SheetId;
		/** What a screen reader is told, when the outline is not a secret. */
		label?: string;
	} = $props();

	let loaded = $state.raw<Partial<Record<SheetId, Outlines>>>({});
	let failed = $state(false);
	const outlines = $derived(loaded[sheet] ?? null);

	$effect(() => {
		const from = sheet;
		failed = false;
		(loading[from] ??= sheetFor(from).outlines())
			.then((all) => (loaded = { ...loaded, [from]: all }))
			.catch(() => {
				delete loading[from];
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
		{failed ? m.quiz.map.outlineFailed : m.quiz.map.outlineLoading}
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
