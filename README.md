# Learn Maps

Learn the countries of the world on a map, one continent at a time, then quiz yourself.

- **Explore** (`/`): click any country for its capital, continent and neighbours.
- **Learn** (`/learn`): pick a continent and step through its countries one by one.
- **Quiz** (`/quiz`): a continent or everywhere; find a country on the map, name a highlighted one, or a mix.

Built with SvelteKit 3 and Svelte 5 as a fully static site. Progress is saved in the browser only.

## Commands

```sh
pnpm install
pnpm dev        # run locally
pnpm check      # type-check
pnpm lint       # prettier + eslint
pnpm test       # unit tests (quiz rules, country data)
pnpm build      # static site in build/
pnpm preview    # serve the built site (includes the offline service worker)
pnpm geo        # regenerate the map shapes (only after changing the map or country data)
```

## How it fits together

- `src/lib/data/countries.ts` — every country's continent, region and capital. Edit this to change facts.
- `scripts/build-map.ts` — projects the `world-atlas` map once and writes `src/lib/data/generated/`. The browser never loads d3 or the raw map.
- `src/lib/quiz.ts` — quiz rules as pure functions; `quiz.test.ts` covers them.
- `src/lib/state/map.svelte.ts` — what the map shows. Each page describes the map it wants with `setMap(...)`.
- `src/lib/components/MapView.svelte` — the one map. It lives in the root layout, so it is not rebuilt between pages.
- `src/lib/state/progress.svelte.ts` — what has been seen and answered, saved to `localStorage`.
- `src/app.css` — colours, fonts and corner radii as CSS variables.
- `src/service-worker/` — caches the built files so the app works offline.

## Conventions

- Russia is listed under Europe; Turkey, Cyprus, Georgia, Armenia, Azerbaijan and Kazakhstan under Asia.
- The country list is the 193 UN member states, the two UN observer states (Vatican City and Palestine), Taiwan and Kosovo, plus four territories that are large on the map (Greenland, Puerto Rico, Western Sahara, New Caledonia): 201 places.
- The map is the 110m `world-atlas` set. The 29 states too small to be in it (Vatican City, Singapore, most island nations) are added from the 50m set, and Tuvalu from the 10m set.
- A country too small to see gets a dot on the map, and Learn and the "name it" quiz move in closer to it.
- Samoa, Tonga and the Phoenix Islands of Kiribati lie just east of 180°. They are drawn in a narrow strip past the right-hand edge of the map so that Oceania is in one piece.
