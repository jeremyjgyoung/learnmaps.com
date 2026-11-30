<script lang="ts">
	// The Shapes game: a country is shown as a bare outline and has to be named. Once it
	// is named (or given up on), the map comes back and shows where it is.
	import GuessBox from '#lib/components/GuessBox.svelte';
	import ProgressDots from '#lib/components/ProgressDots.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { COUNTRY, continentName, isContinent, quizPool } from '#lib/data/countries.ts';
	import { nameOf, neighboursOf } from '#lib/geo.ts';
	import { hintsFor, shapePool, type Level } from '#lib/guess.ts';
	import {
		advance,
		answer,
		buildRound,
		giveUp,
		isFirstTry,
		startRound,
		summarize,
		type Question,
		type Result,
		type RoundState
	} from '#lib/quiz.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { progress } from '#lib/state/progress.svelte.ts';

	type Mode = 'type' | 'pick';
	const MODES: { id: Mode; name: string; detail: string }[] = [
		{ id: 'type', name: 'Type the name', detail: 'A hint after each wrong guess' },
		{ id: 'pick', name: 'Pick from four', detail: 'Easier: one of four names is right' }
	];

	const LEVELS: { id: Level | 'all'; name: string; detail: string }[] = [
		{ id: 'easy', name: 'Easy', detail: 'The biggest countries and best-known shapes' },
		{ id: 'medium', name: 'Medium', detail: 'Mid-sized countries and shapes that stand out' },
		{ id: 'hard', name: 'Hard', detail: 'Small countries and plain shapes' },
		{ id: 'all', name: 'All', detail: 'Every one of them' }
	];

	let scope = $state('world');
	let territories = $state(false);
	let level = $state<Level | 'all'>('easy');
	let mode = $state<Mode>('type');
	let length = $state('10');

	let playing = $state(false);
	let questions = $state.raw<Question[]>([]);
	let round = $state.raw<RoundState>(startRound());
	let note = $state<{ tone: 'good' | 'bad'; text: string } | null>(null);
	let seconds = $state(0);
	let startedAt = 0;
	let nextButton = $state<HTMLButtonElement>();

	const title = $derived(
		(isContinent(scope) ? continentName(scope) : 'Everywhere') +
			(level === 'all' ? '' : `, ${level}`)
	);
	const poolFor = (where: string, withTerritories: boolean) =>
		shapePool(where, withTerritories, level);
	const pool = $derived(poolFor(scope, territories).map((c) => c.id));
	// Any place of the kind being played can be guessed, wherever the round is set.
	const places = $derived(quizPool('world', territories));
	const count = $derived(length === 'all' ? pool.length : Math.min(Number(length), pool.length));

	const question = $derived<Question | undefined>(playing ? questions[round.index] : undefined);
	const finished = $derived(playing && round.index >= questions.length);
	const summary = $derived(summarize(questions, round));
	const target = $derived(question ? COUNTRY[question.target] : undefined);
	const hints = $derived(
		target ? hintsFor(target, neighboursOf(target.id).map(nameOf), scope === 'world') : []
	);
	// One guess per hint, and a last one after the final hint.
	const guessesLeft = $derived(hints.length + 1 - round.wrong.length);
	// Named by the learner, as opposed to shown to them.
	const found = $derived(round.answered && !last()?.shown);

	function last(): Result | undefined {
		return round.results[round.results.length - 1];
	}

	function begin(ids: readonly string[], size: number) {
		questions = buildRound({
			pool: ids,
			type: 'name',
			length: size,
			rng: Math.random,
			all: places.map((c) => c.id),
			neighbours: neighboursOf,
			group: (id) => COUNTRY[id].continent
		});
		round = startRound();
		note = null;
		startedAt = Date.now();
		playing = true;
		// Start is at the foot of a long form; the outline is at the top of the page.
		scrollTo(0, 0);
	}

	function finish(state: RoundState, tone: 'good' | 'bad', lead: string) {
		if (!target) return;
		round = state;
		progress.record(target.id, isFirstTry(state.results[state.results.length - 1]));
		note = { tone, text: `${lead} Capital: ${target.capital}.` };
	}

	function pick(id: string) {
		if (!question || !target) return;
		const outcome = answer(question, round, id, neighboursOf);
		if (outcome.state === round) return;
		if (outcome.correct) return finish(outcome.state, 'good', `Correct — ${target.name}.`);
		round = outcome.state;
		if (mode === 'type' && guessesLeft <= 0) return reveal();
		note = {
			tone: 'bad',
			text: outcome.neighbour ? `Not ${nameOf(id)}, but it borders it.` : `Not ${nameOf(id)}.`
		};
	}

	function reveal() {
		if (!question || !target) return;
		finish(giveUp(question, round), 'bad', `It is ${target.name}.`);
	}

	function next() {
		round = advance(round);
		note = null;
		if (round.index >= questions.length) seconds = Math.round((Date.now() - startedAt) / 1000);
	}

	$effect(() => {
		if (round.answered) nextButton?.focus();
	});

	$effect(() => {
		if (!question) {
			// Setting up, or the results: the plain map, with what was missed marked.
			const missed = finished ? summary.missed.map((r) => r.target) : [];
			setMap({
				view: scope,
				scope: pool,
				colour: 'plain',
				names: finished,
				outline: missed,
				labels: missed.length <= 6 ? missed : []
			});
		} else if (!round.answered) {
			setMap({ view: scope, shape: question.target, colour: 'plain', names: false });
		} else {
			// Answered: show where it is. A small country can be a speck, so move in on it.
			setMap({
				view: scope === 'world' ? COUNTRY[question.target].continent : scope,
				scope: scope === 'world' ? null : pool,
				colour: 'plain',
				names: false,
				focus: question.target,
				correct: found ? question.target : null,
				selected: found ? null : question.target,
				labels: [question.target]
			});
		}
	});
</script>

<svelte:head><title>Shapes — Learn Maps</title></svelte:head>

{#if finished}
	<RoundResults
		kicker="Shapes · {title} · done"
		{summary}
		{seconds}
		onreview={() =>
			begin(
				summary.missed.map((r) => r.target),
				summary.missed.length
			)}
		onagain={() => begin(pool, summary.total)}
	>
		<button class="btn" onclick={() => (playing = false)}>Change game</button>
	</RoundResults>
{:else if question && target}
	<div class="stack">
		<div class="stack-s">
			<div class="round-top">
				<p class="kicker">Shape {round.index + 1} of {questions.length} · {title}</p>
				<button class="btn small" onclick={() => (playing = false)}>Quit</button>
			</div>
			<h1>
				{round.answered ? target.name : `Which ${territories ? 'place' : 'country'} is this?`}
			</h1>
		</div>

		{#if mode === 'pick'}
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
		{:else if !round.answered}
			<div class="stack-s">
				<GuessBox {places} tried={round.wrong} onpick={pick} />
				<p class="kicker">
					{guessesLeft === 1 ? 'Last guess' : `${guessesLeft} guesses left`}
				</p>
			</div>
		{/if}

		{#if mode === 'type' && round.wrong.length}
			<ul class="row" aria-label="Wrong guesses">
				{#each round.wrong as id (id)}
					<li class="chip tried">{nameOf(id)}</li>
				{/each}
			</ul>
		{/if}

		<p
			class="feedback"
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
		{:else if mode === 'type'}
			{#if round.wrong.length}
				<dl class="stack-s" aria-label="Hints">
					{#each hints.slice(0, round.wrong.length) as hint (hint.label)}
						<div class="tile">
							<dt class="kicker">{hint.label}</dt>
							<dd>{hint.value}</dd>
						</div>
					{/each}
				</dl>
			{/if}
			<button class="btn" onclick={reveal}>Show the answer</button>
		{/if}

		<div class="round-foot">
			<ProgressDots total={questions.length} results={round.results.map(isFirstTry)} />
			<span class="chip kicker">{summary.firstTry}/{round.results.length} first try</span>
		</div>
	</div>
{:else}
	<div class="stack">
		<div class="stack-s">
			<p class="kicker">Shapes</p>
			<h1>Name the country from its shape</h1>
			<p class="muted">
				You see one outline, with no map around it and nothing to show how big it is. Name it, then
				see where it is.
			</p>
		</div>

		<RoundSetup bind:scope bind:territories bind:length many="How many shapes" pool={poolFor}>
			<fieldset>
				<legend class="kicker">How hard</legend>
				<div class="grid-2">
					{#each LEVELS as l (l.id)}
						<label class="option">
							<input type="radio" bind:group={level} value={l.id} />
							<strong>{l.name}</strong>
							<span class="muted">{l.detail}</span>
						</label>
					{/each}
				</div>
			</fieldset>

			<fieldset>
				<legend class="kicker">How to answer</legend>
				<div class="grid-2">
					{#each MODES as m (m.id)}
						<label class="option">
							<input type="radio" bind:group={mode} value={m.id} />
							<strong>{m.name}</strong>
							<span class="muted">{m.detail}</span>
						</label>
					{/each}
				</div>
			</fieldset>
		</RoundSetup>

		<button class="btn primary" disabled={!count} onclick={() => begin(pool, count)}>
			{count ? `Start — ${count} ${count === 1 ? 'shape' : 'shapes'}` : 'No shapes in this choice'}
		</button>
	</div>
{/if}

<style>
	.tried {
		text-decoration: line-through;
		color: var(--ink-2);
	}
</style>
