<script lang="ts">
	// Border route: two countries are given; name countries until they are joined over
	// land borders. The fewer the better.
	import GuessBox from '#lib/components/GuessBox.svelte';
	import RoundPlay from '#lib/components/RoundPlay.svelte';
	import AfterRound from '#lib/components/AfterRound.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import Choice from '#lib/components/Choice.svelte';
	import GameSetup from '#lib/components/GameSetup.svelte';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { recall } from '#lib/state/recent.svelte.ts';
	import { COUNTRY, quizPool } from '#lib/data/countries.ts';
	import {
		BETWEEN,
		buildRoutes,
		progressOf,
		shortest,
		SPARE,
		type Length,
		type Route
	} from '#lib/games/route.ts';
	import { ALL_GAMES } from '#lib/games/registry.ts';
	import { nameOf, neighboursOf } from '#lib/geo.ts';
	import { m } from '#lib/i18n/index.ts';
	import type { Result } from '#lib/quiz.ts';
	import { placesName, scopeName } from '#lib/scope.ts';
	import { DailyRound } from '#lib/state/daily.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { Round } from '#lib/state/round.svelte.ts';

	const game = ALL_GAMES.find((g) => g.id === 'border-route')!;
	const LENGTHS: { id: Length; name: string; detail: string }[] = (
		['short', 'medium', 'long'] as const
	).map((id) => ({
		id,
		name: m.games.route.lengths[id],
		detail: m.games.route.between(BETWEEN[id][0], BETWEEN[id][1])
	}));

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

	const title = $derived(m.games.route.title(scopeName(scope), far));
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

	const ends = (target: string) => {
		const [from, to] = target.split('>').map(nameOf);
		return m.games.route.ends(from, to);
	};
	const names = (ids: readonly string[]) => ids.map(nameOf);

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
					? m.games.route.joinedShortest(names(now.path))
					: m.games.route.joinedLonger(names(now.path), route.least)
			};
		} else if (route.least + SPARE - chosen.length <= 0) {
			reveal();
		} else {
			round.note = now.joined.has(id)
				? { tone: 'good', text: m.games.route.connected(nameOf(id)) }
				: { tone: 'bad', text: m.games.route.notConnected(nameOf(id)) };
		}
	}

	function reveal() {
		if (!route) return;
		round.giveUp();
		round.note = { tone: 'bad', text: m.games.route.oneRoute(names(best)) };
	}

	// A route with nothing spare can still be missed: it took more countries than the shortest.
	const said = (miss: Result) =>
		miss.shown
			? m.games.route.askedForRoute
			: miss.wrong.length
				? m.games.route.notNecessary(names(miss.wrong))
				: m.games.route.longer;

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
				title: m.games.route.keyTitle,
				key: [
					m.games.route.keyNotConnected,
					'',
					m.games.route.keyConnected,
					'',
					m.games.route.keyEnds
				],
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
	const summary = $derived(m.games.route.summary(placesName(scope, territories), far));
	recall(
		'border-route',
		() => settings,
		(kept) => {
			({ scope, territories, length, far } = kept);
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
		label={ends}
		{said}
	>
		<AfterRound game="border-route" link={daily} {round} />
		<button class="btn" onclick={() => round.clear()}>{m.games.common.changeGame}</button>
	</RoundResults>
{:else if question && route}
	<RoundPlay {round} onnext={next}>
		<div class="stack-s">
			<div class="top">
				<p class="kicker">
					{m.games.common.progress.route(round.state.index + 1, round.questions.length, title)}
				</p>
				<button class="btn small" onclick={() => round.clear()}>{m.games.common.quit}</button>
			</div>
			<h1>{m.games.route.ends(nameOf(route.from), nameOf(route.to))}</h1>
			<p class="muted">{m.games.route.instruction(route.least)}</p>
		</div>

		{#if !round.state.answered}
			<div class="stack-s">
				<GuessBox {places} tried={[route.from, route.to, ...chosen]} onpick={pick} />
				<p class="kicker">
					{guessesLeft === 1 ? m.games.common.lastGuess : m.games.common.guessesLeft(guessesLeft)}
				</p>
			</div>
		{/if}

		{#if chosen.length}
			<ul class="row" aria-label={m.games.route.given}>
				{#each chosen as id (id)}
					<li class={['chip', { loose: !joining?.joined.has(id) && !joining?.path?.includes(id) }]}>
						{nameOf(id)}
					</li>
				{/each}
			</ul>
		{/if}

		{#snippet pending()}
			<button class="btn" onclick={reveal}>{m.games.route.showRoute}</button>
		{/snippet}
	</RoundPlay>
{:else if daily.waiting}
	<p class="kicker" role="status">{m.games.common.preparing}</p>
{:else}
	<GameSetup
		game="border-route"
		about={m.games.route.about}
		label={m.games.common.start.routes(Number(length))}
		onstart={begin}
		{summary}
		{settings}
	>
		<RoundSetup
			bind:scope
			bind:territories
			bind:length
			many={m.games.common.howMany.routes}
			lengths={['3', '5', '10']}
		>
			<Choice legend={m.games.route.howFar} bind:value={far} options={LENGTHS} />
		</RoundSetup>
	</GameSetup>
{/if}

<style>
	.loose {
		color: var(--ink-2);
		border-style: dashed;
	}
</style>
