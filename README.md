# Learn Maps

Learn the countries of the world on a map, one continent at a time, then quiz yourself.

- **Explore** (`/`): click any country for its capital, continent and neighbours.
- **Learn** (`/learn`): pick a continent and step through its countries one by one.
- **Quiz** (`/quiz`): a continent or everywhere, countries only or with territories; find a country on the map, name a highlighted one, or a mix.
- **Shapes** (`/shapes`): one country is shown as a bare outline, with no map around it, and you name it. Easy has the biggest countries and best-known shapes (about 40), Medium the mid-sized countries and shapes that stand out, Hard the small countries and plain shapes, and All has every one. Type the name (each wrong guess gives a hint) or pick from four. Once it is named, the map shows where it is.

Built with SvelteKit 3 and Svelte 5 as a fully static site. Progress is saved in the browser only.

## Commands

```sh
pnpm install
pnpm dev        # run locally
pnpm check      # type-check
pnpm lint       # prettier + eslint
pnpm test       # unit tests (quiz rules, guesses and hints, country data)
pnpm build      # static site in build/
pnpm preview    # serve the built site (includes the offline service worker)
pnpm geo        # regenerate the map shapes and outlines (only after changing the map or country data), then pnpm format
```

## How it fits together

- `src/lib/data/countries.ts` — every country's continent, region and capital. Edit this to change facts.
- `scripts/build-map.ts` — projects the `world-atlas` map once and writes `src/lib/data/generated/`. The browser never loads d3 or the raw map.
- `src/lib/quiz.ts` — quiz rules as pure functions; `quiz.test.ts` covers them. The Shapes game runs on the same rules.
- `src/lib/guess.ts` — the Shapes game's own rules: the lists of easy and medium outlines (`EASY` and `MEDIUM`; the rest are hard), matching what was typed to a country (with other names such as "Ivory Coast") and the hints.
- `src/lib/state/map.svelte.ts` — what the map shows. Each page describes the map it wants with `setMap(...)`.
- `src/lib/components/MapView.svelte` — the one map. It lives in the root layout, so it is not rebuilt between pages. When a page asks for a `shape`, it shows that country's outline instead of the map.
- `src/lib/components/RoundSetup.svelte` and `RoundResults.svelte` — the start and end screens that Quiz and Shapes share.
- `src/lib/state/progress.svelte.ts` — what has been seen and answered, saved to `localStorage`.
- `src/app.css` — colours, fonts and corner radii as CSS variables.
- `src/service-worker/` — caches the built files so the app works offline.

## Conventions

- Russia is listed under Europe; Turkey, Cyprus, Georgia, Armenia, Azerbaijan and Kazakhstan under Asia.
- There are 197 countries: the 193 UN member states, the two UN observer states (Vatican City and Palestine), Taiwan and Kosovo.
- There are 44 territories and disputed areas, such as Greenland, Hong Kong and Western Sahara. Each has a status ("Autonomous territory of Denmark"). A continent teaches them after its countries, and a quiz leaves them out unless "With territories" is chosen.
- The seven states whose standing is disputed also show the name each uses for itself, such as "Republic of China (Taiwan)" or "Sahrawi Arab Democratic Republic" for Western Sahara.
- A territory is included if people live there and the map data can draw it. Left out: Svalbard and Bonaire (drawn as part of Norway and the Netherlands), Christmas Island and the Cocos Islands (far outside the Oceania view), and uninhabited territories.
- The map is the 110m `world-atlas` set. The states and territories too small to be in it are added from the 50m set, and Tuvalu and Gibraltar from the 10m set. French Guiana, Guadeloupe, Martinique, Mayotte, Réunion and Tokelau are cut out of the country the map data draws them in.
- The outlines for Shapes (`generated/outlines.json`, loaded only by that game) are drawn from the 10m set, each country turned to face the viewer so that it is not stretched the way the edges of a world map are. Islands far from the main landmass are left out so the rest stays recognisable: Hawaii, the Canary Islands, the Galápagos, Easter Island, Svalbard and others. `scripts/build-map.ts` has the rule.
- A country too small to see gets a dot on the map, and Learn and the "name it" quiz move in closer to it.
- The islands of Oceania east of 180° (Samoa, Tonga, the Cook Islands, French Polynesia and others) are drawn in a strip past the right-hand edge of the map so that Oceania is in one piece. Hawaii stays on the left with the United States.
