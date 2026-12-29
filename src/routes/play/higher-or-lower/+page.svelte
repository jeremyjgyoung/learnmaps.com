<script lang="ts">
	// Higher or lower: two places and one figure. Pick the place with more; one pick
	// settles it, and both figures are then shown.
	import { onMount } from 'svelte';
	import Choices from '#lib/components/Choices.svelte';
	import RoundPlay from '#lib/components/RoundPlay.svelte';
	import AfterRound from '#lib/components/AfterRound.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import Choice from '#lib/components/Choice.svelte';
	import GameSetup from '#lib/components/GameSetup.svelte';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { recall } from '#lib/state/recent.svelte.ts';
	import { quizPool } from '#lib/data/countries.ts';
	import { GROUPS, LAYER, LAYERS, type GroupId } from '#lib/data/layers.ts';
	import { write } from '#lib/figures.ts';
	import { buildPairs, sayResult, type Level, type Pair } from '#lib/games/higher.ts';
	import { ALL_GAMES } from '#lib/games/registry.ts';
	import { nameOf } from '#lib/geo.ts';
	import { m } from '#lib/i18n/index.ts';
	import { placesName, scopeName } from '#lib/scope.ts';
	import { figures } from '#lib/state/figures.svelte.ts';
	import { DAILY_LENGTH, DailyRound } from '#lib/state/daily.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { Round } from '#lib/state/round.svelte.ts';

	const game = ALL_GAMES.find((g) => g.id === 'higher-or-lower')!;
	const LEVELS: { id: Level; name: string; detail: string }[] = (
		['easy', 'medium', 'hard'] as const
	).map((id) => ({ id, name: m.games.common.levels[id], detail: m.games.higher.gaps[id] }));
	const WHICH: { id: 'all' | GroupId; name: string; detail: string }[] = [
		{
			id: 'all',
			name: m.games.common.allFigures(LAYERS.length),
			detail: m.games.common.allFiguresDetail
		},
		...GROUPS.map((g) => ({
			id: g.id,
			name: g.name,
			detail: m.games.common.groupExamples(
				LAYERS.filter((l) => l.group === g.id)
					.slice(0, 2)
					.map((l) => l.name)
			)
		}))
	];

	let scope = $state('world');
	let territories = $state(false);
	let length = $state('10');
	let which = $state<'all' | GroupId>('all');
	let level = $state<Level>('easy');

	const round = new Round();
	// With `?daily` the setup is skipped: everyone gets the same round that day.
	const daily = new DailyRound(
		() => figures.all !== null,
		() => {
			scope = 'world';
			territories = false;
			which = 'all';
			level = 'medium';
			length = String(DAILY_LENGTH);
			begin();
		}
	);

	onMount(() => figures.load());

	const pool = $derived(quizPool(scope, territories).map((c) => c.id));
	const title = $derived(m.games.common.title(scopeName(scope), level));

	const question = $derived(round.question);
	const pair = $derived(question?.data as Pair | undefined);
	const layer = $derived(pair ? LAYER[pair.layer] : undefined);
	const values = $derived(pair ? figures.of(pair.layer)?.values : undefined);

	function begin() {
		round.start(
			buildPairs({
				pool,
				layers: LAYERS.filter((l) => which === 'all' || l.group === which).map((l) => l.id),
				values: (id) => figures.of(id)?.values,
				written: (id, n) => write(LAYER[id], n),
				level,
				length: Number(length),
				rng: daily.rng()
			})
		);
		scrollTo(0, 0);
	}

	function pick(id: string) {
		if (!question || !pair || !layer || !values || round.state.answered) return;
		const right = id === question.target;
		round.settle(right, right ? [] : [id]);
		const other = pair.a === question.target ? pair.b : pair.a;
		const told = (place: string) => ({ name: nameOf(place), figure: write(layer, values[place]) });
		round.note = {
			tone: right ? 'good' : 'bad',
			text: sayResult(right, told(question.target), told(other))
		};
	}

	$effect(() => {
		if (!pair || !question) {
			setMap({ view: scope, scope: pool, colour: 'plain' });
			return;
		}
		const both = [pair.a, pair.b];
		setMap({
			view: scope,
			scope: pool,
			colour: 'plain',
			outline: both,
			labels: both,
			correct: round.state.answered ? question.target : null
		});
	});

	// The choices as they stand: kept for next time, and said in a line under Start.
	const settings = $derived({ scope, territories, length, which, level });
	const summary = $derived(
		which === 'all'
			? m.games.higher.summaryAll(placesName(scope, territories), LAYERS.length, level)
			: m.games.higher.summaryGroup(
					placesName(scope, territories),
					GROUPS.find((g) => g.id === which)!.name,
					level
				)
	);
	recall(
		'higher-or-lower',
		() => settings,
		(kept) => {
			({ scope, territories, length, which, level } = kept);
		}
	);
</script>

<svelte:head><title>{m.shell.title(game.name)}</title></svelte:head>

{#if round.finished}
	<RoundResults
		kicker={m.games.common.done(game.name, title)}
		summary={round.summary}
		seconds={round.seconds}
		onagain={begin}
	>
		<AfterRound game="higher-or-lower" link={daily} {round} />
		<button class="btn" onclick={() => round.clear()}>{m.games.common.changeGame}</button>
	</RoundResults>
{:else if question && pair && layer}
	<RoundPlay {round}>
		<div class="stack-s">
			<div class="top">
				<p class="kicker">
					{m.games.common.progress.pair(round.state.index + 1, round.questions.length, title)}
				</p>
				<button class="btn small" onclick={() => round.clear()}>{m.games.common.quit}</button>
			</div>
			<h1>{layer.question}</h1>
			<p class="muted">{m.games.higher.figureNote(layer.name, layer.about)}</p>
		</div>

		<Choices {round} onpick={pick} />
	</RoundPlay>
{:else if daily.waiting}
	<p class="kicker" role="status">{m.games.common.preparing}</p>
{:else}
	<GameSetup
		game="higher-or-lower"
		about={m.games.higher.about}
		label={m.games.common.start.pairs(Number(length))}
		onstart={begin}
		waiting={figures.all ? null : figures.waiting}
		{summary}
		{settings}
	>
		<RoundSetup
			bind:scope
			bind:territories
			bind:length
			many={m.games.common.howMany.pairs}
			lengths={['5', '10', '20']}
		>
			<Choice legend={m.games.common.whichFigures} bind:value={which} options={WHICH} />

			<Choice legend={m.games.common.howHard} bind:value={level} options={LEVELS} />
		</RoundSetup>
	</GameSetup>
{/if}
