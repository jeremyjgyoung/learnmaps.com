<script lang="ts">
	// What the Atlas map shows, as a button on the map itself: the countries, the rivers
	// and mountains, or any figure. Every choice is a link, so one press changes the map
	// from wherever in the Atlas you are, and there is no list of figures to go back to.
	import { afterNavigate } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { GROUPS, LAYER, layersIn } from '#lib/data/layers.ts';

	let open = $state(false);
	// Set by an effect, so it is read in the browser only: a page built ahead of time has
	// no query to read, and reading one there stops the build.
	// eslint-disable-next-line svelte/prefer-writable-derived
	let water = $state(false);
	let root = $state<HTMLElement>();

	$effect(() => {
		water = page.route.id === '/' && page.url.searchParams.get('show') === 'water';
	});

	afterNavigate(() => (open = false));

	const figure = $derived(page.route.id === '/atlas/[figure]' ? page.params.figure : undefined);
	const countries = $derived(page.route.id === '/' && !water);
	const two = $derived(page.route.id === '/atlas/compare');
	const current = $derived(
		two
			? 'Two figures'
			: figure
				? (LAYER[figure]?.name ?? 'Countries')
				: water
					? 'Rivers and mountains'
					: 'Countries'
	);

	function onclick(e: MouseEvent) {
		if (open && !root?.contains(e.target as Node)) open = false;
	}

	function onkeydown(e: KeyboardEvent) {
		if (e.key === 'Escape') open = false;
	}
</script>

<svelte:window {onclick} {onkeydown} />

<div class="showing" bind:this={root}>
	<button
		class="btn small toggle"
		aria-expanded={open}
		aria-controls="showing-menu"
		onclick={() => (open = !open)}
	>
		<span class="kicker">Showing</span>
		<strong>{current}</strong>
		<svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" class:up={open}>
			<path d="M2 4l4 4 4-4" />
		</svg>
	</button>

	{#if open}
		<nav id="showing-menu" class="menu" aria-label="What the map shows">
			<div class="line">
				<span class="kicker">Places</span>
				<div class="row">
					<a
						class="btn small"
						href={resolve('/')}
						aria-current={countries ? 'true' : undefined}
						data-sveltekit-noscroll
					>
						Countries
					</a>
					<a
						class="btn small"
						href="{resolve('/')}?show=water"
						aria-current={water ? 'true' : undefined}
						data-sveltekit-noscroll
					>
						Rivers and mountains
					</a>
				</div>
			</div>
			{#each GROUPS as group (group.id)}
				<div class="line">
					<span class="kicker">{group.name}</span>
					<div class="row">
						{#each layersIn(group.id) as l (l.id)}
							<a
								class="btn small"
								href={resolve('/atlas/[figure]', { figure: l.id })}
								aria-current={l.id === figure ? 'true' : undefined}
								data-sveltekit-noscroll
							>
								{l.name}
							</a>
						{/each}
					</div>
				</div>
			{/each}
			<hr class="rule" />
			<div class="line">
				<span class="kicker">Tools</span>
				<div class="row">
					<a
						class="btn small"
						href={resolve('/atlas/compare')}
						aria-current={two ? 'true' : undefined}
					>
						Two figures ›
					</a>
					<a class="btn small" href={resolve('/atlas/true-size')}>True size ›</a>
					<a class="btn small" href={resolve('/atlas/projections')}>Projections ›</a>
				</div>
			</div>
		</nav>
	{/if}
</div>

<style>
	/* Laid over the top of the map. Only the button and the menu take clicks: the rest
	   of the strip lets them through to the map underneath. */
	.showing {
		position: absolute;
		z-index: 3;
		top: 12px;
		left: 12px;
		right: 12px;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 8px;
		pointer-events: none;
	}

	.toggle,
	.menu {
		pointer-events: auto;
	}

	.toggle {
		gap: 10px;
		border-color: var(--ink);
		background: var(--card);
	}

	.toggle strong {
		font-weight: 900;
	}

	svg {
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	svg.up {
		transform: rotate(180deg);
	}

	.menu {
		display: flex;
		flex-direction: column;
		gap: 12px;
		align-self: stretch;
		max-height: calc(100vh - 120px);
		overflow-y: auto;
		padding: 16px;
		border: var(--bw) solid var(--ink);
		border-radius: var(--r2);
		background: var(--card);
	}

	.line {
		display: flex;
		align-items: flex-start;
		gap: 8px;
	}

	.line .kicker {
		flex: 0 0 64px;
		padding-top: 14px;
	}

	.line .row {
		flex: 1;
		min-width: 0;
	}

	.menu a[aria-current] {
		background: var(--ink);
		border-color: var(--ink);
		color: var(--card);
	}

	/* On a phone the map column has a little room above the map. */
	@media (max-width: 900px) {
		.showing {
			top: 20px;
		}
	}
</style>
