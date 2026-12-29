<script lang="ts">
	// Mystery place: a place is described by its figures, a clue at a time, and the
	// learner names it by typing or by picking it on the map. A wrong guess brings the
	// next clue; so does asking for one.
	import { onMount } from 'svelte';
	import { resolve } from '#lib/i18n/paths.ts';
	import GuessBox from '#lib/components/GuessBox.svelte';
	import RoundPlay from '#lib/components/RoundPlay.svelte';
	import AfterRound from '#lib/components/AfterRound.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import Choice from '#lib/components/Choice.svelte';
	import GameSetup from '#lib/components/GameSetup.svelte';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { COUNTRY, quizPool } from '#lib/data/countries.ts';
	import { LAYER } from '#lib/data/layers.ts';
	import { buildMystery, cluesFor, describable } from '#lib/games/mystery.ts';
	import { ALL_GAMES } from '#lib/games/registry.ts';
	import { nameInSentence, nameOf } from '#lib/geo.ts';
	import { m } from '#lib/i18n/index.ts';
	import { shapePool, type Level } from '#lib/guess.ts';
	import { roundLength, type Result } from '#lib/quiz.ts';
	import { placesName, scopeName } from '#lib/scope.ts';
	import { DailyRound } from '#lib/state/daily.svelte.ts';
	import { figures } from '#lib/state/figures.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { recall } from '#lib/state/recent.svelte.ts';
	import { pointOut, Round } from '#lib/state/round.svelte.ts';

	const game = ALL_GAMES.find((g) => g.id === 'mystery-place')!;
	const LEVELS: { id: Level | 'all'; name: string; detail: string }[] = (
		['easy', 'medium', 'hard', 'all'] as const
	).map((id) => ({
		id,
		name: m.games.common.levels[id],
		detail: m.games.common.placesOfLevel[id]
	}));

	let scope = $state('world');
	let territories = $state(false);
	let level = $state<Level | 'all'>('easy');
	let length = $state('5');
	// Clues asked for on this question, on top of the one a wrong guess brings.
	let asked = $state(0);

	const round = new Round();
	// With `?daily` the setup is skipped: everyone gets the same round that day.
	const daily = new DailyRound(
		() => figures.world !== null,
		() => {
			scope = 'world';
			territories = false;
			level = 'easy';
			begin(pool, 3);
		}
	);

	onMount(() => figures.load());

	const title = $derived(
		level === 'all' ? scopeName(scope) : m.games.common.title(scopeName(scope), level)
	);
	// Only a place with enough figures can be described by them.
	const poolFor = (where: string, withTerritories: boolean) =>
		shapePool(where, withTerritories, level).filter((c) => {
			const profile = figures.profile(c.id);
			return !profile || describable(profile);
		});
	const pool = $derived(poolFor(scope, territories).map((c) => c.id));
	// Any place of the kind being played can be guessed, wherever the answer is.
	const places = $derived(quizPool('world', territories));
	const count = $derived(roundLength(length, pool.length));

	const question = $derived(round.question);
	const target = $derived(question ? figures.profile(question.target) : null);
	const clues = $derived(target ? cluesFor(target, (id) => LAYER[id], nameOf) : []);
	// One clue to start with, and one more for each wrong guess and each one asked for.
	const showing = $derived(
		round.state.answered
			? clues.length
			: Math.min(clues.length, 1 + round.state.wrong.length + asked)
	);
	const more = $derived(showing < clues.length);
	// The continent is on the table once its clue is: the map goes there.
	const placed = $derived(clues.slice(0, showing).some((c) => c.kind === 'where'));
	const found = $derived(
		round.state.answered && !round.state.results[round.state.results.length - 1]?.shown
	);

	function begin(ids: readonly string[], size: number) {
		asked = 0;
		round.start(buildMystery(ids, size, daily.rng()));
		scrollTo(0, 0);
	}

	function next() {
		asked = 0;
		round.next();
	}

	function pick(id: string) {
		if (!target || round.state.answered || !places.some((p) => p.id === id)) return;
		const used = showing;
		const last = !more;
		const outcome = round.answer(id);
		if (!outcome) return;
		if (outcome.correct) {
			round.note = { tone: 'good', text: m.games.mystery.found(nameInSentence(target.id), used) };
		} else if (last) {
			reveal();
		} else {
			round.note = { tone: 'bad', text: m.games.mystery.notCorrect(nameInSentence(id)) };
		}
	}

	// The line under a missed place at the end of the round.
	function said(miss: Result): string {
		return miss.wrong.length
			? m.games.mystery.youGuessed(miss.wrong.map(nameInSentence))
			: m.games.mystery.askedForAnswer;
	}

	function reveal() {
		if (!target) return;
		round.giveUp();
		round.note = { tone: 'bad', text: m.games.common.answerIs(nameInSentence(target.id)) };
	}

	$effect(() => {
		if (!question || !target) {
			setMap({
				view: scope,
				scope: pool,
				colour: 'plain',
				names: round.finished,
				...round.missedOnMap
			});
		} else if (!round.state.answered) {
			setMap({
				view: placed ? target.continent : scope,
				colour: 'plain',
				names: false,
				outline: round.state.wrong,
				labels: round.state.wrong,
				clickable: true,
				onpick: pick
			});
		} else {
			setMap({
				...pointOut(scope, pool, question.target),
				correct: found ? question.target : null,
				selected: found ? null : question.target,
				labels: [question.target]
			});
		}
	});

	// The choices as they stand: kept for next time, and said in a line under Start.
	const settings = $derived({ scope, territories, level, length });
	const summary = $derived(m.games.common.summary(placesName(scope, territories), level));
	recall(
		'mystery-place',
		() => settings,
		(kept) => {
			({ scope, territories, level, length } = kept);
		}
	);
</script>

<svelte:head><title>{m.shell.title(game.name)}</title></svelte:head>

{#if round.finished}
	<RoundResults
		kicker={m.games.common.done(game.name, title)}
		summary={round.summary}
		seconds={round.seconds}
		onreview={() => begin(round.missed, round.missed.length)}
		onagain={() => begin(pool, round.summary.total)}
		{said}
	>
		<AfterRound game="mystery-place" link={daily} {round} />
		<button class="btn" onclick={() => round.clear()}>{m.games.common.changeGame}</button>
	</RoundResults>
{:else if question && target}
	<RoundPlay {round} onnext={next}>
		<div class="stack-s">
			<div class="top">
				<p class="kicker">
					{m.games.common.progress.place(round.state.index + 1, round.questions.length, title)}
				</p>
				<button class="btn small" onclick={() => round.clear()}>{m.games.common.quit}</button>
			</div>
			<h1>{round.state.answered ? target.name : m.games.mystery.ask}</h1>
		</div>

		<ol class="stack-s" aria-label={m.games.mystery.clues} aria-live="polite">
			{#each clues.slice(0, showing) as clue, i (i)}
				<li class="tile clue">
					<span class="kicker">{m.games.mystery.clue(i + 1)}</span>
					<span>{clue.text}</span>
				</li>
			{/each}
		</ol>

		{#if !round.state.answered}
			<div class="stack-s">
				<GuessBox {places} tried={round.state.wrong} onpick={pick} />
				<p class="kicker">
					{more ? m.games.mystery.hint(clues.length - showing) : m.games.mystery.lastClue}
				</p>
			</div>
		{:else if COUNTRY[target.id]}
			<a class="btn" href={resolve(`/?at=${target.id}`)}>{m.games.mystery.allFigures}</a>
		{/if}

		{#snippet pending()}
			<div class="grid-2">
				<button class="btn" disabled={!more} onclick={() => asked++}>
					{m.games.mystery.nextClue}
				</button>
				<button class="btn" onclick={reveal}>{m.games.common.showAnswer}</button>
			</div>
		{/snippet}
	</RoundPlay>
{:else if daily.waiting}
	<p class="kicker" role="status">{m.games.common.preparing}</p>
{:else}
	<GameSetup
		game="mystery-place"
		about={m.games.mystery.about}
		label={count ? m.games.common.start.places(count) : m.games.common.noPlaces}
		onstart={() => begin(pool, count)}
		disabled={!count}
		waiting={figures.world ? null : figures.waiting}
		{summary}
		{settings}
	>
		<RoundSetup
			bind:scope
			bind:territories
			bind:length
			many={m.games.common.howMany.places}
			pool={poolFor}
			lengths={['3', '5', '10']}
		>
			<Choice legend={m.games.common.howHard} bind:value={level} options={LEVELS} />
		</RoundSetup>
	</GameSetup>
{/if}

<style>
	.clue {
		display: flex;
		flex-direction: column;
		gap: 4px;
		padding: 10px 14px;
	}
</style>
