<script lang="ts">
	// What the site keeps about a visitor, in plain words. Linked from the sign-in page
	// and the footer, and the page Google's consent screen points at.
	import { resolve } from '$app/paths';
	import { setMap } from '#lib/state/map.svelte.ts';

	$effect(() => {
		setMap({ view: 'world', colour: 'plain' });
	});
</script>

<svelte:head><title>Privacy — Learn Maps</title></svelte:head>

<div class="stack">
	<div class="stack-s">
		<p class="kicker">Privacy</p>
		<h1>What Learn Maps keeps</h1>
		<p class="muted">Short, because there is not much. Last changed 28 December 2026.</p>
	</div>

	<section class="stack-s">
		<h2>Without an account</h2>
		<p>
			Nothing about you is sent anywhere. What you have learned, your daily streak and each game's
			settings are saved in this browser only, and go when you clear its site data.
		</p>
		<p>
			The site counts page views without cookies and without telling one visitor from another
			(Vercel Web Analytics).
		</p>
	</section>

	<section class="stack-s">
		<h2>With an account</h2>
		<p>Signing in is optional, and is done with Google. When you sign in, the site keeps:</p>
		<ul class="list">
			<li>your name, email address and picture, as Google gives them;</li>
			<li>
				your progress: which places you have seen and answered, what is due for review, and how each
				daily challenge went;
			</li>
			<li>your scores in daily and ranked rounds;</li>
			<li>the name and picture you choose for the leaderboard, and whether you are on it.</li>
		</ul>
		<p>
			Your email address is never shown to anyone. Your Google password never reaches this site. One
			cookie keeps you signed in, for up to 90 days since your last visit.
		</p>
	</section>

	<section class="stack-s">
		<h2>The leaderboard</h2>
		<p>
			You are not on it unless you say yes. If you are, other people see the name and picture you
			chose and your scores, and nothing else. You can leave it at any time under
			<a href={resolve('/account')}>Your profile</a>.
		</p>
	</section>

	<section class="stack-s">
		<h2>Links you share</h2>
		<p>
			A challenge link carries the score in the link itself, with the name and character you were
			using. Anyone with the link can read those. Nothing is stored for it.
		</p>
	</section>

	<section class="stack-s">
		<h2>Deleting it</h2>
		<p>
			<a href={resolve('/account')}>Your profile</a> has a Delete account button. It removes your sign-in,
			your profile, every score and the saved copy of your progress, at once and for good.
		</p>
	</section>

	<section class="stack-s">
		<h2>Where it is kept</h2>
		<p>
			In a Postgres database run by Neon in the United States, reached only by this site's own
			server on Vercel. Nothing is sold or shared, and there are no adverts.
		</p>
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
