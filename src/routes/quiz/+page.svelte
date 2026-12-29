<script lang="ts">
	import { m } from '#lib/i18n/index.ts';
	import { resolve } from '#lib/i18n/paths.ts';
	import Choice from '#lib/components/Choice.svelte';
	import GameSetup from '#lib/components/GameSetup.svelte';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { quizPool } from '#lib/data/countries.ts';
	import { GAMES } from '#lib/games/registry.ts';
	import { nameInSentence } from '#lib/geo.ts';
	import { recall } from '#lib/state/recent.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { roundLength, type QuizType } from '#lib/quiz.ts';
	import { placesName } from '#lib/scope.ts';

	const game = GAMES.find((g) => g.id === 'quiz')!;
	const TYPES: { id: QuizType; name: string; detail: string }[] = [
		{
			id: 'find',
			name: m.quiz.find.types.find,
			detail: m.quiz.find.findDetail(nameInSentence('peru'))
		},
		{ id: 'name', name: m.quiz.find.types.name, detail: m.quiz.find.nameDetail },
		{ id: 'mix', name: m.quiz.find.types.mix, detail: m.quiz.find.mixDetail }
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
		m.quiz.setup.summary(placesName(scope, territories), m.quiz.find.types[type])
	);
	recall(
		'quiz',
		() => settings,
		(kept) => {
			({ scope, territories, type, length } = kept);
		}
	);
</script>

<svelte:head><title>{m.shell.title(game.name)}</title></svelte:head>

<GameSetup
	game="quiz"
	about={m.quiz.find.about}
	label={m.quiz.setup.startQuestions(count)}
	href={resolve(`/quiz/[scope]?type=${type}&n=${length}${territories ? '&t=1' : ''}`, { scope })}
	{summary}
	{settings}
>
	<RoundSetup bind:scope bind:territories bind:length many={m.quiz.setup.questionCount}>
		<Choice legend={m.quiz.setup.questionType} bind:value={type} options={TYPES} />
	</RoundSetup>
</GameSetup>
