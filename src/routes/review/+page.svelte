<script lang="ts">
	// Review: the places missed before, brought back on the day they are due. Each one
	// is asked as in the Quiz, found on the map or named, and its card moves on or back.
	import { onDestroy } from 'svelte';
	import { resolve } from '$app/paths';
	import Choices from '#lib/components/Choices.svelte';
	import RoundPlay from '#lib/components/RoundPlay.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import { COUNTRIES, COUNTRY } from '#lib/data/countries.ts';
	import { nameOf } from '#lib/geo.ts';
	import { REVEAL_AFTER } from '#lib/quiz.ts';
	import { addDays, countOf, dayOf, GAPS, splitKey } from '#lib/review.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { progress } from '#lib/state/progress.svelte.ts';
	import { pointOut, Round } from '#lib/state/round.svelte.ts';

	// A review is kept short; what is left over stays due for the next one.
	const MOST = 20;
	const ADVANCE_MS = 1600;

	const round = new Round();
	const question = $derived(round.question);
	const choices = COUNTRIES.map((c) => c.id);
	let timer: ReturnType<typeof setTimeout> | undefined;

	const due = $derived(
		progress
			.due('place')
			.map((key) => splitKey(key).id)
			.filter((id) => COUNTRY[id])
	);

	// What comes up on the days ahead.
	const ahead = $derived.by(() => {
		const today = dayOf(new Date());
		const tomorrow = addDays(today, 1);
		const week = addDays(today, 7);
		const days = Object.entries(progress.cards)
			.filter(([key]) => splitKey(key).skill === 'place')
			.map(([, card]) => card.due)
			.filter((day) => day > today);
		return {
			tomorrow: days.filter((d) => d === tomorrow).length,
			week: days.filter((d) => d > tomorrow && d <= week).length,
			later: days.filter((d) => d > week).length
		};
	});

	onDestroy(() => clearTimeout(timer));

	function begin(ids: readonly string[]) {
		clearTimeout(timer);
		round.begin(ids, 'mix', Math.min(MOST, ids.length), choices);
		scrollTo(0, 0);
	}

	function pick(id: string) {
		if (!question) return;
		const outcome = round.answer(id);
		if (!outcome) return;
		const { name, capital } = COUNTRY[question.target];
		if (outcome.correct) {
			round.note = { tone: 'good', text: `Correct — ${name}. Capital: ${capital}.` };
			timer = setTimeout(next, ADVANCE_MS);
		} else if (question.kind === 'name') {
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
		if (!question) {
			const shown = round.finished ? round.missed : due;
			setMap({
				view: 'world',
				colour: 'plain',
				outline: shown,
				labels: shown.length <= 6 ? shown : []
			});
			return;
		}
		const { answered: done, wrong } = round.state;
		const continent = COUNTRY[question.target].continent;
		if (question.kind === 'find') {
			const last = done ? null : (wrong[wrong.length - 1] ?? null);
			// Found on its own continent: the whole world would make specks of too many places.
			setMap({
				view: continent,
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
				...pointOut('world', [], question.target),
				selected: done ? null : question.target,
				correct: done ? question.target : null,
				labels: done ? [question.target] : []
			});
		}
	});
</script>

<svelte:head><title>Review — Learn Maps</title></svelte:head>

{#if round.finished}
	<RoundResults
		kicker="Review · done"
		summary={round.summary}
		seconds={round.seconds}
		onagain={() => begin(due.length ? due : round.questions.map((q) => q.target))}
	>
		<a class="btn" href={resolve('/play')}>Back to Play</a>
	</RoundResults>
{:else if question}
	<RoundPlay {round} onnext={next}>
		<div class="stack-s">
			<div class="top">
				<p class="kicker">Review · {round.state.index + 1} of {round.questions.length}</p>
				<button class="btn small" onclick={() => round.clear()}>Quit</button>
			</div>
			{#if question.kind === 'find'}
				<h1>Find {nameOf(question.target)}</h1>
				<p class="muted">Click the country on the map.</p>
			{:else}
				<h1>Which country is highlighted?</h1>
			{/if}
		</div>

		{#if question.kind === 'name'}
			<Choices {round} onpick={pick} />
		{/if}
	</RoundPlay>
{:else}
	<div class="stack">
		<div class="stack-s">
			<p class="kicker">Review</p>
			<h1>
				{#if !progress.ready}
					Looking for what is due…
				{:else if due.length}
					{countOf('place', due.length)} to look at again today
				{:else}
					Nothing to look at again today
				{/if}
			</h1>
			<p class="muted">
				A place you miss in any game comes back the next day. Get it right first time and it comes
				back after {GAPS.slice(1, -1).join(', ')} and then {GAPS[GAPS.length - 1]} days, until you know
				it.
			</p>
		</div>

		{#if due.length}
			<button class="btn primary" onclick={() => begin(due)}>
				Start — {Math.min(MOST, due.length)}
				{due.length > MOST ? `of ${due.length}` : ''} places
			</button>
		{:else if progress.ready}
			<a class="btn primary" href={resolve('/play')}>Play a game</a>
		{/if}

		{#if ahead.tomorrow || ahead.week || ahead.later}
			<div class="stack-s">
				<h2 class="kicker">Coming up</h2>
				<ul class="stack-s">
					{#if ahead.tomorrow}<li>{countOf('place', ahead.tomorrow)} tomorrow</li>{/if}
					{#if ahead.week}<li>{countOf('place', ahead.week)} later this week</li>{/if}
					{#if ahead.later}<li>{countOf('place', ahead.later)} after that</li>{/if}
				</ul>
			</div>
		{/if}
	</div>
{/if}
