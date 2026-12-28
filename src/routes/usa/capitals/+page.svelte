<script lang="ts">
	// State capitals: name a state's capital, name the state a capital belongs to, or pin
	// the capital on the map. Each answer counts towards the capital's review card.
	import { onDestroy, onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import Choice from '#lib/components/Choice.svelte';
	import Choices from '#lib/components/Choices.svelte';
	import GameSetup from '#lib/components/GameSetup.svelte';
	import RoundPlay from '#lib/components/RoundPlay.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { STATE, STATES, statePool, US_SCOPES, USA, usScopeName } from '#lib/data/states.ts';
	import { buildCapitalRound, pinKm, sayKm } from '#lib/games/capitals.ts';
	import { groupOf, nameOf, neighboursOf } from '#lib/geo.ts';
	import { roundLength, type Result } from '#lib/quiz.ts';
	import { stateCapitals } from '#lib/state/capitals.svelte.ts';
	import { setMap, type Feature } from '#lib/state/map.svelte.ts';
	import { recall } from '#lib/state/recent.svelte.ts';
	import { pointOut, Round } from '#lib/state/round.svelte.ts';

	type Mode = 'capital' | 'state' | 'pin';

	// A pin this close to the capital counts as right first time. Closer than for the
	// world's capitals: a state is a smaller place to aim in than a country.
	const NEAR_KM = 100;
	const MODES: { id: Mode; name: string; detail: string }[] = [
		{ id: 'capital', name: 'Name the capital', detail: 'A state is lit up: pick its capital' },
		{ id: 'state', name: 'Name the state', detail: 'Given a capital, pick its state' },
		{ id: 'pin', name: 'Pin the capital', detail: `On the map, within ${NEAR_KM} km` }
	];
	const ADVANCE_MS = 1600;
	const everywhere = STATES.map((s) => s.id);

	let scope = $state<string>(USA);
	let length = $state('10');
	let mode = $state<Mode>('capital');
	// Where the learner put the pin, in map units.
	let pinned = $state<{ x: number; y: number } | null>(null);
	let timer: ReturnType<typeof setTimeout> | undefined;

	const round = new Round();

	onMount(() => stateCapitals.load());
	onDestroy(() => clearTimeout(timer));

	const pool = $derived(statePool(scope).map((s) => s.id));
	const count = $derived(roundLength(length, pool.length));
	const title = $derived(`${usScopeName(scope)}, ${MODES.find((m) => m.id === mode)!.name}`);

	const question = $derived(round.question);
	const target = $derived(question ? STATE[question.target] : undefined);
	const capital = $derived(question ? stateCapitals.all?.[question.target] : undefined);

	const city = (id: string) => STATE[id].capital;
	// Choices name a capital or a state, as the question asks; the results name both.
	const choiceLabel = $derived(question?.kind === 'capital' ? city : nameOf);
	const both = (id: string) => `${city(id)}, ${nameOf(id)}`;

	function begin(ids: readonly string[] = pool, size = count) {
		const all = stateCapitals.all;
		if (!all) return;
		clearTimeout(timer);
		pinned = null;
		round.start(
			buildCapitalRound({
				pool: ids,
				// The rules call the second kind 'country'; here it is asked as a state.
				mode: mode === 'state' ? 'country' : mode,
				length: size,
				rng: Math.random,
				all: everywhere,
				has: (id) => id in all,
				neighbours: neighboursOf,
				group: groupOf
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
				text: `Correct — ${target.capital} is the capital of ${target.name}.`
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
			setMap({
				sheet: 'usa',
				view: scope,
				scope: pool,
				colour: 'plain',
				names: !question,
				...round.missedOnMap
			});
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
			// The state is shown: the question is where in it the capital lies.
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
			// Naming the state from its capital: the map gives nothing away until then.
			setMap({
				...(done
					? pointOut(scope, pool, question.target)
					: { sheet: 'usa' as const, view: scope, scope: pool }),
				colour: 'plain',
				names: false,
				correct: done ? question.target : null,
				labels: done ? [question.target] : [],
				features: marks
			});
		}
	});

	// The choices as they stand: kept for next time, and said in a line under Start.
	const settings = $derived({ scope, length, mode });
	const summary = $derived(
		`${usScopeName(scope)} · ${MODES.find((m) => m.id === mode)!.name.toLowerCase()}`
	);
	recall(
		'us-capitals',
		() => settings,
		(kept) => {
			({ scope, length, mode } = kept);
		}
	);
</script>

<svelte:head><title>State capitals — Learn Maps</title></svelte:head>

{#if round.finished}
	<RoundResults
		kicker="State capitals · {title} · done"
		summary={round.summary}
		seconds={round.seconds}
		onreview={() => begin(round.missed, round.missed.length)}
		onagain={() => begin(pool, round.summary.total)}
		label={both}
		{said}
	>
		<a class="btn" href={resolve('/usa/learn')}>Learn the states</a>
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
				<h1>{target.capital} is the capital of which state?</h1>
			{:else}
				<h1>Where is {target.capital}?</h1>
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
						round.note = { tone: 'bad', text: `${target.capital} is marked.` };
					}}
				>
					Show me
				</button>
			{/if}
		{/snippet}
	</RoundPlay>
{:else}
	<GameSetup
		game="us-capitals"
		about="Name a state's capital, name the state a capital belongs to, or pin the capital on the map. Capitals you miss come back under Review."
		label="Start — {count} questions"
		onstart={() => begin()}
		waiting={stateCapitals.all ? null : stateCapitals.waiting}
		{summary}
		{settings}
	>
		<RoundSetup
			bind:scope
			territories={false}
			bind:length
			many="How many questions"
			where={false}
			kinds={false}
		>
			<Choice legend="Where" bind:value={scope} options={US_SCOPES} />
			<Choice legend="How to answer" bind:value={mode} options={MODES} />
		</RoundSetup>
	</GameSetup>
{/if}
