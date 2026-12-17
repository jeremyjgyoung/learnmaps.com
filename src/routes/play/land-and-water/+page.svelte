<script lang="ts">
	// Land and water: a river, lake, mountain range, desert, sea or ocean is named and found
	// on the map, or lit up and named from four. The drawings load with the page.
	import { onDestroy } from 'svelte';
	import Choices from '#lib/components/Choices.svelte';
	import DailyDone from '#lib/components/DailyDone.svelte';
	import RoundPlay from '#lib/components/RoundPlay.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import Choice from '#lib/components/Choice.svelte';
	import GameSetup from '#lib/components/GameSetup.svelte';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { recall } from '#lib/state/recent.svelte.ts';
	import { CONTINENTS } from '#lib/data/countries.ts';
	import { called, FEATURE, KINDS, kindName, type PhysicalKind } from '#lib/data/physical.ts';
	import { buildPhysicalRound, physicalPool, type PhysicalMode } from '#lib/games/physical.ts';
	import { REVEAL_AFTER, roundLength } from '#lib/quiz.ts';
	import { DAILY_LENGTH, DailyRound } from '#lib/state/daily.svelte.ts';
	import { setMap, type Feature } from '#lib/state/map.svelte.ts';
	import { featureOf, physical } from '#lib/state/physical.svelte.ts';
	import { Round } from '#lib/state/round.svelte.ts';

	const MODES: { id: PhysicalMode; name: string; detail: string }[] = [
		{ id: 'find', name: 'Find it', detail: 'A feature is named: tap it on the map' },
		{ id: 'name', name: 'Name it', detail: 'A feature is lit up: pick its name' }
	];
	const ADVANCE_MS = 1600;

	physical.load();

	let region = $state('world');
	let kind = $state<PhysicalKind | 'all'>('all');
	let length = $state('10');
	let mode = $state<PhysicalMode>('find');
	// RoundSetup also asks where and which places for the country games; here it does not.
	let scope = $state('world');
	let territories = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	const round = new Round();
	// With `?daily` the setup is skipped: everyone gets the same round that day.
	const daily = new DailyRound(
		() => physical.all !== null,
		() => {
			region = 'world';
			kind = 'all';
			mode = 'name';
			length = String(DAILY_LENGTH);
			begin();
		}
	);

	onDestroy(() => clearTimeout(timer));

	const pool = $derived(physicalPool({ kind, region }));
	const count = $derived(roundLength(length, pool.length));
	const where = $derived(CONTINENTS.find((c) => c.id === region)?.name ?? 'Everywhere');
	const what = $derived(kind === 'all' ? 'Everything' : KINDS.find((k) => k.id === kind)!.many);
	const title = $derived(`${where}, ${what}, ${MODES.find((m) => m.id === mode)!.name}`);

	const question = $derived(round.question);
	const target = $derived(question ? FEATURE[question.target] : undefined);
	const label = (id: string) => FEATURE[id].name;
	const upper = (s: string) => s[0].toUpperCase() + s.slice(1);

	function begin(only: readonly string[] = pool, size = count) {
		clearTimeout(timer);
		round.start(buildPhysicalRound({ kind, region, mode, length: size, rng: daily.rng(), only }));
		scrollTo(0, 0);
	}

	function pick(id: string) {
		if (!question || !target) return;
		const outcome = round.answer(id);
		if (!outcome) return;
		if (outcome.correct) {
			round.note = { tone: 'good', text: `Correct — ${called(target)}.` };
			timer = setTimeout(next, ADVANCE_MS);
		} else {
			const missed = FEATURE[id];
			round.note = {
				tone: 'bad',
				text:
					question.kind === 'find'
						? `That is ${called(missed)}. ${outcome.reveal ? `${upper(called(target))} is lit up.` : 'Try again.'}`
						: `Not ${called(missed)}. Try again.`
			};
		}
	}

	function next() {
		clearTimeout(timer);
		round.next();
	}

	/** The features shown, with the question's own marked as the state of play says. */
	function shown(ids: readonly string[]): Feature[] {
		const all = physical.all;
		if (!all) return [];
		const done = round.state.answered;
		const wrong = round.state.wrong;
		const hint = question?.kind === 'name' || wrong.length >= REVEAL_AFTER;
		return ids.map((id) => {
			const mine = id === question?.target;
			const tone = mine
				? done
					? 'right'
					: hint
						? 'lit'
						: undefined
				: wrong.includes(id)
					? 'wrong'
					: undefined;
			const named = (mine && done) || wrong.includes(id) || !question;
			return featureOf(id, all[id], { tone, label: named && question ? label(id) : undefined });
		});
	}

	$effect(() => {
		const view = region === 'world' ? 'world' : region;
		if (!question || !target) {
			// Between rounds, the features the round asks about, unnamed.
			setMap({ view, colour: 'plain', names: false, features: shown(pool) });
			return;
		}
		// The whole pool is drawn, so that finding one means telling it from the others.
		const ids = pool.includes(question.target) ? pool : [...pool, question.target];
		setMap({
			view,
			colour: 'plain',
			names: false,
			features: shown(ids),
			onfeature: question.kind === 'find' && !round.state.answered ? pick : null
		});
	});

	const features = (n: number) => (n ? `${n} features` : 'None here');
	const wheres = $derived([
		{
			id: 'world',
			name: 'Everywhere',
			detail: features(physicalPool({ kind, region: 'world' }).length)
		},
		...CONTINENTS.map((c) => ({
			id: c.id,
			name: c.name,
			detail: features(physicalPool({ kind, region: c.id }).length)
		}))
	]);
	const whats = $derived([
		{
			id: 'all' as const,
			name: 'Everything',
			detail: features(physicalPool({ kind: 'all', region }).length)
		},
		...KINDS.map((k) => {
			const n = physicalPool({ kind: k.id, region }).length;
			return { id: k.id, name: k.many, detail: features(n), disabled: n === 0 };
		})
	]);

	// The choices as they stand: kept for next time, and said in a line under Start.
	const settings = $derived({ region, kind, length, mode });
	const summary = $derived(
		`${where} · ${what.toLowerCase()} · ${MODES.find((m) => m.id === mode)!.name.toLowerCase()}`
	);
	recall(
		'land-and-water',
		() => settings,
		(kept) => {
			({ region, kind, length, mode } = kept);
		}
	);
</script>

<svelte:head><title>Land and water — Learn Maps</title></svelte:head>

{#if round.finished}
	<RoundResults
		kicker="Land and water · {title} · done"
		summary={round.summary}
		seconds={round.seconds}
		{label}
		onreview={() => begin(round.missed, round.missed.length)}
		onagain={() => begin(pool, round.summary.total)}
	>
		{#if daily.day}
			<DailyDone game="land-and-water" day={daily.day} results={round.state.results} />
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
			{#if question.kind === 'find'}
				<h1>Where is {called(target)}?</h1>
				<p class="muted">Tap it on the map. It is a {kindName(target.kind)}.</p>
			{:else}
				<h1>Which {kindName(target.kind)} is lit up?</h1>
			{/if}
		</div>

		{#if question.kind === 'name'}
			<Choices {round} onpick={pick} {label} />
		{/if}
	</RoundPlay>
{:else if daily.waiting}
	<p class="kicker" role="status">
		{physical.failed ? physical.waiting : 'Setting up today’s game…'}
	</p>
{:else}
	<GameSetup
		game="land-and-water"
		about="Find a feature on the map from its name, or name the one lit up. Each is shown among the others of its kind, so a river is told from the rivers around it."
		label="Start — {count} questions"
		onstart={() => begin()}
		disabled={count === 0}
		waiting={physical.all ? null : physical.waiting}
		{summary}
		{settings}
	>
		<Choice legend="Where" bind:value={region} options={wheres} />
		<Choice legend="What" bind:value={kind} options={whats} />

		<RoundSetup
			bind:scope
			bind:territories
			bind:length
			where={false}
			kinds={false}
			many="How many questions"
		>
			<Choice legend="How to answer" bind:value={mode} options={MODES} />
		</RoundSetup>
	</GameSetup>
{/if}
