<script lang="ts">
	// Review: what was missed before, brought back on the day it is due. Places are asked
	// as in the Quiz, found on the map or named; capitals as in the Capitals game. Each
	// answer moves the card on, or back to the start. The units of a land (the states of
	// the United States) come back with the countries, each asked on its own map.
	import { onDestroy, onMount, untrack } from 'svelte';
	import { m } from '#lib/i18n/index.ts';
	import { resolve } from '#lib/i18n/paths.ts';
	import Choices from '#lib/components/Choices.svelte';
	import RoundPlay from '#lib/components/RoundPlay.svelte';
	import RoundResults from '#lib/components/RoundResults.svelte';
	import { COUNTRIES, COUNTRY } from '#lib/data/countries.ts';
	import { landOf } from '#lib/data/lands/index.ts';
	import Flag from '#lib/components/Flag.svelte';
	import { buildCapitalRound } from '#lib/games/capitals.ts';
	import { buildFlagRound } from '#lib/games/flags.ts';
	import { nameInSentence, capitalOf, groupOf, nameOf, neighboursOf } from '#lib/geo.ts';
	import { land, loadLand } from '#lib/lands.ts';
	import { REVEAL_AFTER } from '#lib/quiz.ts';
	import { highlightedPlace } from '#lib/spoken.ts';
	import { addDays, dayOf, GAPS, SKILLS, splitKey, type Skill } from '#lib/review.ts';
	import { capitals, landCapitals } from '#lib/state/capitals.svelte.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import { progress } from '#lib/state/progress.svelte.ts';
	import { pointOut, Round } from '#lib/state/round.svelte.ts';
	import { sheetFor, sheetOf } from '#lib/sheets.ts';

	// A review is kept short; what is left over stays due for the next one.
	const MOST = 20;
	const ADVANCE_MS = 1600;
	// What each kind of card needs before it can be asked.
	const READY: Record<Skill, () => boolean> = {
		place: () => landsHere,
		capital: () => capitals.all !== null && landsHere && landCapitalsHere,
		flag: () => true
	};

	const round = new Round();
	const question = $derived(round.question);
	const countries = COUNTRIES.map((c) => c.id);
	// Wrong choices come from next door and then from the same continent or region, so a
	// state is only ever offered beside other states.
	const everywhere = () => [
		...countries,
		...wanted.flatMap((id) => land(id).units.map((u) => u.id))
	];
	let timer: ReturnType<typeof setTimeout> | undefined;
	// What the round being played, or just ended, is about.
	let playing = $state<Skill>('place');

	onMount(() => {
		capitals.load();
	});
	onDestroy(() => clearTimeout(timer));

	const dueOf = (skill: Skill) =>
		progress
			.due(skill)
			.map((key) => splitKey(key).id)
			.filter((id) => COUNTRY[id] || landOf(id));
	const due = $derived(
		SKILLS.map((s) => ({ ...s, ids: dueOf(s.id) })).filter((s) => s.ids.length > 0)
	);
	const total = $derived(due.reduce((n, s) => n + s.ids.length, 0));

	// The lands of what is due. Each is fetched, with its capitals, before any of it is asked.
	const wanted = $derived([
		...new Set(due.flatMap((s) => s.ids).flatMap((id) => landOf(id)?.id ?? []))
	]);
	let opened = $state<string[]>([]);
	$effect(() => {
		for (const id of wanted) {
			if (untrack(() => opened).includes(id)) continue;
			void loadLand(id).then(() => {
				landCapitals(id).load();
				opened = [...opened, id];
			});
		}
	});
	const landsHere = $derived(wanted.every((id) => opened.includes(id)));
	const landCapitalsHere = $derived(wanted.every((id) => landCapitals(id).all !== null));

	// What comes up on the days ahead.
	const ahead = $derived.by(() => {
		const today = dayOf(new Date());
		const tomorrow = addDays(today, 1);
		const week = addDays(today, 7);
		const days = Object.values(progress.cards)
			.map((card) => card.due)
			.filter((day) => day > today);
		return {
			tomorrow: days.filter((d) => d === tomorrow).length,
			week: days.filter((d) => d > tomorrow && d <= week).length,
			later: days.filter((d) => d > week).length
		};
	});
	const city = (id: string) => {
		const from = landOf(id);
		return (from ? landCapitals(from.id).all : capitals.all)?.[id]?.name ?? capitalOf(id);
	};
	// What the place asked about is: a country or a state.
	const one = $derived(question ? sheetFor(sheetOf(question.target)).one : 'country');
	const label = $derived(playing === 'capital' ? city : nameOf);

	function begin(skill: Skill, ids: readonly string[]) {
		clearTimeout(timer);
		const size = Math.min(MOST, ids.length);
		playing = skill;
		if (skill === 'place') round.begin(ids, 'mix', size, everywhere());
		else if (skill === 'capital') {
			if (!capitals.all || !landCapitalsHere) return;
			const all = wanted.reduce((all, id) => ({ ...all, ...landCapitals(id).all }), capitals.all);
			round.start(
				buildCapitalRound({
					pool: ids,
					mode: 'capital',
					length: size,
					rng: Math.random,
					all: everywhere(),
					has: (id) => id in all,
					neighbours: neighboursOf,
					group: groupOf
				}),
				{ record: (q) => q.target, skill: 'capital' }
			);
		} else {
			round.start(
				buildFlagRound({
					pool: ids,
					mode: 'flag',
					length: size,
					rng: Math.random,
					all: countries,
					neighbours: neighboursOf,
					group: groupOf
				}),
				{ record: (q) => q.target, skill: 'flag' }
			);
		}
		scrollTo(0, 0);
	}

	function pick(id: string) {
		if (!question) return;
		const outcome = round.answer(id);
		if (!outcome) return;
		const name = nameInSentence(question.target);
		const capital = capitalOf(question.target);
		const say = m.round.review.feedback;
		if (outcome.correct) {
			round.note = {
				tone: 'good',
				text:
					question.kind === 'capital'
						? say.capital(city(question.target), name)
						: question.kind === 'flag'
							? say.flag(name)
							: capital
								? say.placeWithCapital(name, capital)
								: say.place(name)
			};
			timer = setTimeout(next, ADVANCE_MS);
		} else if (question.kind !== 'find') {
			round.note = { tone: 'bad', text: say.notThat(label(id)) };
		} else {
			round.note = {
				tone: 'bad',
				text: outcome.neighbour
					? say.close(nameInSentence(id), name, outcome.reveal)
					: say.notCorrect(nameInSentence(id), outcome.reveal)
			};
		}
	}

	function next() {
		clearTimeout(timer);
		round.next();
	}

	$effect(() => {
		if (!question) {
			const shown = round.finished ? round.missed : (due[0]?.ids ?? []);
			setMap({
				view: 'world',
				colour: 'plain',
				outline: shown,
				labels: shown.length <= 6 ? shown : []
			});
			return;
		}
		const { answered: done, wrong } = round.state;
		if (question.kind === 'find') {
			const last = done ? null : (wrong[wrong.length - 1] ?? null);
			// Found on its own continent: the whole world would make specks of too many places.
			setMap({
				sheet: sheetOf(question.target),
				view: groupOf(question.target),
				colour: 'plain',
				names: false,
				clickable: !done,
				onpick: pick,
				correct: done ? question.target : null,
				wrong: last,
				pulse: !done && wrong.length >= REVEAL_AFTER ? question.target : null,
				labels: done ? [question.target] : last ? [last] : []
			});
		} else if (question.kind === 'flag' && !done) {
			// Naming the country from its flag: the map gives nothing away until then.
			setMap({ view: 'world', colour: 'plain', names: false });
		} else {
			setMap({
				...pointOut('world', [], question.target),
				selected: done ? null : question.target,
				correct: done ? question.target : null,
				labels: done ? [question.target] : []
			});
		}
	});
</script>

<svelte:head><title>{m.shell.title(m.round.review.title)}</title></svelte:head>

{#if round.finished}
	<RoundResults
		kicker={m.round.review.doneKicker}
		summary={round.summary}
		seconds={round.seconds}
		onagain={() => (due[0] ? begin(due[0].id, due[0].ids) : round.clear())}
		{label}
	>
		<a class="btn" href={resolve('/play')}>{m.round.review.backToPlay}</a>
	</RoundResults>
{:else if question}
	<RoundPlay {round} onnext={next}>
		<div class="stack-s">
			<div class="top">
				<p class="kicker">
					{m.round.review.progress(round.state.index + 1, round.questions.length)}
				</p>
				<button class="btn small" onclick={() => round.clear()}>{m.round.review.quit}</button>
			</div>
			{#if question.kind === 'find'}
				<h1>{m.round.review.find(nameInSentence(question.target))}</h1>
				<p class="muted">{m.round.review.findHow(one)}</p>
			{:else if question.kind === 'capital'}
				<h1>{m.round.review.capitalOf(nameInSentence(question.target))}</h1>
			{:else if question.kind === 'flag'}
				<h1>{m.round.review.whoseFlag}</h1>
				<div class="shown">
					<Flag id={question.target} width={240} alt={m.round.review.flagAlt} />
				</div>
			{:else}
				<!-- The map shows which one: a screen reader is told where it is, not its name. -->
				<h1 aria-describedby="highlighted">{m.round.review.whichHighlighted(one)}</h1>
				<p class="visually-hidden" id="highlighted">{highlightedPlace(question.target)}</p>
			{/if}
		</div>

		{#if question.kind !== 'find'}
			<Choices {round} onpick={pick} {label} />
		{/if}
	</RoundPlay>
{:else}
	<div class="stack">
		<div class="stack-s">
			<p class="kicker">{m.round.review.title}</p>
			<h1>
				{#if !progress.ready}
					{m.round.review.loading}
				{:else if total}
					{m.round.review.dueToday(due.map((s) => ({ skill: s.id, n: s.ids.length })))}
				{:else}
					{m.round.review.nothingDue}
				{/if}
			</h1>
			<p class="muted">{m.round.review.how(GAPS.slice(1))}</p>
		</div>

		{#each due as s (s.id)}
			<button class="btn primary" disabled={!READY[s.id]()} onclick={() => begin(s.id, s.ids)}>
				{m.round.review.start(s.id, Math.min(MOST, s.ids.length), s.ids.length)}
			</button>
		{:else}
			{#if progress.ready}
				<a class="btn primary" href={resolve('/play')}>{m.round.review.playGame}</a>
			{/if}
		{/each}

		{#if ahead.tomorrow || ahead.week || ahead.later}
			<div class="stack-s">
				<h2 class="kicker">{m.round.review.later}</h2>
				<ul class="stack-s">
					{#if ahead.tomorrow}<li>{m.round.review.tomorrow(ahead.tomorrow)}</li>{/if}
					{#if ahead.week}<li>{m.round.review.thisWeek(ahead.week)}</li>{/if}
					{#if ahead.later}<li>{m.round.review.afterThisWeek(ahead.later)}</li>{/if}
				</ul>
			</div>
		{/if}
	</div>
{/if}

<style>
	.shown {
		max-width: 240px;
	}
</style>
