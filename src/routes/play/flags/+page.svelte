<script lang="ts">
	// Flags: a flag is shown and its country named from four, or a country is named and its
	// flag picked from four. Each answer counts towards the flag's review card.
	import { onDestroy } from 'svelte';
	import Choices from '#lib/components/Choices.svelte';
	import DailyDone from '#lib/components/DailyDone.svelte';
	import Flag from '#lib/components/Flag.svelte';
	import RoundPlay from '#lib/components/RoundPlay.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import Choice from '#lib/components/Choice.svelte';
	import GameSetup from '#lib/components/GameSetup.svelte';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { recall } from '#lib/state/recent.svelte.ts';
	import { hasFlag } from '#lib/data/codes.ts';
	import { COUNTRY, placesName, quizPool, scopeName } from '#lib/data/countries.ts';
	import { buildFlagRound, type FlagMode } from '#lib/games/flags.ts';
	import { nameOf, neighboursOf } from '#lib/geo.ts';
	import { roundLength } from '#lib/quiz.ts';
	import { DAILY_LENGTH, DailyRound } from '#lib/state/daily.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { pointOut, Round } from '#lib/state/round.svelte.ts';

	const MODES: { id: FlagMode; name: string; detail: string }[] = [
		{ id: 'flag', name: 'Name the country', detail: 'A flag is shown: pick its country' },
		{ id: 'country', name: 'Pick the flag', detail: 'A country is lit up: pick its flag' }
	];
	const ADVANCE_MS = 1600;

	let scope = $state('world');
	let territories = $state(false);
	let length = $state('10');
	let mode = $state<FlagMode>('flag');
	let timer: ReturnType<typeof setTimeout> | undefined;

	const round = new Round();
	// With `?daily` the setup is skipped: everyone gets the same round that day.
	const daily = new DailyRound(
		() => true,
		() => {
			scope = 'world';
			territories = false;
			mode = 'flag';
			length = String(DAILY_LENGTH);
			begin();
		}
	);

	onDestroy(() => clearTimeout(timer));

	const pool = $derived(quizPool(scope, territories).map((c) => c.id));
	const count = $derived(roundLength(length, pool.filter(hasFlag).length));
	const title = $derived(`${scopeName(scope)}, ${MODES.find((m) => m.id === mode)!.name}`);

	const question = $derived(round.question);
	const target = $derived(question ? COUNTRY[question.target] : undefined);
	// A flag choice is read out by its place in the list, not by the country it is for.
	const flagLabel = (id: string) => `Flag ${(question?.options.indexOf(id) ?? 0) + 1}`;

	function begin(ids: readonly string[] = pool, size = count) {
		clearTimeout(timer);
		round.start(
			buildFlagRound({
				pool: ids,
				mode,
				length: size,
				rng: daily.rng(),
				all: quizPool('world', territories).map((c) => c.id),
				neighbours: neighboursOf,
				group: (id) => COUNTRY[id].continent
			}),
			{ record: (q) => q.target, skill: 'flag' }
		);
		scrollTo(0, 0);
	}

	function pick(id: string) {
		if (!question || !target) return;
		const outcome = round.answer(id);
		if (!outcome) return;
		if (outcome.correct) {
			round.note = { tone: 'good', text: `Correct — the flag of ${target.name}.` };
			timer = setTimeout(next, ADVANCE_MS);
		} else {
			round.note = {
				tone: 'bad',
				text:
					question.kind === 'flag'
						? `Not ${nameOf(id)}. Try again.`
						: `That is the flag of ${nameOf(id)}. Try again.`
			};
		}
	}

	function next() {
		clearTimeout(timer);
		round.next();
	}

	$effect(() => {
		if (!question || !target) {
			setMap({ view: scope, scope: pool, colour: 'plain', names: !question, ...round.missedOnMap });
			return;
		}
		const done = round.state.answered;
		if (question.kind === 'country' || done) {
			setMap({
				...pointOut(scope, pool, question.target),
				selected: done ? null : question.target,
				correct: done ? question.target : null,
				labels: [question.target]
			});
		} else {
			// Naming the country from its flag: the map gives nothing away until then.
			setMap({ view: scope, scope: pool, colour: 'plain', names: false });
		}
	});

	// The choices as they stand: kept for next time, and said in a line under Start.
	const settings = $derived({ scope, territories, length, mode });
	const summary = $derived(
		`${placesName(scope, territories)} · ${MODES.find((m) => m.id === mode)!.name.toLowerCase()}`
	);
	recall(
		'flags',
		() => settings,
		(kept) => {
			({ scope, territories, length, mode } = kept);
		}
	);
</script>

<svelte:head><title>Flags — Learn Maps</title></svelte:head>

{#snippet flag(id: string)}
	<Flag {id} width={150} alt="" />
{/snippet}

{#if round.finished}
	<RoundResults
		kicker="Flags · {title} · done"
		summary={round.summary}
		seconds={round.seconds}
		onreview={() => begin(round.missed, round.missed.length)}
		onagain={() => begin(pool, round.summary.total)}
	>
		{#if daily.day}
			<DailyDone game="flags" day={daily.day} results={round.state.results} />
		{/if}
		<button class="btn" onclick={() => round.clear()}>Change game</button>
	</RoundResults>
{:else if question && target}
	<RoundPlay {round} onnext={next}>
		<div class="stack-s">
			<div class="top">
				<p class="kicker">
					Question {round.state.index + 1} of {round.questions.length} · {title}
				</p>
				<button class="btn small" onclick={() => round.clear()}>Quit</button>
			</div>
			{#if question.kind === 'flag'}
				<h1>Whose flag is this?</h1>
				<div class="shown">
					<Flag id={question.target} width={240} alt="The flag to name" />
				</div>
			{:else}
				<h1>Which is the flag of {target.name}?</h1>
			{/if}
		</div>

		{#if question.kind === 'flag'}
			<Choices {round} onpick={pick} />
		{:else}
			<Choices {round} onpick={pick} label={flagLabel} show={flag} />
		{/if}
	</RoundPlay>
{:else if daily.waiting}
	<p class="kicker" role="status">Setting up today’s game…</p>
{:else}
	<GameSetup
		game="flags"
		about="Name the country a flag belongs to, or pick a country's flag from four. The wrong choices come from its neighbours, so expect some that look alike. Flags you miss come back under Review."
		label="Start — {count} questions"
		onstart={() => begin()}
		{summary}
		{settings}
	>
		<RoundSetup bind:scope bind:territories bind:length many="How many questions">
			<Choice legend="How to answer" bind:value={mode} options={MODES} />
		</RoundSetup>
	</GameSetup>
{/if}

<style>
	.shown {
		max-width: 240px;
	}
</style>
