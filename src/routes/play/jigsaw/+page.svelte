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
	import { COUNTRY, quizPool, type Country } from '#lib/data/countries.ts';
	import { DROPS, HINT_AFTER, piecesFor, type Level } from '#lib/games/jigsaw.ts';
	import { GAMES } from '#lib/games/registry.ts';
	import { nameInSentence, POINTS, VIEWS } from '#lib/geo.ts';
	import { m } from '#lib/i18n/index.ts';
	import { roundLength, type Result } from '#lib/quiz.ts';
	import { scopeName } from '#lib/scope.ts';
	import { towards as whichWay } from '#lib/spoken.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { Round } from '#lib/state/round.svelte.ts';

	const game = GAMES.find((g) => g.id === 'jigsaw')!;
	const say = m.quiz.jigsaw;
	const LEVELS = (['easy', 'hard'] as const).map((id) => ({
		id,
		name: say.levels[id],
		detail: say.levelDetails[id]
	}));

	let scope = $state('south-america');
	let territories = $state(false);
	let length = $state('10');
	let level = $state<Level>('easy');
	// Wrong drops of the piece in hand.
	let drops = $state(0);

	const round = new Round();

	const title = $derived(m.quiz.play.whereAndChoice(scopeName(scope), say.levels[level]));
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

	function drop(hit: boolean, towards: string) {
		if (!target || round.state.answered) return;
		if (hit) {
			round.settle(drops === 0);
			round.note = { tone: 'good', text: say.correct(target.name) };
			return;
		}
		drops += 1;
		if (drops >= DROPS) return reveal();
		round.note = {
			tone: 'bad',
			text: drops >= HINT_AFTER ? say.notCorrectOutlined : say.notCorrect,
			// The board shows how far off the piece is; a screen reader is told which way to go.
			heard: whichWay(towards)
		};
	}

	function reveal() {
		if (!target) return;
		round.giveUp();
		round.note = { tone: 'bad', text: say.positionOf(nameInSentence(target.id)) };
	}

	const said = (miss: Result) => (miss.shown ? say.putForYou : say.notFirstTry);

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
	const summary = $derived(m.quiz.setup.summary(scopeName(scope), say.levels[level]));
	recall(
		'jigsaw',
		() => settings,
		(kept) => {
			({ scope, length, level } = kept);
		}
	);
</script>

<svelte:head><title>{m.shell.title(game.name)}</title></svelte:head>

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
		kicker={m.quiz.play.complete(game.name, title)}
		summary={round.summary}
		seconds={round.seconds}
		onreview={() => begin(round.missed, round.missed.length)}
		onagain={() => begin(pool, round.summary.total)}
		{said}
	>
		<button class="btn" onclick={() => round.clear()}>{m.quiz.play.changeGame}</button>
	</RoundResults>
{:else if question && target}
	<RoundPlay {round} onnext={next}>
		<div class="stack-s">
			<div class="top">
				<p class="kicker">
					{say.piece(round.state.index + 1, round.questions.length, title)}
				</p>
				<button class="btn small" onclick={() => round.clear()}>{m.quiz.play.quit}</button>
			</div>
			<h1>{round.state.answered ? target.name : say.whereGoes(nameInSentence(target.id))}</h1>
			{#if !round.state.answered}
				<p class="muted">{say.how}</p>
			{/if}
		</div>

		{#snippet pending()}
			<button class="btn" onclick={reveal}>{say.putForMe}</button>
		{/snippet}
	</RoundPlay>
{:else}
	<GameSetup
		game="jigsaw"
		about={say.about}
		label={m.quiz.setup.startPieces(count)}
		onstart={() => begin(pool, count)}
		disabled={!count}
		{summary}
		{settings}
	>
		<RoundSetup
			bind:scope
			bind:territories
			bind:length
			many={m.quiz.setup.pieceCount}
			pool={poolFor}
			kinds={false}
		>
			<Choice legend={m.quiz.setup.level} bind:value={level} options={LEVELS} />
		</RoundSetup>
	</GameSetup>
{/if}
