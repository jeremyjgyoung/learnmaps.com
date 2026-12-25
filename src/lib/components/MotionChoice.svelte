<script lang="ts">
	// How the map moves, chosen under the map itself: smoothly, very slowly for anyone
	// whom movement on a screen unsettles, or not at all.
	import { MOTIONS, motion, type MotionId } from '#lib/state/motion.svelte.ts';
</script>

<label class="kicker">
	Motion
	<select value={motion.level} onchange={(e) => motion.choose(e.currentTarget.value as MotionId)}>
		{#each MOTIONS as m (m.id)}
			<option value={m.id}>{m.name}</option>
		{/each}
	</select>
</label>

<style>
	label {
		display: flex;
		align-items: center;
		gap: 8px;
		margin-left: auto;
		padding-right: 4px;
		text-transform: none;
		letter-spacing: 0;
	}

	select {
		min-height: 36px;
		padding: 4px 8px;
		border: var(--bw) solid var(--line);
		border-radius: 8px;
		background: var(--card);
		color: var(--ink);
		font-weight: 600;
		cursor: pointer;
	}

	select:hover {
		border-color: var(--ink);
	}
</style>
