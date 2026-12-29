<script lang="ts">
	// Name them all: type the name of every place until the map is full. The choices say
	// how the places come up (clicked, in any order, one at a time, as a chain of
	// neighbours, or from a flag), what is typed for each (its name or its capital), how
	// it is typed and what ends the round.
	import { onDestroy } from 'svelte';
	import Choice from '#lib/components/Choice.svelte';
	import Flag from '#lib/components/Flag.svelte';
	import GameSetup from '#lib/components/GameSetup.svelte';
	import NamingPlay from '#lib/components/NamingPlay.svelte';
	import NamingResults from '#lib/components/NamingResults.svelte';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { hasFlag } from '#lib/data/codes.ts';
	import { quizPool } from '#lib/data/countries.ts';
	import {
		capitalItems,
		clock,
		countryItems,
		LIVES,
		makeRules,
		picks,
		timeFor,
		type Mark,
		type Order
	} from '#lib/games/naming.ts';
	import { GAMES } from '#lib/games/registry.ts';
	import { m } from '#lib/i18n/index.ts';
	import { nameInSentence, nameOf, neighboursOf } from '#lib/geo.ts';
	import { placesName, scopeName } from '#lib/scope.ts';
	import { setMap, type Shade } from '#lib/state/map.svelte.ts';
	import { Naming } from '#lib/state/naming.svelte.ts';
	import { progress } from '#lib/state/progress.svelte.ts';
	import { recall, recent } from '#lib/state/recent.svelte.ts';

	type What = 'country' | 'capital';
	type Typing = 'list' | 'free';
	type Ends = 'none' | 'clock' | 'lives';
	type Which = 'all' | 'missed';

	// The game's own name, and the choices with their words (i18n/en/naming.ts).
	const game = GAMES.find((g) => g.id === 'name-them-all')!;
	const ORDERS: readonly Order[] = ['pick', 'any', 'next', 'chain', 'flag'];
	const WHATS: readonly What[] = ['country', 'capital'];
	const TYPINGS: readonly Typing[] = ['list', 'free'];
	const orders = ORDERS.map((id) => ({ id, ...m.naming.setup.orders[id] }));
	const whats = WHATS.map((id) => ({ id, ...m.naming.setup.whats[id] }));
	const typings = TYPINGS.map((id) => ({ id, ...m.naming.setup.typings[id] }));
	// How each finished place is shaded, lightest first; the darkest shade is the place chosen.
	const SHADES: Record<Mark, number> = { shown: 0, helped: 1, named: 2 };
	const CHOSEN = 4;
	// The places last finished have their names written on the map.
	const WRITTEN = 3;
	// More unnamed places than this are outlined at the end but not named: too many to read.
	const NAMED_MISSES = 6;

	let scope = $state('world');
	let territories = $state(false);
	let order = $state<Order>('pick');
	let what = $state<What>('country');
	let typing = $state<Typing>('list');
	let ends = $state<Ends>('none');
	let which = $state<Which>('all');
	// The ids not named outright in the last round, joined by commas: kept with the choices.
	let missed = $state('');

	const naming = new Naming();
	onDestroy(() => naming.clear());

	const lastMissed = $derived(new Set(missed ? missed.split(',') : []));

	/** The places a choice of where gives that this round could ask about. */
	function placesFor(where: string, withTerritories: boolean) {
		const places = quizPool(where, withTerritories);
		const withCapital = new Set(capitalItems(places).map((item) => item.id));
		return places.filter(
			(c) => (what !== 'capital' || withCapital.has(c.id)) && (order !== 'flag' || hasFlag(c.id))
		);
	}

	/** The same, narrowed to the ones missed last time when that is the choice. */
	function poolFor(where: string, withTerritories: boolean) {
		const places = placesFor(where, withTerritories);
		return which === 'missed' ? places.filter((c) => lastMissed.has(c.id)) : places;
	}

	const everyone = $derived(placesFor(scope, territories));
	const missedHere = $derived(everyone.filter((c) => lastMissed.has(c.id)));
	const pool = $derived(poolFor(scope, territories).map((c) => c.id));
	// Any place of the kind being played can be typed, wherever the round is.
	const items = $derived.by(() => {
		const world = quizPool('world', territories);
		return what === 'capital' ? capitalItems(world) : countryItems(world);
	});
	const title = $derived(scopeName(scope));

	// Choices that cannot go together. In any order no name is wrong, so there are no
	// lives to lose; and "missed last time" needs something to have been missed here.
	$effect(() => {
		if (order === 'any' && ends === 'lives') ends = 'none';
	});
	$effect(() => {
		if (which === 'missed' && !missedHere.length) which = 'all';
	});

	const whiches = $derived([
		{
			id: 'all' as const,
			name: m.naming.setup.all,
			detail: m.naming.setup.allDetail(everyone.length)
		},
		{
			id: 'missed' as const,
			name: m.naming.setup.missed,
			detail: missedHere.length
				? m.naming.setup.missedDetail(missedHere.length)
				: m.naming.setup.missedNone,
			disabled: !missedHere.length
		}
	]);
	const endings = $derived.by(() => {
		const { none, clock: timed, lives } = m.naming.setup.endings;
		return [
			{ id: 'none' as const, ...none },
			{
				id: 'clock' as const,
				name: timed.name,
				detail: timed.detail(clock(timeFor(pool.length)), pool.length)
			},
			{
				id: 'lives' as const,
				name: lives.name(LIVES),
				detail:
					order === 'any'
						? lives.notWithAnyOrder(m.naming.setup.orders.any.name)
						: lives.detail(LIVES),
				disabled: order === 'any'
			}
		];
	});

	function begin(ids: readonly string[] = pool) {
		naming.start(
			makeRules({
				order,
				pool: ids,
				items,
				lives: ends === 'lives' ? LIVES : null,
				neighbours: neighboursOf,
				rng: Math.random
			}),
			{ clock: ends === 'clock' ? timeFor(ids.length) : null, onmark: record, onover: ended }
		);
		scrollTo(0, 0);
	}

	// A place named counts towards what the learner knows of it: where it is, its capital
	// or its flag. Not in any order, where a name typed says nothing of where the place is.
	function record(id: string, mark: Mark) {
		if (order === 'any') return;
		const outright = mark === 'named';
		if (what === 'capital') progress.review('capital', id, outright);
		else if (order === 'flag') progress.review('flag', id, outright);
		else progress.record(id, outright);
	}

	function ended(round: Naming) {
		missed = round.tally.missed.join(',');
		recent.keep('name-them-all', { missed });
	}

	function choose(id: string) {
		if (id in naming.play.marks) {
			naming.note = { tone: 'good', text: already(id) };
		} else {
			naming.choose(id);
		}
	}

	const typed = (id: string) => naming.item(id)?.name ?? nameOf(id);
	// What is said of an answer: that it is correct, what it was, or that it is done.
	const correct = (id: string) =>
		what === 'capital'
			? m.naming.play.correctCapital(typed(id), nameInSentence(id))
			: m.naming.play.correct(nameInSentence(id));
	const revealed = (id: string) =>
		what === 'capital'
			? m.naming.play.capitalIs(typed(id), nameInSentence(id))
			: m.naming.play.answerIs(nameInSentence(id));
	const already = (id: string) =>
		what === 'capital'
			? m.naming.play.capitalAlreadyDone(typed(id), nameInSentence(id))
			: m.naming.play.alreadyDone(nameInSentence(id));
	const listed = (id: string) =>
		what === 'capital' ? m.naming.results.capitalAndPlace(typed(id), nameOf(id)) : nameOf(id);

	const target = $derived(naming.target);
	const heading = $derived.by(() => {
		const t = m.naming.play;
		if (order === 'any') {
			return what === 'capital' ? t.everyCapital : territories ? t.everyPlace : t.everyCountry;
		}
		if (target === null) return t.choosePlace;
		if (order === 'flag') {
			return what === 'capital' ? t.flagCapital : territories ? t.flagPlace : t.flagCountry;
		}
		if (what === 'capital') return t.capitalOf(nameInSentence(target));
		return territories ? t.whichPlace : t.whichCountry;
	});
	const lead = $derived.by(() => {
		const open = naming.open.length;
		if (order === 'any') return m.naming.play.anyOrder;
		if (target !== null) return undefined;
		if (order === 'chain' && naming.play.done.length) return m.naming.play.neighboursOpen(open);
		return m.naming.play.placesRemain(open);
	});
	const placeholder = $derived(
		what === 'capital'
			? m.naming.play.typeCapital
			: territories
				? m.naming.play.typePlace
				: m.naming.play.typeCountry
	);

	$effect(() => {
		const rules = naming.rules;
		if (!rules) return setMap({ view: scope, scope: pool, colour: 'plain' });
		const play = naming.play;
		// A flag's place is not lit: where it is would give it away.
		const lights = order !== 'flag' && order !== 'any';
		const lit = lights ? play.target : null;
		const key = m.naming.map;
		const shade: Shade = {
			title: what === 'capital' ? key.capitals : key.places,
			// The key names the chosen place's shade for as long as places are being lit.
			key: [key.shown, key.withHelp, key.named, '', play.over || !lights ? '' : key.chosen],
			bare: true,
			shadeOf: (id) => (id === lit ? CHOSEN : id in play.marks ? SHADES[play.marks[id]] : null),
			textOf: (id) => (what === 'capital' && id in play.marks ? typed(id) : null)
		};
		if (play.over) {
			// The round is over: every name can be read, and what was not named is outlined.
			const left = naming.tally.left;
			return setMap({
				view: scope,
				scope: rules.pool,
				shade,
				names: true,
				named: rules.pool,
				outline: left,
				labels: left.length <= NAMED_MISSES ? left : []
			});
		}
		// Naming capitals, the countries' own names are no secret, unless a flag is the question.
		const open = what === 'capital' && order !== 'flag';
		setMap({
			view: scope,
			scope: order === 'chain' ? [...naming.open, ...play.done] : rules.pool,
			shade,
			names: open,
			named: open ? rules.pool : play.done,
			selected: lit,
			focus: lit,
			// In a chain the open places are outlined: land that is shut looks much the same.
			outline: order === 'chain' && play.done.length ? naming.open : [],
			labels: [...play.done.slice(-WRITTEN), ...(lit && open ? [lit] : [])],
			clickable: picks(order),
			onpick: picks(order) ? choose : null
		});
	});

	// The choices as they stand: kept for next time, and said in a line under Start.
	const settings = $derived({ scope, territories, order, what, typing, ends, which, missed });
	const summary = $derived(
		m.naming.summary(placesName(scope, territories), [
			m.naming.setup.whats[what].name,
			m.naming.setup.orders[order].name,
			...(typing === 'free' ? [m.naming.setup.typings.free.name] : []),
			...(ends === 'none' ? [] : [endings.find((e) => e.id === ends)!.name]),
			...(which === 'missed' ? [m.naming.setup.missed] : [])
		])
	);
	recall(
		'name-them-all',
		() => settings,
		(kept) => {
			({ scope, territories, order, what, typing, ends, which, missed } = kept);
		}
	);
</script>

<svelte:head><title>{m.shell.title(game.name)}</title></svelte:head>

{#if naming.over}
	<NamingResults
		{naming}
		kicker={m.naming.kickerResults(game.name, [title])}
		name={listed}
		onreview={() => begin(naming.tally.missed)}
		onagain={() => begin(naming.rules?.pool)}
	>
		<button class="btn" onclick={() => naming.clear()}>{m.naming.changeGame}</button>
	</NamingResults>
{:else if naming.rules}
	<NamingPlay
		{naming}
		kicker={m.naming.kicker(game.name, [title])}
		{heading}
		{lead}
		{typing}
		{placeholder}
		{correct}
		{revealed}
	>
		{#if order === 'flag' && target !== null}
			<Flag id={target} width={200} alt={m.naming.play.flagAlt} />
		{/if}
	</NamingPlay>
{:else}
	<GameSetup
		game="name-them-all"
		about={m.naming.setup.about}
		label={pool.length ? m.naming.setup.start(pool.length) : m.naming.setup.noPlaces}
		onstart={() => begin()}
		disabled={!pool.length}
		{summary}
		{settings}
	>
		<Choice legend={m.naming.setup.order} bind:value={order} options={orders} />
		<Choice legend={m.naming.setup.what} bind:value={what} options={whats} />

		<RoundSetup bind:scope bind:territories pool={poolFor} count={false}>
			<Choice legend={m.naming.setup.which} bind:value={which} options={whiches} />
		</RoundSetup>

		<Choice legend={m.naming.setup.typing} bind:value={typing} options={typings} />
		<Choice legend={m.naming.setup.ends} bind:value={ends} options={endings} />
	</GameSetup>
{/if}
