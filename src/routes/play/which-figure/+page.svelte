<script lang="ts">
	// Which figure is this? The map is shaded by one of the figures, with the key
	// taken away, and the learner picks the figure from four.
	import { onMount } from 'svelte';
	import Choices from '#lib/components/Choices.svelte';
	import RoundPlay from '#lib/components/RoundPlay.svelte';
	import DailyDone from '#lib/components/DailyDone.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import Choice from '#lib/components/Choice.svelte';
	import GameSetup from '#lib/components/GameSetup.svelte';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { recall } from '#lib/state/recent.svelte.ts';
	import { CONTINENTS, quizPool, scopeName } from '#lib/data/countries.ts';
	import { GROUPS, LAYER, LAYERS, type GroupId } from '#lib/data/layers.ts';
	import { shadeBy } from '#lib/figures.ts';
	import { buildFigureRound, type Shown } from '#lib/games/figure.ts';
	import { figures } from '#lib/state/figures.svelte.ts';
	import { DAILY_LENGTH, DailyRound } from '#lib/state/daily.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { Round } from '#lib/state/round.svelte.ts';

	const WHICH: { id: 'all' | GroupId; name: string }[] = [
		{ id: 'all', name: `All ${LAYERS.length}` },
		...GROUPS.map((g) => ({ id: g.id, name: g.name }))
	];
	const SCOPES = ['world', ...CONTINENTS.map((c) => c.id)];
	// A figure has to cover most of a view, or the map is more hatching than shading.
	const COVERAGE = 0.7;
	// A crop shades only its growers, and a view needs this many of them to be read.
	const GROWERS = 8;

	// "Where" and "which places" are not asked: the game moves around the world itself.
	let scope = $state('world');
	let territories = $state(false);
	let length = $state('10');
	let which = $state<'all' | GroupId>('all');

	const round = new Round();
	// With `?daily` the setup is skipped: everyone gets the same round that day.
	const daily = new DailyRound(
		() => figures.all !== null,
		() => {
			scope = 'world';
			territories = false;
			which = 'all';
			length = String(DAILY_LENGTH);
			begin();
		}
	);

	onMount(() => figures.load());

	const question = $derived(round.question);
	const shown = $derived(question?.data as Shown | undefined);
	const layer = $derived(question ? LAYER[question.target] : undefined);
	const name = (id: string) => LAYER[id].name;

	function usable(id: string, where: string): boolean {
		const values = figures.of(id)?.values;
		const places = quizPool(where, false);
		const have = values ? places.filter((c) => c.id in values).length : 0;
		return have >= (LAYER[id].sparse ? GROWERS : COVERAGE * places.length);
	}

	function begin() {
		round.start(
			buildFigureRound({
				figures: LAYERS.filter((l) => which === 'all' || l.group === which),
				scopes: SCOPES,
				usable,
				length: Number(length),
				rng: daily.rng(),
				kind: 'figure'
			})
		);
		scrollTo(0, 0);
	}

	function pick(id: string) {
		const outcome = round.answer(id);
		if (!outcome || !layer) return;
		round.note = outcome.correct
			? { tone: 'good', text: `Correct — ${layer.name}. ${layer.about}` }
			: { tone: 'bad', text: `Not ${name(id).toLowerCase()}.` };
	}

	$effect(() => {
		const all = layer && figures.of(layer.id);
		if (!shown || !layer || !all) return setMap({ view: 'world', colour: 'plain' });
		const done = round.state.answered;
		setMap({
			view: shown.scope,
			scope: quizPool(shown.scope, true).map((c) => c.id),
			shade: shadeBy(layer, all),
			key: done,
			names: done
		});
	});

	// The choices as they stand: kept for next time, and said in a line under Start.
	const settings = $derived({ length, which });
	const summary = $derived(
		`${WHICH.find((w) => w.id === which)!.name} figures · the world and its continents`
	);
	recall(
		'which-figure',
		() => settings,
		(kept) => {
			({ length, which } = kept);
		}
	);
</script>

<svelte:head><title>Which figure? — Learn Maps</title></svelte:head>

{#if round.finished}
	<RoundResults
		kicker="Which figure? · done"
		summary={round.summary}
		seconds={round.seconds}
		onagain={begin}
		label={name}
	>
		{#if daily.day}
			<DailyDone game="which-figure" day={daily.day} results={round.state.results} />
		{/if}
		<button class="btn" onclick={() => round.clear()}>Change game</button>
	</RoundResults>
{:else if question && shown && layer}
	<RoundPlay {round}>
		<div class="stack-s">
			<div class="top">
				<p class="kicker">
					Map {round.state.index + 1} of {round.questions.length} · {scopeName(shown.scope)}
				</p>
				<button class="btn small" onclick={() => round.clear()}>Quit</button>
			</div>
			<h1>{round.state.answered ? layer.name : 'What is this map showing?'}</h1>
			<p class="muted">The darker a place, the higher its figure.</p>
		</div>

		<Choices {round} onpick={pick} label={name} />
	</RoundPlay>
{:else if daily.waiting}
	<p class="kicker" role="status">Setting up today’s game…</p>
{:else}
	<GameSetup
		game="which-figure"
		about="The map is shaded by one figure, such as rain or median age, but does not say which. Pick it from four. Each map is of the world or one continent."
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
		>
			<Choice legend="Which figures" bind:value={which} options={WHICH} />
		</RoundSetup>
	</GameSetup>
{/if}
