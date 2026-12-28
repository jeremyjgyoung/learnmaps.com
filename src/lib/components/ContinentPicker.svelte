<script lang="ts">
	// Where to learn: a card for each continent, with how much of its lesson has been
	// seen. A lesson on a figure can also be on the whole world, which comes first.
	import { resolve } from '$app/paths';
	import { CONTINENTS, countriesIn, quizPool, type ContinentId } from '#lib/data/countries.ts';
	import { isFigureTopic, lessonKey, PLACES, TOP, WORLD, type Topic } from '#lib/learn.ts';
	import { progress } from '#lib/state/progress.svelte.ts';
	import { recent } from '#lib/state/recent.svelte.ts';

	let {
		topic = PLACES,
		onhover
	}: { topic?: Topic; onhover?: (continent: ContinentId | null) => void } = $props();

	const cards = $derived.by(() => {
		if (!isFigureTopic(topic)) {
			return CONTINENTS.map((c) => ({
				...c,
				href: resolve('/learn/[continent]', { continent: c.id }),
				hover: c.id as ContinentId | null,
				seen: progress.seenIn(c.id),
				total: countriesIn(c.id).length,
				note: ''
			}));
		}
		// How many countries a figure's lesson has is known once it has been opened; until
		// then it is every country of the continent, or the world's top twenty.
		return [{ id: WORLD, name: 'The world' }, ...CONTINENTS].map((c) => {
			const kept = recent.lessons[lessonKey(topic.id, c.id)];
			return {
				...c,
				href: resolve('/learn/[continent]/[topic]', { continent: c.id, topic: topic.id }),
				hover: c.id === WORLD ? null : (c.id as ContinentId),
				seen: kept?.seen ?? 0,
				total: kept?.of ?? (c.id === WORLD ? TOP : quizPool(c.id, false).length),
				note: c.id === WORLD ? `The top ${TOP} · ` : ''
			};
		});
	});
</script>

<ul class="grid-2">
	{#each cards as c (c.id)}
		<li class:wide={c.id === WORLD}>
			<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- resolved above -->
			<a
				class="card"
				href={c.href}
				onpointerenter={() => onhover?.(c.hover)}
				onpointerleave={() => onhover?.(null)}
				onfocus={() => onhover?.(c.hover)}
				onblur={() => onhover?.(null)}
			>
				<strong>{c.name}</strong>
				<span class="muted">{c.note}{c.seen} of {c.total} seen</span>
				<span class="bar"><span style:width="{(c.seen / c.total) * 100}%"></span></span>
			</a>
		</li>
	{/each}
</ul>

<style>
	.bar {
		margin-top: auto;
	}

	.wide {
		grid-column: 1 / -1;
	}
</style>
