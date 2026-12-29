<script lang="ts">
	// A tile that says how much is due for review today, shown only when something is.
	import { m } from '#lib/i18n/index.ts';
	import { resolve } from '#lib/i18n/paths.ts';
	import { SKILLS } from '#lib/review.ts';
	import { progress } from '#lib/state/progress.svelte.ts';

	const counts = $derived(
		SKILLS.map((s) => ({ skill: s.id, n: progress.due(s.id).length })).filter((c) => c.n > 0)
	);
</script>

{#if counts.length}
	<a class="card due" href={resolve('/review')}>
		<span class="kicker">{m.round.review.title}</span>
		<strong>{m.round.review.link(counts)}</strong>
	</a>
{/if}

<style>
	.due {
		border-color: var(--primary);
	}
</style>
