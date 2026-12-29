<script lang="ts">
	// The one map in the app. It lives in the root layout and is never rebuilt on
	// navigation: pages only change what it shows through `map` (state/map.svelte.ts).
	// It draws one sheet at a time (sheets.ts): the world, or a land such as the United States.
	import { untrack } from 'svelte';
	import { cubicInOut, cubicOut, sineInOut, sineOut } from 'svelte/easing';
	import { Tween } from 'svelte/motion';
	import MapLegend from '#lib/components/MapLegend.svelte';
	import MotionChoice from '#lib/components/MotionChoice.svelte';
	import Outline from '#lib/components/Outline.svelte';
	import { CONTINENTS } from '#lib/data/countries.ts';
	import { FEATURE, kindName } from '#lib/data/physical.ts';
	import { nameOf, type Box } from '#lib/geo.ts';
	import { glide, type View } from '#lib/glide.ts';
	import { m } from '#lib/i18n/index.ts';
	import {
		highlightedFeature,
		highlightedPlace,
		mapTask,
		namedFeature,
		unnamed,
		unnamedPulsing,
		whereOf
	} from '#lib/spoken.ts';
	import { map, type Feature } from '#lib/state/map.svelte.ts';
	import { motion } from '#lib/state/motion.svelte.ts';
	import { progress } from '#lib/state/progress.svelte.ts';
	import { sheetFor, type SheetId } from '#lib/sheets.ts';

	const ZOOM_STEP = 0.6;
	// Closest zoom, in map units across. Close enough to tell apart the two halves of
	// Saint Martin, the smallest neighbours on the map.
	const MIN_ZOOM_WIDTH = 6;
	// Sizes in screen pixels; multiplied by `unit` to get map units at the current zoom.
	const TINY_AREA = 120; // countries smaller than this get a snap-to click target
	const TINY_RADIUS = 12;
	const MARKER_AREA = 10; // countries this small are near-invisible, so they get a ring
	const CLOSE_UP_NEIGHBOURS = 4; // a close-up shows the country and this many nearest others
	const CLOSE_UP_MIN = 18; // smallest close-up, in map units from the centre to the edge
	const RING_GAP = 10; // rings closer together than this are drawn as one
	const OCEAN_RADIUS = 22; // how far out to sea a click, and the finger, still means the island
	const DRAG_THRESHOLD = 4;
	// How long the map takes over a move, in milliseconds: by how far it has to go (`per`:
	// from the world in to a continent is about one of these), but never so short as to
	// jolt nor so long as to drag. And how it gathers and loses speed. A smooth map lingers
	// at each end and is quick between; a very slow one never goes much faster than its
	// average speed, since it is speed that unsettles.
	const MOVES = {
		smooth: { per: 1350, min: 500, max: 2000, rest: cubicInOut, moving: cubicOut },
		slow: { per: 12000, min: 4000, max: 17600, rest: sineInOut, moving: sineOut }
	};

	// Each sheet's drawing, once it has been fetched.
	let drawings = $state.raw<Partial<Record<SheetId, Record<string, string>>>>({});
	let failed = $state<SheetId | null>(null);
	let svg = $state<SVGSVGElement>();
	let boxWidth = $state(0);
	let boxHeight = $state(0);
	let hover = $state<string | null>(null);
	// Whether a click where the pointer is now would pick a country: on one, or in the sea
	// close enough to a small one to snap to it.
	let near = $state(false);
	// The learner's own pan/zoom; null means "follow the page's view".
	let user = $state.raw<Box | null>(null);
	let seenView = map.view;
	let seenSheet = map.sheet;
	let instant = false;
	let drag: { x: number; y: number; box: Box; moved: boolean } | null = null;
	let justDragged = false;

	const sheet = $derived(sheetFor(map.sheet));
	const points = $derived(sheet.points);
	const whole = $derived<Box>([0, 0, sheet.width, sheet.height]);
	const shapes = $derived(drawings[map.sheet] ?? null);
	const taught = $derived(new Set(sheet.places));

	$effect(() => {
		// Loaded after first paint as its own cached chunk; the box below reserves the
		// space. A sheet is fetched the first time a page asks for it.
		const id = map.sheet;
		if (untrack(() => drawings[id])) return;
		void sheetFor(id)
			.shapes()
			.then((paths) => {
				drawings = { ...drawings, [id]: paths };
				if (failed === id) failed = null;
			})
			.catch(() => (failed = id));
	});

	function padded([x, y, w, h]: Box, by = 0.07): Box {
		return [x - w * by, y - h * by, w * (1 + 2 * by), h * (1 + 2 * by)];
	}

	// Map units per screen pixel when `view` fills the frame ("meet" scaling).
	function scaleOf(view: Box): number {
		return Math.max(view[2] / (boxWidth || 1), view[3] / (boxHeight || 1));
	}

	// A country's area on screen, in square pixels, at `scale` map units per pixel.
	function areaOf(id: string, scale: number): number {
		return points[id].a / (scale * scale);
	}

	// From a country's centre to a point on the map, in map units.
	function distance(id: string, x: number, y: number): number {
		return Math.hypot(points[id].x - x, points[id].y - y);
	}

	// The country an event landed on, if it landed on one.
	function idAt(e: Event): string | null {
		return (e.target as Element).closest('[data-id]')?.getAttribute('data-id') ?? null;
	}

	// Where the map goes for a country that is a speck in `home`: in close enough to tell
	// it from its nearest few neighbours. Null when the country is easy to see as it is.
	function closeUp(id: string | null, home: Box): Box | null {
		const at = id ? points[id] : undefined;
		if (!id || !at) return null;
		if (areaOf(id, scaleOf(home)) >= MARKER_AREA) return null;
		const distances = sheet.places
			.filter((other) => other !== id)
			.map((other) => distance(other, at.x, at.y))
			.sort((a, b) => a - b);
		const reach = Math.max(distances[CLOSE_UP_NEIGHBOURS - 1] * 1.3, CLOSE_UP_MIN);
		if (reach * 2 >= Math.min(home[2], home[3])) return null;
		return [at.x - reach, at.y - reach, reach * 2, reach * 2];
	}

	// What of the map a box shows once it is fitted into the frame, and back again.
	function viewOf(b: Box): View {
		return [b[0] + b[2] / 2, b[1] + b[3] / 2, scaleOf(b) * (boxWidth || 1)];
	}

	function boxOf([x, y, w]: View): Box {
		const h = (w * (boxHeight || 1)) / (boxWidth || 1);
		return [x - w / 2, y - h / 2, w, h];
	}

	// The map glides from one place to the next rather than sliding in a straight line:
	// see glide.ts. A longer way takes longer.
	const first = sheetFor(map.sheet);
	const box = new Tween<Box>([0, 0, first.width, first.height], {
		interpolate: (a, b) => {
			const path = glide(viewOf(a), viewOf(b));
			return (t) => boxOf(path.at(t));
		},
		duration: (a, b) => {
			const { per, min, max } = move();
			return Math.min(Math.max(glide(viewOf(a), viewOf(b)).length * per, min), max);
		}
	});

	function move() {
		return MOVES[motion.level === 'slow' ? 'slow' : 'smooth'];
	}

	$effect(() => {
		// Another sheet is another drawing altogether: the map does not glide from one to
		// the other, it is simply there.
		if (map.sheet !== seenSheet) {
			seenSheet = map.sheet;
			seenView = map.view;
			user = null;
			hover = null;
			near = false;
			instant = true;
		}
		// A new page view always wins over the learner's own pan/zoom.
		if (map.view !== seenView) {
			seenView = map.view;
			user = null;
		}
		const home = map.view === sheet.id ? whole : padded(sheet.views[map.view] ?? whole);
		const next = user ?? closeUp(map.focus, home) ?? home;
		if (instant || motion.scale === 0) {
			instant = false;
			return void box.set(next, { duration: 0 });
		}
		// From rest the map sets off gently. Sent somewhere new while still on its way, it
		// keeps moving and only slows to a stop, so a change of mind is not a jolt.
		const moving = untrack(() => box.current.some((n, i) => n !== box.target[i]));
		void box.set(next, { easing: moving ? move().moving : move().rest });
	});

	// Map units per screen pixel at the current zoom.
	const unit = $derived(scaleOf(box.current));
	const ids = $derived(shapes ? Object.keys(shapes) : []);
	const inPlay = $derived(map.scope ? new Set(map.scope) : null);
	// A page names places on its own sheet. One from another sheet, there for a moment as
	// a page gives way to the next, is not on this drawing and is left out.
	const here = (id: string | null): id is string => id !== null && id in points;
	const strong = $derived([
		...new Set([map.selected, map.correct, map.wrong, map.pulse].filter(here))
	]);
	const outlined = $derived(map.outline.filter(here));
	// Marked features are drawn over the plain ones, and a lit one over them all.
	const height = (f: Feature) => (f.tone === 'lit' ? 2 : f.tone ? 1 : 0);
	const stacked = (features: readonly Feature[]) =>
		features.toSorted((a, b) => height(a) - height(b));
	// A name written on a lit line would hide it, a short river altogether: it goes above
	// the line's northern end instead.
	const lifted = $derived(
		new Map(
			map.features
				.filter((f) => f.tone === 'lit' && f.kind === 'line' && f.d)
				.map((f) => {
					let top = { x: f.x, y: f.y };
					for (const [, x, y] of f.d!.matchAll(/(-?[\d.]+),(-?[\d.]+)/g)) {
						if (+y < top.y) top = { x: +x, y: +y };
					}
					return [f.id, top] as const;
				})
		)
	);
	const labels = $derived([...new Set([...map.labels, ...(hover ? [hover] : [])])].filter(here));
	const named = $derived(new Set(map.named));
	// With a data layer on, a speck is drawn as a dot in its shade so that it can be read:
	// every speck that can be clicked, and any other a game has shaded. Not on a resized
	// map, where size is the whole point and the dots would crowd it.
	const specks = $derived(
		map.shade && !map.resize
			? ids.filter(
					(id) => isSpeck(id) && (isLive(id) || (map.shade?.bare === true && tint(id) !== null))
				)
			: []
	);
	// Rings round the specks that can be clicked. Where specks crowd together (the
	// Caribbean has two dozen) one ring marks the spot instead of a pile of them.
	const tiny = $derived.by(() => {
		const kept: string[] = [];
		if (!map.clickable || map.shade || map.resize) return kept;
		const apart = (a: string, b: string) =>
			distance(a, points[b].x, points[b].y) >= RING_GAP * unit;
		for (const id of ids) {
			if (isLive(id) && isSpeck(id) && kept.every((other) => apart(id, other))) kept.push(id);
		}
		return kept;
	});

	// Too small on screen at the current zoom for its own outline or colour to show.
	function isSpeck(id: string): boolean {
		return areaOf(id, unit) < MARKER_AREA;
	}

	function isLive(id: string): boolean {
		return map.clickable && (!inPlay || inPlay.has(id));
	}

	// Whether the map may say what a country is called.
	function mayName(id: string): boolean {
		return named.has(id) || (map.names && isLive(id));
	}

	// A country's colour in the data layer, or null when it has no figure.
	function tint(id: string): string | null {
		const shade = map.shade?.shadeOf(id) ?? null;
		return shade === null ? null : `var(--shade-${shade + 1})`;
	}

	// The name on the map; with a data layer on, the figure too. A screen reader gets a
	// comma between the two, where the map has a dot.
	function label(id: string, heard = false): string {
		if (!map.shade) return nameOf(id);
		const text = map.shade.textOf(id) ?? (map.shade.bare ? null : m.quiz.map.noData);
		if (!text) return nameOf(id);
		return heard
			? m.quiz.map.nameAndFigureHeard(nameOf(id), text)
			: m.quiz.map.nameAndFigure(nameOf(id), text);
	}

	// Whether the keyboard and a screen reader can pick a place. Not while a click is taken
	// as a spot on the map: there a place is no button, since it would do nothing.
	const pickable = $derived(map.clickable && map.onpick !== null && map.onpoint === null);
	// What a screen reader calls the map: what it shows, and what there is to do on it.
	const task = $derived.by(() => {
		if (map.onfeature) return mapTask(sheet.title, 'feature', sheet.one);
		if (map.clickable && map.onpoint) return mapTask(sheet.title, 'point', sheet.one);
		return pickable ? mapTask(sheet.title, 'place', sheet.one) : sheet.title;
	});

	// Where the map may not say a name, a screen reader still has to tell one place from
	// the next: each is called by its region and its turn in it from west to east, which
	// says where it is and not what it is called. The same goes for rivers and seas.
	type Rank = { n: number; total: number };
	function westToEast(things: readonly { id: string; group: string; x: number }[]) {
		const groups: Record<string, { id: string; x: number }[]> = {};
		for (const thing of things) (groups[thing.group] ??= []).push(thing);
		const ranks: Record<string, Rank> = {};
		for (const group of Object.values(groups)) {
			group.sort((a, b) => a.x - b.x);
			group.forEach(({ id }, i) => (ranks[id] = { n: i + 1, total: group.length }));
		}
		return ranks;
	}
	const placeRanks = $derived(
		westToEast(
			ids.filter(isLive).flatMap((id) => {
				const where = whereOf(id);
				return where ? [{ id, group: where.group, x: points[id].x }] : [];
			})
		)
	);
	const featureRanks = $derived(
		westToEast(
			map.features.flatMap((f) => {
				const known = FEATURE[f.id];
				return known ? [{ id: f.id, group: `${known.region}/${known.kind}`, x: f.x }] : [];
			})
		)
	);

	// What a screen reader calls a place that can be picked: its name where the map may
	// say it, and otherwise where it is. The one a game points out is said to be so.
	function heard(id: string): string {
		if (mayName(id)) return label(id, true);
		const where = whereOf(id);
		const rank = placeRanks[id];
		if (!where || !rank) return m.quiz.map.aUnit(sheet.one);
		return id === map.pulse
			? unnamedPulsing(where.one, where.region, rank.n, rank.total)
			: unnamed(where.one, where.region, rank.n, rank.total);
	}

	// The place a question highlights and may not name, described for a screen reader.
	function highlighted(id: string): string | null {
		if (id !== map.selected || map.names || named.has(id)) return null;
		return highlightedPlace(id);
	}

	// The same for a river or a sea. Its name is no secret once it is written on the map.
	// One that can be picked is told from the others; one that cannot is only spoken of
	// when it is the highlighted one a question asks the name of.
	function featureHeard(f: Feature, picking: boolean): string | undefined {
		const known = FEATURE[f.id];
		if (!known) return picking ? (f.label ?? m.quiz.map.aFeature) : undefined;
		const kind = kindName(known.kind);
		if (f.label) return picking ? namedFeature(f.label, kind) : undefined;
		const region = CONTINENTS.find((c) => c.id === known.region)?.name ?? null;
		const rank = featureRanks[f.id] ?? { n: 1, total: 1 };
		if (picking) return unnamed(kind, region, rank.n, rank.total);
		return f.tone === 'lit' ? highlightedFeature(kind, region, rank.n, rank.total) : undefined;
	}

	function fill(id: string): string {
		if (id === map.correct) return 'var(--good)';
		if (id === map.wrong) return 'var(--bad)';
		// A data layer keeps the selected country in its shade; the outline marks it.
		if (id === map.selected && !map.shade) return 'var(--select)';
		if ((inPlay && !inPlay.has(id)) || !taught.has(id)) return 'var(--off)';
		if (map.shade) return tint(id) ?? (map.shade.bare ? 'var(--land)' : 'url(#no-figure)');
		if (map.colour === 'progress') {
			const mastery = progress.mastery(id);
			if (mastery > 0) return mastery === 1 ? 'var(--primary)' : 'var(--mid)';
		}
		return 'var(--land)';
	}

	// A country redrawn bigger or smaller about its own middle, for a cartogram. Every
	// drawing of a country (its shape, its outline) is given the same two styles.
	function pivot(id: string): string | undefined {
		const at = points[id];
		return at ? `${at.x}px ${at.y}px` : undefined;
	}

	function resized(id: string): number {
		return map.resize?.(id) ?? 1;
	}

	function toMap(e: { clientX: number; clientY: number }): [number, number] {
		const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg!.getScreenCTM()!.inverse());
		return [p.x, p.y];
	}

	function nearest(x: number, y: number, radius: number, only: (id: string) => boolean) {
		let best: string | null = null;
		let bestDistance = radius;
		for (const id of ids) {
			if (!isLive(id) || !only(id)) continue;
			const d = distance(id, x, y);
			if (d < bestDistance) [best, bestDistance] = [id, d];
		}
		return best;
	}

	// Which country a click means. Very small countries are nearly impossible to hit
	// exactly, so a click close to one snaps to it; a click in open sea takes the nearest.
	function pickAt(e: MouseEvent): string | null {
		const [x, y] = toMap(e);
		const small = nearest(x, y, TINY_RADIUS * unit, (id) => areaOf(id, unit) < TINY_AREA);
		if (small) return small;
		const hit = idAt(e);
		if (hit) return isLive(hit) ? hit : null;
		return nearest(x, y, OCEAN_RADIUS * unit, () => true);
	}

	// The river or sea an event landed on, if it landed on one.
	function featureAt(e: Event): string | null {
		return (e.target as Element).closest('[data-feature]')?.getAttribute('data-feature') ?? null;
	}

	function onclick(e: MouseEvent) {
		if (justDragged) return void (justDragged = false);
		const feature = featureAt(e);
		if (feature && map.onfeature) return map.onfeature(feature);
		if (!map.clickable) return;
		if (map.onpoint) return map.onpoint(...toMap(e));
		if (!map.onpick) return;
		const id = pickAt(e);
		if (id) map.onpick(id);
	}

	function onkeydown(e: KeyboardEvent) {
		if (e.key !== 'Enter' && e.key !== ' ') return;
		const feature = featureAt(e);
		if (feature && map.onfeature) {
			e.preventDefault();
			return map.onfeature(feature);
		}
		const id = idAt(e);
		if (!id || !isLive(id) || !pickable || !map.onpick) return;
		e.preventDefault();
		map.onpick(id);
	}

	function zoomBy(factor: number, cx?: number, cy?: number) {
		const [x, y, w, h] = box.target;
		const next = Math.min(Math.max(w * factor, MIN_ZOOM_WIDTH), sheet.width * 1.3);
		const k = next / w;
		const ox = cx ?? x + w / 2;
		const oy = cy ?? y + h / 2;
		user = [ox - (ox - x) * k, oy - (oy - y) * k, next, h * k];
	}

	function onwheel(e: WheelEvent) {
		// Pinch on a trackpad arrives as ctrl+wheel. Plain scrolling is left to the page.
		if (!e.ctrlKey && !e.metaKey) return;
		e.preventDefault();
		instant = true;
		zoomBy(Math.exp(e.deltaY * 0.01), ...toMap(e));
	}

	function onpointerdown(e: PointerEvent) {
		// One finger scrolls the page unless the learner has zoomed in.
		if (e.button !== 0 || (e.pointerType === 'touch' && !user)) return;
		drag = { x: e.clientX, y: e.clientY, box: box.target, moved: false };
	}

	function onpointermove(e: PointerEvent) {
		if (!drag) return;
		const dx = e.clientX - drag.x;
		const dy = e.clientY - drag.y;
		if (!drag.moved && Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
		drag.moved = true;
		instant = true;
		const [x, y, w, h] = drag.box;
		user = [x - dx * unit, y - dy * unit, w, h];
	}

	function onpointerup() {
		if (drag?.moved) justDragged = true;
		drag = null;
	}

	function onhover(e: PointerEvent) {
		if (e.pointerType !== 'mouse') return void (hover = null);
		const id = idAt(e);
		hover = id && mayName(id) ? id : null;
		// The pointer says what a click would do, so it turns to a finger all round an
		// island too small to hit, not only on the island itself.
		near = map.clickable && map.onpick !== null && !map.onpoint && pickAt(e) !== null;
	}

	function onleave() {
		hover = null;
		near = false;
	}
</script>

<svelte:window {onpointermove} {onpointerup} onpointercancel={onpointerup} />

<div class="map">
	<div
		class={['sea', { zoomed: user !== null, blank: map.shape !== null && !map.stage }]}
		bind:clientWidth={boxWidth}
		bind:clientHeight={boxHeight}
	>
		{#if map.stage}
			{@render map.stage()}
		{:else if map.shape}
			<Outline id={map.shape} sheet={map.sheet} label={m.quiz.map.outlineToName(sheet.one)} />
		{:else if shapes}
			<!-- One listener for all countries instead of one per path. Each live path is
			     itself a focusable button, so the map still works from the keyboard. -->
			<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
			<svg
				bind:this={svg}
				viewBox={box.current.join(' ')}
				role="group"
				class={{ pinning: map.clickable && map.onpoint !== null, near }}
				aria-label={task}
				{onclick}
				{onkeydown}
				{onwheel}
				{onpointerdown}
				onpointermove={onhover}
				onpointerleave={onleave}
			>
				<defs>
					<!-- Hatching for a country with no figure. Sized in screen pixels. -->
					<pattern
						id="no-figure"
						width={5 * unit}
						height={5 * unit}
						patternUnits="userSpaceOnUse"
						patternTransform="rotate(45)"
					>
						<rect class="hatch-ground" width={5 * unit} height={5 * unit} />
						<rect class="hatch-line" width={1.3 * unit} height={5 * unit} />
					</pattern>
				</defs>
				{#if map.resize}
					<!-- The land as it really is, faint, behind the countries redrawn to a new
					     size: it shows how far each one has shrunk. -->
					<g class="ghosts">
						{#each ids as id (id)}
							{#if !inPlay || inPlay.has(id)}<path d={shapes[id]} />{/if}
						{/each}
					</g>
				{/if}
				<!-- Seas lie under the land, so that the coast is the country's own edge. -->
				{@render drawn(map.features.filter((f) => f.look === 'sea'))}
				{#each ids as id (id)}
					{const live = $derived(isLive(id))}
					{const button = $derived(live && pickable)}
					{const shown = $derived(button ? null : highlighted(id))}
					<!-- A live country gets role="button" together with its tabindex; the
					     checker cannot see that the two always change together. The country a
					     question highlights is a picture, described without its name. -->
					<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
					<path
						d={shapes[id]}
						data-id={id}
						class={{ live }}
						style:fill={fill(id)}
						style:transform-origin={pivot(id)}
						style:--size={resized(id)}
						tabindex={button ? 0 : undefined}
						role={button ? 'button' : shown ? 'img' : undefined}
						aria-label={button ? heard(id) : (shown ?? undefined)}
					/>
				{/each}
				{@render drawn(
					map.features.filter((f) => (f.kind !== 'point' || f.look === 'ocean') && f.look !== 'sea')
				)}
				<g class="marks">
					{#each outlined as id (id)}
						<path
							class="outline"
							d={shapes[id]}
							style:transform-origin={pivot(id)}
							style:--size={resized(id)}
						/>
					{/each}
					{#each specks as id (id)}
						<circle
							class="speck"
							cx={points[id].x}
							cy={points[id].y}
							r={2.5 * unit}
							style:fill={tint(id) ?? 'var(--off)'}
						/>
					{/each}
					{#each strong as id (id)}
						<!-- Ink is lost against the darkest shades, so the outline gets a pale edge. -->
						{#if map.shade}
							<path
								class="halo"
								d={shapes[id]}
								style:transform-origin={pivot(id)}
								style:--size={resized(id)}
							/>
						{/if}
						<path
							class={['strong', { pulse: id === map.pulse }]}
							d={shapes[id]}
							style:transform-origin={pivot(id)}
							style:--size={resized(id)}
						/>
					{/each}
					{#each tiny as id (id)}
						<circle class="tiny" cx={points[id].x} cy={points[id].y} r={7 * unit} />
					{/each}
					<!-- A speck's own outline and colour cannot be seen, so a dot stands in for it. -->
					{#each outlined as id (id)}
						{#if isSpeck(id)}
							<circle class="outline" cx={points[id].x} cy={points[id].y} r={4 * unit} />
						{/if}
					{/each}
					{#each strong as id (id)}
						{#if isSpeck(id)}
							<circle
								class={['dot', { pulse: id === map.pulse }]}
								cx={points[id].x}
								cy={points[id].y}
								r={5 * unit}
								style:fill={fill(id)}
							/>
						{/if}
					{/each}
					{#each labels as id (id)}
						<text
							x={points[id].x}
							y={points[id].y - 9 * unit}
							font-size={13 * unit}
							stroke-width={3.5 * unit}
						>
							{label(id)}
						</text>
					{/each}
					{#each stacked(map.features) as feature (feature.id)}
						<!-- An ocean is written, not drawn; until it is named a dot shows where it is. -->
						{#if feature.kind === 'point' && (feature.look !== 'ocean' || !feature.label)}
							<circle
								class={['spot', feature.tone]}
								cx={feature.x}
								cy={feature.y}
								r={(feature.look === 'ocean' ? 6 : feature.tone ? 4.5 : 3.5) * unit}
							/>
						{/if}
						{#if feature.label}
							{const at = $derived(lifted.get(feature.id))}
							<text
								class={{ water: feature.look === 'ocean' || feature.look === 'sea' }}
								x={at?.x ?? feature.x}
								y={(at?.y ?? feature.y) -
									(at || (feature.kind === 'point' && feature.look !== 'ocean') ? 8 : 0) * unit}
								font-size={(feature.look === 'ocean' ? 15 : 13) * unit}
								stroke-width={3.5 * unit}
							>
								{feature.label}
							</text>
						{/if}
					{/each}
				</g>
			</svg>
		{:else}
			<p class="note kicker" role="status">
				{failed === map.sheet ? m.quiz.map.failed : m.quiz.map.loading}
			</p>
		{/if}
		{#if !map.shape && !map.stage}
			<div class="tools">
				<button class="btn small" aria-label={m.quiz.map.zoomIn} onclick={() => zoomBy(ZOOM_STEP)}>
					+
				</button>
				<button
					class="btn small"
					aria-label={m.quiz.map.zoomOut}
					onclick={() => zoomBy(1 / ZOOM_STEP)}
				>
					−
				</button>
				{#if user}
					<button class="btn small" onclick={() => (user = null)}>{m.quiz.map.reset}</button>
				{/if}
			</div>
		{/if}
	</div>
	<div class="under">
		<MapLegend />
		<MotionChoice />
	</div>
</div>

<!-- Lines and areas among the features. Each can be picked when the page asks: a river
     is hard to hit, so a wide clear stroke is laid along it to catch the pointer. An
     ocean is a name only, with a clear disc to pick it by. A lit one has a glow under
     it, and a lit line a casing of ink, so that a short river shows on a whole world.
     One that can be picked is a button for the keyboard too, as a country is. -->
{#snippet drawn(features: readonly Feature[])}
	{const picking = $derived(map.onfeature !== null)}
	<g class={['physical', { picking }]}>
		{#each stacked(features) as f (f.id)}
			{const said = $derived(featureHeard(f, picking))}
			{const role = $derived(picking ? 'button' : said ? 'img' : undefined)}
			{#if f.kind === 'point'}
				<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
				<circle
					class="catch"
					data-feature={f.id}
					cx={f.x}
					cy={f.y}
					r={22 * unit}
					tabindex={picking ? 0 : undefined}
					{role}
					aria-label={said}
				/>
			{:else}
				{#if f.tone === 'lit'}
					<path class={['glow', { beat: f.beat }]} d={f.d} />
					{#if f.kind === 'line'}<path class="casing" d={f.d} />{/if}
				{/if}
				<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
				<path
					class={['shape', f.look, f.tone, { line: f.kind === 'line' }]}
					d={f.d}
					data-feature={f.id}
					tabindex={picking ? 0 : undefined}
					{role}
					aria-label={said}
				/>
				{#if f.kind === 'line'}
					<path class="catch line" d={f.d} data-feature={f.id} stroke-width={12 * unit} />
				{/if}
			{/if}
		{/each}
	</g>
{/snippet}

<style>
	.map {
		display: flex;
		flex-direction: column;
		gap: 12px;
		min-width: 0;
	}

	.sea {
		position: relative;
		aspect-ratio: 16 / 9;
		background: var(--ocean);
		border: var(--bw) solid var(--line);
		border-radius: var(--r3);
		overflow: hidden;
	}

	/* A bare outline sits on paper, not on the sea: nothing hints at where it is. */
	.sea.blank {
		background: var(--card);
	}

	svg {
		display: block;
		width: 100%;
		height: 100%;
		touch-action: pan-y;
	}

	svg.pinning,
	svg.pinning :global(path) {
		cursor: crosshair;
	}

	.zoomed svg {
		touch-action: none;
		cursor: grab;
	}

	/* Over the sea beside a small island, where a click still picks the island. */
	.sea svg.near {
		cursor: pointer;
	}

	/* How big a country is drawn. The size is what moves, not the transform: Chrome gives a
	   moving transform to its compositor, which can hang with this many shapes at once. */
	@property --size {
		syntax: '<number>';
		inherits: false;
		initial-value: 1;
	}

	path {
		transform: scale(var(--size));
		stroke: var(--stroke);
		stroke-width: 0.6px;
		stroke-linejoin: round;
		vector-effect: non-scaling-stroke;
		/* The slow one is a country growing or shrinking as the map is resized. */
		transition:
			fill 0.2s,
			--size calc(0.7s * var(--slow, 1)) cubic-bezier(0.33, 1, 0.68, 1);
	}

	path.live {
		cursor: pointer;
	}

	path.live:hover {
		filter: brightness(0.95);
	}

	/* The browser's box-shaped focus ring is wrong for a country; keyboard focus
	   thickens the country's own outline instead. */
	path:focus {
		outline: none;
	}

	path:focus-visible {
		stroke: var(--primary);
		stroke-width: 3px;
	}

	.marks,
	.ghosts {
		pointer-events: none;
	}

	.ghosts path {
		fill: var(--off);
		stroke: none;
		opacity: 0.55;
	}

	.outline,
	.strong,
	.halo,
	.tiny,
	.dot,
	.speck {
		fill: none;
		stroke: var(--ink);
		vector-effect: non-scaling-stroke;
	}

	.halo {
		stroke: var(--card);
		stroke-width: 5px;
	}

	.speck {
		stroke-width: 0.75px;
	}

	.hatch-ground {
		fill: var(--off);
	}

	.hatch-line {
		fill: var(--hatch);
	}

	.outline {
		stroke-width: 1px;
		animation: appear 0.3s;
	}

	@keyframes appear {
		from {
			opacity: 0;
		}
	}

	.strong,
	.dot {
		stroke-width: 2px;
	}

	/* A town: a dot of ink with a pale rim, so it shows on land of any shade. */
	.spot {
		fill: var(--ink);
		stroke: var(--card);
		stroke-width: 1.5px;
		vector-effect: non-scaling-stroke;
	}

	.spot.pin,
	.spot.lit {
		fill: var(--select);
		stroke: var(--ink);
	}

	.spot.right {
		fill: var(--good);
	}

	.spot.wrong {
		fill: var(--bad);
	}

	.tiny {
		stroke-width: 1px;
		stroke-dasharray: 2 2;
		opacity: 0.45;
	}

	.pulse {
		stroke: var(--primary);
		animation: pulse 1.1s ease-in-out infinite;
	}

	@keyframes pulse {
		50% {
			stroke-width: 5px;
		}
	}

	text {
		font-family: var(--mono);
		font-weight: 600;
		text-anchor: middle;
		fill: var(--ink);
		stroke: var(--card);
		stroke-linejoin: round;
		paint-order: stroke;
	}

	.note {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		margin: 0;
	}

	.tools {
		position: absolute;
		inset-inline-end: 12px;
		bottom: 12px;
		display: flex;
		gap: 6px;
	}

	.tools .btn {
		min-width: 44px;
		background: var(--card);
		font-size: 18px;
	}

	.under {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 8px 20px;
	}

	@media (max-width: 720px) {
		.sea {
			aspect-ratio: 4 / 3;
		}
	}
	/* Land and water. Colours are mixed from the palette so they sit with the map. */
	.physical .shape {
		vector-effect: non-scaling-stroke;
		stroke-linejoin: round;
		stroke-linecap: round;
		transition:
			fill 0.2s,
			stroke 0.2s;
	}

	.physical .line {
		fill: none;
	}

	.physical .river {
		stroke: color-mix(in oklab, var(--primary) 55%, var(--ocean));
		stroke-width: 1.4px;
	}

	.physical .lake {
		fill: color-mix(in oklab, var(--primary) 25%, var(--ocean));
		stroke: color-mix(in oklab, var(--primary) 45%, var(--ocean));
		stroke-width: 0.6px;
	}

	.physical .range {
		fill: color-mix(in oklab, #8a6a45 35%, transparent);
		stroke: none;
	}

	.physical .desert {
		fill: color-mix(in oklab, #d9b56c 45%, transparent);
		stroke: none;
	}

	.physical .sea {
		fill: color-mix(in oklab, var(--primary) 8%, var(--ocean));
		stroke: color-mix(in oklab, var(--primary) 25%, var(--ocean));
		stroke-width: 0.6px;
		stroke-dasharray: 3 3;
	}

	.physical .lit {
		fill: color-mix(in oklab, var(--select) 45%, transparent);
		stroke: var(--select);
		stroke-width: 2px;
		stroke-dasharray: none;
	}

	.physical .line.lit {
		fill: none;
		stroke-width: 3.5px;
	}

	.physical .glow,
	.physical .casing {
		fill: none;
		pointer-events: none;
		vector-effect: non-scaling-stroke;
		stroke-linejoin: round;
		stroke-linecap: round;
	}

	.physical .casing {
		stroke: var(--ink);
		stroke-width: 7px;
	}

	/* At rest a soft band; beating, a ring that spreads from the feature and fades. With
	   motion off the band is what is left. */
	.physical .glow {
		stroke: var(--select);
		stroke-width: 16px;
		opacity: 0.3;
	}

	.physical .glow.beat {
		animation: beat 1.4s ease-out infinite;
	}

	@keyframes beat {
		from {
			stroke-width: 7px;
			opacity: 0.6;
		}
		to {
			stroke-width: 30px;
			opacity: 0;
		}
	}

	.physical .right {
		fill: color-mix(in oklab, var(--good) 45%, transparent);
		stroke: var(--good);
		stroke-width: 2px;
		stroke-dasharray: none;
	}

	.physical .line.right {
		fill: none;
		stroke-width: 3px;
	}

	.physical .wrong {
		fill: color-mix(in oklab, var(--bad) 35%, transparent);
		stroke: var(--bad);
		stroke-width: 2px;
		stroke-dasharray: none;
	}

	.physical .line.wrong {
		fill: none;
		stroke-width: 3px;
	}

	.physical .catch {
		fill: transparent;
		stroke: transparent;
	}

	.physical .catch.line {
		fill: none;
	}

	.physical:not(.picking) {
		pointer-events: none;
	}

	.physical.picking > * {
		cursor: pointer;
	}

	.physical.picking .shape:hover {
		stroke: var(--ink);
		stroke-width: 1.5px;
	}

	text.water {
		font-style: var(--slant);
		fill: color-mix(in oklab, var(--primary) 70%, var(--ink));
	}

	/* A river or a sea with the keyboard on it: as for a country, its own line thickens
	   in place of the browser's box. Last, so that no other look of a feature hides it. */
	.physical .shape:focus-visible,
	.physical .catch:focus-visible {
		outline: none;
		stroke: var(--primary);
		stroke-width: 4px;
		stroke-dasharray: none;
		vector-effect: non-scaling-stroke;
	}
</style>
