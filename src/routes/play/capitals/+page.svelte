<script lang="ts">
	// Capitals: name a country's capital, name the country a capital belongs to, or pin
	// the capital on the map. Each answer counts towards the capital's review card.
	import { onDestroy, onMount } from 'svelte';
	import Choices from '#lib/components/Choices.svelte';
	import DailyDone from '#lib/components/DailyDone.svelte';
	import RoundPlay from '#lib/components/RoundPlay.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import Choice from '#lib/components/Choice.svelte';
	import GameSetup from '#lib/components/GameSetup.svelte';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { recall } from '#lib/state/recent.svelte.ts';
	import { COUNTRY, placesName, quizPool, scopeName } from '#lib/data/countries.ts';
	import { buildCapitalRound, NEAR_KM, pinKm, sayKm, type Mode } from '#lib/games/capitals.ts';
	import { neighboursOf, nameOf } from '#lib/geo.ts';
	import { roundLength, type Result } from '#lib/quiz.ts';
	import { capitals } from '#lib/state/capitals.svelte.ts';
	import { DAILY_LENGTH, DailyRound } from '#lib/state/daily.svelte.ts';
	import { setMap, type Feature } from '#lib/state/map.svelte.ts';
	import { pointOut, Round } from '#lib/state/round.svelte.ts';

	const MODES: { id: Mode; name: string; detail: string }[] = [
		{ id: 'capital', name: 'Name the capital', detail: 'A country is lit up: pick its capital' },
		{ id: 'country', name: 'Name the country', detail: 'Given a capital, pick its country' },
		{ id: 'pin', name: 'Pin the capital', detail: `On the map, within ${NEAR_KM} km` }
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
	const title = $derived(`${scopeName(scope)}, ${MODES.find((m) => m.id === mode)!.name}`);

	const question = $derived(round.question);
	const target = $derived(question ? COUNTRY[question.target] : undefined);
	const capital = $derived(question ? capitals.all?.[question.target] : undefined);

	const city = (id: string) => capitals.all?.[id]?.name ?? COUNTRY[id].capital;
	// Choices name a capital or a country, as the question asks; the results name both.
	const choiceLabel = $derived(question?.kind === 'capital' ? city : nameOf);
	const both = (id: string) => `${city(id)}, ${nameOf(id)}`;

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
				text: `Correct — ${city(question.target)} is the capital of ${target.name}.`
			};
			timer = setTimeout(next, ADVANCE_MS);
		} else {
			round.note = { tone: 'bad', text: `Not ${choiceLabel(id)}. Try again.` };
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
			text: `${right ? 'Correct' : 'Not this time'} — your pin is ${sayKm(km)} from ${capital.name}.`
		};
	}

	function next() {
		clearTimeout(timer);
		pinned = null;
		round.next();
	}

	const said = (miss: Result) =>
		miss.wrong.length
			? `you picked ${miss.wrong.map((id) => (miss.kind === 'capital' ? city(id) : nameOf(id))).join(', ')}`
			: miss.shown
				? 'you asked for the answer'
				: 'pinned too far away';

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
	const summary = $derived(
		`${placesName(scope, territories)} · ${MODES.find((m) => m.id === mode)!.name.toLowerCase()}`
	);
	recall(
		'capitals',
		() => settings,
		(kept) => {
			({ scope, territories, length, mode } = kept);
		}
	);
</script>

<svelte:head><title>Capitals — Learn Maps</title></svelte:head>

{#if round.finished}
	<RoundResults
		kicker="Capitals · {title} · done"
		summary={round.summary}
		seconds={round.seconds}
		onreview={() => begin(round.missed, round.missed.length)}
		onagain={() => begin(pool, round.summary.total)}
		label={both}
		{said}
	>
		{#if daily.day}
			<DailyDone game="capitals" day={daily.day} results={round.state.results} />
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
			{#if question.kind === 'capital'}
				<h1>What is the capital of {target.name}?</h1>
			{:else if question.kind === 'country'}
				<h1>{city(question.target)} is the capital of which country?</h1>
			{:else}
				<h1>Where is {city(question.target)}?</h1>
				<p class="muted">
					It is the capital of {target.name}, outlined on the map. Click where you think it is;
					within {NEAR_KM} km counts.
				</p>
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
						round.note = { tone: 'bad', text: `${city(question.target)} is marked.` };
					}}
				>
					Show me
				</button>
			{/if}
		{/snippet}
	</RoundPlay>
{:else if daily.waiting}
	<p class="kicker" role="status">Setting up today’s game…</p>
{:else}
	<GameSetup
		game="capitals"
		about="Name a country's capital, name the country a capital belongs to, or pin the capital on the map. Capitals you miss come back under Review."
		label="Start — {count} questions"
		onstart={() => begin()}
		waiting={capitals.all ? null : capitals.waiting}
		{summary}
		{settings}
	>
		<RoundSetup bind:scope bind:territories bind:length many="How many questions">
			<Choice legend="How to answer" bind:value={mode} options={MODES} />
		</RoundSetup>
	</GameSetup>
{/if}
