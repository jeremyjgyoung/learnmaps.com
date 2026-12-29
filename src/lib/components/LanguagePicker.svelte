<script lang="ts">
	// The language of the site, in the header: the language in use, and a short menu of
	// the others, each under the name it calls itself. Every choice is a link to this same
	// page in that language, so a search engine finds every language from every page.
	import { page } from '$app/state';
	import { hasLanguage, lang, m } from '#lib/i18n/index.ts';
	import { hreflang, inLocale, LOCALES, split } from '#lib/i18n/locales.ts';

	let menu = $state<HTMLDetailsElement>();

	// The page as it is in every language: "/es/play" is "/play".
	const here = $derived(split(page.url.pathname).path);
	const now = lang();

	// A click anywhere else closes it, and so does Escape.
	function away(event: MouseEvent) {
		if (menu?.open && !menu.contains(event.target as Node | null)) menu.open = false;
	}

	function escape(event: KeyboardEvent) {
		if (event.key !== 'Escape' || !menu?.open) return;
		menu.open = false;
		menu.querySelector('summary')?.focus();
	}

	// The link has only the page: a page built ahead of time cannot read its own query.
	// The browser can, so a quiz keeps its settings when its language changes.
	function go(event: MouseEvent, href: string) {
		event.preventDefault();
		location.assign(href + location.search + location.hash);
	}
</script>

<svelte:document onclick={away} onkeydown={escape} />

<details class="menu" bind:this={menu}>
	<summary class="btn small" aria-label="{m.shell.language}: {now.name}">
		<svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18">
			<circle cx="9" cy="9" r="7.25" />
			<path
				d="M1.75 9h14.5M9 1.75c2.2 2 3.3 4.4 3.3 7.25S11.2 14.25 9 16.25M9 1.75C6.8 3.75 5.7 6.15 5.7 9s1.1 5.25 3.3 7.25"
			/>
		</svg>
		<span class="name" lang={hreflang(now)}>{now.name}</span>
	</summary>
	<nav class="sheet" aria-label={m.shell.language}>
		{#each LOCALES.filter((l) => hasLanguage(l.code)) as l (l.code)}
			{const href = $derived(inLocale(here, l.code))}
			<!-- The address is made by inLocale, which is what the site's own resolve calls. -->
			<!-- eslint-disable svelte/no-navigation-without-resolve -->
			<a
				{href}
				hreflang={hreflang(l)}
				lang={hreflang(l)}
				dir={l.dir}
				aria-current={l.code === now.code ? 'true' : undefined}
				onclick={(event) => go(event, href)}
			>
				{l.name}
			</a>
			<!-- eslint-enable svelte/no-navigation-without-resolve -->
		{/each}
	</nav>
</details>

<style>
	.menu {
		position: relative;
	}

	summary {
		list-style: none;
		gap: 8px;
		padding-inline: 10px 12px;
		cursor: pointer;
	}

	summary::-webkit-details-marker {
		display: none;
	}

	svg {
		flex: none;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.5;
	}

	.sheet {
		position: absolute;
		top: calc(100% + 6px);
		inset-inline-end: 0;
		z-index: 6;
		display: grid;
		grid-template-columns: repeat(2, minmax(150px, 1fr));
		gap: 2px;
		padding: 6px;
		border: var(--bw) solid var(--line);
		border-radius: var(--r2);
		background: var(--card);
		box-shadow: 0 8px 24px rgb(35 33 28 / 12%);
	}

	.sheet a {
		display: flex;
		align-items: center;
		min-height: 44px;
		padding: 0 12px;
		border-radius: var(--r1);
		font-weight: 700;
		text-decoration: none;
	}

	.sheet a:hover {
		background: var(--paper);
	}

	.sheet a[aria-current='true'] {
		background: var(--primary);
		color: var(--on-primary);
	}

	@media (max-width: 520px) {
		/* On a phone the button is the globe alone, and the menu is one column. */
		.name {
			display: none;
		}

		summary {
			padding-inline: 10px;
		}

		.sheet {
			grid-template-columns: minmax(180px, 1fr);
			max-height: 70vh;
			overflow-y: auto;
		}
	}
</style>
