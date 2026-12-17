<script lang="ts">
	// Border route: two countries are given; name countries until they are joined over
	// land borders. The fewer the better.
	import GuessBox from '#lib/components/GuessBox.svelte';
	import RoundPlay from '#lib/components/RoundPlay.svelte';
	import DailyDone from '#lib/components/DailyDone.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import Choice from '#lib/components/Choice.svelte';
	import GameSetup from '#lib/components/GameSetup.svelte';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { recall } from '#lib/state/recent.svelte.ts';
	import { COUNTRY, placesName, quizPool, scopeName } from '#lib/data/countries.ts';
	import {
		BETWEEN,
		buildRoutes,
		progressOf,
		shortest,
		SPARE,
		type Length,
		type Route
	} from '#lib/games/route.ts';
	import { nameOf, neighboursOf } from '#lib/geo.ts';
	import type { Result } from '#lib/quiz.ts';
	import { DailyRound } from '#lib/state/daily.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { Round } from '#lib/state/round.svelte.ts';

	const LENGTHS: { id: Length; name: string }[] = [
		{ id: 'short', name: 'Short' },
		{ id: 'medium', name: 'Medium' },
		{ id: 'long', name: 'Long' }
	];
	const between = (id: Length) => `${BETWEEN[id][0]} to ${BETWEEN[id][1]} between`;

	let scope = $state('world');
	let territories = $state(false);
	let length = $state('5');
	let far = $state<Length>('short');
	// The countries named so far for the route being joined.
	let chosen = $state<string[]>([]);

	const round = new Round();
	// With `?daily` the setup is skipped: everyone gets the same round that day.
	const daily = new DailyRound(
		() => true,
		() => {
			scope = 'world';
			territories = false;
			far = 'medium';
			length = '3';
			begin();
		}
	);

	const title = $derived(`${scopeName(scope)}, ${far}`);
	const pool = $derived(quizPool(scope, territories).map((c) => c.id));
	const places = $derived(quizPool('world', territories));

	const question = $derived(round.question);
	const route = $derived(question?.data as Route | undefined);
	const joining = $derived(route ? progressOf(route, chosen, borders) : undefined);
	const best = $derived(route ? (shortest(route.from, route.to, borders) ?? []) : []);
	const guessesLeft = $derived(route ? route.least + SPARE - chosen.length : 0);
	// The map goes to the continent both ends are in, when they share one.
	const home = $derived(
		route && COUNTRY[route.from].continent === COUNTRY[route.to].continent
			? COUNTRY[route.from].continent
			: 'world'
	);

	// Borders between the places in play: a route cannot pass through a territory unless
	// territories are being played.
	function borders(id: string): string[] {
		return neighboursOf(id).filter((next) => COUNTRY[next] && (territories || isCountry(next)));
	}
	const isCountry = (id: string) => COUNTRY[id].kind === 'country';

	const ends = (target: string) => target.split('>').map(nameOf).join(' to ');
	const names = (ids: readonly string[]) => ids.map(nameOf).join(', ');

	function begin() {
		chosen = [];
		round.start(
			buildRoutes({
				pool,
				places: places.map((c) => c.id),
				borders: neighboursOf,
				length: far,
				count: Number(length),
				rng: daily.rng()
			})
		);
		scrollTo(0, 0);
	}

	function next() {
		chosen = [];
		round.next();
	}

	function pick(id: string) {
		if (!route || round.state.answered) return;
		chosen = [...chosen, id];
		const now = progressOf(route, chosen, borders);
		if (now.path) {
			const used = now.path.length - 2;
			const least = used === route.least && !now.spare.length;
			round.settle(least, now.spare);
			round.note = {
				tone: 'good',
				text: least
					? `Joined — ${names(now.path)}. No shorter way.`
					: `Joined — ${names(now.path)}. It can be done with ${route.least}.`
			};
		} else if (route.least + SPARE - chosen.length <= 0) {
			reveal();
		} else {
			round.note = now.joined.has(id)
				? { tone: 'good', text: `${nameOf(id)} joins the route.` }
				: { tone: 'bad', text: `${nameOf(id)} does not touch the route yet.` };
		}
	}

	function reveal() {
		if (!route) return;
		round.giveUp();
		round.note = { tone: 'bad', text: `One way: ${names(best)}.` };
	}

	const said = (miss: Result) =>
		miss.shown ? 'you asked for a route' : `not needed: ${names(miss.wrong)}`;

	$effect(() => {
		if (!route || !joining) return setMap({ view: scope, scope: pool, colour: 'plain' });
		const done = round.state.answered;
		const way = joining.path ?? (done ? best : []);
		const marked = [route.from, route.to, ...chosen, ...way];
		setMap({
			view: home,
			names: done,
			outline: way,
			labels: [...new Set(done && way.length <= 8 ? way : [route.from, route.to, ...chosen])],
			shade: {
				title: 'Route',
				key: ['Not joined yet', '', 'Joined', '', 'Start and end'],
				bare: true,
				shadeOf: (id) => {
					if (id === route.from || id === route.to) return 4;
					if (!marked.includes(id)) return null;
					return joining.joined.has(id) || way.includes(id) ? 2 : 0;
				},
				textOf: () => null
			}
		});
	});

	// The choices as they stand: kept for next time, and said in a line under Start.
	const settings = $derived({ scope, territories, length, far });
	const summary = $derived(`${placesName(scope, territories)} · ${far} routes`);
	recall(
		'border-route',
		() => settings,
		(kept) => {
			({ scope, territories, length, far } = kept);
		}
	);
</script>

<svelte:head><title>Border route — Learn Maps</title></svelte:head>

{#if round.finished}
	<RoundResults
		kicker="Border route · {title} · done"
		summary={round.summary}
		seconds={round.seconds}
		onagain={begin}
		label={ends}
		{said}
	>
		{#if daily.day}
			<DailyDone game="border-route" day={daily.day} results={round.state.results} />
		{/if}
		<button class="btn" onclick={() => round.clear()}>Change game</button>
	</RoundResults>
{:else if question && route}
	<RoundPlay {round} onnext={next}>
		<div class="stack-s">
			<div class="top">
				<p class="kicker">Route {round.state.index + 1} of {round.questions.length} · {title}</p>
				<button class="btn small" onclick={() => round.clear()}>Quit</button>
			</div>
			<h1>{nameOf(route.from)} to {nameOf(route.to)}</h1>
			<p class="muted">
				Name the countries between them, each bordering the next. The shortest way passes through
				{route.least}
				{route.least === 1 ? 'country' : 'countries'}.
			</p>
		</div>

		{#if !round.state.answered}
			<div class="stack-s">
				<GuessBox {places} tried={[route.from, route.to, ...chosen]} onpick={pick} />
				<p class="kicker">
					{guessesLeft === 1 ? 'Last guess' : `${guessesLeft} guesses left`}
				</p>
			</div>
		{/if}

		{#if chosen.length}
			<ul class="row" aria-label="Countries named so far">
				{#each chosen as id (id)}
					<li class="chip" class:loose={!joining?.joined.has(id) && !joining?.path?.includes(id)}>
						{nameOf(id)}
					</li>
				{/each}
			</ul>
		{/if}

		{#snippet pending()}
			<button class="btn" onclick={reveal}>Show a route</button>
		{/snippet}
	</RoundPlay>
{:else if daily.waiting}
	<p class="kicker" role="status">Setting up today’s game…</p>
{:else}
	<GameSetup
		game="border-route"
		about="You are given two countries that do not touch. Name the countries between them, each one bordering the next, in as few as you can. Any order will do."
		label="Start — {length} routes"
		onstart={begin}
		{summary}
		{settings}
	>
		<RoundSetup
			bind:scope
			bind:territories
			bind:length
			many="How many routes"
			lengths={['3', '5', '10']}
		>
			<Choice
				legend="How far apart"
				bind:value={far}
				options={LENGTHS.map((l) => ({ ...l, detail: between(l.id) }))}
			/>
		</RoundSetup>
	</GameSetup>
{/if}

<style>
	.loose {
		color: var(--ink-2);
		border-style: dashed;
	}
</style>
