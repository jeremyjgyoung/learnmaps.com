<script lang="ts">
	// State jigsaw: the United States is drawn blank and its states are dealt one at a
	// time. Drag each to where it goes. The board takes the map's place while a round is
	// played.
	import Choice from '#lib/components/Choice.svelte';
	import GameSetup from '#lib/components/GameSetup.svelte';
	import Jigsaw from '#lib/components/Jigsaw.svelte';
	import RoundPlay from '#lib/components/RoundPlay.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { STATE, statePool, US_SCOPES, usScopeName } from '#lib/data/states.ts';
	import { DROPS, HINT_AFTER, piecesFor, type Level } from '#lib/games/jigsaw.ts';
	import { roundLength, type Result } from '#lib/quiz.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { recall } from '#lib/state/recent.svelte.ts';
	import { Round } from '#lib/state/round.svelte.ts';
	import { SHEETS } from '#lib/sheets.ts';

	const LEVELS: { id: Level; name: string; detail: string }[] = [
		{ id: 'easy', name: 'Easy', detail: 'The borders are drawn in' },
		{ id: 'hard', name: 'Hard', detail: 'One blank shape, no borders' }
	];
	const sheet = SHEETS.usa;

	let scope = $state<string>('us-west');
	let length = $state('10');
	let level = $state<Level>('easy');
	// Wrong drops of the piece in hand.
	let drops = $state(0);

	const round = new Round();
	const title = $derived(`${usScopeName(scope)}, ${level}`);
	const states = $derived(statePool(scope).map((s) => s.id));
	// The states that make good pieces: big enough to hold on this board.
	const pool = $derived(piecesFor(states, sheet.views[scope], (id) => sheet.points[id]));
	// The board is the states in play, and whatever else is drawn among them (the
	// District of Columbia), so that it has no hole.
	const board = $derived([
		...states,
		...Object.keys(sheet.points).filter(
			(id) => !STATE[id] && sheet.points[id].nb.some((nb) => states.includes(nb))
		)
	]);
	const count = $derived(roundLength(length, pool.length));

	const question = $derived(round.question);
	const target = $derived(question ? STATE[question.target] : undefined);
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
		if (question) setMap({ sheet: 'usa', view: scope, colour: 'plain', stage: jigsaw });
		else
			setMap({
				sheet: 'usa',
				view: scope,
				scope: board,
				colour: 'plain',
				names: round.finished,
				...round.missedOnMap
			});
	});

	// The choices as they stand: kept for next time, and said in a line under Start.
	const settings = $derived({ scope, length, level });
	const summary = $derived(`${usScopeName(scope)} · ${level}`);
	recall(
		'us-jigsaw',
		() => settings,
		(kept) => {
			({ scope, length, level } = kept);
		}
	);
</script>

<svelte:head><title>State jigsaw — Learn Maps</title></svelte:head>

{#snippet jigsaw()}
	<Jigsaw
		sheet="usa"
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
		kicker="State jigsaw · {title} · done"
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
		game="us-jigsaw"
		about="The United States is drawn blank. Its states are dealt to you one at a time, each at its true size on the map, and you drag each to where it goes."
		label="Start — {count} {count === 1 ? 'piece' : 'pieces'}"
		onstart={() => begin(pool, count)}
		disabled={!count}
		{summary}
		{settings}
	>
		<RoundSetup
			bind:scope
			territories={false}
			bind:length
			many="How many pieces"
			where={false}
			kinds={false}
		>
			<Choice legend="Where" bind:value={scope} options={US_SCOPES} />
			<Choice legend="How hard" bind:value={level} options={LEVELS} />
		</RoundSetup>
	</GameSetup>
{/if}
