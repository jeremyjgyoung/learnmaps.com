<script lang="ts">
	// A tile that says how much is due for review today, shown only when something is.
	import { resolve } from '$app/paths';
	import { countOf, SKILLS } from '#lib/review.ts';
	import { progress } from '#lib/state/progress.svelte.ts';

	const counts = $derived(
		SKILLS.map((s) => ({ skill: s.id, n: progress.due(s.id).length })).filter((c) => c.n > 0)
	);
</script>

{#if counts.length}
	<a class="card due" href={resolve('/review')}>
		<span class="kicker">Review</span>
		<strong>{counts.map((c) => countOf(c.skill, c.n)).join(', ')} to look at again</strong>
	</a>
{/if}

<style>
	.due {
		border-color: var(--primary);
	}
</style>
