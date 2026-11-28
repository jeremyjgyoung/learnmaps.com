<script lang="ts">
	// The choices every round starts with: where, which places and how many. A page adds
	// its own choice (question type, how to answer) as content, shown before "how many".
	import type { Snippet } from 'svelte';
	import { CONTINENTS, quizPool } from '#lib/data/countries.ts';

	let {
		scope = $bindable(),
		territories = $bindable(),
		length = $bindable(),
		many,
		children
	}: {
		scope: string;
		territories: boolean;
		length: string;
		/** Heading for the last choice, e.g. "How many questions". */
		many: string;
		children?: Snippet;
	} = $props();

	const LENGTHS = ['10', '20', 'all'];

	const size = (where: string) => quizPool(where, territories).length;
	const extra = $derived(quizPool(scope, true).length - quizPool(scope, false).length);
</script>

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

{@render children?.()}

<fieldset>
	<legend class="kicker">{many}</legend>
	<div class="grid-3">
		{#each LENGTHS as l (l)}
			<label class="option center">
				<input type="radio" bind:group={length} value={l} />
				<strong>{l === 'all' ? 'All' : l}</strong>
			</label>
		{/each}
	</div>
</fieldset>
