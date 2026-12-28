<script lang="ts">
	// US states: find a state on the map, or name the one lit up. The Quiz, on the map of
	// the United States. States missed come back under Review.
	import { onDestroy } from 'svelte';
	import { resolve } from '$app/paths';
	import Choice from '#lib/components/Choice.svelte';
	import Choices from '#lib/components/Choices.svelte';
	import GameSetup from '#lib/components/GameSetup.svelte';
	import RoundPlay from '#lib/components/RoundPlay.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { STATE, STATES, statePool, US_SCOPES, USA, usScopeName } from '#lib/data/states.ts';
	import { nameOf } from '#lib/geo.ts';
	import { REVEAL_AFTER, roundLength, type QuizType } from '#lib/quiz.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { recall } from '#lib/state/recent.svelte.ts';
	import { pointOut, Round } from '#lib/state/round.svelte.ts';

	const TYPES: { id: QuizType; name: string; detail: string }[] = [
		{ id: 'find', name: 'Find on the map', detail: '"Find Ohio" — click the state' },
		{ id: 'name', name: 'Name the state', detail: 'One lights up — pick its name' },
		{ id: 'mix', name: 'Mix', detail: 'Both kinds, alternating' }
	];
	// How long a correct answer stays on screen before the next question appears.
	const ADVANCE_MS = 1600;
	// Wrong choices come from any state, wherever the round is set.
	const everywhere = STATES.map((s) => s.id);

	let scope = $state<string>(USA);
	let type = $state<QuizType>('find');
	let length = $state('10');
	let timer: ReturnType<typeof setTimeout> | undefined;

	const round = new Round();
	const question = $derived(round.question);
	const pool = $derived(statePool(scope).map((s) => s.id));
	const count = $derived(roundLength(length, pool.length));
	const title = $derived(usScopeName(scope));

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
		const { name, capital } = STATE[target];
		if (outcome.correct) {
			round.note = { tone: 'good', text: `Correct — ${name}. Capital: ${capital}.` };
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
			// Setting up, or the results: the states in play, with what was missed marked.
			setMap({
				sheet: 'usa',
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
				sheet: 'usa',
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
		'us-states',
		() => settings,
		(kept) => {
			({ scope, type, length } = kept);
		}
	);
</script>

<svelte:head><title>US states — Learn Maps</title></svelte:head>

{#if round.finished}
	<RoundResults
		kicker="US states · {title} · done"
		summary={round.summary}
		seconds={round.seconds}
		onreview={() => begin(round.missed, round.missed.length)}
		onagain={() => begin(pool, round.summary.total)}
	>
		<a class="btn" href={resolve('/usa/learn')}>Learn the states</a>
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
				<p class="muted">Click the state on the map.</p>
			{:else}
				<h1>Which state is highlighted?</h1>
			{/if}
		</div>

		{#if question.kind === 'name'}
			<Choices {round} onpick={pick} />
		{/if}
	</RoundPlay>
{:else}
	<GameSetup
		game="us-states"
		about="Find each state on the map of the United States, or name the one that lights up. States you miss come back under Review."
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
			<Choice legend="Where" bind:value={scope} options={US_SCOPES} />
			<Choice legend="Question type" bind:value={type} options={TYPES} />
		</RoundSetup>
	</GameSetup>
{/if}
