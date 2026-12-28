<script lang="ts">
	// Shapes of a land's units: one is shown as a bare outline and has to be named. Once
	// it is named (or given up on), the map comes back and shows where it is.
	import Choice from '#lib/components/Choice.svelte';
	import Choices from '#lib/components/Choices.svelte';
	import GameSetup from '#lib/components/GameSetup.svelte';
	import GuessBox from '#lib/components/GuessBox.svelte';
	import RoundPlay from '#lib/components/RoundPlay.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { nameInSentence, nameOf, neighboursOf } from '#lib/geo.ts';
	import { pool as poolOf, regionName, scopeName } from '#lib/lands.ts';
	import { roundLength } from '#lib/quiz.ts';
	import { here } from '#lib/state/land.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { recall } from '#lib/state/recent.svelte.ts';
	import { pointOut, Round } from '#lib/state/round.svelte.ts';

	type Mode = 'type' | 'pick';
	type Hint = { label: string; value: string };

	const MODES: { id: Mode; name: string; detail: string }[] = [
		{ id: 'type', name: 'Type the name', detail: 'A hint after each wrong guess' },
		{ id: 'pick', name: 'Pick from four', detail: 'Easier: one of four names is right' }
	];
	const land = here();
	const game = `${land.prefix}-shapes` as const;
	const name = land.games.shapes?.name ?? 'Shapes';
	// Any unit can be guessed, wherever the round is set. Its code counts as its name.
	const places = land.units.map((u) => ({
		id: u.id,
		name: u.name,
		also: [u.code, ...(u.also ?? [])]
	}));
	const everywhere = land.units.map((u) => u.id);

	let scope = $state<string>(land.id);
	let mode = $state<Mode>('type');
	let length = $state('10');

	// No round means the game is being set up.
	const round = new Round();
	const title = $derived(scopeName(land, scope));
	// A speck, or a unit in scattered pieces, has no outline worth naming.
	const pool = $derived(
		poolOf(land, scope)
			.filter((u) => u.shapes)
			.map((u) => u.id)
	);
	const count = $derived(roundLength(length, pool.length));

	const question = $derived(round.question);
	const target = $derived(question ? land.unit[question.target] : undefined);
	// Hints, vaguest first; each wrong guess shows the next one. The region is no hint
	// when the round is about one region.
	const hints = $derived.by<Hint[]>(() => {
		if (!target) return [];
		const borders = neighboursOf(target.id)
			.filter((id) => land.unit[id])
			.map(nameOf);
		const more = borders.length - 3;
		return [
			...(scope === land.id && land.regions.length
				? [{ label: land.regionLabel, value: regionName(land, target.region) }]
				: []),
			{
				label: 'Borders',
				value: !borders.length
					? `No other ${land.one}`
					: borders.slice(0, 3).join(', ') + (more > 0 ? ` and ${more} more` : '')
			},
			// A capital with the unit's own name would give the answer away.
			...(target.capital && target.askCapital ? [{ label: 'Capital', value: target.capital }] : [])
		];
	});
	// One guess per hint, and a last one after the final hint.
	const guessesLeft = $derived(hints.length + 1 - round.state.wrong.length);
	// Named by the learner, as opposed to shown to them.
	const found = $derived(
		round.state.answered && !round.state.results[round.state.results.length - 1]?.shown
	);

	function begin(ids: readonly string[], size: number) {
		round.begin(ids, 'name', size, everywhere);
		// Start is at the foot of a long form; the outline is at the top of the page.
		scrollTo(0, 0);
	}

	// The question is over: say so, and what the capital is.
	function finish(tone: 'good' | 'bad', lead: string) {
		if (target)
			round.note = { tone, text: target.capital ? `${lead} Capital: ${target.capital}.` : lead };
	}

	function pick(id: string) {
		const outcome = round.answer(id);
		if (!outcome || !target) return;
		if (outcome.correct) return finish('good', `Correct — ${target.name}.`);
		if (mode === 'type' && guessesLeft <= 0) return reveal();
		round.note = {
			tone: 'bad',
			text: outcome.neighbour ? `Not ${nameOf(id)}, but it borders it.` : `Not ${nameOf(id)}.`
		};
	}

	function reveal() {
		if (!target) return;
		round.giveUp();
		finish('bad', `It is ${nameInSentence(target.id)}.`);
	}

	$effect(() => {
		if (!question) {
			// Setting up, or the results: the plain map, with what was missed marked.
			setMap({
				sheet: land.id,
				view: scope,
				scope: pool,
				colour: 'plain',
				names: round.finished,
				...round.missedOnMap
			});
		} else if (!round.state.answered) {
			setMap({
				sheet: land.id,
				view: scope,
				shape: question.target,
				colour: 'plain',
				names: false
			});
		} else {
			// Answered: show where it is.
			setMap({
				...pointOut(scope, pool, question.target),
				correct: found ? question.target : null,
				selected: found ? null : question.target,
				labels: [question.target]
			});
		}
	});

	// The choices as they stand: kept for next time, and said in a line under Start.
	const settings = $derived({ scope, mode, length });
	const summary = $derived(`${title} · ${MODES.find((m) => m.id === mode)!.name.toLowerCase()}`);
	recall(
		game,
		() => settings,
		(kept) => {
			({ scope, mode, length } = kept);
		}
	);
</script>

<svelte:head><title>{name} — Learn Maps</title></svelte:head>

{#if round.finished}
	<RoundResults
		kicker="{name} · {title} · done"
		summary={round.summary}
		seconds={round.seconds}
		onreview={() => begin(round.missed, round.missed.length)}
		onagain={() => begin(pool, round.summary.total)}
	>
		<button class="btn" onclick={() => round.clear()}>Change game</button>
	</RoundResults>
{:else if question && target}
	<RoundPlay {round}>
		<div class="stack-s">
			<div class="top">
				<p class="kicker">Shape {round.state.index + 1} of {round.questions.length} · {title}</p>
				<button class="btn small" onclick={() => round.clear()}>Quit</button>
			</div>
			<h1>{round.state.answered ? target.name : `Which ${land.one} is this?`}</h1>
		</div>

		{#if mode === 'pick'}
			<Choices {round} onpick={pick} />
		{:else if !round.state.answered}
			<div class="stack-s">
				<GuessBox
					{places}
					tried={round.state.wrong}
					onpick={pick}
					placeholder="Type a {land.one}"
				/>
				<p class="kicker">
					{guessesLeft === 1 ? 'Last guess' : `${guessesLeft} guesses left`}
				</p>
			</div>
		{/if}

		{#if mode === 'type' && round.state.wrong.length}
			<ul class="row" aria-label="Wrong guesses">
				{#each round.state.wrong as id (id)}
					<li class="chip tried">{nameOf(id)}</li>
				{/each}
			</ul>
		{/if}

		{#snippet pending()}
			{#if mode === 'type'}
				{#if round.state.wrong.length}
					<dl class="stack-s" aria-label="Hints">
						{#each hints.slice(0, round.state.wrong.length) as hint (hint.label)}
							<div class="tile">
								<dt class="kicker">{hint.label}</dt>
								<dd>{hint.value}</dd>
							</div>
						{/each}
					</dl>
				{/if}
				<button class="btn" onclick={reveal}>Show the answer</button>
			{/if}
		{/snippet}
	</RoundPlay>
{:else}
	<GameSetup
		{game}
		about="You see the outline of one {land.one}, with no map around it and nothing to show how big it is. Name it, then see where it is."
		label="Start — {count} {count === 1 ? 'shape' : 'shapes'}"
		onstart={() => begin(pool, count)}
		{summary}
		{settings}
	>
		<RoundSetup
			bind:scope
			territories={false}
			bind:length
			many="How many shapes"
			where={false}
			kinds={false}
		>
			{#if land.scopes.length > 1}
				<Choice legend="Where" bind:value={scope} options={land.scopes} />
			{/if}
			<Choice legend="How to answer" bind:value={mode} options={MODES} />
		</RoundSetup>
	</GameSetup>
{/if}

<style>
	.tried {
		text-decoration: line-through;
		color: var(--ink-2);
	}
</style>
