<script lang="ts">
	import { onDestroy, untrack } from 'svelte';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import ProgressDots from '#lib/components/ProgressDots.svelte';
	import ScoreRing from '#lib/components/ScoreRing.svelte';
	import { COUNTRY, continentName, isContinent, quizPool } from '#lib/data/countries.ts';
	import { nameOf, neighboursOf } from '#lib/geo.ts';
	import {
		advance,
		answer,
		buildRound,
		REVEAL_AFTER,
		startRound,
		summarize,
		type Question,
		type QuizType,
		type RoundState
	} from '#lib/quiz.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { progress } from '#lib/state/progress.svelte.ts';
	import type { PageProps } from './$types';

	// How long a correct answer stays on screen before the next question appears.
	const ADVANCE_MS = 1600;

	let { data }: PageProps = $props();

	const scope = $derived(data.scope);
	const title = $derived(isContinent(scope) ? continentName(scope) : 'Everywhere');
	// `?t=1` adds territories and disputed areas to the countries.
	const territories = $derived(page.url.searchParams.get('t') === '1');
	const pool = $derived(quizPool(scope, territories).map((c) => c.id));
	// Wrong answer choices come from the same kind of place the quiz is about.
	const choices = $derived(quizPool('world', territories).map((c) => c.id));

	let type = $state<QuizType>('find');
	let questions = $state.raw<Question[]>([]);
	let round = $state.raw<RoundState>(startRound());
	let lastWrong = $state<string | null>(null);
	let note = $state<{ tone: 'good' | 'bad'; text: string } | null>(null);
	let seconds = $state(0);
	let startedAt = 0;
	let timer: ReturnType<typeof setTimeout> | undefined;
	let nextButton = $state<HTMLButtonElement>();

	const question = $derived<Question | undefined>(questions[round.index]);
	const finished = $derived(questions.length > 0 && round.index >= questions.length);
	const summary = $derived(summarize(questions, round));

	// (Re)start whenever the scope or the settings in the address change.
	$effect(() => {
		const params = page.url.searchParams;
		const wanted = params.get('type');
		const n = params.get('n');
		const ids = pool;
		untrack(() => {
			type = wanted === 'name' || wanted === 'mix' ? wanted : 'find';
			begin(ids, n === 'all' ? ids.length : Number(n) || 10);
		});
	});

	onDestroy(() => clearTimeout(timer));

	function begin(ids: readonly string[], length: number) {
		clearTimeout(timer);
		questions = buildRound({
			pool: ids,
			type,
			length,
			rng: Math.random,
			all: choices,
			neighbours: neighboursOf,
			group: (id) => COUNTRY[id].continent
		});
		round = startRound();
		lastWrong = null;
		note = null;
		startedAt = Date.now();
	}

	function pick(id: string) {
		if (!question) return;
		const outcome = answer(question, round, id, neighboursOf);
		if (outcome.state === round) return;
		round = outcome.state;
		const target = COUNTRY[question.target];
		if (outcome.correct) {
			progress.record(target.id, round.results[round.results.length - 1].wrong.length === 0);
			lastWrong = null;
			note = { tone: 'good', text: `Correct — ${target.name}. Capital: ${target.capital}.` };
			timer = setTimeout(next, ADVANCE_MS);
		} else if (question.kind === 'name') {
			note = { tone: 'bad', text: `Not ${nameOf(id)}. Try again.` };
		} else {
			lastWrong = id;
			const hint = outcome.neighbour
				? `So close — that's ${nameOf(id)}. ${target.name} is right next door.`
				: `That's ${nameOf(id)}.`;
			note = {
				tone: 'bad',
				text: outcome.reveal ? `${hint} Look for the pulsing outline.` : hint
			};
		}
	}

	function next() {
		clearTimeout(timer);
		round = advance(round);
		lastWrong = null;
		note = null;
		if (round.index >= questions.length) seconds = Math.round((Date.now() - startedAt) / 1000);
	}

	$effect(() => {
		if (round.answered) nextButton?.focus();
	});

	$effect(() => {
		if (!question) {
			// Before the round starts and on the results screen: show what was missed.
			setMap({
				view: scope,
				scope: pool,
				colour: 'plain',
				outline: summary.missed.map((r) => r.target),
				labels: summary.missed.length <= 6 ? summary.missed.map((r) => r.target) : []
			});
		} else if (question.kind === 'find') {
			const done = round.answered;
			setMap({
				view: scope,
				scope: pool,
				colour: 'plain',
				names: false,
				clickable: !done,
				onpick: pick,
				correct: done ? question.target : null,
				wrong: lastWrong,
				pulse: !done && round.wrong.length >= REVEAL_AFTER ? question.target : null,
				labels: done ? [question.target] : lastWrong ? [lastWrong] : []
			});
		} else {
			// A highlighted country can be a speck on the world map, so zoom to its continent.
			setMap({
				view: scope === 'world' ? COUNTRY[question.target].continent : scope,
				scope: scope === 'world' ? null : pool,
				colour: 'plain',
				names: false,
				selected: round.answered ? null : question.target,
				focus: question.target,
				correct: round.answered ? question.target : null,
				labels: round.answered ? [question.target] : []
			});
		}
	});

	const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
</script>

<svelte:head><title>Quiz: {title} — Learn Maps</title></svelte:head>

{#if finished}
	<div class="stack">
		<div class="stack-s">
			<p class="kicker">Quiz · {title} · done</p>
			<h1>{summary.missed.length ? 'Round complete' : 'Perfect round'}</h1>
		</div>

		<ScoreRing value={summary.firstTry} total={summary.total} />

		<dl class="grid-2">
			<div class="tile">
				<dt class="kicker">Accuracy</dt>
				<dd>{Math.round(summary.accuracy * 100)}%</dd>
			</div>
			<div class="tile">
				<dt class="kicker">Time</dt>
				<dd>{clock(seconds)}</dd>
			</div>
		</dl>

		{#if summary.missed.length}
			<div class="stack-s">
				<h2 class="kicker">Worth another look</h2>
				<ul class="stack-s">
					{#each summary.missed as miss (miss.target)}
						<li class="tile miss">
							<strong>{nameOf(miss.target)}</strong>
							<span class="muted">you picked {miss.wrong.map((id) => nameOf(id)).join(', ')}</span>
						</li>
					{/each}
				</ul>
			</div>
		{/if}

		<div class="stack-s">
			{#if summary.missed.length}
				<button
					class="btn primary"
					onclick={() =>
						begin(
							summary.missed.map((r) => r.target),
							summary.missed.length
						)}
				>
					Review the {summary.missed.length} you missed
				</button>
			{/if}
			<button
				class="btn"
				class:primary={!summary.missed.length}
				onclick={() => begin(pool, summary.total)}
			>
				Play again
			</button>
			{#if isContinent(scope)}
				<a class="btn" href={resolve('/learn/[continent]', { continent: scope })}>Learn {title}</a>
			{/if}
			<a class="btn" href={resolve('/quiz')}>Change quiz</a>
		</div>
	</div>
{:else if question}
	<div class="stack">
		<div class="stack-s">
			<div class="top">
				<p class="kicker">Question {round.index + 1} of {questions.length} · {title}</p>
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
			<div class="stack-s">
				{#each question.options as option (option)}
					{@const right = round.answered && option === question.target}
					<button
						class="btn choice"
						class:right
						class:struck={round.wrong.includes(option)}
						disabled={round.wrong.includes(option) || (round.answered && !right)}
						onclick={() => pick(option)}
					>
						{nameOf(option)}
					</button>
				{/each}
			</div>
		{/if}

		<p
			class="note"
			class:good={note?.tone === 'good'}
			class:bad={note?.tone === 'bad'}
			role="status"
		>
			{note?.text ?? ''}
		</p>

		{#if round.answered}
			<button class="btn primary" bind:this={nextButton} onclick={next}>
				{round.index + 1 === questions.length ? 'See results' : 'Next ›'}
			</button>
		{/if}

		<div class="foot">
			<ProgressDots total={questions.length} results={round.results.map((r) => !r.wrong.length)} />
			<span class="chip kicker">{summary.firstTry}/{round.results.length} first try</span>
		</div>
	</div>
{:else}
	<p class="kicker" role="status">Setting up your quiz…</p>
{/if}

<style>
	.top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
	}

	.choice {
		justify-content: flex-start;
		font-size: 16px;
	}

	.choice.right {
		background: var(--good);
		border-color: var(--good);
		color: #fff;
		opacity: 1;
	}

	.choice.struck {
		text-decoration: line-through;
	}

	.note {
		min-height: 2.8em;
		font-weight: 700;
	}

	.note.good {
		color: var(--good);
	}

	.note.bad {
		color: var(--bad);
	}

	.foot {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.chip {
		padding: 6px 10px;
		border: var(--bw) solid var(--line);
		border-radius: 8px;
		background: var(--paper);
		letter-spacing: 0;
		text-transform: none;
		white-space: nowrap;
	}

	.miss {
		display: flex;
		flex-direction: column;
		padding: 10px 14px;
	}

	.miss strong {
		margin: 0;
	}

	.miss .muted {
		font-size: 13px;
	}
</style>
