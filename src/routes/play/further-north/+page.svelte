<script lang="ts">
	// Further north? Two capitals; pick the one that lies further north, south, east or
	// west. One pick settles it, and the map then shows where both are.
	import { onMount } from 'svelte';
	import Choices from '#lib/components/Choices.svelte';
	import RoundPlay from '#lib/components/RoundPlay.svelte';
	import DailyDone from '#lib/components/DailyDone.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import Choice from '#lib/components/Choice.svelte';
	import GameSetup from '#lib/components/GameSetup.svelte';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { recall } from '#lib/state/recent.svelte.ts';
	import { COUNTRY, placesName, quizPool, scopeName } from '#lib/data/countries.ts';
	import { buildFacings, sayDegrees, type Facing, type Level } from '#lib/games/north.ts';
	import { nameOf } from '#lib/geo.ts';
	import { capitals } from '#lib/state/capitals.svelte.ts';
	import { DAILY_LENGTH, DailyRound } from '#lib/state/daily.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { Round } from '#lib/state/round.svelte.ts';

	const LEVELS: { id: Level; name: string; detail: string }[] = [
		{ id: 'easy', name: 'Easy', detail: 'Far apart' },
		{ id: 'medium', name: 'Medium', detail: 'Closer' },
		{ id: 'hard', name: 'Hard', detail: 'A few degrees' }
	];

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

	const title = $derived(`${scopeName(scope)}, ${level}`);
	const pool = $derived(quizPool(scope, territories).map((c) => c.id));

	const question = $derived(round.question);
	const facing = $derived(question?.data as Facing | undefined);

	const city = (id: string) => capitals.all?.[id]?.name ?? nameOf(id);
	// A capital with its country, as the choices and the results name it.
	const label = (id: string) => `${city(id)}, ${nameOf(id)}`;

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
		const where = (place: string) => `${city(place)} is at ${sayDegrees(all[place], facing.way)}`;
		round.note = {
			tone: right ? 'good' : 'bad',
			text: `${right ? 'Correct' : 'Not this time'} — ${where(question.target)}, ${where(other)}.`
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
				label: `${all[id].name} ${sayDegrees(all[id], facing.way)}`
			}))
		});
	});

	// The choices as they stand: kept for next time, and said in a line under Start.
	const settings = $derived({ scope, territories, length, level });
	const summary = $derived(`${placesName(scope, territories)} · ${level}`);
	recall(
		'further-north',
		() => settings,
		(kept) => {
			({ scope, territories, length, level } = kept);
		}
	);
</script>

<svelte:head><title>Further north? — Learn Maps</title></svelte:head>

{#if round.finished}
	<RoundResults
		kicker="Further north? · {title} · done"
		summary={round.summary}
		seconds={round.seconds}
		onagain={begin}
		{label}
	>
		{#if daily.day}
			<DailyDone game="further-north" day={daily.day} results={round.state.results} />
		{/if}
		<button class="btn" onclick={() => round.clear()}>Change game</button>
	</RoundResults>
{:else if question && facing}
	<RoundPlay {round}>
		<div class="stack-s">
			<div class="top">
				<p class="kicker">
					Pair {round.state.index + 1} of {round.questions.length} · {title}
				</p>
				<button class="btn small" onclick={() => round.clear()}>Quit</button>
			</div>
			<h1>Which capital is further {facing.way}?</h1>
		</div>

		<Choices {round} onpick={pick} {label} />
	</RoundPlay>
{:else if daily.waiting}
	<p class="kicker" role="status">Setting up today’s game…</p>
{:else}
	<GameSetup
		game="further-north"
		about="You get two capital cities and a direction. Pick the one that lies further that way. The map shows both once you have answered. East and west are only asked of two capitals in the same continent."
		label="Start — {length} pairs"
		onstart={begin}
		waiting={capitals.all ? null : capitals.waiting}
		{summary}
		{settings}
	>
		<RoundSetup
			bind:scope
			bind:territories
			bind:length
			many="How many pairs"
			lengths={['5', '10', '20']}
		>
			<Choice legend="How hard" bind:value={level} options={LEVELS} />
		</RoundSetup>
	</GameSetup>
{/if}
