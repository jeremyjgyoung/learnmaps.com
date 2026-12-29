<!--
	The terms of using the site. Linked from the sign-in page and the footer, and the page
	Google's sign-in screen points at beside /privacy.

	Written as /privacy is: short, what is true now, an address to write to. It does not
	list what a leaderboard name may not be: a list of rules is a list of edges to test.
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

<svelte:head><title>Terms — Learn Maps</title></svelte:head>

<div class="stack">
	<div class="stack-s">
		<p class="kicker">Terms</p>
		<h1>Terms</h1>
		<p class="muted">What using Learn Maps comes with. Last updated {UPDATED}.</p>
	</div>

	<section class="stack-s">
		<h2>Using the site</h2>
		<p>
			Learn Maps is a free site for learning the countries of the world, with lessons and games. An
			account is optional. By using the site you agree to these terms.
		</p>
		<p>
			Do not try to break the site, overload it, get into anyone else's account, or collect other
			people's names and scores in bulk.
		</p>
	</section>

	<section class="stack-s">
		<h2>Accounts and the leaderboard</h2>
		<p>
			You sign in with Google, and the account is yours alone.
			<a href={resolve('/privacy')}>Privacy</a> says what we store, and how to delete it.
		</p>
		<p>
			Joining the leaderboard is your choice. Send only scores from rounds you played yourself. We
			may hide a name or a score, or remove an account.
		</p>
	</section>

	<section class="stack-s">
		<h2>The maps and the figures</h2>
		<p>
			They come from the sources listed under
			<a href={resolve('/sources')}>Sources and licences</a>, each under its own licence. The site
			is for learning. It can be out of date or wrong, so do not rely on it for travel, navigation
			or anything official. Borders and names are shown as those sources give them.
		</p>
	</section>

	<section class="stack-s">
		<h2>As it is</h2>
		<p>
			The site is provided as it is, without a guarantee. It may change, be unavailable for a time,
			or close, and saved progress and scores could be lost.
		</p>
		<p>Contact: <a href="mailto:{CONTACT_EMAIL}">{CONTACT_EMAIL}</a></p>
		<p>We may update this page. The date at the top is the date of the latest version.</p>
	</section>
</div>

<style>
	a {
		color: var(--primary);
		font-weight: 700;
	}
</style>
