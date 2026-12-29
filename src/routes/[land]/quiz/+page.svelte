<script lang="ts">
	// Find one of a land's units on its map, or name the one lit up: the Quiz, on the
	// land's own map. Units missed come back under Review.
	import { onDestroy } from 'svelte';
	import { m } from '#lib/i18n/index.ts';
	import { resolve } from '#lib/i18n/paths.ts';
	import Choice from '#lib/components/Choice.svelte';
	import Choices from '#lib/components/Choices.svelte';
	import GameSetup from '#lib/components/GameSetup.svelte';
	import RoundPlay from '#lib/components/RoundPlay.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { nameInSentence, nameOf } from '#lib/geo.ts';
	import { pool as poolOf, scopeName } from '#lib/lands.ts';
	import { REVEAL_AFTER, roundLength, type QuizType } from '#lib/quiz.ts';
	import { highlightedPlace } from '#lib/spoken.ts';
	import { here } from '#lib/state/land.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { recall } from '#lib/state/recent.svelte.ts';
	import { pointOut, Round } from '#lib/state/round.svelte.ts';

	const land = here();
	const game = `${land.prefix}-states` as const;
	const say = m.quiz.find;
	const TYPES: { id: QuizType; name: string; detail: string }[] = [
		{
			id: 'find',
			name: say.types.find,
			detail: say.findDetailLand(land.example, land.one)
		},
		{ id: 'name', name: say.nameUnit(land.one), detail: say.nameDetailLand(land.one) },
		{ id: 'mix', name: say.types.mix, detail: say.mixDetail }
	];
	// How long a correct answer stays on screen before the next question appears.
	const ADVANCE_MS = 1600;
	// Wrong choices come from any unit, wherever the round is set.
	const everywhere = land.units.map((u) => u.id);

	let scope = $state<string>(land.id);
	let type = $state<QuizType>('find');
	let length = $state('10');
	let timer: ReturnType<typeof setTimeout> | undefined;

	const round = new Round();
	const question = $derived(round.question);
	const pool = $derived(poolOf(land, scope).map((u) => u.id));
	const count = $derived(roundLength(length, pool.length));
	const title = $derived(scopeName(land, scope));

	onDestroy(() => clearTimeout(timer));

	function begin(ids: readonly string[] = pool, size = count) {
		clearTimeout(timer);
		round.begin(ids, type, size, everywhere);
		scrollTo(0, 0);
	}

	function pick(id: string) {
		if (!question) return;
		const { kind, target } = question;
		const outcome = round.answer(id);
		if (!outcome) return;
		const { capital } = land.unit[target];
		const name = nameInSentence(target);
		if (outcome.correct) {
			round.note = {
				tone: 'good',
				text: capital ? say.correct(name, capital) : say.correctNoCapital(name)
			};
			timer = setTimeout(next, ADVANCE_MS);
		} else if (kind === 'name') {
			round.note = { tone: 'bad', text: say.notCorrectName(nameOf(id)) };
		} else {
			const chosen = nameInSentence(id);
			// The outline of the answer pulses once it is given away, and the note says so.
			const text = outcome.neighbour
				? (outcome.reveal ? say.closeShown : say.close)(chosen, name)
				: (outcome.reveal ? say.notCorrectShown : say.notCorrect)(chosen);
			round.note = { tone: 'bad', text };
		}
	}

	function next() {
		clearTimeout(timer);
		round.next();
	}

	$effect(() => {
		const { answered: done, wrong } = round.state;
		if (!question) {
			// Setting up, or the results: the units in play, with what was missed marked.
			setMap({
				sheet: land.id,
				view: scope,
				scope: pool,
				colour: 'plain',
				names: round.finished,
				...round.missedOnMap
			});
		} else if (question.kind === 'find') {
			// The last wrong pick stays marked, and named, until the next pick.
			const last = done ? null : (wrong[wrong.length - 1] ?? null);
			setMap({
				sheet: land.id,
				view: scope,
				scope: pool,
				colour: 'plain',
				names: false,
				clickable: !done,
				onpick: pick,
				correct: done ? question.target : null,
				wrong: last,
				pulse: !done && wrong.length >= REVEAL_AFTER ? question.target : null,
				labels: done ? [question.target] : last ? [last] : []
			});
		} else {
			setMap({
				...pointOut(scope, pool, question.target),
				selected: done ? null : question.target,
				correct: done ? question.target : null,
				labels: done ? [question.target] : []
			});
		}
	});

	// The choices as they stand: kept for next time, and said in a line under Start.
	const settings = $derived({ scope, type, length });
	const summary = $derived(m.quiz.setup.summary(title, TYPES.find((t) => t.id === type)!.name));
	recall(
		game,
		() => settings,
		(kept) => {
			({ scope, type, length } = kept);
		}
	);
</script>

<svelte:head><title>{m.shell.title(land.games.states.name)}</title></svelte:head>

{#if round.finished}
	<RoundResults
		kicker={m.quiz.play.complete(land.games.states.name, title)}
		summary={round.summary}
		seconds={round.seconds}
		onreview={() => begin(round.missed, round.missed.length)}
		onagain={() => begin(pool, round.summary.total)}
	>
		<a class="btn" href={resolve(`/[land]/learn`, { land: land.id })}>
			{m.quiz.play.learnUnits(land.many)}
		</a>
		<button class="btn" onclick={() => round.clear()}>{m.quiz.play.changeGame}</button>
	</RoundResults>
{:else if question}
	<RoundPlay {round} onnext={next}>
		<div class="stack-s">
			<div class="top">
				<p class="kicker">
					{m.quiz.play.question(round.state.index + 1, round.questions.length, title)}
				</p>
				<button class="btn small" onclick={() => round.clear()}>{m.quiz.play.quit}</button>
			</div>
			{#if question.kind === 'find'}
				<h1>{say.findPlace(nameInSentence(question.target))}</h1>
				<p class="muted">{say.chooseOnMapLand(land.one)}</p>
			{:else}
				<!-- The map shows which one: a screen reader is told where it is, not its name. -->
				<h1 aria-describedby="highlighted">{say.whichHighlightedLand(land.one)}</h1>
				<p class="visually-hidden" id="highlighted">{highlightedPlace(question.target)}</p>
			{/if}
		</div>

		{#if question.kind === 'name'}
			<Choices {round} onpick={pick} />
		{/if}
	</RoundPlay>
{:else}
	<GameSetup
		{game}
		about={say.aboutLand(land.one, land.the)}
		label={m.quiz.setup.startQuestions(count)}
		onstart={() => begin()}
		{summary}
		{settings}
	>
		<RoundSetup
			bind:scope
			territories={false}
			bind:length
			many={m.quiz.setup.questionCount}
			where={false}
			kinds={false}
		>
			{#if land.scopes.length > 1}
				<Choice legend={m.quiz.setup.where} bind:value={scope} options={land.scopes} />
			{/if}
			<Choice legend={m.quiz.setup.questionType} bind:value={type} options={TYPES} />
		</RoundSetup>
	</GameSetup>
{/if}
