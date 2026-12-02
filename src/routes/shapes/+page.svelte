<script lang="ts">
	// The Shapes game: a country is shown as a bare outline and has to be named. Once it
	// is named (or given up on), the map comes back and shows where it is.
	import Choices from '#lib/components/Choices.svelte';
	import GuessBox from '#lib/components/GuessBox.svelte';
	import RoundPlay from '#lib/components/RoundPlay.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { COUNTRY, quizPool, scopeName } from '#lib/data/countries.ts';
	import { nameOf, neighboursOf } from '#lib/geo.ts';
	import { hintsFor, shapePool, type Level } from '#lib/guess.ts';
	import { roundLength } from '#lib/quiz.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { pointOut, Round } from '#lib/state/round.svelte.ts';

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

	// No round means the game is being set up.
	const round = new Round();

	const title = $derived(scopeName(scope) + (level === 'all' ? '' : `, ${level}`));
	const poolFor = (where: string, withTerritories: boolean) =>
		shapePool(where, withTerritories, level);
	const pool = $derived(poolFor(scope, territories).map((c) => c.id));
	// Any place of the kind being played can be guessed, wherever the round is set.
	const places = $derived(quizPool('world', territories));
	const count = $derived(roundLength(length, pool.length));

	const question = $derived(round.question);
	const target = $derived(question ? COUNTRY[question.target] : undefined);
	const hints = $derived(
		target ? hintsFor(target, neighboursOf(target.id).map(nameOf), scope === 'world') : []
	);
	// One guess per hint, and a last one after the final hint.
	const guessesLeft = $derived(hints.length + 1 - round.state.wrong.length);
	// Named by the learner, as opposed to shown to them.
	const found = $derived(
		round.state.answered && !round.state.results[round.state.results.length - 1]?.shown
	);

	function begin(ids: readonly string[], size: number) {
		round.begin(
			ids,
			'name',
			size,
			places.map((c) => c.id)
		);
		// Start is at the foot of a long form; the outline is at the top of the page.
		scrollTo(0, 0);
	}

	// The question is over: say so, and what the capital is.
	function finish(tone: 'good' | 'bad', lead: string) {
		if (target) round.note = { tone, text: `${lead} Capital: ${target.capital}.` };
	}

	function pick(id: string) {
		const outcome = round.answer(id);
		if (!outcome || !target) return;
		if (outcome.correct) return finish('good', `Correct — ${target.name}.`);
		if (mode === 'type' && guessesLeft <= 0) return reveal();
		round.note = {
			tone: 'bad',
			text: outcome.neighbour ? `Not ${nameOf(id)}, but it borders it.` : `Not ${nameOf(id)}.`
		};
	}

	function reveal() {
		if (!target) return;
		round.giveUp();
		finish('bad', `It is ${target.name}.`);
	}

	$effect(() => {
		if (!question) {
			// Setting up, or the results: the plain map, with what was missed marked.
			setMap({
				view: scope,
				scope: pool,
				colour: 'plain',
				names: round.finished,
				...round.missedOnMap
			});
		} else if (!round.state.answered) {
			setMap({ view: scope, shape: question.target, colour: 'plain', names: false });
		} else {
			// Answered: show where it is.
			setMap({
				...pointOut(scope, pool, question.target),
				correct: found ? question.target : null,
				selected: found ? null : question.target,
				labels: [question.target]
			});
		}
	});
</script>

<svelte:head><title>Shapes — Learn Maps</title></svelte:head>

{#if round.finished}
	<RoundResults
		kicker="Shapes · {title} · done"
		summary={round.summary}
		seconds={round.seconds}
		onreview={() => begin(round.missed, round.missed.length)}
		onagain={() => begin(pool, round.summary.total)}
	>
		<button class="btn" onclick={() => round.clear()}>Change game</button>
	</RoundResults>
{:else if question && target}
	<RoundPlay {round}>
		<div class="stack-s">
			<div class="top">
				<p class="kicker">Shape {round.state.index + 1} of {round.questions.length} · {title}</p>
				<button class="btn small" onclick={() => round.clear()}>Quit</button>
			</div>
			<h1>
				{round.state.answered ? target.name : `Which ${territories ? 'place' : 'country'} is this?`}
			</h1>
		</div>

		{#if mode === 'pick'}
			<Choices {round} onpick={pick} />
		{:else if !round.state.answered}
			<div class="stack-s">
				<GuessBox {places} tried={round.state.wrong} onpick={pick} />
				<p class="kicker">
					{guessesLeft === 1 ? 'Last guess' : `${guessesLeft} guesses left`}
				</p>
			</div>
		{/if}

		{#if mode === 'type' && round.state.wrong.length}
			<ul class="row" aria-label="Wrong guesses">
				{#each round.state.wrong as id (id)}
					<li class="chip tried">{nameOf(id)}</li>
				{/each}
			</ul>
		{/if}

		{#snippet pending()}
			{#if mode === 'type'}
				{#if round.state.wrong.length}
					<dl class="stack-s" aria-label="Hints">
						{#each hints.slice(0, round.state.wrong.length) as hint (hint.label)}
							<div class="tile">
								<dt class="kicker">{hint.label}</dt>
								<dd>{hint.value}</dd>
							</div>
						{/each}
					</dl>
				{/if}
				<button class="btn" onclick={reveal}>Show the answer</button>
			{/if}
		{/snippet}
	</RoundPlay>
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
