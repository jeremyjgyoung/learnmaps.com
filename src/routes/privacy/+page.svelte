<!--
	What the site collects, what it is used for, and how to delete it. Linked from the
	sign-in page and the footer, and the page Google's sign-in screen points at.

	Short on purpose, and written as Chromatic School's privacy page is. Three rules:
	  - It says what is true now and promises nothing about later. No "we never", no
	    count of cookies, no list of the only things the data is used for.
	  - It names no company the site runs on, and no kind of company either: they are
	    "service providers". Google is named because the visitor signs in with it.
	  - It gives an address to write to and does not list what to ask for.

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
	import { resolve } from '$app/paths';
	import { CONTACT_EMAIL } from '#lib/site.ts';
	import { setMap } from '#lib/state/map.svelte.ts';

	const UPDATED = '28 December 2026';

	$effect(() => {
		setMap({ view: 'world', colour: 'plain' });
	});
</script>

<svelte:head><title>Privacy — Learn Maps</title></svelte:head>

<div class="stack">
	<div class="stack-s">
		<p class="kicker">Privacy</p>
		<h1>Privacy</h1>
		<p class="muted">
			What Learn Maps collects, what it is used for, and how to delete it. Last updated {UPDATED}.
		</p>
	</div>

	<section class="stack-s">
		<h2>What we collect</h2>
		<ul class="list">
			<li>
				Without an account, your progress and settings are saved in your browser, on your device.
			</li>
			<li>
				When you sign in with Google, we receive your name, your email address and your profile
				picture.
			</li>
			<li>
				With an account, we also store your learning progress and your scores in daily and ranked
				rounds, so they follow you from one device to the next.
			</li>
			<li>If you join the leaderboard, we store the name and picture you choose for it.</li>
			<li>
				We record basic technical and usage data, such as IP address, browser and the pages viewed.
			</li>
		</ul>
	</section>

	<section class="stack-s">
		<h2>How we use it</h2>
		<p>
			We use it to run your account, to keep your progress in step across your devices, to draw the
			leaderboard, and to improve the site. We do not sell your personal information. Service
			providers that help us run the site handle it on our behalf.
		</p>
		<p>
			You are on the leaderboard only if you choose to be. Other people then see the name and
			picture you chose, and your scores.
		</p>
		<p>
			A challenge link you share carries the score in the link itself, with the name and character
			you were using. Anyone with the link can read them.
		</p>
		<p>
			The site uses cookies and your browser's storage, for example to keep you signed in and to
			save your progress.
		</p>
	</section>

	<section class="stack-s">
		<h2>Your choices</h2>
		<p>
			<a href={resolve('/account')}>Your profile</a> has a Delete account button. It removes your account,
			your scores and your synced progress from our database. You can also leave the leaderboard there.
			To remove what is saved in a browser, clear this site's data there.
		</p>
		<p>Contact: <a href="mailto:{CONTACT_EMAIL}">{CONTACT_EMAIL}</a></p>
		<p>We may update this page. The date at the top is the date of the latest version.</p>
	</section>
</div>

<style>
	.list {
		padding-left: 20px;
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
