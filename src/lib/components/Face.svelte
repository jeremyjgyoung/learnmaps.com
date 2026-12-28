<script lang="ts">
	// How a player looks: their own photo if they chose to show it, or their character.
	import Character from '#lib/components/Character.svelte';
	import type { Picture } from '#lib/account.ts';

	let {
		picture,
		character,
		image,
		size = 32
	}: { picture: Picture; character: string; image: string | null; size?: number } = $props();

	// A photo that will not load (it was removed, or the browser is offline) gives way
	// to the character.
	let failed = $state(false);
</script>

{#if picture === 'photo' && image && !failed}
	<img
		src={image}
		width={size}
		height={size}
		alt=""
		referrerpolicy="no-referrer"
		loading="lazy"
		onerror={() => (failed = true)}
	/>
{:else}
	<Character id={character} {size} />
{/if}

<style>
	img {
		display: block;
		flex: none;
		border-radius: 22%;
		object-fit: cover;
	}
</style>
