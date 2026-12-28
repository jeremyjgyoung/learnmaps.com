<script lang="ts">
	// Find one of a land's units on its map, or name the one lit up: the Quiz, on the
	// land's own map. Units missed come back under Review.
	import { onDestroy } from 'svelte';
	import { resolve } from '$app/paths';
	import Choice from '#lib/components/Choice.svelte';
	import Choices from '#lib/components/Choices.svelte';
	import GameSetup from '#lib/components/GameSetup.svelte';
	import RoundPlay from '#lib/components/RoundPlay.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { nameOf } from '#lib/geo.ts';
	import { capitalised, pool as poolOf, scopeName } from '#lib/lands.ts';
	import { REVEAL_AFTER, roundLength, type QuizType } from '#lib/quiz.ts';
	import { here } from '#lib/state/land.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { recall } from '#lib/state/recent.svelte.ts';
	import { pointOut, Round } from '#lib/state/round.svelte.ts';

	const land = here();
	const game = `${land.prefix}-states` as const;
	const TYPES: { id: QuizType; name: string; detail: string }[] = [
		{
			id: 'find',
			name: 'Find on the map',
			detail: `"Find ${land.example}" — click the ${land.one}`
		},
		{ id: 'name', name: `Name the ${land.one}`, detail: 'One lights up — pick its name' },
		{ id: 'mix', name: 'Mix', detail: 'Both kinds, alternating' }
	];
	// How long a correct answer stays on screen before the next question appears.
	const ADVANCE_MS = 1600;
	// Wrong choices come from any unit, wherever the round is set.
	const everywhere = land.units.map((u) => u.id);

	let scope = $state<string>(land.id);
	let type = $state<QuizType>('find');
	let length = $state('10');
	let timer: ReturnType<typeof setTimeout> | undefined;

	const round = new Round();
	const question = $derived(round.question);
	const pool = $derived(poolOf(land, scope).map((u) => u.id));
	const count = $derived(roundLength(length, pool.length));
	const title = $derived(scopeName(land, scope));

	onDestroy(() => clearTimeout(timer));

	function begin(ids: readonly string[] = pool, size = count) {
		clearTimeout(timer);
		round.begin(ids, type, size, everywhere);
		scrollTo(0, 0);
	}

	function pick(id: string) {
		if (!question) return;
		const { kind, target } = question;
		const outcome = round.answer(id);
		if (!outcome) return;
		const { name, capital } = land.unit[target];
		if (outcome.correct) {
			round.note = {
				tone: 'good',
				text: capital ? `Correct — ${name}. Capital: ${capital}.` : `Correct — ${name}.`
			};
			timer = setTimeout(next, ADVANCE_MS);
		} else if (kind === 'name') {
			round.note = { tone: 'bad', text: `Not ${nameOf(id)}. Try again.` };
		} else {
			const hint = outcome.neighbour
				? `So close — that's ${nameOf(id)}. ${name} is right next door.`
				: `That's ${nameOf(id)}.`;
			round.note = {
				tone: 'bad',
				text: outcome.reveal ? `${hint} Look for the pulsing outline.` : hint
			};
		}
	}

	function next() {
		clearTimeout(timer);
		round.next();
	}

	$effect(() => {
		const { answered: done, wrong } = round.state;
		if (!question) {
			// Setting up, or the results: the units in play, with what was missed marked.
			setMap({
				sheet: land.id,
				view: scope,
				scope: pool,
				colour: 'plain',
				names: round.finished,
				...round.missedOnMap
			});
		} else if (question.kind === 'find') {
			// The last wrong pick stays marked, and named, until the next pick.
			const last = done ? null : (wrong[wrong.length - 1] ?? null);
			setMap({
				sheet: land.id,
				view: scope,
				scope: pool,
				colour: 'plain',
				names: false,
				clickable: !done,
				onpick: pick,
				correct: done ? question.target : null,
				wrong: last,
				pulse: !done && wrong.length >= REVEAL_AFTER ? question.target : null,
				labels: done ? [question.target] : last ? [last] : []
			});
		} else {
			setMap({
				...pointOut(scope, pool, question.target),
				selected: done ? null : question.target,
				correct: done ? question.target : null,
				labels: done ? [question.target] : []
			});
		}
	});

	// The choices as they stand: kept for next time, and said in a line under Start.
	const settings = $derived({ scope, type, length });
	const summary = $derived(`${title} · ${TYPES.find((t) => t.id === type)!.name.toLowerCase()}`);
	recall(
		game,
		() => settings,
		(kept) => {
			({ scope, type, length } = kept);
		}
	);
</script>

<svelte:head><title>{land.games.states.name} — Learn Maps</title></svelte:head>

{#if round.finished}
	<RoundResults
		kicker="{land.games.states.name} · {title} · done"
		summary={round.summary}
		seconds={round.seconds}
		onreview={() => begin(round.missed, round.missed.length)}
		onagain={() => begin(pool, round.summary.total)}
	>
		<a class="btn" href={resolve(`/[land]/learn`, { land: land.id })}>Learn the {land.many}</a>
		<button class="btn" onclick={() => round.clear()}>Change game</button>
	</RoundResults>
{:else if question}
	<RoundPlay {round} onnext={next}>
		<div class="stack-s">
			<div class="top">
				<p class="kicker">Question {round.state.index + 1} of {round.questions.length} · {title}</p>
				<button class="btn small" onclick={() => round.clear()}>Quit</button>
			</div>
			{#if question.kind === 'find'}
				<h1>Find {nameOf(question.target)}</h1>
				<p class="muted">Click the {land.one} on the map.</p>
			{:else}
				<h1>Which {land.one} is highlighted?</h1>
			{/if}
		</div>

		{#if question.kind === 'name'}
			<Choices {round} onpick={pick} />
		{/if}
	</RoundPlay>
{:else}
	<GameSetup
		{game}
		about="Find each {land.one} on the map of {land.the}, or name the one that lights up. {capitalised(
			land.many
		)} you miss come back under Review."
		label="Start — {count} questions"
		onstart={() => begin()}
		{summary}
		{settings}
	>
		<RoundSetup
			bind:scope
			territories={false}
			bind:length
			many="How many questions"
			where={false}
			kinds={false}
		>
			{#if land.scopes.length > 1}
				<Choice legend="Where" bind:value={scope} options={land.scopes} />
			{/if}
			<Choice legend="Question type" bind:value={type} options={TYPES} />
		</RoundSetup>
	</GameSetup>
{/if}
