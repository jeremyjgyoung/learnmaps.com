<script lang="ts">
	// One quiet way to share a page or a score: its address is copied, ready to paste
	// anywhere. It never appears during a round.
	import { copyOrShare } from '#lib/copy.ts';
	import { lang, m } from '#lib/i18n/index.ts';
	import { inLocale } from '#lib/i18n/locales.ts';

	let {
		path,
		title = 'Learn Maps',
		text = '',
		label = m.round.share.button,
		icon = false,
		primary = false,
		quiet = false
	}: {
		/**
		 * What to share: a path on this site, with its query and with no language. The link
		 * is to the page in the language of the reader who shares it.
		 */
		path: string;
		title?: string;
		/** A line to go with the link where it cannot be copied: "I got 4 of 5 at Flags." */
		text?: string;
		/** What the button says, or is called when it is only an icon. */
		label?: string;
		/** A small square button with no words, for the corner of a card. */
		icon?: boolean;
		primary?: boolean;
		/** Words only, set like a link, for a line of small print. */
		quiet?: boolean;
	} = $props();

	let said = $state('');
	let timer: ReturnType<typeof setTimeout> | undefined;

	function say(words: string) {
		said = words;
		clearTimeout(timer);
		timer = setTimeout(() => (said = ''), 4000);
	}

	async function share() {
		const url = new URL(inLocale(path, lang().code), location.origin).href;
		const sent = await copyOrShare(url, { title, text: text || undefined, url });
		if (sent === 'copied') say(m.round.share.copied);
		else if (sent === 'failed') say(m.round.share.notCopied);
	}
</script>

{#if quiet}
	<button class="quiet" onclick={share}>{label}</button>
	<span class="said" role="status">{said}</span>
{:else}
	<span class="share" class:icon>
		<button
			class="btn"
			class:small={icon}
			class:primary
			aria-label={icon ? label : undefined}
			title={icon ? label : undefined}
			onclick={share}
		>
			<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
				<path
					d="M10 13V3m0 0L6.5 6.5M10 3l3.5 3.5M4 10.5V15a1.5 1.5 0 0 0 1.5 1.5h9A1.5 1.5 0 0 0 16 15v-4.5"
					fill="none"
					stroke="currentColor"
					stroke-width="1.8"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>
			</svg>
			{#if !icon}{label}{/if}
		</button>
		<span class="said fine muted" role="status">{said}</span>
	</span>
{/if}

<style>
	/* A button that reads as one of the links beside it. */
	.quiet {
		padding: 0;
		border: 0;
		background: none;
		color: inherit;
		font: inherit;
		font-weight: 700;
		text-decoration: underline;
		text-underline-offset: 2px;
		cursor: pointer;
	}

	.quiet + .said:not(:empty) {
		margin-inline-start: 6px;
	}

	.share {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.share .btn {
		width: 100%;
	}

	.said:empty {
		display: none;
	}

	.said {
		text-align: center;
	}

	.icon {
		position: relative;
		flex: none;
	}

	.icon .btn {
		width: 44px;
		padding: 0;
	}

	/* Beside a heading there is no room under the button: the word floats below it. */
	.icon .said {
		position: absolute;
		top: 100%;
		inset-inline-end: 0;
		z-index: 3;
		margin-top: 4px;
		padding: 4px 8px;
		border: var(--bw) solid var(--line);
		border-radius: var(--r1);
		background: var(--card);
		white-space: nowrap;
	}
</style>
