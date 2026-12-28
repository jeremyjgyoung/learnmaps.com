<script lang="ts">
	// What a shared link to a place opens: its tags for the preview, then on to the Atlas.
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { SITE } from '#lib/site.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const to = $derived(`${resolve('/')}?at=${data.id}`);
	const picture = $derived(`${SITE}/og/place/${data.id}.png`);
	const title = $derived(`${data.card.title} — Learn Maps`);

	// eslint-disable-next-line svelte/no-navigation-without-resolve -- resolved above
	onMount(() => goto(to, { replaceState: true }));
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="robots" content="noindex" />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="Learn Maps" />
	<meta property="og:title" content={data.card.title} />
	<meta property="og:description" content={data.card.line} />
	<meta property="og:url" content="{SITE}/s/place/{data.id}" />
	<meta property="og:image" content={picture} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={data.card.title} />
	<meta name="twitter:description" content={data.card.line} />
	<meta name="twitter:image" content={picture} />
</svelte:head>

<div class="stack-s">
	<p class="kicker">{data.card.kicker}</p>
	<h1>{data.card.title}</h1>
	<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- resolved above -->
	<a class="btn primary" href={to}>Open it on the map</a>
</div>
