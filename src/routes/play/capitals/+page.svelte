<script lang="ts">
	// Capitals: name a country's capital, name the country a capital belongs to, or pin
	// the capital on the map. Each answer counts towards the capital's review card.
	import { onDestroy, onMount } from 'svelte';
	import Choices from '#lib/components/Choices.svelte';
	import AfterRound from '#lib/components/AfterRound.svelte';
	import RoundPlay from '#lib/components/RoundPlay.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import Choice from '#lib/components/Choice.svelte';
	import GameSetup from '#lib/components/GameSetup.svelte';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { recall } from '#lib/state/recent.svelte.ts';
	import { COUNTRY, quizPool } from '#lib/data/countries.ts';
	import { buildCapitalRound, NEAR_KM, pinKm, sayKm, type Mode } from '#lib/games/capitals.ts';
	import { GAMES } from '#lib/games/registry.ts';
	import { nameInSentence, neighboursOf, nameOf } from '#lib/geo.ts';
	import { m } from '#lib/i18n/index.ts';
	import { roundLength, type Result } from '#lib/quiz.ts';
	import { placesName, scopeName } from '#lib/scope.ts';
	import { capitals } from '#lib/state/capitals.svelte.ts';
	import { DAILY_LENGTH, DailyRound } from '#lib/state/daily.svelte.ts';
	import { setMap, type Feature } from '#lib/state/map.svelte.ts';
	import { pointOut, Round } from '#lib/state/round.svelte.ts';

	const game = GAMES.find((g) => g.id === 'capitals')!;
	const say = m.quiz.capitals;
	const MODES: { id: Mode; name: string; detail: string }[] = [
		{ id: 'capital', name: say.modes.capital, detail: say.capitalDetail },
		{ id: 'country', name: say.modes.country, detail: say.countryDetail },
		{ id: 'pin', name: say.modes.pin, detail: say.pinDetail(NEAR_KM) }
	];
	const ADVANCE_MS = 1600;

	let scope = $state('world');
	let territories = $state(false);
	let length = $state('10');
	let mode = $state<Mode>('capital');
	// Where the learner put the pin, in map units.
	let pinned = $state<{ x: number; y: number } | null>(null);
	let timer: ReturnType<typeof setTimeout> | undefined;

	const round = new Round();
	// With `?daily` the setup is skipped: everyone gets the same round that day.
	const daily = new DailyRound(
		() => capitals.all !== null,
		() => {
			scope = 'world';
			territories = false;
			mode = 'capital';
			length = String(DAILY_LENGTH);
			begin();
		}
	);

	onMount(() => capitals.load());
	onDestroy(() => clearTimeout(timer));

	const pool = $derived(quizPool(scope, territories).map((c) => c.id));
	const count = $derived(roundLength(length, pool.length));
	const title = $derived(m.quiz.play.whereAndChoice(scopeName(scope), say.modes[mode]));

	const question = $derived(round.question);
	const target = $derived(question ? COUNTRY[question.target] : undefined);
	const capital = $derived(question ? capitals.all?.[question.target] : undefined);

	const city = (id: string) => capitals.all?.[id]?.name ?? COUNTRY[id].capital;
	// Choices name a capital or a country, as the question asks; the results name both.
	const choiceLabel = $derived(question?.kind === 'capital' ? city : nameOf);
	const both = (id: string) => say.cityAndPlace(city(id), nameOf(id));

	function begin(ids: readonly string[] = pool, size = count) {
		const all = capitals.all;
		if (!all) return;
		clearTimeout(timer);
		pinned = null;
		round.start(
			buildCapitalRound({
				pool: ids,
				mode,
				length: size,
				rng: daily.rng(),
				all: quizPool('world', territories).map((c) => c.id),
				has: (id) => id in all,
				neighbours: neighboursOf,
				group: (id) => COUNTRY[id].continent
			}),
			{ record: (q) => q.target, skill: 'capital' }
		);
		scrollTo(0, 0);
	}

	function pick(id: string) {
		if (!question || !target) return;
		const outcome = round.answer(id);
		if (!outcome) return;
		if (outcome.correct) {
			round.note = {
				tone: 'good',
				text: say.correct(city(question.target), nameInSentence(target.id))
			};
			timer = setTimeout(next, ADVANCE_MS);
		} else {
			round.note = { tone: 'bad', text: say.notCorrect(choiceLabel(id)) };
		}
	}

	function pin(x: number, y: number) {
		if (!question || !capital || round.state.answered) return;
		pinned = { x, y };
		const km = pinKm(pinned, capital);
		const right = km <= NEAR_KM;
		round.settle(right);
		round.note = {
			tone: right ? 'good' : 'bad',
			text: (right ? say.pinCorrect : say.pinNotCorrect)(sayKm(km), capital.name)
		};
	}

	function next() {
		clearTimeout(timer);
		pinned = null;
		round.next();
	}

	const said = (miss: Result) =>
		miss.wrong.length
			? say.youChose(miss.wrong.map(miss.kind === 'capital' ? city : nameInSentence))
			: miss.shown
				? say.askedForAnswer
				: say.pinTooFar;

	$effect(() => {
		if (!question || !target) {
			setMap({ view: scope, scope: pool, colour: 'plain', names: !question, ...round.missedOnMap });
			return;
		}
		const done = round.state.answered;
		const marks: Feature[] = [];
		if (done && capital)
			marks.push({
				id: 'capital',
				kind: 'point',
				x: capital.x,
				y: capital.y,
				label: capital.name
			});
		if (pinned) marks.push({ id: 'pin', kind: 'point', tone: 'pin', ...pinned });
		if (question.kind === 'pin') {
			// The country is shown: the question is where in it the capital lies.
			setMap({
				...pointOut(scope, pool, question.target),
				outline: [question.target],
				labels: done ? [] : [question.target],
				clickable: !done,
				onpoint: pin,
				features: marks
			});
		} else if (question.kind === 'capital') {
			setMap({
				...pointOut(scope, pool, question.target),
				selected: done ? null : question.target,
				correct: done ? question.target : null,
				features: marks
			});
		} else {
			// Naming the country from its capital: the map gives nothing away until then.
			setMap({
				...(done ? pointOut(scope, pool, question.target) : { view: scope, scope: pool }),
				colour: 'plain',
				names: false,
				correct: done ? question.target : null,
				labels: done ? [question.target] : [],
				features: marks
			});
		}
	});

	// The choices as they stand: kept for next time, and said in a line under Start.
	const settings = $derived({ scope, territories, length, mode });
	const summary = $derived(m.quiz.setup.summary(placesName(scope, territories), say.modes[mode]));
	recall(
		'capitals',
		() => settings,
		(kept) => {
			({ scope, territories, length, mode } = kept);
		}
	);
</script>

<svelte:head><title>{m.shell.title(game.name)}</title></svelte:head>

{#if round.finished}
	<RoundResults
		kicker={m.quiz.play.complete(game.name, title)}
		summary={round.summary}
		seconds={round.seconds}
		onreview={() => begin(round.missed, round.missed.length)}
		onagain={() => begin(pool, round.summary.total)}
		label={both}
		{said}
	>
		<AfterRound game="capitals" link={daily} {round} />
		<button class="btn" onclick={() => round.clear()}>{m.quiz.play.changeGame}</button>
	</RoundResults>
{:else if question && target}
	<RoundPlay {round} onnext={next}>
		<div class="stack-s">
			<div class="top">
				<p class="kicker">
					{m.quiz.play.question(round.state.index + 1, round.questions.length, title)}
				</p>
				<button class="btn small" onclick={() => round.clear()}>{m.quiz.play.quit}</button>
			</div>
			{#if question.kind === 'capital'}
				<h1>{say.whatCapital(nameInSentence(target.id))}</h1>
			{:else if question.kind === 'country'}
				<h1>{say.whichCountry(city(question.target))}</h1>
			{:else}
				<h1>{say.whereIs(city(question.target))}</h1>
				<p class="muted">{say.pinHelp(nameInSentence(target.id), NEAR_KM)}</p>
			{/if}
		</div>

		{#if question.kind !== 'pin'}
			<Choices {round} onpick={pick} label={choiceLabel} />
		{/if}

		{#snippet pending()}
			{#if question.kind === 'pin'}
				<button
					class="btn"
					onclick={() => {
						round.giveUp();
						round.note = { tone: 'bad', text: say.shown(city(question.target)) };
					}}
				>
					{m.quiz.play.showAnswer}
				</button>
			{/if}
		{/snippet}
	</RoundPlay>
{:else if daily.waiting}
	<p class="kicker" role="status">{m.quiz.play.preparingToday}</p>
{:else}
	<GameSetup
		game="capitals"
		about={say.about}
		label={m.quiz.setup.startQuestions(count)}
		onstart={() => begin()}
		waiting={capitals.all ? null : capitals.waiting}
		{summary}
		{settings}
	>
		<RoundSetup bind:scope bind:territories bind:length many={m.quiz.setup.questionCount}>
			<Choice legend={m.quiz.setup.howToAnswer} bind:value={mode} options={MODES} />
		</RoundSetup>
	</GameSetup>
{/if}
