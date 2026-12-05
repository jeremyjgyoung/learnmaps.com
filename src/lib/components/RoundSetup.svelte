<script lang="ts" module>
	const LENGTHS = ['10', '20', 'all'];
</script>

<script lang="ts">
	// The choices every round starts with: where, which places and how many. A page adds
	// its own choice (question type, how to answer) as content, shown before "how many".
	import type { Snippet } from 'svelte';
	import { CONTINENTS, quizPool, type Country } from '#lib/data/countries.ts';

	let {
		scope = $bindable(),
		territories = $bindable(),
		length = $bindable(),
		many,
		pool = quizPool,
		lengths = LENGTHS,
		where = true,
		kinds = true,
		children
	}: {
		scope: string;
		territories: boolean;
		length: string;
		/** Heading for the last choice, e.g. "How many questions". */
		many: string;
		/** The places a choice of "where" and "which places" gives, when not the whole quiz pool. */
		pool?: (scope: string, territories: boolean) => Country[];
		/** The round lengths on offer, when not 10, 20 or all. */
		lengths?: readonly string[];
		/** Whether to ask which part of the world. */
		where?: boolean;
		/** Whether to ask "countries only, or with territories". */
		kinds?: boolean;
		children?: Snippet;
	} = $props();

	// Named first as examples of a territory, when they are among the ones on offer.
	const KNOWN = ['greenland', 'hong-kong'];

	const size = (where: string) => pool(where, territories).length;
	const extra = $derived(pool(scope, true).filter((c) => c.kind === 'territory'));
	const examples = $derived(
		[...extra]
			.sort((a, b) => Number(KNOWN.includes(b.id)) - Number(KNOWN.includes(a.id)))
			.slice(0, 2)
			.map((c) => c.name)
			.join(' and ')
	);
</script>

{#if where}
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
{/if}

{#if kinds}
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
				<span class="muted">
					{#if extra.length > 2}
						{extra.length} more, such as {examples}
					{:else if extra.length}
						{extra.length} more: {examples}
					{:else}
						None to add here
					{/if}
				</span>
			</label>
		</div>
	</fieldset>
{/if}

{@render children?.()}

<fieldset>
	<legend class="kicker">{many}</legend>
	<div class="grid-3">
		{#each lengths as l (l)}
			<label class="option center">
				<input type="radio" bind:group={length} value={l} />
				<strong>{l === 'all' ? 'All' : l}</strong>
			</label>
		{/each}
	</div>
</fieldset>
