<script lang="ts">
	// A character has just been unlocked: a window of its own, shown once. Its card spins
	// in the middle of the screen, back and front, and stops face up among pixel stars.
	// With motion off the card is face up from the start and nothing moves.
	import { onMount } from 'svelte';
	import { resolve } from '#lib/i18n/paths.ts';
	import Character from '#lib/components/Character.svelte';
	import { CHARACTER } from '#lib/data/characters.ts';
	import { m } from '#lib/i18n/index.ts';
	import { account } from '#lib/state/account.svelte.ts';
	import { unlocks } from '#lib/state/unlocks.svelte.ts';
	import { whyOf } from '#lib/unlocks.ts';

	let {
		id,
		more = 0
	}: {
		id: string;
		/** How many more are waiting to be shown after this one. */
		more?: number;
	} = $props();

	// Pixel drawings, a square for each X.
	// prettier-ignore
	const SHAPES = {
		five: ['.....X.....', '.....X.....', '....XXX....', '....XXX....', 'XXXXXXXXXXX', '.XXXXXXXXX.', '..XXXXXXX..', '..XXXXXXX..', '.XXXX.XXXX.', '.XXX...XXX.', 'XX.......XX'],
		star: ['...X...', '...X...', '..XXX..', 'XXXXXXX', '..XXX..', '...X...', '...X...'],
		plus: ['..X..', '..X..', 'XXXXX', '..X..', '..X..'],
		dot: ['.X.', 'XXX', '.X.'],
		what: ['.XXX.', 'X...X', '....X', '...X.', '..X..', '.....', '..X..']
	} as const;
	type Shape = keyof typeof SHAPES;
	type Tone = 'gold' | 'white' | 'blue';
	type Star = { x: number; y: number; shape: Shape; px: number; tone: Tone; wait: number };

	const cellsOf = (shape: Shape) =>
		SHAPES[shape].flatMap((row, y) => [...row].flatMap((ch, x) => (ch === 'X' ? [{ x, y }] : [])));

	// The stars of the sky: where each is, in hundredths of the screen, and when it blinks.
	// prettier-ignore
	const SKY: readonly Star[] = [
		{ x: 8, y: 12, shape: 'five', px: 3, tone: 'gold', wait: 0 },
		{ x: 22, y: 30, shape: 'plus', px: 4, tone: 'white', wait: 0.4 },
		{ x: 14, y: 58, shape: 'star', px: 5, tone: 'blue', wait: 0.9 },
		{ x: 6, y: 82, shape: 'plus', px: 5, tone: 'gold', wait: 0.2 },
		{ x: 30, y: 8, shape: 'dot', px: 4, tone: 'white', wait: 1.1 },
		{ x: 27, y: 74, shape: 'five', px: 2, tone: 'white', wait: 0.6 },
		{ x: 44, y: 4, shape: 'plus', px: 4, tone: 'gold', wait: 0.8 },
		{ x: 58, y: 7, shape: 'star', px: 4, tone: 'white', wait: 0.3 },
		{ x: 72, y: 14, shape: 'five', px: 2, tone: 'gold', wait: 1.0 },
		{ x: 90, y: 9, shape: 'dot', px: 5, tone: 'blue', wait: 0.5 },
		{ x: 80, y: 34, shape: 'star', px: 5, tone: 'gold', wait: 0.7 },
		{ x: 93, y: 52, shape: 'plus', px: 4, tone: 'white', wait: 0.1 },
		{ x: 74, y: 62, shape: 'dot', px: 4, tone: 'white', wait: 1.2 },
		{ x: 86, y: 80, shape: 'five', px: 3, tone: 'gold', wait: 0.45 },
		{ x: 68, y: 92, shape: 'plus', px: 5, tone: 'gold', wait: 0.85 },
		{ x: 40, y: 94, shape: 'dot', px: 5, tone: 'blue', wait: 0.25 },
		{ x: 16, y: 95, shape: 'star', px: 4, tone: 'white', wait: 0.65 },
		{ x: 3, y: 40, shape: 'dot', px: 4, tone: 'gold', wait: 1.3 }
	];

	// The sparkles that fly out from the card as it stops: how far each goes, in pixels.
	const BURST = Array.from({ length: 14 }, (_, i) => {
		const angle = (i / 14) * 2 * Math.PI + 0.3;
		const reach = 130 + (i % 3) * 34;
		return {
			dx: Math.round(Math.cos(angle) * reach),
			dy: Math.round(Math.sin(angle) * reach * 1.15),
			shape: (['plus', 'dot', 'star'] as const)[i % 3],
			px: 3 + (i % 2),
			tone: (['gold', 'white', 'gold', 'blue'] as const)[i % 4],
			wait: (i % 4) * 0.05
		};
	});

	// The sparkles that stay beside the card, from its middle, in pixels.
	// prettier-ignore
	const NEAR: readonly Star[] = [
		{ x: -124, y: -108, shape: 'five', px: 3, tone: 'gold', wait: 0 },
		{ x: 118, y: -126, shape: 'star', px: 4, tone: 'white', wait: 0.5 },
		{ x: 132, y: 16, shape: 'plus', px: 4, tone: 'gold', wait: 0.9 },
		{ x: -134, y: 30, shape: 'star', px: 3, tone: 'blue', wait: 0.3 },
		{ x: 112, y: 116, shape: 'five', px: 2, tone: 'gold', wait: 0.7 },
		{ x: -112, y: 122, shape: 'plus', px: 4, tone: 'white', wait: 1.1 }
	];

	const character = $derived(CHARACTER[id]);
	const profile = $derived(account.profile);
	const wearing = $derived(profile?.picture === 'character' && profile.character === id);

	// Asked once: with more animals to come, the sign-in waits for the last one.
	const askSignIn = $derived(account.exist && !account.signedIn && more === 0);
	const toUse = $derived(m.account.animals.signInToUse);

	let dialog = $state<HTMLDialogElement>();
	let busy = $state(false);
	let said = $state('');

	onMount(() => dialog?.showModal());

	/** Put it on: it has to reach the account before the account lets it be worn. */
	async function wear() {
		if (!profile) return;
		busy = true;
		said = '';
		const { sync } = await import('#lib/state/sync.svelte.ts');
		await sync.now();
		const outcome = await account.saveProfile({
			name: profile.name,
			picture: 'character',
			character: id,
			onBoard: profile.onBoard
		});
		busy = false;
		if (outcome.ok) dialog?.close();
		else said = outcome.message;
	}
</script>

{#snippet pixel(shape: Shape, px: number)}
	{const rows = $derived(SHAPES[shape])}
	<svg
		width={rows[0].length * px}
		height={rows.length * px}
		viewBox="0 0 {rows[0].length} {rows.length}"
		shape-rendering="crispEdges"
	>
		{#each cellsOf(shape) as cell (`${cell.x},${cell.y}`)}
			<rect x={cell.x} y={cell.y} width="1" height="1" fill="currentColor" />
		{/each}
	</svg>
{/snippet}

<!-- Closing it in any way (the button, Escape) counts as having seen it. -->
<dialog bind:this={dialog} aria-labelledby="unlocked-title" onclose={() => unlocks.seen(id)}>
	<div class="sky" aria-hidden="true">
		{#each SKY as star, i (i)}
			<span
				class="star {star.tone}"
				style="left: {star.x}%; top: {star.y}%; animation-delay: calc({star.wait}s * var(--t))"
			>
				{@render pixel(star.shape, star.px)}
			</span>
		{/each}
	</div>

	<div class="box">
		<div class="stage" aria-hidden="true">
			{#each NEAR as star, i (i)}
				<span
					class="near {star.tone}"
					style="--x: {star.x}px; --y: {star.y}px; --wait: {star.wait}s"
				>
					{@render pixel(star.shape, star.px)}
				</span>
			{/each}
			{#each BURST as spark, i (i)}
				<span
					class="spark {spark.tone}"
					style="--dx: {spark.dx}px; --dy: {spark.dy}px; --wait: {spark.wait}s"
				>
					{@render pixel(spark.shape, spark.px)}
				</span>
			{/each}
			<div class="float">
				<div class="card">
					<div class="side front">
						<Character {id} size={144} />
						<strong>{character.name}</strong>
						<span class="kicker">{character.homeName}</span>
					</div>
					<div class="side back">
						<span class="gold">{@render pixel('what', 12)}</span>
					</div>
				</div>
			</div>
		</div>

		<div class="panel stack-s">
			<p class="kicker">
				{more > 0 ? m.account.animals.unlockedMore(more) : m.account.animals.unlocked}
			</p>
			<h1 id="unlocked-title">{character.name}</h1>
			<p><strong>{whyOf(character)}</strong></p>
			<p class="muted">{character.about}</p>

			<div class="stack-s buttons">
				{#if profile && account.signedIn && !wearing}
					<button class="btn primary" disabled={busy} onclick={wear}>
						{m.account.animals.use(character.name)}
					</button>
					<button class="btn" disabled={busy} onclick={() => dialog?.close()}>
						{more > 0 ? m.account.animals.next : m.account.animals.continue}
					</button>
				{:else if askSignIn}
					<p>
						{toUse.before}{toUse.link}{toUse.after}
					</p>
					<a class="btn primary big" href={resolve('/account')} onclick={() => dialog?.close()}>
						{m.account.common.signIn}
					</a>
					<button class="btn" onclick={() => dialog?.close()}>
						{m.account.animals.continue}
					</button>
				{:else}
					<button class="btn primary" onclick={() => dialog?.close()}>
						{more > 0 ? m.account.animals.next : m.account.animals.continue}
					</button>
				{/if}
				<p class="fine bad" role="alert">{said}</p>
				{#if !account.exist || account.signedIn}
					<p class="muted fine">
						<a href={resolve('/account')} onclick={() => dialog?.close()}>
							{m.account.animals.seeAll}
						</a>
					</p>
				{/if}
			</div>
		</div>
	</div>
</dialog>

<style>
	dialog {
		/* "Very slow" is for watching the map move: here it only doubles the time. */
		--t: min(var(--slow, 1), 2);
		/* How long the card spins. The sparkles and the words are timed from when it stops. */
		--spin: 4s;
		--gold: #f2c84b;
		--night: color-mix(in oklab, var(--shade-5) 55%, var(--ink));
		position: fixed;
		inset: 0;
		width: 100vw;
		max-width: none;
		height: 100dvh;
		max-height: none;
		margin: 0;
		padding: 24px 12px;
		border: 0;
		background: color-mix(in oklab, var(--night) 97%, transparent);
		color: var(--ink);
		overflow: hidden auto;
	}

	dialog[open] {
		display: grid;
		place-items: center;
	}

	dialog::backdrop {
		background: none;
	}

	.box {
		position: relative;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 36px;
		width: min(400px, 100%);
	}

	/* ---------- the stars ---------- */
	.sky {
		position: absolute;
		inset: 0;
		overflow: hidden;
		pointer-events: none;
	}

	.gold {
		color: var(--gold);
	}

	.white {
		color: var(--card);
	}

	.blue {
		color: var(--shade-2);
	}

	.star,
	.near,
	.spark {
		position: absolute;
		display: block;
		line-height: 0;
	}

	/* Blinks in steps, as a star does in an old game. */
	.star {
		animation: blink calc(1.8s * var(--t)) steps(3, jump-none) infinite alternate;
	}

	.near {
		left: calc(50% + var(--x));
		top: calc(50% + var(--y));
		translate: -50% -50%;
		animation:
			arrive calc(0.3s * var(--t)) calc((var(--spin) - 0.2s) * var(--t)) steps(3, jump-none) both,
			blink calc(1.4s * var(--t)) calc((var(--spin) + 0.1s + var(--wait)) * var(--t))
				steps(3, jump-none) infinite alternate;
	}

	.spark {
		left: 50%;
		top: 50%;
		opacity: 0;
		animation: fly calc(0.9s * var(--t)) calc((var(--spin) - 0.3s + var(--wait)) * var(--t))
			steps(9, jump-none) both;
	}

	/* Only how bright it is changes: scaled, a pixel would no longer be a square. */
	@keyframes blink {
		from {
			opacity: 1;
		}
		to {
			opacity: 0.12;
		}
	}

	@keyframes arrive {
		from {
			opacity: 0;
			scale: 0;
		}
	}

	@keyframes fly {
		from {
			opacity: 1;
			translate: -50% -50%;
		}
		70% {
			opacity: 1;
		}
		to {
			opacity: 0;
			translate: calc(-50% + var(--dx)) calc(-50% + var(--dy));
		}
	}

	/* ---------- the card ---------- */
	.stage {
		position: relative;
		display: grid;
		place-items: center;
		perspective: 900px;
	}

	/* Once the card has stopped it turns a little from side to side. */
	.float {
		transform-style: preserve-3d;
		animation: sway calc(6.8s * var(--t)) calc(var(--spin) * var(--t)) ease-in-out infinite;
	}

	.card {
		position: relative;
		width: 180px;
		height: 236px;
		transform-style: preserve-3d;
		/* Three and a half turns, slowing: it starts on its back and stops on its face. */
		animation:
			turn calc(var(--spin) * var(--t)) cubic-bezier(0.25, 0.6, 0.35, 1) both,
			grow calc(0.5s * var(--t)) cubic-bezier(0.3, 1.5, 0.6, 1) both;
	}

	.side {
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 2px;
		border: 3px solid var(--ink);
		border-radius: var(--r2);
		backface-visibility: hidden;
		-webkit-backface-visibility: hidden;
	}

	.front {
		background: var(--card);
		box-shadow: inset 0 0 0 3px var(--gold);
	}

	.front strong {
		margin-top: 10px;
		font-weight: 900;
		font-size: 17px;
		line-height: calc(1.1 * var(--leading));
		text-align: center;
	}

	.back {
		rotate: y 180deg;
		background: var(--primary);
		box-shadow:
			inset 0 0 0 3px var(--gold),
			inset 0 0 0 9px var(--primary),
			inset 0 0 0 11px var(--shade-3);
	}

	@keyframes turn {
		from {
			rotate: y -1260deg;
		}
		to {
			rotate: y 0deg;
		}
	}

	@keyframes grow {
		from {
			scale: 0.2;
			opacity: 0;
		}
	}

	/* It starts and ends face on, so that it goes on from the spin without a jump. */
	@keyframes sway {
		25% {
			rotate: y -12deg;
			translate: 0 -3px;
		}
		75% {
			rotate: y 12deg;
			translate: 0 3px;
		}
	}

	/* ---------- the words ---------- */
	.panel {
		width: 100%;
		padding: clamp(18px, 4vw, 24px);
		border: var(--bw) solid var(--line);
		border-radius: var(--r3);
		background: var(--card);
		text-align: center;
		/* The words come once the card has shown what it is. */
		animation: rise calc(0.45s * var(--t)) calc((var(--spin) - 0.4s) * var(--t)) both;
	}

	.buttons {
		margin-top: 8px;
	}

	.big {
		min-height: 64px;
		font-size: 21px;
	}

	.bad {
		color: var(--bad);
		font-weight: 700;
	}

	.bad:empty {
		display: none;
	}

	@keyframes rise {
		from {
			opacity: 0;
			translate: 0 14px;
		}
	}

	/* No motion: nothing waits, and nothing flies out. */
	:global(:root[data-motion='off']) :is(.near, .panel, .float, .star) {
		animation-delay: 0s !important;
	}

	:global(:root[data-motion='off']) .spark {
		display: none;
	}
</style>
