<script lang="ts">
	// The terms of using the site, in plain words. Linked from the sign-in page and the
	// footer, and the page Google's consent screen points at beside /privacy.
	import { resolve } from '$app/paths';
	import { setMap } from '#lib/state/map.svelte.ts';

	$effect(() => {
		setMap({ view: 'world', colour: 'plain' });
	});
</script>

<svelte:head><title>Terms — Learn Maps</title></svelte:head>

<div class="stack">
	<div class="stack-s">
		<p class="kicker">Terms</p>
		<h1>Using Learn Maps</h1>
		<p class="muted">Short and in plain words. Last changed 28 December 2026.</p>
	</div>

	<section class="stack-s">
		<h2>What it is</h2>
		<p>
			Learn Maps is a free site for learning the countries of the world, with lessons and games. You
			can use all of it without an account. By using it you agree to what is on this page.
		</p>
	</section>

	<section class="stack-s">
		<h2>Your account</h2>
		<p>
			An account is optional and is made by signing in with Google. It is for one person: you.
			<a href={resolve('/privacy')}>Privacy</a> says what is kept for it. You can delete it at any
			time under <a href={resolve('/account')}>Your profile</a>.
		</p>
	</section>

	<section class="stack-s">
		<h2>The leaderboard</h2>
		<p>
			Joining it is your choice. If you join, send only scores from rounds you played yourself, by
			hand.
		</p>
		<p>A name or a score can be hidden, and an account that spoils the board can be removed.</p>
	</section>

	<section class="stack-s">
		<h2>Fair use</h2>
		<p>
			Do not try to break the site, overload it, get at anyone else's account, or collect other
			people's names and scores in bulk.
		</p>
	</section>

	<section class="stack-s">
		<h2>The maps and the figures</h2>
		<p>
			They come from the sources listed under
			<a href={resolve('/sources')}>Sources and licences</a>, each under its own licence. The site
			is for learning. It can be out of date or wrong, so do not rely on it for travel, navigation
			or anything official. Borders and names are shown as those sources give them, and showing them
			takes no side in a dispute.
		</p>
	</section>

	<section class="stack-s">
		<h2>No promises</h2>
		<p>
			The site is offered as it is, free of charge and without a guarantee. It may change, be
			unavailable for a time, or close. Saved progress and scores could be lost, though care is
			taken that they are not.
		</p>
	</section>

	<section class="stack-s">
		<h2>Changes</h2>
		<p>
			If these terms change, the date at the top of this page changes with them. Carrying on using
			the site after a change means you accept it.
		</p>
	</section>
</div>

<style>
	a {
		color: var(--primary);
		font-weight: 700;
	}
</style>
