<script lang="ts">
	// Further north? Two capitals; pick the one that lies further north, south, east or
	// west. One pick settles it, and the map then shows where both are.
	import { onMount } from 'svelte';
	import Choices from '#lib/components/Choices.svelte';
	import RoundPlay from '#lib/components/RoundPlay.svelte';
	import AfterRound from '#lib/components/AfterRound.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import Choice from '#lib/components/Choice.svelte';
	import GameSetup from '#lib/components/GameSetup.svelte';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { recall } from '#lib/state/recent.svelte.ts';
	import { COUNTRY, quizPool } from '#lib/data/countries.ts';
	import { buildFacings, sayDegrees, type Facing, type Level } from '#lib/games/north.ts';
	import { ALL_GAMES } from '#lib/games/registry.ts';
	import { nameOf } from '#lib/geo.ts';
	import { m } from '#lib/i18n/index.ts';
	import { placesName, scopeName } from '#lib/scope.ts';
	import { capitals } from '#lib/state/capitals.svelte.ts';
	import { DAILY_LENGTH, DailyRound } from '#lib/state/daily.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { Round } from '#lib/state/round.svelte.ts';

	const game = ALL_GAMES.find((g) => g.id === 'further-north')!;
	const LEVELS: { id: Level; name: string; detail: string }[] = (
		['easy', 'medium', 'hard'] as const
	).map((id) => ({ id, name: m.games.common.levels[id], detail: m.games.north.gaps[id] }));

	let scope = $state('world');
	let territories = $state(false);
	let length = $state('10');
	let level = $state<Level>('medium');

	const round = new Round();
	// With `?daily` the setup is skipped: everyone gets the same round that day.
	const daily = new DailyRound(
		() => capitals.all !== null,
		() => {
			scope = 'world';
			territories = false;
			level = 'medium';
			length = String(DAILY_LENGTH);
			begin();
		}
	);

	onMount(() => capitals.load());

	const title = $derived(m.games.common.title(scopeName(scope), level));
	const pool = $derived(quizPool(scope, territories).map((c) => c.id));

	const question = $derived(round.question);
	const facing = $derived(question?.data as Facing | undefined);

	const city = (id: string) => capitals.all?.[id]?.name ?? nameOf(id);
	// A capital with its country, as the choices and the results name it.
	const label = (id: string) => m.games.north.capitalOf(city(id), nameOf(id));

	function begin() {
		const all = capitals.all;
		if (!all) return;
		round.start(
			buildFacings({
				pool,
				at: (id) => all[id],
				group: (id) => COUNTRY[id].continent,
				level,
				length: Number(length),
				rng: daily.rng()
			})
		);
		scrollTo(0, 0);
	}

	function pick(id: string) {
		const all = capitals.all;
		if (!question || !facing || !all || round.state.answered) return;
		const right = id === question.target;
		round.settle(right, right ? [] : [id]);
		const other = facing.a === question.target ? facing.b : facing.a;
		const where = (place: string) => ({
			capital: city(place),
			degrees: sayDegrees(all[place], facing.way)
		});
		round.note = {
			tone: right ? 'good' : 'bad',
			text: right
				? m.games.north.correct(where(question.target), where(other))
				: m.games.north.notCorrect(where(question.target), where(other))
		};
	}

	$effect(() => {
		const all = capitals.all;
		if (!facing || !all || !round.state.answered) {
			// Nothing is marked while the question is open: the map would answer it.
			return setMap({ view: scope, scope: pool, colour: 'plain', names: !question });
		}
		setMap({
			view: scope,
			colour: 'plain',
			outline: [facing.a, facing.b],
			features: [facing.a, facing.b].map((id) => ({
				id,
				kind: 'point',
				x: all[id].x,
				y: all[id].y,
				label: m.games.north.pointLabel(all[id].name, sayDegrees(all[id], facing.way))
			}))
		});
	});

	// The choices as they stand: kept for next time, and said in a line under Start.
	const settings = $derived({ scope, territories, length, level });
	const summary = $derived(m.games.common.summary(placesName(scope, territories), level));
	recall(
		'further-north',
		() => settings,
		(kept) => {
			({ scope, territories, length, level } = kept);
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
		{label}
	>
		<AfterRound game="further-north" link={daily} {round} />
		<button class="btn" onclick={() => round.clear()}>{m.games.common.changeGame}</button>
	</RoundResults>
{:else if question && facing}
	<RoundPlay {round}>
		<div class="stack-s">
			<div class="top">
				<p class="kicker">
					{m.games.common.progress.pair(round.state.index + 1, round.questions.length, title)}
				</p>
				<button class="btn small" onclick={() => round.clear()}>{m.games.common.quit}</button>
			</div>
			<h1>{m.games.north.ask[facing.way]}</h1>
		</div>

		<Choices {round} onpick={pick} {label} />
	</RoundPlay>
{:else if daily.waiting}
	<p class="kicker" role="status">{m.games.common.preparing}</p>
{:else}
	<GameSetup
		game="further-north"
		about={m.games.north.about}
		label={m.games.common.start.pairs(Number(length))}
		onstart={begin}
		waiting={capitals.all ? null : capitals.waiting}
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
			<Choice legend={m.games.common.howHard} bind:value={level} options={LEVELS} />
		</RoundSetup>
	</GameSetup>
{/if}
