<!--
	The terms of using the site. Linked from the sign-in page and the footer, and the page
	Google's sign-in screen points at beside /privacy.

	Written as /privacy is: short, what is true now, an address to write to. It does not
	list what a leaderboard name may not be: a list of rules is a list of edges to test.
	The sentences are in the dictionary (lib/i18n/en/account.ts, `terms` and `policy`).
-->
<script lang="ts">
	import { lang, m } from '#lib/i18n/index.ts';
	import { resolve } from '#lib/i18n/paths.ts';
	import { CONTACT_EMAIL } from '#lib/site.ts';
	import { setMap } from '#lib/state/map.svelte.ts';

	// The day this page last changed, and the same day as the language of the page writes it.
	const UPDATED = '2026-12-28';
	const updated = new Date(UPDATED).toLocaleDateString(lang().tag, {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		// The day is written without a time, so it is read as midnight in UTC.
		timeZone: 'UTC'
	});

	$effect(() => {
		setMap({ view: 'world', colour: 'plain' });
	});
</script>

<svelte:head><title>{m.shell.title(m.account.terms.title)}</title></svelte:head>

<div class="stack">
	<div class="stack-s">
		<p class="kicker">{m.account.terms.title}</p>
		<h1>{m.account.terms.title}</h1>
		<p class="muted">{m.account.terms.intro(updated)}</p>
	</div>

	<section class="stack-s">
		<h2>{m.account.terms.usingTitle}</h2>
		<p>{m.account.terms.about}</p>
		<p>{m.account.terms.doNot}</p>
	</section>

	<section class="stack-s">
		<h2>{m.account.terms.accountsTitle}</h2>
		<p>
			{m.account.terms.yours.before}<a href={resolve('/privacy')}>{m.account.terms.yours.link}</a>{m
				.account.terms.yours.after}
		</p>
		<p>{m.account.terms.board}</p>
	</section>

	<section class="stack-s">
		<h2>{m.account.terms.dataTitle}</h2>
		<p>
			{m.account.terms.data.before}<a href={resolve('/sources')}>{m.account.terms.data.link}</a>{m
				.account.terms.data.after}
		</p>
	</section>

	<section class="stack-s">
		<h2>{m.account.terms.asIsTitle}</h2>
		<p>{m.account.terms.asIs}</p>
		<p>{m.account.policy.contact} <a href="mailto:{CONTACT_EMAIL}">{CONTACT_EMAIL}</a></p>
		<p>{m.account.policy.mayUpdate}</p>
	</section>
</div>

<style>
	a {
		color: var(--primary);
		font-weight: 700;
	}
</style>
