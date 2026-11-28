<script lang="ts">
	import { resolve } from '$app/paths';
	import { CONTINENTS, quizPool } from '#lib/data/countries.ts';
	import { setMap } from '#lib/state/map.svelte.ts';
	import type { QuizType } from '#lib/quiz.ts';

	const TYPES: { id: QuizType; name: string; detail: string }[] = [
		{ id: 'find', name: 'Find on the map', detail: '"Find Peru" — click the country' },
		{ id: 'name', name: 'Name the country', detail: 'One lights up — pick its name' },
		{ id: 'mix', name: 'Mix', detail: 'Both kinds, alternating' }
	];
	const LENGTHS = [
		{ id: '10', name: '10' },
		{ id: '20', name: '20' },
		{ id: 'all', name: 'All' }
	];

	let scope = $state('world');
	let territories = $state(false);
	let type = $state<QuizType>('find');
	let length = $state('10');

	const pool = $derived(quizPool(scope, territories));
	const size = (where: string) => quizPool(where, territories).length;
	const extra = $derived(quizPool(scope, true).length - quizPool(scope, false).length);
	const count = $derived(length === 'all' ? pool.length : Math.min(Number(length), pool.length));

	$effect(() => {
		setMap({ view: scope, scope: pool.map((c) => c.id), colour: 'plain', names: false });
	});
</script>

<svelte:head><title>Quiz — Learn Maps</title></svelte:head>

<div class="stack">
	<div class="stack-s">
		<p class="kicker">Quiz mode</p>
		<h1>Set up your quiz</h1>
	</div>

	<fieldset>
		<legend class="kicker">Where</legend>
		<div class="grid-2">
			<label class="option wide">
				<input type="radio" bind:group={scope} value="world" />
				<strong>Everywhere</strong>
				<span class="muted">{size('world')} places</span>
			</label>
			{#each CONTINENTS as c (c.id)}
				<label class="option">
					<input type="radio" bind:group={scope} value={c.id} />
					<strong>{c.name}</strong>
					<span class="muted">{size(c.id)} places</span>
				</label>
			{/each}
		</div>
	</fieldset>

	<fieldset>
		<legend class="kicker">Which places</legend>
		<div class="grid-2">
			<label class="option">
				<input type="radio" bind:group={territories} value={false} />
				<strong>Countries only</strong>
				<span class="muted">UN members and observers, Taiwan, Kosovo</span>
			</label>
			<label class="option">
				<input type="radio" bind:group={territories} value={true} />
				<strong>With territories</strong>
				<span class="muted">{extra} more, such as Greenland and Hong Kong</span>
			</label>
		</div>
	</fieldset>

	<fieldset>
		<legend class="kicker">Question type</legend>
		<div class="stack-s">
			{#each TYPES as t (t.id)}
				<label class="option">
					<input type="radio" bind:group={type} value={t.id} />
					<strong>{t.name}</strong>
					<span class="muted">{t.detail}</span>
				</label>
			{/each}
		</div>
	</fieldset>

	<fieldset>
		<legend class="kicker">How many questions</legend>
		<div class="lengths">
			{#each LENGTHS as l (l.id)}
				<label class="option center">
					<input type="radio" bind:group={length} value={l.id} />
					<strong>{l.name}</strong>
				</label>
			{/each}
		</div>
	</fieldset>

	<a
		class="btn primary"
		href={resolve(`/quiz/[scope]?type=${type}&n=${length}${territories ? '&t=1' : ''}`, { scope })}
	>
		Start — {count} questions
	</a>
</div>

<style>
	fieldset {
		border: 0;
		margin: 0;
		padding: 0;
		min-width: 0;
	}

	legend {
		padding: 0;
		margin-bottom: 10px;
	}

	.option {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 2px;
		min-height: 48px;
		justify-content: center;
		padding: 10px 14px;
		border: var(--bw) solid var(--line);
		border-radius: var(--r1);
		background: var(--paper);
		cursor: pointer;
	}

	.option.wide {
		grid-column: 1 / -1;
	}

	.option.center {
		align-items: center;
	}

	.option strong {
		font-weight: 900;
		line-height: 1.2;
	}

	.option .muted {
		font-size: 13px;
	}

	/* The whole card is the radio button; the native control stays for keyboard and
	   screen readers but is drawn as the card's border and fill instead. */
	.option input {
		position: absolute;
		inset: 0;
		margin: 0;
		opacity: 0;
		cursor: pointer;
	}

	.option:has(input:checked) {
		background: var(--primary);
		border-color: var(--primary);
		color: var(--on-primary);
	}

	.option:has(input:checked) .muted {
		color: var(--on-primary-2);
	}

	.option:has(input:focus-visible) {
		outline: 2.5px solid var(--primary);
		outline-offset: 2px;
	}

	.lengths {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 10px;
	}
</style>
