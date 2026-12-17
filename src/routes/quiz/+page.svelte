<script lang="ts">
	import { resolve } from '$app/paths';
	import Choice from '#lib/components/Choice.svelte';
	import GameSetup from '#lib/components/GameSetup.svelte';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { placesName, quizPool } from '#lib/data/countries.ts';
	import { recall } from '#lib/state/recent.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { roundLength, type QuizType } from '#lib/quiz.ts';

	const TYPES: { id: QuizType; name: string; detail: string }[] = [
		{ id: 'find', name: 'Find on the map', detail: '"Find Peru" — click the country' },
		{ id: 'name', name: 'Name the country', detail: 'One lights up — pick its name' },
		{ id: 'mix', name: 'Mix', detail: 'Both kinds, alternating' }
	];

	let scope = $state('world');
	let territories = $state(false);
	let type = $state<QuizType>('find');
	let length = $state('10');

	const pool = $derived(quizPool(scope, territories));
	const count = $derived(roundLength(length, pool.length));

	$effect(() => {
		setMap({ view: scope, scope: pool.map((c) => c.id), colour: 'plain', names: false });
	});

	// The choices as they stand: kept for next time, and said in a line under Start.
	const settings = $derived({ scope, territories, type, length });
	const summary = $derived(
		`${placesName(scope, territories)} · ${TYPES.find((t) => t.id === type)!.name.toLowerCase()}`
	);
	recall(
		'quiz',
		() => settings,
		(kept) => {
			({ scope, territories, type, length } = kept);
		}
	);
</script>

<svelte:head><title>Quiz — Learn Maps</title></svelte:head>

<GameSetup
	game="quiz"
	about="Find each country on the map, or name the one that lights up. Countries you miss come back under Review."
	label="Start — {count} questions"
	href={resolve(`/quiz/[scope]?type=${type}&n=${length}${territories ? '&t=1' : ''}`, { scope })}
	{summary}
	{settings}
>
	<RoundSetup bind:scope bind:territories bind:length many="How many questions">
		<Choice legend="Question type" bind:value={type} options={TYPES} />
	</RoundSetup>
</GameSetup>
