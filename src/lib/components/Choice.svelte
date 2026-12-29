<script lang="ts" generics="T extends string | boolean">
	// One choice in a round's setup: a heading and a row of options, one of them picked.
	// The picked option's detail is written under the row, so the row itself stays short.
	import { m } from '#lib/i18n/index.ts';

	let {
		legend,
		value = $bindable(),
		options
	}: {
		legend: string;
		value: T;
		options: readonly { id: T; name: string; detail?: string; disabled?: boolean }[];
	} = $props();

	const detail = $derived(options.find((o) => o.id === value)?.detail);
</script>

<fieldset>
	<legend class="kicker">{legend}</legend>
	<div class="row">
		{#each options as o (o.id)}
			<!-- The whole chip is the radio button; the native control stays for the keyboard
			     and screen readers but is drawn as the chip's border and fill instead. -->
			<label class="pick">
				<input type="radio" bind:group={value} value={o.id} disabled={o.disabled} />
				{o.name}
				{#if o.detail}<span class="visually-hidden">{m.round.setup.detail(o.detail)}</span>{/if}
			</label>
		{/each}
	</div>
	{#if detail}<p class="muted fine" aria-hidden="true">{detail}</p>{/if}
</fieldset>

<style>
	.pick {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-width: 56px;
		min-height: 44px;
		padding: 8px 14px;
		border: var(--bw) solid var(--line);
		border-radius: var(--r1);
		background: var(--paper);
		font-size: 14px;
		font-weight: 700;
		cursor: pointer;
	}

	.pick:hover {
		border-color: var(--ink);
	}

	.pick input {
		position: absolute;
		inset: 0;
		margin: 0;
		opacity: 0;
		cursor: pointer;
	}

	.pick:has(input:checked) {
		background: var(--primary);
		border-color: var(--primary);
		color: var(--on-primary);
	}

	.pick:has(input:focus-visible) {
		outline: 2.5px solid var(--primary);
		outline-offset: 2px;
	}

	.pick:has(input:disabled) {
		opacity: 0.5;
		cursor: not-allowed;
	}

	p {
		margin-top: 8px;
	}
</style>
