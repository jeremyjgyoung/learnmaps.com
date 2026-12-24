<script lang="ts">
	// Resized: every country is redrawn as big as its share of a total (people, forest…)
	// and the learner picks which total it is, from four.
	import { onMount } from 'svelte';
	import Choices from '#lib/components/Choices.svelte';
	import RoundPlay from '#lib/components/RoundPlay.svelte';
	import DailyDone from '#lib/components/DailyDone.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import GameSetup from '#lib/components/GameSetup.svelte';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { recall } from '#lib/state/recent.svelte.ts';
	import { amountsOf, cartogram, TOTAL, TOTALS } from '#lib/cartogram.ts';
	import { CONTINENTS, quizPool, scopeName } from '#lib/data/countries.ts';
	import { buildFigureRound, type Shown } from '#lib/games/figure.ts';
	import { nameOf, POINTS } from '#lib/geo.ts';
	import { figures } from '#lib/state/figures.svelte.ts';
	import { DAILY_LENGTH, DailyRound } from '#lib/state/daily.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { Round } from '#lib/state/round.svelte.ts';

	const SCOPES = ['world', ...CONTINENTS.map((c) => c.id)];
	// A total has to cover most of a view, or too many countries simply vanish.
	const COVERAGE = 0.7;
	// A crop is grown in few places, and a view needs this many of them to be read.
	const GROWERS = 8;

	// "Where" and "which places" are not asked: the game moves around the world itself.
	let scope = $state('world');
	let territories = $state(false);
	let length = $state('5');

	const round = new Round();
	// With `?daily` the setup is skipped: everyone gets the same round that day.
	const daily = new DailyRound(
		() => figures.all !== null,
		() => {
			scope = 'world';
			territories = false;
			length = String(DAILY_LENGTH);
			begin();
		}
	);

	onMount(() => figures.load());

	const valuesOf = (layer: string) => figures.of(layer)?.values;
	const name = (id: string) => TOTAL[id].name;

	const question = $derived(round.question);
	const shown = $derived(question?.data as Shown | undefined);
	const total = $derived(question ? TOTAL[question.target] : undefined);
	const places = $derived(shown ? quizPool(shown.scope, true).map((c) => c.id) : []);
	const redrawn = $derived.by(() => {
		const amounts = total && amountsOf(total, valuesOf);
		return amounts ? cartogram(amounts, places, (id) => POINTS[id].a) : null;
	});

	function usable(id: string, where: string): boolean {
		const amounts = amountsOf(TOTAL[id], valuesOf);
		const countries = quizPool(where, false);
		const have = amounts ? countries.filter((c) => c.id in amounts).length : 0;
		return have >= (TOTAL[id].sparse ? GROWERS : COVERAGE * countries.length);
	}

	function begin() {
		round.start(
			buildFigureRound({
				figures: TOTALS.map((t) => ({ id: t.id, group: 'total' })),
				scopes: SCOPES,
				usable,
				length: Number(length),
				rng: daily.rng(),
				kind: 'resized'
			})
		);
		scrollTo(0, 0);
	}

	function pick(id: string) {
		const outcome = round.answer(id);
		if (!outcome || !total) return;
		const kept = redrawn?.anchor ? ` ${nameOf(redrawn.anchor)} keeps its size.` : '';
		round.note = outcome.correct
			? {
					tone: 'good',
					text: `Correct — each place is drawn as big as its share of ${total.what}.${kept}`
				}
			: { tone: 'bad', text: `Not ${name(id).toLowerCase()}.` };
	}

	$effect(() => {
		if (!shown || !redrawn) return setMap({ view: 'world', colour: 'plain' });
		const done = round.state.answered;
		setMap({
			view: shown.scope,
			scope: places,
			colour: 'plain',
			names: done,
			resize: redrawn.scale,
			labels: done && redrawn.anchor ? [redrawn.anchor] : []
		});
	});

	// The choices as they stand: kept for next time, and said in a line under Start.
	const settings = $derived({ length });
	const summary = $derived(`${length} maps · the world and its continents`);
	recall(
		'resized',
		() => settings,
		(kept) => {
			({ length } = kept);
		}
	);
</script>

<svelte:head><title>Resized — Learn Maps</title></svelte:head>

{#if round.finished}
	<RoundResults
		kicker="Resized · done"
		summary={round.summary}
		seconds={round.seconds}
		onagain={begin}
		label={name}
	>
		{#if daily.day}
			<DailyDone game="resized" day={daily.day} results={round.state.results} />
		{/if}
		<button class="btn" onclick={() => round.clear()}>Change game</button>
	</RoundResults>
{:else if question && shown && total}
	<RoundPlay {round}>
		<div class="stack-s">
			<div class="top">
				<p class="kicker">
					Map {round.state.index + 1} of {round.questions.length} · {scopeName(shown.scope)}
				</p>
				<button class="btn small" onclick={() => round.clear()}>Quit</button>
			</div>
			<h1>{round.state.answered ? total.name : 'What sets the sizes on this map?'}</h1>
			<p class="muted">Each country has shrunk until its area matches its share of something.</p>
		</div>

		<Choices {round} onpick={pick} label={name} />
	</RoundPlay>
{:else if daily.waiting}
	<p class="kicker" role="status">Setting up today’s game…</p>
{:else}
	<GameSetup
		game="resized"
		about="Every country is redrawn as big as its share of a total: people, forest, farmland and so on. A country with a lot for its size stays large; one with little shrinks. Pick the total from four."
		label="Start — {length} maps"
		onstart={begin}
		waiting={figures.all ? null : figures.waiting}
		{summary}
		{settings}
	>
		<RoundSetup
			bind:scope
			bind:territories
			bind:length
			many="How many maps"
			lengths={['5', '10', '20']}
			where={false}
			kinds={false}
		/>
	</GameSetup>
{/if}
