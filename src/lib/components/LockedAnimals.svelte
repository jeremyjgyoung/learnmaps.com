<script lang="ts">
	// The characters still locked, each with what unlocks it. Each is a link to the page
	// where that can be done.
	import { resolve } from '#lib/i18n/paths.ts';
	import Character from '#lib/components/Character.svelte';
	import type { Character as Animal } from '#lib/data/characters.ts';
	import { m } from '#lib/i18n/index.ts';
	import { howTo, whereOf } from '#lib/unlocks.ts';

	let { locked }: { locked: readonly Animal[] } = $props();
</script>

<ul class="locks">
	{#each locked as c (c.id)}
		<li>
			<a class="lock" href={resolve(whereOf(c) as '/play')} title={c.about}>
				<Character id={c.id} size={32} locked label={m.account.animals.lockedLabel(c.name)} />
				<span>
					<strong>{c.name}</strong>
					<span class="muted">{howTo(c)}</span>
				</span>
			</a>
		</li>
	{/each}
</ul>

<style>
	.locks {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(156px, 1fr));
		gap: 8px;
	}

	.lock {
		display: flex;
		align-items: center;
		gap: 8px;
		height: 100%;
		padding: 7px 8px;
		border: var(--bw) dashed var(--line);
		border-radius: var(--r1);
		text-decoration: none;
	}

	.lock:hover {
		border-color: var(--ink);
	}

	.lock span {
		display: flex;
		flex-direction: column;
		min-width: 0;
		font-size: 12px;
		line-height: calc(1.25 * var(--leading));
	}

	.lock strong {
		font-size: 13px;
	}
</style>
