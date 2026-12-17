<script lang="ts">
	// Jigsaw: a continent is drawn blank and its countries are dealt one at a time. Drag
	// each to where it goes. The board takes the map's place while a round is played.
	import Jigsaw from '#lib/components/Jigsaw.svelte';
	import RoundPlay from '#lib/components/RoundPlay.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import Choice from '#lib/components/Choice.svelte';
	import GameSetup from '#lib/components/GameSetup.svelte';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { recall } from '#lib/state/recent.svelte.ts';
	import { COUNTRY, quizPool, scopeName, type Country } from '#lib/data/countries.ts';
	import { DROPS, HINT_AFTER, piecesFor, type Level } from '#lib/games/jigsaw.ts';
	import { POINTS, VIEWS } from '#lib/geo.ts';
	import { roundLength, type Result } from '#lib/quiz.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { Round } from '#lib/state/round.svelte.ts';

	const LEVELS: { id: Level; name: string; detail: string }[] = [
		{ id: 'easy', name: 'Easy', detail: 'The borders are drawn in' },
		{ id: 'hard', name: 'Hard', detail: 'One blank shape, no borders' }
	];

	let scope = $state('south-america');
	let territories = $state(false);
	let length = $state('10');
	let level = $state<Level>('easy');
	// Wrong drops of the piece in hand.
	let drops = $state(0);

	const round = new Round();

	const title = $derived(`${scopeName(scope)}, ${level}`);
	// The places that make good pieces: big enough to hold and small enough to fit.
	const poolFor = (where: string): Country[] =>
		piecesFor(
			quizPool(where, false).map((c) => c.id),
			VIEWS[where],
			(id) => POINTS[id]
		).map((id) => COUNTRY[id]);
	const pool = $derived(poolFor(scope).map((c) => c.id));
	const board = $derived(quizPool(scope, true).map((c) => c.id));
	const count = $derived(roundLength(length, pool.length));

	const question = $derived(round.question);
	const target = $derived(question ? COUNTRY[question.target] : undefined);
	// Pieces put in place in this round, the one just placed included.
	const placed = $derived(round.state.results.map((r) => r.target));

	function begin(ids: readonly string[], size: number) {
		drops = 0;
		round.begin(ids, 'find', size, []);
		scrollTo(0, 0);
	}

	function next() {
		drops = 0;
		round.next();
	}

	function drop(hit: boolean) {
		if (!target || round.state.answered) return;
		if (hit) {
			round.settle(drops === 0);
			round.note = { tone: 'good', text: `In place — ${target.name}.` };
			return;
		}
		drops += 1;
		if (drops >= DROPS) return reveal();
		round.note = {
			tone: 'bad',
			text: drops >= HINT_AFTER ? 'Not there. Its place is outlined now.' : 'Not there. Try again.'
		};
	}

	function reveal() {
		if (!target) return;
		round.giveUp();
		round.note = { tone: 'bad', text: `${target.name} goes here.` };
	}

	const said = (miss: Result) => (miss.shown ? 'it was placed for you' : 'not placed first time');

	$effect(() => {
		if (question) setMap({ view: scope, colour: 'plain', stage: jigsaw });
		else
			setMap({
				view: scope,
				scope: board,
				colour: 'plain',
				names: round.finished,
				...round.missedOnMap
			});
	});

	// The choices as they stand: kept for next time, and said in a line under Start.
	const settings = $derived({ scope, length, level });
	const summary = $derived(`${scopeName(scope)} · ${level}`);
	recall(
		'jigsaw',
		() => settings,
		(kept) => {
			({ scope, length, level } = kept);
		}
	);
</script>

<svelte:head><title>Jigsaw — Learn Maps</title></svelte:head>

{#snippet jigsaw()}
	<Jigsaw
		view={scope}
		ids={board}
		{placed}
		piece={question?.target ?? null}
		{level}
		hint={drops >= HINT_AFTER}
		home={round.state.answered}
		ondrop={drop}
	/>
{/snippet}

{#if round.finished}
	<RoundResults
		kicker="Jigsaw · {title} · done"
		summary={round.summary}
		seconds={round.seconds}
		onreview={() => begin(round.missed, round.missed.length)}
		onagain={() => begin(pool, round.summary.total)}
		{said}
	>
		<button class="btn" onclick={() => round.clear()}>Change game</button>
	</RoundResults>
{:else if question && target}
	<RoundPlay {round} onnext={next}>
		<div class="stack-s">
			<div class="top">
				<p class="kicker">Piece {round.state.index + 1} of {round.questions.length} · {title}</p>
				<button class="btn small" onclick={() => round.clear()}>Quit</button>
			</div>
			<h1>{round.state.answered ? target.name : `Where does ${target.name} go?`}</h1>
			{#if !round.state.answered}
				<p class="muted">
					Drag the piece into place on the board. From the keyboard, move it with the arrow keys and
					press Enter to drop it.
				</p>
			{/if}
		</div>

		{#snippet pending()}
			<button class="btn" onclick={reveal}>Place it for me</button>
		{/snippet}
	</RoundPlay>
{:else}
	<GameSetup
		game="jigsaw"
		about="A continent is drawn blank. Its countries are dealt to you one at a time, each at its true size, and you drag each to where it goes. Countries too small to pick up are left out."
		label="Start — {count} {count === 1 ? 'piece' : 'pieces'}"
		onstart={() => begin(pool, count)}
		disabled={!count}
		{summary}
		{settings}
	>
		<RoundSetup
			bind:scope
			bind:territories
			bind:length
			many="How many pieces"
			pool={poolFor}
			kinds={false}
		>
			<Choice legend="How hard" bind:value={level} options={LEVELS} />
		</RoundSetup>
	</GameSetup>
{/if}
