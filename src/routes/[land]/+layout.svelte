<script lang="ts">
	import type { Snippet } from 'svelte';
	import { page } from '$app/state';

	let { children }: { children: Snippet } = $props();
</script>

<!-- From one land to another the page is made anew: nothing of the last land is kept. -->
{#key page.params.land}
	{@render children()}
{/key}
