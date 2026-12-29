<script lang="ts">
	// The lesson to pick up again. A lesson on a figure (population, size) is offered when
	// it was the last one opened and is not yet finished. Otherwise it is the lesson on
	// places: the continent last opened, or failing that the one furthest along, opening
	// on the first country not yet seen. A continent that is finished, or not begun, is
	// not offered.
	import { m } from '#lib/i18n/index.ts';
	import { resolve } from '#lib/i18n/paths.ts';
	import { CONTINENTS, countriesIn } from '#lib/data/countries.ts';
	import { continentOf, figureTopic, isWhere, topicName } from '#lib/learn.ts';
	import { progress } from '#lib/state/progress.svelte.ts';
	import { recent } from '#lib/state/recent.svelte.ts';

	/** Drawn as the thing to do first (on Learn), not as one tile among others (on the home page). */
	let { strong = false }: { strong?: boolean } = $props();

	const figure = $derived.by(() => {
		const [id, where] = recent.last?.split(':') ?? [];
		const topic = figureTopic(id);
		const kept = recent.last ? recent.lessons[recent.last] : undefined;
		if (!topic || !where || !isWhere(where) || !kept || kept.seen >= kept.of) return null;
		return { topic, where, ...kept };
	});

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

{#if figure}
	<a
		class={['card', { strong }]}
		href={resolve('/learn/[continent]/[topic]', {
			continent: figure.where,
			topic: figure.topic.id
		})}
	>
		<span class="kicker">{strong ? m.learn.common.lastLesson : m.learn.continueCard.kicker}</span>
		<strong>
			{strong
				? m.learn.continueCard.continueFigure(topicName(figure.topic), continentOf(figure.where))
				: m.learn.continueCard.figure(topicName(figure.topic), continentOf(figure.where))}
		</strong>
		<span class="muted">{m.learn.common.seen(figure.seen, figure.of)}</span>
		{#if !strong}
			<span class="bar"><span style:width="{(figure.seen / figure.of) * 100}%"></span></span>
		{/if}
	</a>
{:else if lesson?.next}
	<a
		class={['card', { strong }]}
		href={resolve(`/learn/[continent]?at=${lesson.next.id}`, { continent: lesson.id })}
	>
		<span class="kicker">{strong ? m.learn.common.lastLesson : m.learn.continueCard.kicker}</span>
		<strong>{strong ? m.learn.common.continueWith(lesson.name) : lesson.name}</strong>
		<span class="muted">{m.learn.common.seen(lesson.seen, lesson.total)}</span>
		{#if !strong}
			<span class="bar"><span style:width="{(lesson.seen / lesson.total) * 100}%"></span></span>
		{/if}
	</a>
{:else if !strong && progress.ready}
	<a class="card" href={resolve('/learn')}>
		<span class="kicker">{m.learn.continueCard.newHere}</span>
		<strong>{m.learn.continueCard.learnContinent}</strong>
		<span class="muted">{m.learn.continueCard.aboutLesson}</span>
	</a>
{/if}
