<script lang="ts">
	import { resolve } from '$app/paths';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { quizPool } from '#lib/data/countries.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import type { QuizType } from '#lib/quiz.ts';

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
	const count = $derived(length === 'all' ? pool.length : Math.min(Number(length), pool.length));

	$effect(() => {
		setMap({ view: scope, scope: pool.map((c) => c.id), colour: 'plain', names: false });
	});
</script>

<svelte:head><title>Quiz — Learn Maps</title></svelte:head>

<div class="stack">
	<div class="stack-s">
		<p class="kicker">Quiz mode</p>
		<h1>Set up your quiz</h1>
	</div>

	<RoundSetup bind:scope bind:territories bind:length many="How many questions">
		<fieldset>
			<legend class="kicker">Question type</legend>
			<div class="stack-s">
				{#each TYPES as t (t.id)}
					<label class="option">
						<input type="radio" bind:group={type} value={t.id} />
						<strong>{t.name}</strong>
						<span class="muted">{t.detail}</span>
					</label>
				{/each}
			</div>
		</fieldset>
	</RoundSetup>

	<a
		class="btn primary"
		href={resolve(`/quiz/[scope]?type=${type}&n=${length}${territories ? '&t=1' : ''}`, { scope })}
	>
		Start — {count} questions
	</a>
</div>
