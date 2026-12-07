<script lang="ts">
	// Higher or lower: two places and one figure. Pick the place with more; one pick
	// settles it, and both figures are then shown.
	import { onMount } from 'svelte';
	import Choices from '#lib/components/Choices.svelte';
	import RoundPlay from '#lib/components/RoundPlay.svelte';
	import DailyDone from '#lib/components/DailyDone.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { quizPool, scopeName } from '#lib/data/countries.ts';
	import { GROUPS, LAYER, LAYERS, type GroupId } from '#lib/data/layers.ts';
	import { write } from '#lib/figures.ts';
	import { buildPairs, type Level, type Pair } from '#lib/games/higher.ts';
	import { nameOf } from '#lib/geo.ts';
	import { figures } from '#lib/state/figures.svelte.ts';
	import { DAILY_LENGTH, DailyRound } from '#lib/state/daily.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { Round } from '#lib/state/round.svelte.ts';

	const LEVELS: { id: Level; name: string; detail: string }[] = [
		{ id: 'easy', name: 'Easy', detail: 'Far apart' },
		{ id: 'medium', name: 'Medium', detail: 'Closer' },
		{ id: 'hard', name: 'Hard', detail: 'Neck and neck' }
	];
	const WHICH: { id: 'all' | GroupId; name: string; detail: string }[] = [
		{ id: 'all', name: 'All twelve', detail: 'People and land' },
		...GROUPS.map((g) => ({
			id: g.id,
			name: g.name,
			detail: LAYERS.filter((l) => l.group === g.id)
				.slice(0, 2)
				.map((l) => l.name.toLowerCase())
				.join(', ')
		}))
	];

	let scope = $state('world');
	let territories = $state(false);
	let length = $state('10');
	let which = $state<'all' | GroupId>('all');
	let level = $state<Level>('easy');

	const round = new Round();
	// With `?daily` the setup is skipped: everyone gets the same round that day.
	const daily = new DailyRound(
		() => figures.all !== null,
		() => {
			scope = 'world';
			territories = false;
			which = 'all';
			level = 'medium';
			length = String(DAILY_LENGTH);
			begin();
		}
	);

	onMount(() => figures.load());

	const pool = $derived(quizPool(scope, territories).map((c) => c.id));
	const title = $derived(`${scopeName(scope)}, ${level}`);

	const question = $derived(round.question);
	const pair = $derived(question?.data as Pair | undefined);
	const layer = $derived(pair ? LAYER[pair.layer] : undefined);
	const values = $derived(pair ? figures.of(pair.layer)?.values : undefined);

	function begin() {
		round.start(
			buildPairs({
				pool,
				layers: LAYERS.filter((l) => which === 'all' || l.group === which).map((l) => l.id),
				values: (id) => figures.of(id)?.values,
				level,
				length: Number(length),
				rng: daily.rng()
			})
		);
		scrollTo(0, 0);
	}

	function pick(id: string) {
		if (!question || !pair || !layer || !values || round.state.answered) return;
		const right = id === question.target;
		round.settle(right, right ? [] : [id]);
		const other = pair.a === question.target ? pair.b : pair.a;
		round.note = {
			tone: right ? 'good' : 'bad',
			text: `${right ? 'Correct' : 'Not this time'} — ${nameOf(question.target)} has ${write(layer, values[question.target])}, ${nameOf(other)} ${write(layer, values[other])}.`
		};
	}

	$effect(() => {
		if (!pair || !question) {
			setMap({ view: scope, scope: pool, colour: 'plain' });
			return;
		}
		const both = [pair.a, pair.b];
		setMap({
			view: scope,
			scope: pool,
			colour: 'plain',
			outline: both,
			labels: both,
			correct: round.state.answered ? question.target : null
		});
	});
</script>

<svelte:head><title>Higher or lower — Learn Maps</title></svelte:head>

{#if round.finished}
	<RoundResults
		kicker="Higher or lower · {title} · done"
		summary={round.summary}
		seconds={round.seconds}
		onagain={begin}
	>
		{#if daily.day}
			<DailyDone game="higher-or-lower" day={daily.day} results={round.state.results} />
		{/if}
		<button class="btn" onclick={() => round.clear()}>Change game</button>
	</RoundResults>
{:else if question && pair && layer}
	<RoundPlay {round}>
		<div class="stack-s">
			<div class="top">
				<p class="kicker">
					Pair {round.state.index + 1} of {round.questions.length} · {title}
				</p>
				<button class="btn small" onclick={() => round.clear()}>Quit</button>
			</div>
			<h1>{layer.name}: which is higher?</h1>
			<p class="muted">{layer.about}</p>
		</div>

		<Choices {round} onpick={pick} />
	</RoundPlay>
{:else if daily.waiting}
	<p class="kicker" role="status">Setting up today’s game…</p>
{:else}
	<div class="stack">
		<div class="stack-s">
			<p class="kicker">Higher or lower</p>
			<h1>Which place has more?</h1>
			<p class="muted">
				You get two places and one figure, such as population or forest. Pick the place where it is
				higher.
			</p>
		</div>

		<RoundSetup
			bind:scope
			bind:territories
			bind:length
			many="How many pairs"
			lengths={['5', '10', '20']}
		>
			<fieldset>
				<legend class="kicker">Which figures</legend>
				<div class="grid-3">
					{#each WHICH as w (w.id)}
						<label class="option">
							<input type="radio" bind:group={which} value={w.id} />
							<strong>{w.name}</strong>
							<span class="muted">{w.detail}</span>
						</label>
					{/each}
				</div>
			</fieldset>

			<fieldset>
				<legend class="kicker">How hard</legend>
				<div class="grid-3">
					{#each LEVELS as l (l.id)}
						<label class="option">
							<input type="radio" bind:group={level} value={l.id} />
							<strong>{l.name}</strong>
							<span class="muted">{l.detail}</span>
						</label>
					{/each}
				</div>
			</fieldset>
		</RoundSetup>

		{#if figures.all}
			<button class="btn primary" onclick={begin}>Start — {length} pairs</button>
		{:else}
			<p class="kicker" role="status">{figures.waiting}</p>
		{/if}
	</div>
{/if}
