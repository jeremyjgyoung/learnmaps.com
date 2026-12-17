<script lang="ts">
	// Size sort: five outlines, each filling its frame, so nothing shows how big they
	// are. Tap them from smallest to largest, then check the order.
	import { onMount } from 'svelte';
	import Outline from '#lib/components/Outline.svelte';
	import RoundPlay from '#lib/components/RoundPlay.svelte';
	import DailyDone from '#lib/components/DailyDone.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import Choice from '#lib/components/Choice.svelte';
	import GameSetup from '#lib/components/GameSetup.svelte';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { recall } from '#lib/state/recent.svelte.ts';
	import { placesName, quizPool, scopeName } from '#lib/data/countries.ts';
	import { LAYER } from '#lib/data/layers.ts';
	import { ordinal, write } from '#lib/figures.ts';
	import { buildSorts, GROUP, misplaced, type Sorting } from '#lib/games/sort.ts';
	import { nameOf } from '#lib/geo.ts';
	import type { Result } from '#lib/quiz.ts';
	import { figures } from '#lib/state/figures.svelte.ts';
	import { DAILY_LENGTH, DailyRound } from '#lib/state/daily.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { Round } from '#lib/state/round.svelte.ts';

	const BY = [
		{ id: 'area', name: 'Area', ask: 'Smallest to largest', detail: 'The land each covers' },
		{
			id: 'population',
			name: 'Population',
			ask: 'Fewest people to most',
			detail: 'The people who live there'
		}
	] as const;

	let scope = $state('world');
	let territories = $state(false);
	let length = $state('5');
	let by = $state<(typeof BY)[number]['id']>('area');
	// The outlines tapped so far, smallest first.
	let given = $state<string[]>([]);

	const round = new Round();
	// With `?daily` the setup is skipped: everyone gets the same round that day.
	const daily = new DailyRound(
		() => figures.all !== null,
		() => {
			scope = 'world';
			territories = false;
			by = 'area';
			length = String(DAILY_LENGTH);
			begin();
		}
	);

	onMount(() => figures.load());

	const sortBy = $derived(BY.find((b) => b.id === by)!);
	const title = $derived(`${scopeName(scope)}, by ${sortBy.name.toLowerCase()}`);
	const pool = $derived(quizPool(scope, territories).map((c) => c.id));

	const question = $derived(round.question);
	const sorting = $derived(question?.data as Sorting | undefined);
	const layer = $derived(sorting ? LAYER[sorting.layer] : undefined);
	const values = $derived(sorting ? figures.of(sorting.layer)?.values : undefined);

	const names = (ids: readonly string[]) => ids.map(nameOf).join(', ');
	const label = (target: string) => names(target.split('>'));
	const said = (miss: Result) => `out of place: ${names(miss.wrong)}`;

	function begin() {
		const all = figures.of(by);
		if (!all) return;
		given = [];
		round.start(
			buildSorts({ pool, layer: by, values: all.values, length: Number(length), rng: daily.rng() })
		);
		scrollTo(0, 0);
	}

	function next() {
		given = [];
		round.next();
	}

	// Tapping an outline gives it the next place; tapping it again takes it back out.
	function tap(id: string) {
		given = given.includes(id) ? given.filter((other) => other !== id) : [...given, id];
	}

	function check() {
		if (!sorting) return;
		const wrong = misplaced(sorting.order, given);
		round.settle(!wrong.length, wrong);
		round.note = wrong.length
			? { tone: 'bad', text: `Not quite — ${wrong.length} out of place.` }
			: { tone: 'good', text: 'Correct — every one in its place.' };
	}

	$effect(() => {
		if (!sorting) return setMap({ view: scope, scope: pool, colour: 'plain' });
		// The map would give the sizes away, so the five are only marked once it is over.
		const done = round.state.answered;
		setMap({
			view: scope,
			colour: 'plain',
			names: done,
			outline: done ? sorting.ids : [],
			labels: done ? sorting.ids : []
		});
	});

	// The choices as they stand: kept for next time, and said in a line under Start.
	const settings = $derived({ scope, territories, length, by });
	const summary = $derived(`${placesName(scope, territories)} · by ${sortBy.name.toLowerCase()}`);
	recall(
		'size-sort',
		() => settings,
		(kept) => {
			({ scope, territories, length, by } = kept);
		}
	);
</script>

<svelte:head><title>Size sort — Learn Maps</title></svelte:head>

{#if round.finished}
	<RoundResults
		kicker="Size sort · {title} · done"
		summary={round.summary}
		seconds={round.seconds}
		onagain={begin}
		{label}
		{said}
	>
		{#if daily.day}
			<DailyDone game="size-sort" day={daily.day} results={round.state.results} />
		{/if}
		<button class="btn" onclick={() => round.clear()}>Change game</button>
	</RoundResults>
{:else if question && sorting && layer && values}
	<RoundPlay {round} onnext={next}>
		<div class="stack-s">
			<div class="top">
				<p class="kicker">Set {round.state.index + 1} of {round.questions.length} · {title}</p>
				<button class="btn small" onclick={() => round.clear()}>Quit</button>
			</div>
			<h1>{sortBy.ask}</h1>
			{#if !round.state.answered}
				<p class="muted">
					Tap the five in order. Every outline fills its frame, so its size here tells you nothing.
				</p>
			{/if}
		</div>

		{#if round.state.answered}
			<ol class="stack-s" aria-label="The right order">
				{#each sorting.order as id, i (id)}
					{@const was = given.indexOf(id)}
					<li class="tile place" class:off={was !== i}>
						<span class="frame small"><Outline {id} label="Outline of {nameOf(id)}" /></span>
						<strong>{i + 1}. {nameOf(id)}</strong>
						<span class="muted">
							{write(layer, values[id])}{was === i ? '' : ` · you put it ${ordinal(was + 1)}`}
						</span>
					</li>
				{/each}
			</ol>
		{:else}
			<ul class="grid-3">
				{#each sorting.ids as id (id)}
					{@const at = given.indexOf(id)}
					<li>
						<button class="piece" aria-pressed={at >= 0} onclick={() => tap(id)}>
							<span class="frame"><Outline {id} label="Outline of {nameOf(id)}" /></span>
							<strong>{nameOf(id)}</strong>
							<span class="kicker">{at >= 0 ? ordinal(at + 1) : 'Tap to place'}</span>
						</button>
					</li>
				{/each}
			</ul>
		{/if}

		{#snippet pending()}
			<button class="btn primary" disabled={given.length < GROUP} onclick={check}>
				{given.length < GROUP ? `${GROUP - given.length} still to place` : 'Check the order'}
			</button>
		{/snippet}
	</RoundPlay>
{:else if daily.waiting}
	<p class="kicker" role="status">Setting up today’s game…</p>
{:else}
	<GameSetup
		game="size-sort"
		about="You see five outlines, each drawn to fill its frame. Tap them from the smallest to the largest, then check."
		label="Start — {length} sets"
		onstart={begin}
		waiting={figures.all ? null : figures.waiting}
		{summary}
		{settings}
	>
		<RoundSetup
			bind:scope
			bind:territories
			bind:length
			many="How many sets of five"
			lengths={['3', '5', '10']}
		>
			<Choice legend="Sort by" bind:value={by} options={BY} />
		</RoundSetup>
	</GameSetup>
{/if}

<style>
	.piece {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 4px;
		width: 100%;
		height: 100%;
		padding: 8px;
		border: var(--bw) solid var(--line);
		border-radius: var(--r1);
		background: var(--paper);
		text-align: center;
		cursor: pointer;
	}

	.piece:hover {
		border-color: var(--ink);
	}

	.piece[aria-pressed='true'] {
		border-color: var(--primary);
		background: var(--card);
	}

	.piece[aria-pressed='true'] .kicker {
		color: var(--primary);
		font-weight: 700;
	}

	.piece strong {
		font-size: 14px;
		font-weight: 900;
		line-height: 1.2;
	}

	.piece .kicker {
		font-size: 11px;
	}

	/* The outline positions itself to fill whatever box it is in. */
	.frame {
		position: relative;
		width: 100%;
		aspect-ratio: 1;
	}

	.frame.small {
		grid-row: span 2;
		width: 60px;
	}

	.place {
		display: grid;
		grid-template-columns: auto 1fr;
		column-gap: 12px;
		align-items: center;
		padding: 8px 14px;
	}

	.place strong {
		margin: 0;
	}

	.place .muted {
		font-size: 13px;
	}

	.place.off {
		border-color: var(--bad);
	}
</style>
