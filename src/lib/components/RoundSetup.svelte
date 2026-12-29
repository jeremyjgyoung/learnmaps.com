<script lang="ts" module>
	const LENGTHS = ['10', '20', 'all'];
</script>

<script lang="ts">
	// The choices every round starts with: where, which places and how many. A page adds
	// its own choice (question type, how to answer) as content, shown before "how many".
	import type { Snippet } from 'svelte';
	import Choice from '#lib/components/Choice.svelte';
	import { m } from '#lib/i18n/index.ts';
	import { CONTINENTS, quizPool, type Country } from '#lib/data/countries.ts';

	let {
		scope = $bindable(),
		territories = $bindable(),
		length = $bindable('all'),
		many = '',
		pool = quizPool,
		lengths = LENGTHS,
		where = true,
		kinds = true,
		count = true,
		children
	}: {
		scope: string;
		territories: boolean;
		length?: string;
		/** Heading for the last choice, e.g. "How many questions". */
		many?: string;
		/** The places a choice of "where" and "which places" gives, when not the whole quiz pool. */
		pool?: (scope: string, territories: boolean) => Country[];
		/** The round lengths on offer, when not 10, 20 or all. */
		lengths?: readonly string[];
		/** Whether to ask which part of the world. */
		where?: boolean;
		/** Whether to ask "countries only, or with territories". */
		kinds?: boolean;
		/** Whether to ask how many: not for a game that always plays every place. */
		count?: boolean;
		children?: Snippet;
	} = $props();

	// Named first as examples of a territory, when they are among the ones on offer.
	const KNOWN = ['greenland', 'hong-kong'];

	const places = (where: string) => m.round.setup.places(pool(where, territories).length);
	const wheres = $derived([
		{ id: 'world', name: m.round.setup.everywhere, detail: places('world') },
		...CONTINENTS.map((c) => ({ id: c.id, name: c.name, detail: places(c.id) }))
	]);
	const extra = $derived(pool(scope, true).filter((c) => c.kind === 'territory'));
	const examples = $derived(
		[...extra]
			.sort((a, b) => Number(KNOWN.includes(b.id)) - Number(KNOWN.includes(a.id)))
			.slice(0, 2)
			.map((c) => c.name)
	);
	const which = $derived([
		{
			id: false,
			name: m.round.setup.countriesOnly,
			detail: m.round.setup.countriesOnlyDetail
		},
		{
			id: true,
			name: m.round.setup.withTerritories,
			detail:
				extra.length > 2
					? m.round.setup.addsSuchAs(extra.length, examples)
					: extra.length
						? m.round.setup.adds(extra.length, examples)
						: m.round.setup.noTerritories
		}
	]);
</script>

{#if where}
	<Choice legend={m.round.setup.where} bind:value={scope} options={wheres} />
{/if}

{#if kinds}
	<Choice legend={m.round.setup.whichPlaces} bind:value={territories} options={which} />
{/if}

{@render children?.()}

{#if count}
	<Choice
		legend={many}
		bind:value={length}
		options={lengths.map((l) => ({
			id: l,
			name: l === 'all' ? m.round.setup.all : m.round.setup.length(Number(l))
		}))}
	/>
{/if}
