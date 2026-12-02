<script lang="ts">
	import { onDestroy, untrack } from 'svelte';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import Choices from '#lib/components/Choices.svelte';
	import RoundPlay from '#lib/components/RoundPlay.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import { COUNTRY, isContinent, quizPool, scopeName } from '#lib/data/countries.ts';
	import { nameOf } from '#lib/geo.ts';
	import { REVEAL_AFTER, roundLength, type QuizType } from '#lib/quiz.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { pointOut, Round } from '#lib/state/round.svelte.ts';
	import type { PageProps } from './$types';

	// How long a correct answer stays on screen before the next question appears.
	const ADVANCE_MS = 1600;

	let { data }: PageProps = $props();

	const scope = $derived(data.scope);
	const title = $derived(scopeName(scope));
	// `?t=1` adds territories and disputed areas to the countries.
	const territories = $derived(page.url.searchParams.get('t') === '1');
	const pool = $derived(quizPool(scope, territories).map((c) => c.id));
	// Wrong answer choices come from the same kind of place the quiz is about.
	const choices = $derived(quizPool('world', territories).map((c) => c.id));

	const round = new Round();
	const question = $derived(round.question);
	let type: QuizType = 'find';
	let timer: ReturnType<typeof setTimeout> | undefined;

	// (Re)start whenever the scope or the settings in the address change.
	$effect(() => {
		const params = page.url.searchParams;
		const wanted = params.get('type');
		const n = params.get('n');
		const ids = pool;
		untrack(() => {
			type = wanted === 'name' || wanted === 'mix' ? wanted : 'find';
			begin(ids, roundLength(n, ids.length));
		});
	});

	onDestroy(() => clearTimeout(timer));

	function begin(ids: readonly string[], length: number) {
		clearTimeout(timer);
		round.begin(ids, type, length, choices);
	}

	function pick(id: string) {
		if (!question) return;
		const { kind, target } = question;
		const outcome = round.answer(id);
		if (!outcome) return;
		const { name, capital } = COUNTRY[target];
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
			// Before the round starts and on the results screen: show what was missed.
			setMap({ view: scope, scope: pool, colour: 'plain', ...round.missedOnMap });
		} else if (question.kind === 'find') {
			// The last wrong pick stays marked, and named, until the next pick.
			const last = done ? null : (wrong[wrong.length - 1] ?? null);
			setMap({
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
</script>

<svelte:head><title>Quiz: {title} — Learn Maps</title></svelte:head>

{#if round.finished}
	<RoundResults
		kicker="Quiz · {title} · done"
		summary={round.summary}
		seconds={round.seconds}
		onreview={() => begin(round.missed, round.missed.length)}
		onagain={() => begin(pool, round.summary.total)}
	>
		{#if isContinent(scope)}
			<a class="btn" href={resolve('/learn/[continent]', { continent: scope })}>Learn {title}</a>
		{/if}
		<a class="btn" href={resolve('/quiz')}>Change quiz</a>
	</RoundResults>
{:else if question}
	<RoundPlay {round} onnext={next}>
		<div class="stack-s">
			<div class="top">
				<p class="kicker">Question {round.state.index + 1} of {round.questions.length} · {title}</p>
				<a class="btn small" href={resolve('/quiz')}>Quit</a>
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
	<p class="kicker" role="status">Setting up your quiz…</p>
{/if}
