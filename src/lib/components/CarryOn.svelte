<script lang="ts">
	// The lesson to pick up again: the continent last opened, or failing that the one
	// furthest along. It opens on the first country not yet seen. A continent that is
	// finished, or not begun, is not offered.
	import { resolve } from '$app/paths';
	import { CONTINENTS, countriesIn } from '#lib/data/countries.ts';
	import { progress } from '#lib/state/progress.svelte.ts';
	import { recent } from '#lib/state/recent.svelte.ts';

	/** Drawn as the thing to do first (on Learn), not as one tile among others (on the home page). */
	let { strong = false }: { strong?: boolean } = $props();

	const lesson = $derived.by(() => {
		const begun = CONTINENTS.map((c) => {
			const places = countriesIn(c.id);
			const next = places.find((p) => !progress.get(p.id).seen);
			return { ...c, total: places.length, seen: progress.seenIn(c.id), next };
		}).filter((c) => c.seen > 0 && c.next);
		return (
			begun.find((c) => c.id === recent.lesson) ?? begun.sort((a, b) => b.seen - a.seen)[0] ?? null
		);
	});
</script>

{#if lesson?.next}
	<a
		class="card"
		class:strong
		href={resolve(`/learn/[continent]?at=${lesson.next.id}`, { continent: lesson.id })}
	>
		<span class="kicker">{strong ? 'Where you left off' : 'Carry on learning'}</span>
		<strong>{strong ? `Carry on with ${lesson.name}` : lesson.name}</strong>
		<span class="muted">{lesson.seen} of {lesson.total} seen</span>
		{#if !strong}
			<span class="bar"><span style:width="{(lesson.seen / lesson.total) * 100}%"></span></span>
		{/if}
	</a>
{:else if !strong && progress.ready}
	<a class="card" href={resolve('/learn')}>
		<span class="kicker">New here?</span>
		<strong>Learn a continent</strong>
		<span class="muted">Its countries, one at a time. No scores.</span>
	</a>
{/if}
