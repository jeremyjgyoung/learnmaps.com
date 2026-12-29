<!--
	What the site collects, what it is used for, and how to delete it. Linked from the
	sign-in page and the footer, and the page Google's sign-in screen points at.

	Short on purpose, and written as Chromatic School's privacy page is. Three rules:
	  - It says what is true now and promises nothing about later. No "we never", no
	    count of cookies, no list of the only things the data is used for.
	  - It names no company the site runs on, and no kind of company either: they are
	    "service providers". Google is named because the visitor signs in with it.
	  - It gives an address to write to and does not list what to ask for.

	The sentences are in the dictionary (lib/i18n/en/account.ts, `privacy` and `policy`).
	Every statement still describes code. When one of these changes, change the sentence
	and UPDATED in the same commit:
	  what Google hands over      lib/server/auth-core.ts (email, profile, openid)
	  what syncs                  the collections in lib/sync.ts
	  scores and the leaderboard  lib/server/scores.ts, lib/server/profile.ts
	  technical and usage data    lib/server/db/auth-schema.ts (session), lib/analytics.ts
	  share links                 lib/sharecode.ts
	  deletion                    routes/api/account, routes/account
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

<svelte:head><title>{m.shell.title(m.account.privacy.title)}</title></svelte:head>

<div class="stack">
	<div class="stack-s">
		<p class="kicker">{m.account.privacy.title}</p>
		<h1>{m.account.privacy.title}</h1>
		<p class="muted">{m.account.privacy.intro(updated)}</p>
	</div>

	<section class="stack-s">
		<h2>{m.account.privacy.collectTitle}</h2>
		<ul class="list">
			<li>{m.account.privacy.collect.browser}</li>
			<li>{m.account.privacy.collect.google}</li>
			<li>{m.account.privacy.collect.progress}</li>
			<li>{m.account.privacy.collect.board}</li>
			<li>{m.account.privacy.collect.technical}</li>
		</ul>
	</section>

	<section class="stack-s">
		<h2>{m.account.privacy.useTitle}</h2>
		<p>{m.account.privacy.use}</p>
		<p>{m.account.privacy.board}</p>
		<p>{m.account.privacy.challenge}</p>
		<p>{m.account.privacy.cookies}</p>
	</section>

	<section class="stack-s">
		<h2>{m.account.privacy.choicesTitle}</h2>
		<p>
			{m.account.privacy.choices.before}<a href={resolve('/account')}>
				{m.account.privacy.choices.link}
			</a>{m.account.privacy.choices.after}
		</p>
		<p>{m.account.policy.contact} <a href="mailto:{CONTACT_EMAIL}">{CONTACT_EMAIL}</a></p>
		<p>{m.account.policy.mayUpdate}</p>
	</section>
</div>

<style>
	.list {
		padding-inline-start: 20px;
		list-style: disc;
	}

	.list li + li {
		margin-top: 6px;
	}

	a {
		color: var(--primary);
		font-weight: 700;
	}
</style>
