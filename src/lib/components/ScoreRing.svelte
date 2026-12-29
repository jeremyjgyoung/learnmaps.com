<script lang="ts">
	import { m } from '#lib/i18n/index.ts';

	let {
		value,
		total,
		caption,
		label
	}: {
		value: number;
		total: number;
		/** What the score counts, when not answers correct on the first try: a word or two. */
		caption?: string;
		/** The whole score as a screen reader says it, when a page has a caption of its own. */
		label?: string;
	} = $props();

	const heard = $derived(
		label ??
			(caption === undefined
				? m.round.score.firstTry(value, total)
				: m.round.score.ringLabel(value, total, caption))
	);

	const RADIUS = 52;
	const circumference = 2 * Math.PI * RADIUS;
	const share = $derived(total ? value / total : 0);
</script>

<svg viewBox="0 0 140 140" role="img" aria-label={heard}>
	<circle class="track" cx="70" cy="70" r={RADIUS} />
	<circle
		class="value"
		class:good={share >= 0.8}
		cx="70"
		cy="70"
		r={RADIUS}
		stroke-dasharray="{circumference * share} {circumference}"
		transform="rotate(-90 70 70)"
	/>
	<text class="score" x="70" y="68">{m.round.score.ring(value, total)}</text>
	<text class="caption" x="70" y="88">{caption ?? m.round.score.ringCaption}</text>
</svg>

<style>
	svg {
		width: 140px;
		height: 140px;
		align-self: center;
	}

	circle {
		fill: none;
		stroke-width: 12;
	}

	.track {
		stroke: var(--land);
	}

	.value {
		stroke: var(--primary);
		stroke-linecap: round;
	}

	.value.good {
		stroke: var(--good);
	}

	text {
		text-anchor: middle;
		fill: var(--ink);
	}

	.score {
		font-weight: 900;
		font-size: 30px;
	}

	.caption {
		font-family: var(--mono);
		font-size: 11px;
		text-transform: uppercase;
		fill: var(--ink-2);
	}
</style>
