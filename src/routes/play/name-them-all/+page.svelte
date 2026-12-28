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
	import { placesName, quizPool, scopeName } from '#lib/data/countries.ts';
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
	import { nameInSentence, nameOf, neighboursOf } from '#lib/geo.ts';
	import { setMap, type Shade } from '#lib/state/map.svelte.ts';
	import { Naming } from '#lib/state/naming.svelte.ts';
	import { progress } from '#lib/state/progress.svelte.ts';
	import { recall, recent } from '#lib/state/recent.svelte.ts';

	type What = 'country' | 'capital';
	type Typing = 'list' | 'free';
	type Ends = 'none' | 'clock' | 'lives';
	type Which = 'all' | 'missed';

	const ORDERS: { id: Order; name: string; detail: string }[] = [
		{ id: 'pick', name: 'You choose', detail: 'Click any place on the map, then type its name' },
		{ id: 'any', name: 'Any order', detail: 'No clicking: type any name and its place fills in' },
		{ id: 'next', name: 'One at a time', detail: 'The map lights up one place after another' },
		{
			id: 'chain',
			name: 'Neighbours',
			detail: 'Only places bordering the ones you have done are open. Islands come last'
		},
		{ id: 'flag', name: 'By flag', detail: 'A flag is shown, and its place fills in when named' }
	];
	const WHATS: { id: What; name: string; detail: string }[] = [
		{ id: 'country', name: 'Names', detail: 'Type what each place is called' },
		{ id: 'capital', name: 'Capitals', detail: 'Type the capital of each place' }
	];
	const TYPINGS: { id: Typing; name: string; detail: string }[] = [
		{ id: 'list', name: 'With a list', detail: 'Pick from the names that match what you type' },
		{
			id: 'free',
			name: 'Spell it yourself',
			detail: 'No list. A letter or two wrong in a long name still counts'
		}
	];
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
	const noun = $derived(territories ? 'place' : 'country');

	// Choices that cannot go together. In any order no name is wrong, so there are no
	// lives to lose; and "missed last time" needs something to have been missed here.
	$effect(() => {
		if (order === 'any' && ends === 'lives') ends = 'none';
	});
	$effect(() => {
		if (which === 'missed' && !missedHere.length) which = 'all';
	});

	const whiches = $derived([
		{ id: 'all' as const, name: 'Every one', detail: `${everyone.length} places` },
		{
			id: 'missed' as const,
			name: 'Missed last time',
			detail: missedHere.length
				? `The ${missedHere.length} here that you did not name outright last round`
				: 'Nothing missed here yet',
			disabled: !missedHere.length
		}
	]);
	const endings = $derived([
		{ id: 'none' as const, name: 'No limit', detail: 'Play until the map is full, or give up' },
		{
			id: 'clock' as const,
			name: 'Against the clock',
			detail: `${clock(timeFor(pool.length))} for these ${pool.length} places`
		},
		{
			id: 'lives' as const,
			name: 'Three lives',
			detail:
				order === 'any' ? 'Not in any order: no name is wrong' : 'Three wrong names end the round',
			disabled: order === 'any'
		}
	]);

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
			naming.note = { tone: 'good', text: `${say(id)}: already done.` };
		} else {
			naming.choose(id);
		}
	}

	const typed = (id: string) => naming.item(id)?.name ?? nameOf(id);
	const say = (id: string) =>
		what === 'capital' ? `${typed(id)}, the capital of ${nameInSentence(id)}` : nameOf(id);
	const listed = (id: string) => (what === 'capital' ? `${typed(id)}, ${nameOf(id)}` : nameOf(id));

	const target = $derived(naming.target);
	const heading = $derived.by(() => {
		if (order === 'any') return what === 'capital' ? 'Name every capital' : `Name every ${noun}`;
		if (target === null) return 'Click a place to name it';
		if (order === 'flag') {
			return what === 'capital' ? 'What is the capital under this flag?' : 'Whose flag is this?';
		}
		return what === 'capital'
			? `What is the capital of ${nameInSentence(target)}?`
			: `Which ${noun} is this?`;
	});
	const lead = $derived.by(() => {
		const open = naming.open.length;
		if (order === 'any') return 'In any order. Each one fills in on the map as you name it.';
		if (target !== null) return undefined;
		if (order === 'chain' && naming.play.done.length) {
			return `${open} ${open === 1 ? 'place is' : 'places are'} open: the ones that border what you have done.`;
		}
		return `${open} to go. Start wherever you like.`;
	});
	const placeholder = $derived(what === 'capital' ? 'Type a capital' : `Type a ${noun}`);

	$effect(() => {
		const rules = naming.rules;
		if (!rules) return setMap({ view: scope, scope: pool, colour: 'plain' });
		const play = naming.play;
		// A flag's place is not lit: where it is would give it away.
		const lights = order !== 'flag' && order !== 'any';
		const lit = lights ? play.target : null;
		const shade: Shade = {
			title: what === 'capital' ? 'Capitals' : 'Places',
			// The key names the chosen place's shade for as long as places are being lit.
			key: ['Shown', 'With help', 'Named', '', play.over || !lights ? '' : 'Chosen'],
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
		[
			placesName(scope, territories),
			what === 'capital' ? 'capitals' : 'names',
			ORDERS.find((o) => o.id === order)!.name.toLowerCase(),
			...(typing === 'free' ? ['spelt yourself'] : []),
			...(ends === 'none' ? [] : [endings.find((e) => e.id === ends)!.name.toLowerCase()]),
			...(which === 'missed' ? ['missed last time'] : [])
		].join(' · ')
	);
	recall(
		'name-them-all',
		() => settings,
		(kept) => {
			({ scope, territories, order, what, typing, ends, which, missed } = kept);
		}
	);
</script>

<svelte:head><title>Name them all — Learn Maps</title></svelte:head>

{#if naming.over}
	<NamingResults
		{naming}
		kicker="Name them all · {title} · done"
		name={listed}
		onreview={() => begin(naming.tally.missed)}
		onagain={() => begin(naming.rules?.pool)}
	>
		<button class="btn" onclick={() => naming.clear()}>Change game</button>
	</NamingResults>
{:else if naming.rules}
	<NamingPlay
		{naming}
		kicker="Name them all · {title}"
		{heading}
		{lead}
		{typing}
		{placeholder}
		{say}
	>
		{#if order === 'flag' && target !== null}
			<Flag id={target} width={200} alt="The flag to name" />
		{/if}
	</NamingPlay>
{:else}
	<GameSetup
		game="name-them-all"
		about="Type the name of every place until the map is full. Click a place and name it, or change below how the places come up, what you type for each and what ends the round."
		label={pool.length
			? `Start — ${pool.length} ${pool.length === 1 ? 'place' : 'places'}`
			: 'No places in this choice'}
		onstart={() => begin()}
		disabled={!pool.length}
		{summary}
		{settings}
	>
		<Choice legend="How the places come up" bind:value={order} options={ORDERS} />
		<Choice legend="What to type" bind:value={what} options={WHATS} />

		<RoundSetup bind:scope bind:territories pool={poolFor} count={false}>
			<Choice legend="How many" bind:value={which} options={whiches} />
		</RoundSetup>

		<Choice legend="How to type" bind:value={typing} options={TYPINGS} />
		<Choice legend="What ends the round" bind:value={ends} options={endings} />
	</GameSetup>
{/if}
