<script lang="ts">
	// The jigsaw board: the places of a continent drawn as one blank shape, the pieces
	// already placed, and one loose piece to drag home. It takes the map's place while
	// the Jigsaw game is played (a page hands it to the map as its `stage`).
	import { onMount } from 'svelte';
	import { isHome, tolerance, type Level } from '#lib/games/jigsaw.ts';
	import { compass, directionOnMap, nameOf, type Box } from '#lib/geo.ts';
	import { m } from '#lib/i18n/index.ts';
	import { sheetFor, type SheetId } from '#lib/sheets.ts';

	let {
		sheet = 'world',
		view,
		ids,
		placed,
		piece,
		level,
		hint,
		home,
		ondrop
	}: {
		/** The sheet the board is cut from. */
		sheet?: SheetId;
		/** The whole sheet, a continent or a region: the board. */
		view: string;
		/** Every place drawn as part of the board. */
		ids: readonly string[];
		/** Pieces already in place. */
		placed: readonly string[];
		/** The loose piece, if there is one. */
		piece: string | null;
		level: Level;
		/** Outline the place the loose piece goes. */
		hint: boolean;
		/** The piece has been placed (by the learner or for them): draw it at home. */
		home: boolean;
		/**
		 * The piece was let go: whether it was close enough to its place to count, and the
		 * compass point its place lies at from where it was let go ("north-east").
		 */
		ondrop: (hit: boolean, towards: string) => void;
	} = $props();

	let shapes = $state.raw<Record<string, string> | null>(null);
	let failed = $state(false);
	let svg = $state<SVGSVGElement>();
	let width = $state(0);
	let height = $state(0);
	// How far the loose piece is from its true place, in map units.
	let offset = $state({ x: 0, y: 0 });
	let dragging = $state(false);
	let grip: { x: number; y: number; from: { x: number; y: number } } | null = null;

	const POINTS = $derived(sheetFor(sheet).points);

	onMount(() => {
		// The same file the map draws from, so it is already here.
		void sheetFor(sheet)
			.shapes()
			.then((paths) => (shapes = paths))
			.catch(() => (failed = true));
	});

	// The board, with a margin for a piece to rest in.
	const box = $derived.by<Box>(() => {
		const on = sheetFor(sheet);
		const [x, y, w, h] = on.views[view] ?? [0, 0, on.width, on.height];
		return [x - w * 0.1, y - h * 0.1, w * 1.2, h * 1.2];
	});
	const drawn = $derived(shapes ? ids.filter((id) => id in shapes!) : []);
	// Map units per screen pixel, so that the handle below can be sized for a finger.
	const unit = $derived(Math.max(box[2] / (width || 1), box[3] / (height || 1)));
	// A small piece gets a ring round it to see it by and a wider area to take hold of.
	const HANDLE = 22;
	const small = $derived(piece ? Math.sqrt(POINTS[piece].a) < HANDLE * 1.6 * unit : false);

	// A new piece starts in the bottom left-hand corner of the board, clear of its place.
	$effect(() => {
		if (!piece) return;
		const at = POINTS[piece];
		const [x, y, w, h] = box;
		const side = Math.sqrt(at.a);
		offset = { x: x + side * 0.7 + w * 0.04 - at.x, y: y + h - side * 0.7 - h * 0.04 - at.y };
	});

	const shift = $derived(home ? 'translate(0px, 0px)' : `translate(${offset.x}px, ${offset.y}px)`);

	function toMap(e: PointerEvent): { x: number; y: number } {
		const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg!.getScreenCTM()!.inverse());
		return { x: p.x, y: p.y };
	}

	function drop() {
		if (!piece || home) return;
		const within = tolerance(POINTS[piece].a, box[2], level);
		// `offset` is how far the piece is from its place, so its place is at none.
		const towards = compass(directionOnMap(offset, { x: 0, y: 0 })).name;
		ondrop(isHome(offset.x, offset.y, within), towards);
	}

	function onpointerdown(e: PointerEvent) {
		if (home || e.button !== 0) return;
		(e.currentTarget as Element).setPointerCapture(e.pointerId);
		grip = { ...toMap(e), from: { ...offset } };
		dragging = true;
	}

	function onpointermove(e: PointerEvent) {
		if (!grip) return;
		const now = toMap(e);
		offset = { x: grip.from.x + now.x - grip.x, y: grip.from.y + now.y - grip.y };
	}

	function onpointerup() {
		if (!grip) return;
		grip = null;
		dragging = false;
		drop();
	}

	// Arrow keys nudge the piece (further with Shift) and Enter drops it.
	function onkeydown(e: KeyboardEvent) {
		if (home) return;
		const step = box[2] * (e.shiftKey ? 0.08 : 0.02);
		const moves: Record<string, [number, number]> = {
			ArrowLeft: [-step, 0],
			ArrowRight: [step, 0],
			ArrowUp: [0, -step],
			ArrowDown: [0, step]
		};
		if (e.key in moves) {
			e.preventDefault();
			offset = { x: offset.x + moves[e.key][0], y: offset.y + moves[e.key][1] };
		} else if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			drop();
		}
	}
</script>

{#if shapes}
	<svg
		bind:this={svg}
		bind:clientWidth={width}
		bind:clientHeight={height}
		viewBox={box.join(' ')}
		role="group"
		aria-label={m.quiz.jigsaw.board}
	>
		<g class="board" class:lined={level === 'easy'}>
			{#each drawn as id (id)}
				<path d={shapes[id]} />
			{/each}
		</g>
		<g class="placed">
			{#each placed as id (id)}
				{#if id !== piece}<path d={shapes[id]} />{/if}
			{/each}
		</g>
		{#if piece && shapes[piece]}
			{#if hint && !home}<path class="hint" d={shapes[piece]} />{/if}
			<g
				class="piece"
				class:dragging
				class:home
				style:transform={shift}
				role="button"
				tabindex="0"
				aria-label={m.quiz.jigsaw.loosePiece(nameOf(piece))}
				{onpointerdown}
				{onpointermove}
				{onpointerup}
				onpointercancel={onpointerup}
				{onkeydown}
			>
				{#if small && !home}
					<circle class="handle" cx={POINTS[piece].x} cy={POINTS[piece].y} r={HANDLE * unit} />
				{/if}
				<path d={shapes[piece]} />
			</g>
		{/if}
	</svg>
{:else}
	<p class="kicker" role="status">
		{failed ? m.quiz.jigsaw.failed : m.quiz.jigsaw.loading}
	</p>
{/if}

<style>
	svg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}

	path {
		stroke-linejoin: round;
		vector-effect: non-scaling-stroke;
	}

	/* One colour inside and out, so the countries run together into a blank continent. */
	.board path {
		fill: var(--land);
		stroke: var(--land);
		stroke-width: 0.6px;
	}

	.board.lined path {
		stroke: var(--stroke);
	}

	.placed path {
		fill: var(--mid);
		stroke: var(--stroke);
		stroke-width: 0.6px;
	}

	.hint {
		fill: none;
		stroke: var(--primary);
		stroke-width: 2px;
		stroke-dasharray: 4 3;
	}

	.piece {
		cursor: grab;
		touch-action: none;
	}

	.piece path {
		fill: var(--select);
		stroke: var(--ink);
		stroke-width: 1.5px;
		filter: drop-shadow(0 1px 1.5px rgb(0 0 0 / 0.35));
	}

	/* Filled, though barely, so that the whole disc can be taken hold of. */
	.handle {
		fill: rgb(0 0 0 / 0.04);
		stroke: var(--ink);
		stroke-width: 1px;
		stroke-dasharray: 3 3;
		vector-effect: non-scaling-stroke;
	}

	/* Let go, a piece glides to where it comes to rest; held, it follows the pointer. */
	.piece:not(.dragging) {
		transition: transform 0.18s ease-out;
	}

	.piece.dragging {
		cursor: grabbing;
	}

	.piece.home {
		cursor: default;
	}

	.piece.home path {
		fill: var(--good);
		filter: none;
	}

	.piece:focus {
		outline: none;
	}

	.piece:focus-visible path {
		stroke: var(--primary);
		stroke-width: 3.5px;
	}

	p {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		margin: 0;
	}
</style>
