<script lang="ts">
	// What a shared link to a place opens: its tags for the preview, then on to the Atlas.
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { COUNTRY, continentName } from '#lib/data/countries.ts';
	import { m } from '#lib/i18n/index.ts';
	import { resolve } from '#lib/i18n/paths.ts';
	import { SITE } from '#lib/site.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const to = $derived(`${resolve('/')}?at=${data.id}`);
	const picture = $derived(`${SITE}/og/place/${data.id}.png`);
	// The words of the card, in the language of the page. `data.card` has the same words
	// as they were when the page's data was loaded, which is before the language is in use.
	const card = $derived.by(() => {
		const country = COUNTRY[data.id];
		if (!country) return data.card;
		const continent = continentName(country.continent);
		return {
			kicker:
				country.kind === 'country'
					? m.account.shared.countryIn(continent)
					: m.account.shared.territoryIn(continent),
			title: country.name,
			line: m.account.shared.placeLine(country.capital)
		};
	});
	const title = $derived(m.shell.title(card.title));

	// eslint-disable-next-line svelte/no-navigation-without-resolve -- resolved above
	onMount(() => goto(to, { replaceState: true }));
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="robots" content="noindex" />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="Learn Maps" />
	<meta property="og:title" content={card.title} />
	<meta property="og:description" content={card.line} />
	<meta property="og:url" content="{SITE}/s/place/{data.id}" />
	<meta property="og:image" content={picture} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={card.title} />
	<meta name="twitter:description" content={card.line} />
	<meta name="twitter:image" content={picture} />
</svelte:head>

<div class="stack-s">
	<p class="kicker">{card.kicker}</p>
	<h1>{card.title}</h1>
	<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- resolved above -->
	<a class="btn primary" href={to}>{m.account.shared.openOnMap}</a>
</div>
