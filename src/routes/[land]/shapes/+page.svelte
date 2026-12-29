<script lang="ts">
	// Shapes of a land's units: one is shown as a bare outline and has to be named. Once
	// it is named (or given up on), the map comes back and shows where it is.
	import Choice from '#lib/components/Choice.svelte';
	import Choices from '#lib/components/Choices.svelte';
	import GameSetup from '#lib/components/GameSetup.svelte';
	import GuessBox from '#lib/components/GuessBox.svelte';
	import RoundPlay from '#lib/components/RoundPlay.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { GAMES } from '#lib/games/registry.ts';
	import { nameInSentence, nameOf, neighboursOf } from '#lib/geo.ts';
	import { neighbourHint } from '#lib/guess.ts';
	import { m } from '#lib/i18n/index.ts';
	import { english } from '#lib/i18n/overlay.ts';
	import { pool as poolOf, regionName, scopeName } from '#lib/lands.ts';
	import { roundLength } from '#lib/quiz.ts';
	import { guessLabel, hintAndGuesses } from '#lib/spoken.ts';
	import { here } from '#lib/state/land.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { recall } from '#lib/state/recent.svelte.ts';
	import { pointOut, Round } from '#lib/state/round.svelte.ts';

	type Mode = 'type' | 'pick';
	type Hint = { label: string; value: string };

	const say = m.quiz.shapes;
	const MODES = (['type', 'pick'] as const).map((id) => ({
		id,
		name: say.modes[id],
		detail: say.modeDetails[id]
	}));
	const land = here();
	const game = `${land.prefix}-shapes` as const;
	const name = land.games.shapes?.name ?? GAMES.find((g) => g.id === 'shapes')!.name;
	// Any unit can be guessed, wherever the round is set. Its code counts as its name.
	const places = land.units.map((u) => ({
		id: u.id,
		name: u.name,
		also: [u.code, ...(u.also ?? []), english(u, 'name')]
	}));
	const everywhere = land.units.map((u) => u.id);

	let scope = $state<string>(land.id);
	let mode = $state<Mode>('type');
	let length = $state('10');

	// No round means the game is being set up.
	const round = new Round();
	const title = $derived(scopeName(land, scope));
	// A speck, or a unit in scattered pieces, has no outline worth naming.
	const pool = $derived(
		poolOf(land, scope)
			.filter((u) => u.shapes)
			.map((u) => u.id)
	);
	const count = $derived(roundLength(length, pool.length));

	const question = $derived(round.question);
	const target = $derived(question ? land.unit[question.target] : undefined);
	// Hints, vaguest first; each wrong guess shows the next one. The region is no hint
	// when the round is about one region.
	const hints = $derived.by<Hint[]>(() => {
		if (!target) return [];
		const borders = neighboursOf(target.id)
			.filter((id) => land.unit[id])
			.map(nameOf);
		return [
			...(scope === land.id && land.regions.length
				? [{ label: land.regionLabel, value: regionName(land, target.region) }]
				: []),
			{
				label: say.hintNeighbours,
				value: neighbourHint(borders) ?? say.noOtherUnit(land.one)
			},
			// A capital with the unit's own name would give the answer away.
			...(target.capital && target.askCapital
				? [{ label: m.atlas.unit.capital(land.id), value: target.capital }]
				: [])
		];
	});
	// One guess per hint, and a last one after the final hint.
	const guessesLeft = $derived(hints.length + 1 - round.state.wrong.length);
	// Named by the learner, as opposed to shown to them.
	const found = $derived(
		round.state.answered && !round.state.results[round.state.results.length - 1]?.shown
	);

	function begin(ids: readonly string[], size: number) {
		round.begin(ids, 'name', size, everywhere);
		// Start is at the foot of a long form; the outline is at the top of the page.
		scrollTo(0, 0);
	}

	// The question is over: say so, and what the capital is.
	function finish(tone: 'good' | 'bad') {
		if (!target) return;
		const { capital } = target;
		const text =
			tone === 'good'
				? capital
					? say.correct(nameInSentence(target.id), capital)
					: say.correctNoCapital(nameInSentence(target.id))
				: capital
					? say.answer(nameInSentence(target.id), capital)
					: say.answerNoCapital(nameInSentence(target.id));
		round.note = { tone, text };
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
				sheet: land.id,
				view: scope,
				scope: pool,
				colour: 'plain',
				names: round.finished,
				...round.missedOnMap
			});
		} else if (!round.state.answered) {
			setMap({
				sheet: land.id,
				view: scope,
				shape: question.target,
				colour: 'plain',
				names: false
			});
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
	const settings = $derived({ scope, mode, length });
	const summary = $derived(m.quiz.setup.summary(title, say.modes[mode]));
	recall(
		game,
		() => settings,
		(kept) => {
			({ scope, mode, length } = kept);
		}
	);
</script>

<svelte:head><title>{m.shell.title(name)}</title></svelte:head>

{#if round.finished}
	<RoundResults
		kicker={m.quiz.play.complete(name, title)}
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
			<h1>{round.state.answered ? target.name : say.whichUnit(land.one)}</h1>
		</div>

		{#if mode === 'pick'}
			<Choices {round} onpick={pick} />
		{:else if !round.state.answered}
			<div class="stack-s">
				<GuessBox
					{places}
					tried={round.state.wrong}
					onpick={pick}
					placeholder={m.quiz.guessBox.typeUnit(land.one)}
					label={guessLabel(land.one)}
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
		{game}
		about={say.aboutLand(land.one)}
		label={m.quiz.setup.startShapes(count)}
		onstart={() => begin(pool, count)}
		{summary}
		{settings}
	>
		<RoundSetup
			bind:scope
			territories={false}
			bind:length
			many={m.quiz.setup.shapeCount}
			where={false}
			kinds={false}
		>
			{#if land.scopes.length > 1}
				<Choice legend={m.quiz.setup.where} bind:value={scope} options={land.scopes} />
			{/if}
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
