<script lang="ts">
	import { LICENCES, SOURCES, type Source, type SourceId } from '#lib/data/sources.ts';

	// The works some data comes from: each one's name, who publishes it and its licence.
	let { ids }: { ids: readonly SourceId[] } = $props();

	const sources = $derived(ids.map((id): Source & { id: SourceId } => ({ id, ...SOURCES[id] })));
</script>

<ul class="fine">
	{#each sources as s (s.id)}
		<li>
			<a href={s.url} rel="external"><bdi>{s.work}</bdi></a>, <bdi>{s.by}</bdi>.
			{#if s.licence}
				<a class="licence" href={LICENCES[s.licence]} rel="external license">{s.licence}</a>.
			{/if}
			{#if s.note}<span class="muted" dir="auto">{s.note}</span>{/if}
			{#if s.notice}<span class="muted" dir="auto">{s.notice}</span>{/if}
		</li>
	{/each}
</ul>

<style>
	ul {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	/* A notice can have an address in it, longer than a phone is wide. */
	li {
		overflow-wrap: anywhere;
	}

	.licence {
		font-family: var(--mono);
		font-size: 12px;
		white-space: nowrap;
	}
</style>
