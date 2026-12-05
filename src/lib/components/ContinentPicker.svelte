<script lang="ts">
	import { resolve } from '$app/paths';
	import { CONTINENTS, countriesIn, type ContinentId } from '#lib/data/countries.ts';
	import { progress } from '#lib/state/progress.svelte.ts';

	let { onhover }: { onhover?: (continent: ContinentId | null) => void } = $props();
</script>

<ul class="grid-2">
	{#each CONTINENTS as c (c.id)}
		{@const total = countriesIn(c.id).length}
		{@const seen = progress.seenIn(c.id)}
		<li>
			<a
				class="card"
				href={resolve('/learn/[continent]', { continent: c.id })}
				onpointerenter={() => onhover?.(c.id)}
				onpointerleave={() => onhover?.(null)}
				onfocus={() => onhover?.(c.id)}
				onblur={() => onhover?.(null)}
			>
				<strong>{c.name}</strong>
				<span class="muted">{seen} of {total} seen</span>
				<span class="bar"><span style:width="{(seen / total) * 100}%"></span></span>
			</a>
		</li>
	{/each}
</ul>

<style>
	.bar {
		margin-top: auto;
	}
</style>
