<script lang="ts">
	import { onDestroy, untrack } from 'svelte';
	import { m } from '#lib/i18n/index.ts';
	import { resolve } from '#lib/i18n/paths.ts';
	import { page } from '$app/state';
	import Choices from '#lib/components/Choices.svelte';
	import RoundPlay from '#lib/components/RoundPlay.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import { COUNTRY, isContinent, quizPool } from '#lib/data/countries.ts';
	import { GAMES } from '#lib/games/registry.ts';
	import { nameInSentence, nameOf } from '#lib/geo.ts';
	import { REVEAL_AFTER, roundLength, type QuizType } from '#lib/quiz.ts';
	import { scopeName } from '#lib/scope.ts';
	import { highlightedPlace } from '#lib/spoken.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { pointOut, Round } from '#lib/state/round.svelte.ts';
	import type { PageProps } from './$types';

	// How long a correct answer stays on screen before the next question appears.
	const ADVANCE_MS = 1600;
	const game = GAMES.find((g) => g.id === 'quiz')!;

	let { data }: PageProps = $props();

	const scope = $derived(data.scope);
	const title = $derived(scopeName(scope));
	// `?t=1` adds territories and disputed areas to the countries.
	const territories = $derived(page.url.searchParams.get('t') === '1');
	const pool = $derived(quizPool(scope, territories).map((c) => c.id));
	// Wrong answer choices come from the same kind of place the quiz is about.
	const choices = $derived(quizPool('world', territories).map((c) => c.id));

	const round = new Round();
	const question = $derived(round.question);
	let type: QuizType = 'find';
	let timer: ReturnType<typeof setTimeout> | undefined;

	// (Re)start whenever the scope or the settings in the address change.
	$effect(() => {
		const params = page.url.searchParams;
		const wanted = params.get('type');
		const n = params.get('n');
		const ids = pool;
		untrack(() => {
			type = wanted === 'name' || wanted === 'mix' ? wanted : 'find';
			begin(ids, roundLength(n, ids.length));
		});
	});

	onDestroy(() => clearTimeout(timer));

	function begin(ids: readonly string[], length: number) {
		clearTimeout(timer);
		round.begin(ids, type, length, choices);
	}

	function pick(id: string) {
		if (!question) return;
		const { kind, target } = question;
		const outcome = round.answer(id);
		if (!outcome) return;
		const { capital } = COUNTRY[target];
		const name = nameInSentence(target);
		if (outcome.correct) {
			round.note = { tone: 'good', text: m.quiz.find.correct(name, capital) };
			timer = setTimeout(next, ADVANCE_MS);
		} else if (kind === 'name') {
			round.note = { tone: 'bad', text: m.quiz.find.notCorrectName(nameOf(id)) };
		} else {
			const say = m.quiz.find;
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
			// Before the round starts and on the results screen: show what was missed.
			setMap({ view: scope, scope: pool, colour: 'plain', ...round.missedOnMap });
		} else if (question.kind === 'find') {
			// The last wrong pick stays marked, and named, until the next pick.
			const last = done ? null : (wrong[wrong.length - 1] ?? null);
			setMap({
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
</script>

<svelte:head><title>{m.shell.title(m.quiz.find.title(game.name, title))}</title></svelte:head>

{#if round.finished}
	<RoundResults
		kicker={m.quiz.play.complete(game.name, title)}
		summary={round.summary}
		seconds={round.seconds}
		onreview={() => begin(round.missed, round.missed.length)}
		onagain={() => begin(pool, round.summary.total)}
	>
		{#if isContinent(scope)}
			<a class="btn" href={resolve('/learn/[continent]', { continent: scope })}>
				{m.quiz.find.learnContinent(title)}
			</a>
		{/if}
		<a class="btn" href={resolve('/quiz')}>{m.quiz.find.changeQuiz}</a>
	</RoundResults>
{:else if question}
	<RoundPlay {round} onnext={next}>
		<div class="stack-s">
			<div class="top">
				<p class="kicker">
					{m.quiz.play.question(round.state.index + 1, round.questions.length, title)}
				</p>
				<a class="btn small" href={resolve('/quiz')}>{m.quiz.play.quit}</a>
			</div>
			{#if question.kind === 'find'}
				<h1>{m.quiz.find.findPlace(nameInSentence(question.target))}</h1>
				<p class="muted">{m.quiz.find.chooseOnMap}</p>
			{:else}
				<!-- The map shows which one: a screen reader is told where it is, not its name. -->
				<h1 aria-describedby="highlighted">{m.quiz.find.whichHighlighted}</h1>
				<p class="visually-hidden" id="highlighted">{highlightedPlace(question.target)}</p>
			{/if}
		</div>

		{#if question.kind === 'name'}
			<Choices {round} onpick={pick} />
		{/if}
	</RoundPlay>
{:else}
	<p class="kicker" role="status">{m.quiz.find.preparing}</p>
{/if}
