<script lang="ts">
	// Size sort: five outlines, each filling its frame, so nothing shows how big they
	// are. Tap them from smallest to largest, then check the order.
	import { onMount } from 'svelte';
	import Outline from '#lib/components/Outline.svelte';
	import RoundPlay from '#lib/components/RoundPlay.svelte';
	import AfterRound from '#lib/components/AfterRound.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import Choice from '#lib/components/Choice.svelte';
	import GameSetup from '#lib/components/GameSetup.svelte';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { recall } from '#lib/state/recent.svelte.ts';
	import { quizPool } from '#lib/data/countries.ts';
	import { LAYER } from '#lib/data/layers.ts';
	import { write } from '#lib/figures.ts';
	import { ALL_GAMES } from '#lib/games/registry.ts';
	import { buildSorts, GROUP, misplaced, type Sorting } from '#lib/games/sort.ts';
	import { nameInSentence, nameOf } from '#lib/geo.ts';
	import { m } from '#lib/i18n/index.ts';
	import type { Result } from '#lib/quiz.ts';
	import { placesName, scopeName } from '#lib/scope.ts';
	import { sortPiece } from '#lib/spoken.ts';
	import { figures } from '#lib/state/figures.svelte.ts';
	import { DAILY_LENGTH, DailyRound } from '#lib/state/daily.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { Round } from '#lib/state/round.svelte.ts';

	const game = ALL_GAMES.find((g) => g.id === 'size-sort')!;
	type By = 'area' | 'population';
	const BY: { id: By; name: string; detail: string }[] = (['area', 'population'] as const).map(
		(id) => ({ id, name: m.games.sort.by[id].name, detail: m.games.sort.by[id].detail })
	);

	let scope = $state('world');
	let territories = $state(false);
	let length = $state('5');
	let by = $state<By>('area');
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

	const title = $derived(m.games.sort.title(scopeName(scope), by));
	const pool = $derived(quizPool(scope, territories).map((c) => c.id));

	const question = $derived(round.question);
	const sorting = $derived(question?.data as Sorting | undefined);
	const layer = $derived(sorting ? LAYER[sorting.layer] : undefined);
	const values = $derived(sorting ? figures.of(sorting.layer)?.values : undefined);

	const names = (ids: readonly string[]) => ids.map(nameOf);
	const label = (target: string) => m.games.sort.places(names(target.split('>')));
	const said = (miss: Result) => m.games.sort.missed(names(miss.wrong));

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
			? { tone: 'bad', text: m.games.sort.wrongPositions(wrong.length) }
			: { tone: 'good', text: m.games.sort.allCorrect(GROUP) };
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
	const summary = $derived(m.games.sort.summary(placesName(scope, territories), by));
	recall(
		'size-sort',
		() => settings,
		(kept) => {
			({ scope, territories, length, by } = kept);
		}
	);
</script>

<svelte:head><title>{m.shell.title(game.name)}</title></svelte:head>

{#if round.finished}
	<RoundResults
		kicker={m.games.common.done(game.name, title)}
		summary={round.summary}
		seconds={round.seconds}
		onagain={begin}
		{label}
		{said}
	>
		<AfterRound game="size-sort" link={daily} {round} />
		<button class="btn" onclick={() => round.clear()}>{m.games.common.changeGame}</button>
	</RoundResults>
{:else if question && sorting && layer && values}
	<RoundPlay {round} onnext={next}>
		<div class="stack-s">
			<div class="top">
				<p class="kicker">
					{m.games.common.progress.set(round.state.index + 1, round.questions.length, title)}
				</p>
				<button class="btn small" onclick={() => round.clear()}>{m.games.common.quit}</button>
			</div>
			<h1>{m.games.sort.by[by].ask}</h1>
			{#if !round.state.answered}
				<p class="muted">{m.games.sort.instruction(GROUP)}</p>
			{/if}
		</div>

		{#if round.state.answered}
			<ol class="stack-s" aria-label={m.games.sort.correctOrder}>
				{#each sorting.order as id, i (id)}
					{const was = $derived(given.indexOf(id))}
					<li class={['tile place', { off: was !== i }]}>
						<!-- The name is beside it: the outline would only say the name twice. -->
						<span class="frame small" aria-hidden="true">
							<Outline {id} label={m.games.sort.outlineOf(nameInSentence(id))} />
						</span>
						<strong>{m.games.sort.rank(i + 1, nameOf(id))}</strong>
						<span class="muted">
							{was === i
								? write(layer, values[id])
								: m.games.sort.figurePutAt(write(layer, values[id]), was + 1)}
						</span>
					</li>
				{/each}
			</ol>
		{:else}
			<ul class="grid-3">
				{#each sorting.ids as id (id)}
					{const at = $derived(given.indexOf(id))}
					<li>
						<!-- A screen reader hears the name and where it stands in the order, once. -->
						<button
							class="piece"
							aria-pressed={at >= 0}
							aria-label={sortPiece(nameOf(id), at)}
							onclick={() => tap(id)}
						>
							<span class="frame" aria-hidden="true">
								<Outline {id} label={m.games.sort.outlineOf(nameInSentence(id))} />
							</span>
							<strong>{nameOf(id)}</strong>
							<span class="kicker">
								{at >= 0 ? m.games.sort.position(at + 1) : m.games.sort.choose}
							</span>
						</button>
					</li>
				{/each}
			</ul>
		{/if}

		{#snippet pending()}
			<button class="btn primary" disabled={given.length < GROUP} onclick={check}>
				{given.length < GROUP ? m.games.sort.toChoose(GROUP - given.length) : m.games.sort.check}
			</button>
		{/snippet}
	</RoundPlay>
{:else if daily.waiting}
	<p class="kicker" role="status">{m.games.common.preparing}</p>
{:else}
	<GameSetup
		game="size-sort"
		about={m.games.sort.about(GROUP)}
		label={m.games.common.start.sets(Number(length))}
		onstart={begin}
		waiting={figures.all ? null : figures.waiting}
		{summary}
		{settings}
	>
		<RoundSetup
			bind:scope
			bind:territories
			bind:length
			many={m.games.sort.howManySets(GROUP)}
			lengths={['3', '5', '10']}
		>
			<Choice legend={m.games.sort.sortBy} bind:value={by} options={BY} />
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
		line-height: calc(1.2 * var(--leading));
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
