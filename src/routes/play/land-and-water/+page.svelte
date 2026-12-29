<script lang="ts">
	// Land and water: a river, lake, mountain range, desert, sea or ocean is named and found
	// on the map, or lit up and named from four. Or every one of them is named by typing:
	// tap any feature and type its name, by the rules of Name them all (games/naming.ts).
	// The drawings load with the page.
	import { onDestroy } from 'svelte';
	import Choices from '#lib/components/Choices.svelte';
	import AfterRound from '#lib/components/AfterRound.svelte';
	import RoundPlay from '#lib/components/RoundPlay.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import Choice from '#lib/components/Choice.svelte';
	import GameSetup from '#lib/components/GameSetup.svelte';
	import NamingPlay from '#lib/components/NamingPlay.svelte';
	import NamingResults from '#lib/components/NamingResults.svelte';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { recall } from '#lib/state/recent.svelte.ts';
	import { CONTINENTS } from '#lib/data/countries.ts';
	import { FEATURE, KINDS, kindName, PHYSICAL, type PhysicalKind } from '#lib/data/physical.ts';
	import { makeRules } from '#lib/games/naming.ts';
	import { buildPhysicalRound, physicalPool, type PhysicalMode } from '#lib/games/physical.ts';
	import { GAMES } from '#lib/games/registry.ts';
	import { featureInSentence } from '#lib/geo.ts';
	import { m } from '#lib/i18n/index.ts';
	import { english } from '#lib/i18n/overlay.ts';
	import { REVEAL_AFTER, roundLength } from '#lib/quiz.ts';
	import { DAILY_LENGTH, DailyRound } from '#lib/state/daily.svelte.ts';
	import { setMap, type Feature } from '#lib/state/map.svelte.ts';
	import { Naming } from '#lib/state/naming.svelte.ts';
	import { featureOf, physical } from '#lib/state/physical.svelte.ts';
	import { Round } from '#lib/state/round.svelte.ts';

	/** The two kinds of question, or 'all': every feature is named by typing, in any order. */
	type Mode = PhysicalMode | 'all';

	// The game's own name, and the ways to answer with their words (i18n/en/naming.ts).
	const game = GAMES.find((g) => g.id === 'land-and-water')!;
	const t = m.naming.landAndWater;
	const MODES: readonly Mode[] = ['find', 'name', 'all'];
	const modes = MODES.map((id) => ({ id, ...t.modes[id] }));
	const ADVANCE_MS = 1600;
	// Naming them all, any feature's name can be typed, wherever the round is: the one the
	// map shows, or another it goes by.
	// The English name is an answer in every language.
	const ITEMS = PHYSICAL.map((p) => ({
		id: p.id,
		name: p.name,
		also: [...(p.also ?? []), english(p, 'name')]
	}));
	// The features last named have their names written on the map, and at the end the
	// ones not named do, unless there are too many to read.
	const WRITTEN = 3;
	const NAMED_MISSES = 12;

	physical.load();

	let region = $state('world');
	let kind = $state<PhysicalKind | 'all'>('all');
	let length = $state('10');
	let mode = $state<Mode>('find');
	// RoundSetup also asks where and which places for the country games; here it does not.
	let scope = $state('world');
	let territories = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	const round = new Round();
	const naming = new Naming();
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

	onDestroy(() => {
		clearTimeout(timer);
		naming.clear();
	});

	const pool = $derived(physicalPool({ kind, region }));
	const count = $derived(roundLength(length, pool.length));
	const where = $derived(CONTINENTS.find((c) => c.id === region)?.name ?? t.everywhere);
	const what = $derived(kind === 'all' ? t.everything : KINDS.find((k) => k.id === kind)!.many);
	// The choices of the round, for the line above its heading.
	const choices = $derived([where, what, t.modes[mode].name]);

	const question = $derived(round.question);
	const target = $derived(question ? FEATURE[question.target] : undefined);
	const label = (id: string) => FEATURE[id].name;
	const correct = (id: string) => m.naming.play.correct(featureInSentence(FEATURE[id]));
	const revealed = (id: string) => m.naming.play.answerIs(featureInSentence(FEATURE[id]));

	function begin(only: readonly string[] = pool, size = count) {
		clearTimeout(timer);
		scrollTo(0, 0);
		if (mode === 'all') {
			const rules = { order: 'pick' as const, pool: only, items: ITEMS, lives: null };
			return naming.start(makeRules({ ...rules, neighbours: () => [], rng: Math.random }));
		}
		round.start(buildPhysicalRound({ kind, region, mode, length: size, rng: daily.rng(), only }));
	}

	/** Tap a feature to name it, when naming them all. */
	function choose(id: string) {
		if (id in naming.play.marks) {
			naming.note = {
				tone: 'good',
				text: m.naming.play.alreadyDone(featureInSentence(FEATURE[id]))
			};
		} else {
			naming.choose(id);
		}
	}

	/** The features of a round of naming them all, marked as it stands. */
	function namedSoFar(ids: readonly string[]): Feature[] {
		const all = physical.all;
		if (!all) return [];
		const { marks, done, target, over } = naming.play;
		const left = naming.tally.left;
		const written = over ? (left.length <= NAMED_MISSES ? left : []) : done.slice(-WRITTEN);
		return ids.map((id) => {
			const lit = id === target || (over !== null && !(id in marks));
			const tone = lit
				? 'lit'
				: id in marks
					? marks[id] === 'shown'
						? 'wrong'
						: 'right'
					: undefined;
			return featureOf(id, all[id], {
				tone,
				beat: id === target,
				label: written.includes(id) ? label(id) : undefined
			});
		});
	}

	function pick(id: string) {
		if (!question || !target) return;
		const outcome = round.answer(id);
		if (!outcome) return;
		if (outcome.correct) {
			round.note = { tone: 'good', text: m.naming.play.correct(featureInSentence(target)) };
			timer = setTimeout(next, ADVANCE_MS);
		} else {
			const missed = featureInSentence(FEATURE[id]);
			round.note = {
				tone: 'bad',
				text:
					question.kind !== 'find'
						? m.naming.play.notCorrect(missed)
						: outcome.reveal
							? t.findShown(missed, featureInSentence(target))
							: t.findNotCorrect(missed)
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
			// Once a place asked for has been given away, its name goes on it as well.
			const shownUp = mine && hint && question?.kind === 'find';
			const named = (mine && done) || shownUp || wrong.includes(id) || !question;
			return featureOf(id, all[id], {
				tone,
				beat: mine && !done,
				label: named && question ? label(id) : undefined
			});
		});
	}

	$effect(() => {
		const view = region === 'world' ? 'world' : region;
		if (naming.rules) {
			setMap({
				view,
				colour: 'plain',
				names: false,
				features: namedSoFar(naming.rules.pool),
				onfeature: naming.over ? null : choose
			});
			return;
		}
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

	const features = (n: number) => (n ? t.features(n) : t.noFeatures);
	const wheres = $derived([
		{
			id: 'world',
			name: t.everywhere,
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
			name: t.everything,
			detail: features(physicalPool({ kind: 'all', region }).length)
		},
		...KINDS.map((k) => {
			const n = physicalPool({ kind: k.id, region }).length;
			return { id: k.id, name: k.many, detail: features(n), disabled: n === 0 };
		})
	]);

	// The choices as they stand: kept for next time, and said in a line under Start.
	const settings = $derived({ region, kind, length, mode });
	const summary = $derived(m.naming.summary(where, [what, t.modes[mode].name]));
	recall(
		'land-and-water',
		() => settings,
		(kept) => {
			({ region, kind, length, mode } = kept);
		}
	);
</script>

<svelte:head><title>{m.shell.title(game.name)}</title></svelte:head>

{#if naming.over}
	<NamingResults
		{naming}
		kicker={m.naming.kickerResults(game.name, choices)}
		name={label}
		shown={naming.tally.left.length <= NAMED_MISSES
			? t.highlightedAndNamed(naming.tally.left.length)
			: t.highlighted(naming.tally.left.length)}
		onreview={() => begin(naming.tally.missed)}
		onagain={() => begin(naming.rules?.pool)}
	>
		<button class="btn" onclick={() => naming.clear()}>{m.naming.changeGame}</button>
	</NamingResults>
{:else if naming.rules}
	{const picked = $derived(naming.target === null ? undefined : FEATURE[naming.target])}
	<NamingPlay
		{naming}
		kicker={m.naming.kicker(game.name, [where, what])}
		heading={picked ? t.whichKind(kindName(picked.kind)) : t.chooseFeature}
		lead={picked ? undefined : t.featuresRemain(naming.open.length)}
		typing="list"
		placeholder={t.typeName}
		{correct}
		{revealed}
	/>
{:else if round.finished}
	<RoundResults
		kicker={m.naming.kickerResults(game.name, choices)}
		summary={round.summary}
		seconds={round.seconds}
		{label}
		onreview={() => begin(round.missed, round.missed.length)}
		onagain={() => begin(pool, round.summary.total)}
	>
		<AfterRound game="land-and-water" link={daily} {round} />
		<button class="btn" onclick={() => round.clear()}>{m.naming.changeGame}</button>
	</RoundResults>
{:else if question && target}
	<RoundPlay {round} onnext={next}>
		<div class="stack-s">
			<div class="top">
				<p class="kicker">
					{t.question(round.state.index + 1, round.questions.length, choices)}
				</p>
				<button class="btn small" onclick={() => round.clear()}>{m.naming.play.quit}</button>
			</div>
			{#if question.kind === 'find'}
				<h1>{t.findHeading(featureInSentence(target))}</h1>
				<p class="muted">{t.findLead(kindName(target.kind))}</p>
			{:else}
				<h1>{t.nameHeading(kindName(target.kind))}</h1>
			{/if}
		</div>

		{#if question.kind === 'name'}
			<Choices {round} onpick={pick} {label} />
		{/if}
	</RoundPlay>
{:else if daily.waiting}
	<p class="kicker" role="status">
		{physical.failed ? physical.waiting : t.preparing}
	</p>
{:else}
	<GameSetup
		game="land-and-water"
		about={t.about}
		label={mode === 'all' ? t.startFeatures(pool.length) : t.startQuestions(count)}
		onstart={() => begin()}
		disabled={(mode === 'all' ? pool.length : count) === 0}
		waiting={physical.all ? null : physical.waiting}
		{summary}
		{settings}
	>
		<Choice legend={t.where} bind:value={region} options={wheres} />
		<Choice legend={t.what} bind:value={kind} options={whats} />

		<RoundSetup
			bind:scope
			bind:territories
			bind:length
			where={false}
			kinds={false}
			count={mode !== 'all'}
			many={t.howMany}
		>
			<Choice legend={t.mode} bind:value={mode} options={modes} />
		</RoundSetup>
	</GameSetup>
{/if}
