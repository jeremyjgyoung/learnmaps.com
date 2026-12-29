<script lang="ts">
	// The capitals of a land's units: name a unit's capital, name the unit a capital
	// belongs to, or pin the capital on the map. Each answer counts towards the capital's
	// review card. A capital with its unit's own name is pinned, never asked by name.
	import { onDestroy, onMount } from 'svelte';
	import { m } from '#lib/i18n/index.ts';
	import { resolve } from '#lib/i18n/paths.ts';
	import Choice from '#lib/components/Choice.svelte';
	import Choices from '#lib/components/Choices.svelte';
	import GameSetup from '#lib/components/GameSetup.svelte';
	import RoundPlay from '#lib/components/RoundPlay.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import RoundSetup from '#lib/components/RoundSetup.svelte';
	import { buildCapitalRound, pinKm, sayKm } from '#lib/games/capitals.ts';
	import { GAMES } from '#lib/games/registry.ts';
	import { groupOf, nameInSentence, nameOf, neighboursOf } from '#lib/geo.ts';
	import { pool as poolOf, scopeName } from '#lib/lands.ts';
	import { roundLength, type Result } from '#lib/quiz.ts';
	import { landCapitals } from '#lib/state/capitals.svelte.ts';
	import { here } from '#lib/state/land.svelte.ts';
	import { setMap, type Feature } from '#lib/state/map.svelte.ts';
	import { recall } from '#lib/state/recent.svelte.ts';
	import { pointOut, Round } from '#lib/state/round.svelte.ts';

	type Mode = 'capital' | 'state' | 'pin';

	const land = here();
	const game = `${land.prefix}-capitals` as const;
	const name = land.games.capitals?.name ?? GAMES.find((g) => g.id === 'capitals')!.name;
	const say = m.quiz.capitals;
	const capitals = landCapitals(land.id);
	// A pin this close to the capital counts as right first time. Closer than for the
	// world's capitals: a state or province is a smaller place to aim in than a country.
	const NEAR_KM = land.pinWithin;
	const MODES: { id: Mode; name: string; detail: string }[] = [
		{
			id: 'capital',
			name: say.modesLand(land.one).capital,
			detail: say.capitalDetailLand(land.one)
		},
		{ id: 'state', name: say.nameUnit(land.one), detail: say.countryDetailLand(land.one) },
		{ id: 'pin', name: say.modesLand(land.one).pin, detail: say.pinDetailLand(NEAR_KM, land.one) }
	];
	const modeName = (id: Mode) => MODES.find((o) => o.id === id)!.name;
	const ADVANCE_MS = 1600;
	const everywhere = land.units.map((u) => u.id);

	let scope = $state<string>(land.id);
	let length = $state('10');
	let mode = $state<Mode>('capital');
	// Where the learner put the pin, in map units.
	let pinned = $state<{ x: number; y: number } | null>(null);
	let timer: ReturnType<typeof setTimeout> | undefined;

	const round = new Round();

	onMount(() => capitals.load());
	onDestroy(() => clearTimeout(timer));

	// A capital is asked by name only where the name is not its unit's own; any capital
	// with a place on the map can be pinned.
	const asks = (id: string) =>
		mode === 'pin' ? land.unit[id].capital !== null : land.unit[id].askCapital;
	const pool = $derived(
		poolOf(land, scope)
			.map((u) => u.id)
			.filter(asks)
	);
	// A part of the land with only a capital or two to ask about is no round, so it is
	// not offered: Central Canada, where only Toronto's name is not its province's.
	const FEWEST = 3;
	const scopes = $derived(
		land.scopes.filter(
			(s) => s.id === land.id || poolOf(land, s.id).filter((u) => asks(u.id)).length >= FEWEST
		)
	);
	$effect(() => {
		if (!scopes.some((s) => s.id === scope)) scope = land.id;
	});
	const count = $derived(roundLength(length, pool.length));
	const title = $derived(m.quiz.play.whereAndChoice(scopeName(land, scope), modeName(mode)));

	const question = $derived(round.question);
	const target = $derived(question ? land.unit[question.target] : undefined);
	const capital = $derived(question ? capitals.all?.[question.target] : undefined);

	const city = (id: string) => land.unit[id].capital ?? '';
	// Choices name a capital or a unit, as the question asks; the results name both.
	const choiceLabel = $derived(question?.kind === 'capital' ? city : nameOf);
	const both = (id: string) => say.cityAndPlace(city(id), nameOf(id));

	function begin(ids: readonly string[] = pool, size = count) {
		const all = capitals.all;
		if (!all) return;
		clearTimeout(timer);
		pinned = null;
		round.start(
			buildCapitalRound({
				pool: ids,
				// The rules call the second kind 'country'; here it is asked as a unit.
				mode: mode === 'state' ? 'country' : mode,
				length: size,
				rng: Math.random,
				all: everywhere,
				has: (id) => id in all && asks(id),
				neighbours: neighboursOf,
				group: groupOf
			}),
			{ record: (q) => q.target, skill: 'capital' }
		);
		scrollTo(0, 0);
	}

	function pick(id: string) {
		if (!question || !target) return;
		const outcome = round.answer(id);
		if (!outcome) return;
		if (outcome.correct) {
			round.note = {
				tone: 'good',
				text: say.correct(target.capital ?? '', nameInSentence(target.id))
			};
			timer = setTimeout(next, ADVANCE_MS);
		} else {
			round.note = { tone: 'bad', text: say.notCorrect(choiceLabel(id)) };
		}
	}

	function pin(x: number, y: number) {
		if (!question || !capital || round.state.answered) return;
		pinned = { x, y };
		const km = pinKm(pinned, capital);
		const right = km <= NEAR_KM;
		round.settle(right);
		round.note = {
			tone: right ? 'good' : 'bad',
			text: (right ? say.pinCorrect : say.pinNotCorrect)(sayKm(km), capital.name)
		};
	}

	function next() {
		clearTimeout(timer);
		pinned = null;
		round.next();
	}

	const said = (miss: Result) =>
		miss.wrong.length
			? say.youChose(miss.wrong.map(miss.kind === 'capital' ? city : nameInSentence))
			: miss.shown
				? say.askedForAnswer
				: say.pinTooFar;

	$effect(() => {
		if (!question || !target) {
			setMap({
				sheet: land.id,
				view: scope,
				scope: pool,
				colour: 'plain',
				names: !question,
				...round.missedOnMap
			});
			return;
		}
		const done = round.state.answered;
		const marks: Feature[] = [];
		if (done && capital)
			marks.push({
				id: 'capital',
				kind: 'point',
				x: capital.x,
				y: capital.y,
				label: capital.name
			});
		if (pinned) marks.push({ id: 'pin', kind: 'point', tone: 'pin', ...pinned });
		if (question.kind === 'pin') {
			// The unit is shown: the question is where in it the capital lies.
			setMap({
				...pointOut(scope, pool, question.target),
				outline: [question.target],
				labels: done ? [] : [question.target],
				clickable: !done,
				onpoint: pin,
				features: marks
			});
		} else if (question.kind === 'capital') {
			setMap({
				...pointOut(scope, pool, question.target),
				selected: done ? null : question.target,
				correct: done ? question.target : null,
				features: marks
			});
		} else {
			// Naming the unit from its capital: the map gives nothing away until then.
			setMap({
				...(done
					? pointOut(scope, pool, question.target)
					: { sheet: land.id, view: scope, scope: pool }),
				colour: 'plain',
				names: false,
				correct: done ? question.target : null,
				labels: done ? [question.target] : [],
				features: marks
			});
		}
	});

	// The choices as they stand: kept for next time, and said in a line under Start.
	const settings = $derived({ scope, length, mode });
	const summary = $derived(m.quiz.setup.summary(scopeName(land, scope), modeName(mode)));
	recall(
		game,
		() => settings,
		(kept) => {
			({ scope, length, mode } = kept);
		}
	);
</script>

<svelte:head><title>{m.shell.title(name)}</title></svelte:head>

{#if round.finished}
	<RoundResults
		kicker={m.quiz.play.complete(name, title)}
		summary={round.summary}
		seconds={round.seconds}
		onreview={() => begin(round.missed, round.missed.length)}
		onagain={() => begin(pool, round.summary.total)}
		label={both}
		{said}
	>
		<a class="btn" href={resolve(`/[land]/learn`, { land: land.id })}>
			{m.quiz.play.learnUnits(land.many)}
		</a>
		<button class="btn" onclick={() => round.clear()}>{m.quiz.play.changeGame}</button>
	</RoundResults>
{:else if question && target}
	<RoundPlay {round} onnext={next}>
		<div class="stack-s">
			<div class="top">
				<p class="kicker">
					{m.quiz.play.question(round.state.index + 1, round.questions.length, title)}
				</p>
				<button class="btn small" onclick={() => round.clear()}>{m.quiz.play.quit}</button>
			</div>
			{#if question.kind === 'capital'}
				<h1>{say.whatCapital(nameInSentence(target.id))}</h1>
			{:else if question.kind === 'country'}
				<h1>{say.whichUnit(target.capital ?? '', land.one)}</h1>
			{:else}
				<h1>{say.whereIs(target.capital ?? '')}</h1>
				<p class="muted">{say.pinHelp(nameInSentence(target.id), NEAR_KM)}</p>
			{/if}
		</div>

		{#if question.kind !== 'pin'}
			<Choices {round} onpick={pick} label={choiceLabel} />
		{/if}

		{#snippet pending()}
			{#if question.kind === 'pin'}
				<button
					class="btn"
					onclick={() => {
						round.giveUp();
						round.note = { tone: 'bad', text: say.shown(target.capital ?? '') };
					}}
				>
					{m.quiz.play.showAnswer}
				</button>
			{/if}
		{/snippet}
	</RoundPlay>
{:else}
	<GameSetup
		{game}
		about={say.aboutLand(land.one)}
		label={m.quiz.setup.startQuestions(count)}
		onstart={() => begin()}
		waiting={capitals.all ? null : capitals.waiting}
		{summary}
		{settings}
	>
		<RoundSetup
			bind:scope
			territories={false}
			bind:length
			many={m.quiz.setup.questionCount}
			where={false}
			kinds={false}
		>
			{#if scopes.length > 1}
				<Choice legend={m.quiz.setup.where} bind:value={scope} options={scopes} />
			{/if}
			<Choice legend={m.quiz.setup.howToAnswer} bind:value={mode} options={MODES} />
		</RoundSetup>
	</GameSetup>
{/if}
