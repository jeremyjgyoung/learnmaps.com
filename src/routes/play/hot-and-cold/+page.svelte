<script lang="ts">
	// Hot and cold: a place is hidden; type guesses, and each wrong one is told how far
	// off it is and which way to go, and is shaded on the map by how close it came.
	import GuessBox from '#lib/components/GuessBox.svelte';
	import RoundPlay from '#lib/components/RoundPlay.svelte';
	import DailyDone from '#lib/components/DailyDone.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import Choice from '#lib/components/Choice.svelte';
	import GameSetup from '#lib/components/GameSetup.svelte';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { recall } from '#lib/state/recent.svelte.ts';
	import { COUNTRY, placesName, quizPool, scopeName } from '#lib/data/countries.ts';
	import { clueFor, GUESSES, KEY, sayClue } from '#lib/games/hot.ts';
	import { nameOf, neighboursOf, POINTS } from '#lib/geo.ts';
	import { shapePool, type Level } from '#lib/guess.ts';
	import { roundLength } from '#lib/quiz.ts';
	import { DailyRound } from '#lib/state/daily.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { pointOut, Round } from '#lib/state/round.svelte.ts';

	const LEVELS: { id: Level | 'all'; name: string; detail: string }[] = [
		{ id: 'easy', name: 'Easy', detail: 'The biggest and best-known countries' },
		{ id: 'medium', name: 'Medium', detail: 'Mid-sized countries' },
		{ id: 'hard', name: 'Hard', detail: 'Small countries' },
		{ id: 'all', name: 'All', detail: 'Every one of them' }
	];

	let scope = $state('world');
	let territories = $state(false);
	let level = $state<Level | 'all'>('easy');
	let length = $state('5');

	const round = new Round();
	// With `?daily` the setup is skipped: everyone gets the same round that day.
	const daily = new DailyRound(
		() => true,
		() => {
			scope = 'world';
			territories = false;
			level = 'easy';
			begin(pool, 3);
		}
	);

	const title = $derived(scopeName(scope) + (level === 'all' ? '' : `, ${level}`));
	const poolFor = (where: string, withTerritories: boolean) =>
		shapePool(where, withTerritories, level);
	const pool = $derived(poolFor(scope, territories).map((c) => c.id));
	// Any place of the kind being played can be guessed, wherever the answer is.
	const places = $derived(quizPool('world', territories));
	const count = $derived(roundLength(length, pool.length));

	const question = $derived(round.question);
	const target = $derived(question ? COUNTRY[question.target] : undefined);
	const clues = $derived(
		target
			? round.state.wrong.map((id) => clueFor(id, target.id, (p) => POINTS[p], neighboursOf))
			: []
	);
	const guessesLeft = $derived(GUESSES - round.state.wrong.length);
	const found = $derived(
		round.state.answered && !round.state.results[round.state.results.length - 1]?.shown
	);

	function begin(ids: readonly string[], size: number) {
		round.begin(ids, 'find', size, [], daily.rng());
		scrollTo(0, 0);
	}

	function pick(id: string) {
		const outcome = round.answer(id);
		if (!outcome || !target) return;
		if (outcome.correct) {
			const tries = round.state.wrong.length + 1;
			const after = tries === 1 ? 'first guess' : `in ${tries} guesses`;
			round.note = { tone: 'good', text: `Correct — ${target.name}, ${after}.` };
		} else if (guessesLeft <= 0) {
			reveal();
		} else {
			const clue = clueFor(id, target.id, (p) => POINTS[p], neighboursOf);
			round.note = { tone: 'bad', text: sayClue(clue, nameOf(id)) };
		}
	}

	function reveal() {
		if (!target) return;
		round.giveUp();
		round.note = { tone: 'bad', text: `It is ${target.name}.` };
	}

	$effect(() => {
		if (!question) {
			setMap({
				view: scope,
				scope: pool,
				colour: 'plain',
				names: round.finished,
				...round.missedOnMap
			});
		} else if (!round.state.answered) {
			const byId = new Map(clues.map((c) => [c.id, c]));
			const guessed = clues.map((c) => c.id);
			setMap({
				view: scope,
				names: false,
				outline: guessed,
				labels: guessed,
				shade: {
					title: 'How close',
					key: KEY,
					bare: true,
					shadeOf: (id) => byId.get(id)?.warmth ?? null,
					textOf: (id) => {
						const clue = byId.get(id);
						if (!clue) return null;
						return clue.borders ? 'borders it' : `${clue.km.toLocaleString('en-GB')} km`;
					}
				}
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
	const summary = $derived(
		`${placesName(scope, territories)} · ${level === 'all' ? 'every level' : level}`
	);
	recall(
		'hot-and-cold',
		() => settings,
		(kept) => {
			({ scope, territories, level, length } = kept);
		}
	);
</script>

<svelte:head><title>Hot and cold — Learn Maps</title></svelte:head>

{#if round.finished}
	<RoundResults
		kicker="Hot and cold · {title} · done"
		summary={round.summary}
		seconds={round.seconds}
		onreview={() => begin(round.missed, round.missed.length)}
		onagain={() => begin(pool, round.summary.total)}
	>
		{#if daily.day}
			<DailyDone game="hot-and-cold" day={daily.day} results={round.state.results} />
		{/if}
		<button class="btn" onclick={() => round.clear()}>Change game</button>
	</RoundResults>
{:else if question && target}
	<RoundPlay {round}>
		<div class="stack-s">
			<div class="top">
				<p class="kicker">Place {round.state.index + 1} of {round.questions.length} · {title}</p>
				<button class="btn small" onclick={() => round.clear()}>Quit</button>
			</div>
			<h1>{round.state.answered ? target.name : 'Where am I thinking of?'}</h1>
		</div>

		{#if !round.state.answered}
			<div class="stack-s">
				<GuessBox {places} tried={round.state.wrong} onpick={pick} />
				<p class="kicker">
					{guessesLeft === 1 ? 'Last guess' : `${guessesLeft} guesses left`}
				</p>
			</div>
		{/if}

		{#if clues.length}
			<ol class="stack-s" aria-label="Guesses so far">
				{#each clues as clue (clue.id)}
					<li class="tile clue">
						<span class="arrow" aria-hidden="true">{clue.towards.arrow}</span>
						<strong>{nameOf(clue.id)}</strong>
						<span class="muted">
							{clue.borders ? 'borders it' : `${clue.km.toLocaleString('en-GB')} km`} · go
							{clue.towards.name}
						</span>
					</li>
				{/each}
			</ol>
		{/if}

		{#snippet pending()}
			<button class="btn" onclick={reveal}>Show the answer</button>
		{/snippet}
	</RoundPlay>
{:else if daily.waiting}
	<p class="kicker" role="status">Setting up today’s game…</p>
{:else}
	<GameSetup
		game="hot-and-cold"
		about="Guess any country. If it is wrong you are told how far it is from the answer and which way to go, and the map shades it by how close it came. You get {GUESSES} guesses."
		label={count
			? `Start — ${count} ${count === 1 ? 'place' : 'places'}`
			: 'No places in this choice'}
		onstart={() => begin(pool, count)}
		disabled={!count}
		{summary}
		{settings}
	>
		<RoundSetup
			bind:scope
			bind:territories
			bind:length
			many="How many places"
			pool={poolFor}
			lengths={['3', '5', '10']}
		>
			<Choice legend="How hard" bind:value={level} options={LEVELS} />
		</RoundSetup>
	</GameSetup>
{/if}

<style>
	.clue {
		display: grid;
		grid-template-columns: auto 1fr;
		column-gap: 12px;
		align-items: center;
		padding: 10px 14px;
	}

	.clue strong {
		margin: 0;
	}

	.clue .muted {
		grid-column: 2;
		font-size: 13px;
	}

	.arrow {
		grid-row: span 2;
		width: 1.1em;
		text-align: center;
		font-size: 26px;
		font-weight: 900;
		line-height: 1;
	}
</style>
