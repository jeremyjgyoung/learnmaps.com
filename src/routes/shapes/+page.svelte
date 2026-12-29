<script lang="ts">
	// The Shapes game: a country is shown as a bare outline and has to be named. Once it
	// is named (or given up on), the map comes back and shows where it is.
	import Choices from '#lib/components/Choices.svelte';
	import GuessBox from '#lib/components/GuessBox.svelte';
	import RoundPlay from '#lib/components/RoundPlay.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import Choice from '#lib/components/Choice.svelte';
	import GameSetup from '#lib/components/GameSetup.svelte';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { recall } from '#lib/state/recent.svelte.ts';
	import { COUNTRY, quizPool } from '#lib/data/countries.ts';
	import { GAMES } from '#lib/games/registry.ts';
	import { nameInSentence, nameOf, neighboursOf } from '#lib/geo.ts';
	import { hintsFor, shapePool, type Level } from '#lib/guess.ts';
	import { m } from '#lib/i18n/index.ts';
	import { roundLength } from '#lib/quiz.ts';
	import { placesName, scopeName } from '#lib/scope.ts';
	import { guessLabel, hintAndGuesses } from '#lib/spoken.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { pointOut, Round } from '#lib/state/round.svelte.ts';

	type Mode = 'type' | 'pick';
	const game = GAMES.find((g) => g.id === 'shapes')!;
	const say = m.quiz.shapes;
	const MODES = (['type', 'pick'] as const).map((id) => ({
		id,
		name: say.modes[id],
		detail: say.modeDetails[id]
	}));

	const LEVELS = (['easy', 'medium', 'hard', 'all'] as const).map((id) => ({
		id,
		name: say.levels[id],
		detail: say.levelDetails[id]
	}));

	let scope = $state('world');
	let territories = $state(false);
	let level = $state<Level | 'all'>('easy');
	let mode = $state<Mode>('type');
	let length = $state('10');

	// No round means the game is being set up.
	const round = new Round();

	const title = $derived(
		level === 'all'
			? scopeName(scope)
			: m.quiz.play.whereAndChoice(scopeName(scope), say.levels[level])
	);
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
	function finish(tone: 'good' | 'bad') {
		if (!target) return;
		const text = tone === 'good' ? say.correct : say.answer;
		round.note = { tone, text: text(nameInSentence(target.id), target.capital) };
	}

	function pick(id: string) {
		const outcome = round.answer(id);
		if (!outcome || !target) return;
		if (outcome.correct) return finish('good');
		if (mode === 'type' && guessesLeft <= 0) return reveal();
		// The hint this wrong guess brings up and the guesses left are shown below the box.
		// A screen reader is told them with the verdict, in one go.
		const hint = mode === 'type' ? hints[round.state.wrong.length - 1] : undefined;
		round.note = {
			tone: 'bad',
			text: outcome.neighbour ? say.close(nameOf(id)) : say.notCorrect(nameOf(id)),
			heard: hint && hintAndGuesses(hint.label, hint.value, guessesLeft)
		};
	}

	function reveal() {
		if (!target) return;
		round.giveUp();
		finish('bad');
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

	// The choices as they stand: kept for next time, and said in a line under Start.
	const settings = $derived({ scope, territories, level, mode, length });
	const summary = $derived(
		m.quiz.setup.summaryWithLevel(
			placesName(scope, territories),
			level === 'all' ? say.allLevels : say.levels[level],
			say.modes[mode]
		)
	);
	recall(
		'shapes',
		() => settings,
		(kept) => {
			({ scope, territories, level, mode, length } = kept);
		}
	);
</script>

<svelte:head><title>{m.shell.title(game.name)}</title></svelte:head>

{#if round.finished}
	<RoundResults
		kicker={m.quiz.play.complete(game.name, title)}
		summary={round.summary}
		seconds={round.seconds}
		onreview={() => begin(round.missed, round.missed.length)}
		onagain={() => begin(pool, round.summary.total)}
	>
		<button class="btn" onclick={() => round.clear()}>{m.quiz.play.changeGame}</button>
	</RoundResults>
{:else if question && target}
	<RoundPlay {round}>
		<div class="stack-s">
			<div class="top">
				<p class="kicker">
					{say.shape(round.state.index + 1, round.questions.length, title)}
				</p>
				<button class="btn small" onclick={() => round.clear()}>{m.quiz.play.quit}</button>
			</div>
			<h1>
				{round.state.answered ? target.name : territories ? say.whichPlace : say.whichCountry}
			</h1>
		</div>

		{#if mode === 'pick'}
			<Choices {round} onpick={pick} />
		{:else if !round.state.answered}
			<div class="stack-s">
				<GuessBox
					{places}
					tried={round.state.wrong}
					onpick={pick}
					label={guessLabel(territories ? m.quiz.noun.place : m.quiz.noun.country)}
				/>
				<p class="kicker">
					{guessesLeft === 1 ? say.lastGuess : say.guessesLeft(guessesLeft)}
				</p>
			</div>
		{/if}

		{#if mode === 'type' && round.state.wrong.length}
			<ul class="row" aria-label={say.wrongGuesses}>
				{#each round.state.wrong as id (id)}
					<li class="chip tried">{nameOf(id)}</li>
				{/each}
			</ul>
		{/if}

		{#snippet pending()}
			{#if mode === 'type'}
				{#if round.state.wrong.length}
					<dl class="stack-s" aria-label={say.hints}>
						{#each hints.slice(0, round.state.wrong.length) as hint (hint.label)}
							<div class="tile">
								<dt class="kicker">{hint.label}</dt>
								<dd>{hint.value}</dd>
							</div>
						{/each}
					</dl>
				{/if}
				<button class="btn" onclick={reveal}>{m.quiz.play.showAnswer}</button>
			{/if}
		{/snippet}
	</RoundPlay>
{:else}
	<GameSetup
		game="shapes"
		about={say.about}
		label={count ? m.quiz.setup.startShapes(count) : m.quiz.setup.noShapes}
		onstart={() => begin(pool, count)}
		disabled={!count}
		{summary}
		{settings}
	>
		<RoundSetup
			bind:scope
			bind:territories
			bind:length
			many={m.quiz.setup.shapeCount}
			pool={poolFor}
		>
			<Choice legend={m.quiz.setup.level} bind:value={level} options={LEVELS} />

			<Choice legend={m.quiz.setup.howToAnswer} bind:value={mode} options={MODES} />
		</RoundSetup>
	</GameSetup>
{/if}

<style>
	.tried {
		text-decoration: line-through;
		color: var(--ink-2);
	}
</style>
