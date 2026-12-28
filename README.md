# Learn Maps

Learn the countries of the world on a map, one continent at a time, then quiz yourself.

- **Atlas** (`/`): the home page is the map. Click any country for its flag, its capital (marked on the map), continent and neighbours, and for 35 figures about it in six groups: people, land, economy, living, air and sea, and what it grows and catches. The card opens with what the place stands out for ("the 2nd lowest of 197", or "the highest in Africa"), folds each group away until asked for, shows under every figure where the place stands among the others, and ends with the three places most like it. The panel beside it has a Find box and three ways in: today's game, the lesson to carry on with, and what is due for review.
  - **Showing**: a button on the map says what it shows, and opens every choice: the countries, about 130 rivers, lakes, mountain ranges, deserts and seas (`/?show=water`; tap one to name it), or any of the 35 figures. A figure shades the whole map, and its page (`/atlas/median-age`) puts every country in order, for the world or one continent, shows how the countries spread across the five shades, and names the middle figure. A figure that adds up (people, km², tonnes) also says how few places hold half of the total. A crop shades only its growers and leaves the rest as plain land. Pick a place on the map or in the list to see where it comes. The old list of figures at `/atlas` now goes to the map.
  - **Two figures** (`/atlas/compare?x=income&y=life-expectancy`): every country is a dot, placed across by one figure and up by another, with a sentence on whether the two go together. Pick a dot or a place on the map to mark it on both; a continent can be brought out. A side goes up in tens when its figures run from very small to very large.
  - **True size** (`/atlas/true-size`): lift a country off a Mercator map and drag it north or south to see how much the map stretches land far from the equator.
  - **Projections** (`/atlas/projections`): the same world in Mercator, Equal Earth, Natural Earth and on a globe that turns when dragged, with what each keeps true and what it stretches. The flat maps melt into each other; circles of equal size show where the land is stretched.
- **Learn** (`/learn`): pick a continent and step through its countries one by one.
- **Play** (`/play`): today's game and the game last played come first, then every game in four groups by what it tests. The list and the groups are `src/lib/games/registry.ts`. Every game opens on Start, with its choices underneath as they were last left. Quiz and Shapes are described below; the others are:
  - **Higher or lower**: two places and one figure; pick the place with more.
  - **Which figure?**: the map is shaded by a figure with its key taken away; pick the figure.
  - **Hot and cold**: guess a hidden place; each wrong guess says how far off it is and which way to go.
  - **Border route**: join two countries by naming the countries between them.
  - **Size sort**: five outlines to put in order, by area or by population.
  - **Resized**: the countries are redrawn as big as their share of a total; pick the total.
  - **Jigsaw**: drag each country into place on a blank continent.
  - **Further north?**: pick which of two capitals lies further north, south, east or west.
  - **Capitals**: name a country's capital, name the country a capital belongs to, or pin the capital on the map (within 300 km counts). Missed capitals come back under Review.
  - **Flags**: name the country a flag belongs to, or pick a country's flag from four of its neighbours'. Missed flags come back under Review.
  - **Land and water**: find a river, lake, mountain range, desert, sea or ocean on the map from its name, or name the one lit up. Pick a continent and a kind, or play them all. "Name them all" is the third way to answer: tap any feature and type its name until every one is named.
  - **Mystery place**: a place is described a clue at a time (its size, two figures it stands out for, its continent, its neighbours, its capital) and you name it by typing or on the map. A wrong guess brings the next clue.
  - **Name them all**: type the name of every place until the map is full. Its choices are the variations, each with a default:
    - _How the places come up_: you choose (click any place, then type its name), any order (no clicking: a name typed fills its place in), one at a time (the map lights up one after another), neighbours (only places bordering the ones done are open; islands come last) or by flag (a flag is shown and its place fills in when named).
    - _What to type_: each place's name, or its capital.
    - _How many_: every one, or only the ones not named outright in the last round.
    - _How to type_: with a list of the names that match, or spelt yourself, where a letter wrong in a name of five letters or more still counts, and two in one of nine or more.
    - _What ends the round_: no limit, against the clock (4.5 seconds a place: 15 minutes for the 197 countries) or three lives.

    While a place is being asked about, "First letter" gives a hint and "Show the answer" moves on; either way the place no longer counts as named outright. A place named counts towards the review of its whereabouts, capital or flag, except in any order, where a name typed says nothing of where the place is.

  Higher or lower and Which figure? draw on all 35 figures, by group or all together, and Resized on fifteen totals, crops among them.

- **United States** (`/usa`): one country closer in, on a map of its own: the 50 states, with Alaska and Hawaii moved in under the south-west. Click a state for a card like a country's: its flag, capital (marked on the map), biggest city, region, highest point and the year it became a state, a few sentences about it, what it stands out for among the 50, all 19 of its figures with where each puts it, the states most like it and its neighbours. Pick a figure, on a card or under "The states in figures", to colour the map by it (`/usa?show=median-age`). Learn links to the section, and so does the United States' card in the Atlas.
  - **Learn the states** (`/usa/learn`): the 50 states one at a time, region by region, as a continent is taught. `?at=us-ohio` starts at a state.
  - **US states** (`/usa/states`): the Quiz on this map. Find a state, name the one lit up, or a mix; all 50 or one region.
  - **State capitals** (`/usa/capitals`): name a state's capital, name the state a capital belongs to, or pin the capital on the map (within 100 km counts).
  - **State shapes** (`/usa/shapes`): name a state from its bare outline, by typing (its two letters will do) or from four.
  - **State jigsaw** (`/usa/jigsaw`): drag each state into place on a blank map of the country or of one region.

  The four games are listed on the Play page under United States. States and state capitals missed come back under Review with the countries, each asked on its own map.

- **Daily challenge**: one game a day, the same short round for everyone that day. The games marked `daily` in the registry take turns. The home page opens with it and its tile on the Play page is marked Today; the results keep a streak and can be shared. A game page plays it when its address has `?daily`.
- **Review** (`/review`): the places missed in any game come back the next day, then after 2, 4, 8 and 16 days while they are answered right first time. The home page and the Play page say when some are due.
- **Quiz** (`/quiz`): a continent or everywhere, countries only or with territories; find a country on the map, name a highlighted one, or a mix.
- **Shapes** (`/shapes`): one country is shown as a bare outline, with no map around it, and you name it. Easy has the biggest countries and best-known shapes (about 40), Medium the mid-sized countries and shapes that stand out, Hard the small countries and plain shapes, and All has every one. Type the name (each wrong guess gives a hint) or pick from four. Once it is named, the map shows where it is.

- **Accounts** (`/account`): sign in with Google to keep your progress, the review cards and the daily results in a database, so they follow you to another device. It is always optional: nothing on the site needs it, and a browser nobody has signed in from sends the server nothing. What two devices know is merged, never overwritten. The page also has the name and picture to show, and deletes the account with everything kept for it. `/privacy` says what is stored.
- **Leaderboard** (`/leaderboard`): today's daily challenge, the longest daily streaks, and the best ranked round of each game, this week or ever. Only people who said yes are on it, under a name they chose, with their Google photo or one of 24 pixel animals from real places (eight to begin with; a rarer one opens when its home country is learnt). A game page plays the ranked round, the same length for everyone, when its address has `?ranked`.
- **Sharing**: a small Share button on a country's card, a figure's page, the leaderboard, the footer and after a round. Every page has its own picture for a pasted link, with its map on it (`/og/atlas--median-age.png`). After a ranked round, "Challenge a friend" makes a link (`/s/<code>`) whose picture shows the score and which deals the friend the very same questions; the score is in the link itself, so no account is needed on either side.

Built with SvelteKit 3 and Svelte 5. Every page is still a static file; only `/api/*`, `/s/<code>` and the pictures of places and scores run on the server (Vercel functions beside the database). Without the variables below the site builds and runs with accounts off, exactly as a static site.

## Accounts: setting up

Accounts need a Postgres database (Neon) and a Google sign-in client. Copy `.env.example` to `.env` and fill it in; the same variables go in the Vercel project (Production).

| Variable                                   | What it is                                                                                                                                                                    |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `DATABASE_URL`                             | Neon's pooled connection string, for the site.                                                                                                                                |
| `DATABASE_URL_UNPOOLED`                    | Neon's direct connection string, for migrations.                                                                                                                              |
| `BETTER_AUTH_SECRET`                       | 32 random characters or more: `openssl rand -base64 32`.                                                                                                                      |
| `BETTER_AUTH_URL`                          | The site's address: `https://learnmaps.com`, or `http://localhost:5173` locally.                                                                                              |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | A Google OAuth client ("Web application") whose redirect addresses are `https://learnmaps.com/api/auth/callback/google` and `http://localhost:5173/api/auth/callback/google`. |

`pnpm build` on a Vercel production build applies any new migration first (`scripts/migrate-deploy.mjs`); locally, run `pnpm db:deploy`. To take someone off the leaderboard, set `hidden` on their row of `profiles`.

## Commands

```sh
pnpm install
pnpm dev        # run locally
pnpm check      # type-check
pnpm lint       # prettier + eslint
pnpm test       # unit tests (the rules of every game, guesses and hints, country data, figures)
pnpm build      # the site, for Vercel (.vercel/output); also draws every page's link picture
pnpm db:generate     # write a migration into drizzle/ after changing src/lib/server/db/schema.ts
pnpm db:deploy       # apply the migrations to the database in .env
pnpm db:auth-schema  # write the sign-in tables again after changing src/lib/server/auth-core.ts
pnpm preview    # serve the built site (includes the offline service worker)
pnpm geo        # regenerate the map shapes and outlines (only after changing the map or country data), then pnpm format
pnpm data       # fetch the figures again from Our World in Data (needs the network; run after pnpm geo if both)
pnpm capitals   # find where each capital is, from Natural Earth (needs the network; run after pnpm geo)
pnpm flags      # copy each place's flag from country-flag-icons into static/flags
pnpm physical   # draw the rivers, lakes, ranges, deserts and seas from Natural Earth
pnpm usa        # draw the map of the United States: the states, their capitals and outlines, then pnpm format
pnpm usa:data   # fetch the figures of the 50 states again from the Census Bureau, BEA, NOAA and NCHS (needs the network)
pnpm usa:flags  # fetch the 50 state flags from Wikimedia Commons into static/state-flags, then pnpm format
```

## How it fits together

- `src/lib/data/countries.ts` — every country's continent, region and capital. Edit this to change facts.
- `scripts/build-map.ts` — projects the `world-atlas` map once and writes `src/lib/data/generated/`. The browser never loads d3 or the raw map.
- `src/lib/data/layers.ts` — the figures the map can show, in six groups: name, unit, the chart each comes from, how it is credited and the four breaks that split the map into five shades. `sum` marks a figure that adds up, so a place has a share of the total; `sparse` marks one that lists only the places that make some (a crop). Add a layer here, then run `pnpm data`.
- `src/lib/profile.ts` — the model of each place, built from the figures by `buildWorld`: its facts (continent, capital, neighbours, coast, which halves of the world it is in) and, for every figure it has, its rank among the countries and in its continent, how far up the pack it stands, its shade and its share of the total; then what it stands out for and the places most like it. Places level with each other share a rank, and a place level with many others is never said to stand out. `figures.world` and `figures.profile(id)` (in `state/figures.svelte.ts`) hand it to the pages; `profile.test.ts` covers it.
- `src/lib/scatter.ts` — the rules of the Two figures chart: where a figure goes along a side, the round numbers written beside it, and how closely two figures go together (by the order they put the places in).
- `src/lib/data/sources.ts` — who first published the data and the licence each shares it under. The Atlas shows a figure's sources under it, and `/sources` lists them all (`SourceList.svelte` draws both).
- `scripts/build-data.ts` — fetches each layer's chart from Our World in Data once and writes `generated/figures.json`. The browser never calls their API. It stops if a figure falls outside the range its layer allows.
- `scripts/projection.ts` — the map's projection, saved by `pnpm geo` and read back by the other scripts, so that whatever they draw lands in the right place on the map.
- `scripts/build-capitals.ts` — finds each capital in Natural Earth's list of towns and writes its place on the map to `generated/capitals.json`. It stops if a capital has no match, or matches a town of the same name on the wrong side of the world. `src/lib/state/capitals.svelte.ts` loads the file when a page asks.
- `src/lib/sheets.ts` — the maps the app can draw. The one map shows a sheet at a time, the world or the United States, each with its own units, places, views and drawing; a page picks one with `setMap({ sheet: 'usa', … })` and the map fetches its drawing the first time. `sheetOf(id)` says which sheet a place is on. A state's id starts with `us-`, so Georgia the state (`us-georgia`) and Georgia the country never meet; `nameOf`, `neighboursOf` and `groupOf` in `geo.ts` answer for both.
- `src/lib/data/states.ts` — the 50 states: name, two-letter code, capital, region, the year and order each became a state, its biggest city and its highest point. Edit this to change facts; `states.test.ts` checks them against the map.
- `src/lib/data/state-layers.ts` — the 19 figures of the states, in four groups: the states' own counterpart of `layers.ts`, sharing its `Measure` type so that one card, one model (`profile.ts`) and one way of shading serve countries and states alike. `scripts/build-usa-data.ts` fetches them into `generated/usa-figures.json` from files the agencies publish without a key, stops if a state has no figure or one is out of its `range`, and prints how the states fall into the five shades. It finds the survey's columns by what the survey calls them, because their numbers change from year to year.
- `src/lib/data/blurbs/usa.ts` — a few sentences on each state, written to the rules in `blurbs.ts` and checked by the same test.
- `scripts/build-usa-flags.ts` — fetches each state's flag from Wikimedia Commons, stops if one is not in the public domain or free to use as it is, and draws it 480 pixels wide as WebP (the drawings come to 8 MB, the pictures to half a megabyte). `generated/usa-flags.json` records each flag's shape, which `Flag.svelte` keeps: a state's flag is not cut to 3:2.
- `src/lib/components/FactSheet.svelte` — what a place stands out for, its figures by kind and the places most like it: the part `CountryCard.svelte` and `StateCard.svelte` share.
- `scripts/build-usa.ts` — draws the United States from `us-atlas` (the Census Bureau's state boundaries, already projected) and writes `generated/usa.json` (sizes, views and where each state is; always loaded, about 7 kB), `usa-shapes.json`, `usa-capitals.json` and `usa-outlines.json` (each fetched when first shown). The capitals' coordinates are in the script, which stops if one is more than 15 km outside its state. `scripts/rings.ts` thins and writes the outlines.
- `src/lib/world.ts` — the world as it is on the globe (`generated/world.json`, written by `pnpm geo`: the base map with the app's ids, Antarctica kept), with `d3-geo` and `topojson-client` to draw it. All three are fetched only when an Atlas tool that projects the world itself opens. `src/lib/sphere.ts` moves a shape over the globe for True size, and `src/lib/projections.ts` blends one projection into another for Projections; both have tests.
- `src/lib/daily.ts` — the day's number, seed and game, and the streak; `daily.test.ts` covers it. `src/lib/state/daily.svelte.ts` keeps the days played in `localStorage` and gives each game page a `DailyRound`, which starts the day's round from `?daily` once the game's data is in.
- `src/lib/review.ts` — when each missed thing comes back: a card per skill and place (`place:chad`) in one of five boxes. `review.test.ts` covers it with fixed dates. The cards are saved with the rest of the progress (version 2; version 1 is carried over).
- `src/lib/data/physical.ts` — the rivers, lakes, ranges, deserts, seas and oceans the app teaches. `scripts/build-physical.ts` finds each in Natural Earth's 1:50m physical files (the `MATCH` table names the parts it looks for), projects and simplifies them, and writes `generated/physical.json` (about 32 kB gzipped), loaded only when the layer or its game is shown; `physical.test.ts` checks every feature has a drawing. The map draws them through `features` and reports a pick through `onfeature`.
- `src/lib/data/codes.ts` — each place's two-letter code, which names its flag file; `codes.test.ts` checks every place has one (or is listed as having no flag) and that each file exists. `scripts/build-flags.ts` copies the flags to `static/flags/<id>.svg`; `Flag.svelte` shows one. The service worker leaves the flags out of what it downloads on install and keeps each one the first time it is shown.
- `src/lib/cartogram.ts` — the scale each country is redrawn at so that its area stands for a total (people, forest, money earned, coffee and so on). A total is a figure as it is, a share `of` another, or a figure for `each` person multiplied up. Countries only shrink, so none overlap. The Atlas offers it on the figures that have a total, and the Resized game is built on it.
- `src/lib/figures.ts` — how a figure is written ("55.3 million"), shaded and ranked, and the Atlas's list, middle and spread; `figures.test.ts` covers it. `src/lib/state/figures.svelte.ts` loads the figures as their own chunk when the Atlas opens.
- `src/routes/atlas/[figure]/` — one prerendered page for each layer. The continent, the order and the place picked are kept from one figure to the next; `?at=japan` picks a place on arrival (the home page and Learn take it too).
- `src/lib/quiz.ts` — quiz rules as pure functions; `quiz.test.ts` covers them. Every game runs on the same rules: a question has a `kind`, a right answer (`target`), choices and whatever else the game needs (`data`). A game that judges an answer itself ends the question with `settle`.
- `src/lib/games/` — one file of pure rules for each game, with its tests, and `registry.ts`, the list of games. Add a game to the end of the list, with its group, and the Play page shows it.
- `src/lib/state/recent.svelte.ts` — what was last opened, kept in the browser: the lesson to carry on with, the game to play again and each game's choices. `GameSetup.svelte` is the start of every game and `Choice.svelte` one row of its choices; `Showing.svelte` is the map's menu.
- `src/lib/games/naming.ts` — the rules of Name them all, for anything with a name to type (an `Item`): matching what was typed (`match`, `complete`), which places are open in a chain of neighbours, and how each place ended (named, helped or shown). `src/lib/state/naming.svelte.ts` is a round of it being played, with the clock; `NamingPlay.svelte` and `NamingResults.svelte` are its two screens, and `TypeBox.svelte` the box for a name spelt in full. Land and water plays its "Name them all" by the same rules.
- `src/lib/guess.ts` — the Shapes game's own rules: the lists of easy and medium outlines (`EASY` and `MEDIUM`; the rest are hard), matching what was typed to a country (with other names such as "Ivory Coast") and the hints.
- `src/lib/state/map.svelte.ts` — what the map shows. Each page describes the map it wants with `setMap(...)`.
- `src/lib/components/MapView.svelte` — the one map. It lives in the root layout, so it is not rebuilt between pages. When a page asks for a `shape`, it shows that country's outline instead of the map; when a page gives it a `stage` (a snippet), it shows that instead, as the Jigsaw does with its board. `MapLegend.svelte` is the key under it.
- `src/lib/state/round.svelte.ts` — a round being played: its questions, the answers so far and what the learner is told. Every game plays one: `begin` makes find-it and name-it questions, `start` takes questions a game has made itself.
- `src/lib/components/RoundSetup.svelte`, `RoundPlay.svelte`, `Choices.svelte` and `RoundResults.svelte` — the start, question and end screens the games share.
- `src/lib/state/progress.svelte.ts` — what has been seen and answered, saved to `localStorage`.
- `src/lib/server/` — everything that runs on the server: the database (`db/`, Drizzle; the tables are `db/schema.ts` and Better Auth's own in `db/auth-schema.ts`), sign-in (`auth-core.ts`, Google only), and the four things the browser can ask for, each one address under `src/routes/api/`: `sync.ts`, `profile.ts`, `scores.ts` (scores and the boards) and the account itself. `server.test.ts` runs them against a real Postgres in memory (PGlite), built from the migrations in `drizzle/`.
- `src/lib/sync.ts` — what is kept for an account and how two copies of it are merged, as pure functions the browser and the server both run: a place seen on either device is seen, a review card goes with the later date, a day's result is the first one. `src/lib/state/sync.svelte.ts` is the browser's half (it sends a few seconds after a change and when the tab comes back) and `account.svelte.ts` knows who is signed in. Both are fetched only by a browser someone has signed in from.
- `src/lib/data/characters.ts` — the 24 pixel animals, each a small grid of colours with the place it comes from. `Character.svelte` draws one; `Face.svelte` draws a person's picture, photo or animal.
- `src/lib/games/ranked.ts` — the games with a ranked round and how long each is. `DailyRound` (in `state/daily.svelte.ts`) deals the fixed rounds: the day's (`?daily`), a ranked one (`?ranked`) and a friend's (`?c=<code>`). `AfterRound.svelte` is what every one of those games shows under its results.
- `src/lib/sharecode.ts` — a score and the round it was made in, packed into the few characters of a challenge link. `src/lib/share.ts` says what the picture for each page, place and score shows; `src/lib/server/card.ts` draws it from the map's own shapes (satori lays out the words, resvg makes the PNG). The pages' pictures are drawn at build time; a place's and a score's the first time the link is opened.
- `src/app.css` — colours, fonts and corner radii as CSS variables.
- `src/service-worker/` — caches the built files so the app works offline. It leaves `/api/`, `/s/` and `/og/` to the network.
- `src/lib/sitemap.ts` — lists every page for `/sitemap.xml`, read from the route files, so a new page is in it without being added. `src/lib/site.ts` holds the site's address, which every page gives as its canonical link. `static/robots.txt` points search engines at the sitemap.

## Conventions

- Russia is listed under Europe; Turkey, Cyprus, Georgia, Armenia, Azerbaijan and Kazakhstan under Asia.
- There are 197 countries: the 193 UN member states, the two UN observer states (Vatican City and Palestine), Taiwan and Kosovo.
- There are 44 territories and disputed areas, such as Greenland, Hong Kong and Western Sahara. Each has a status ("Autonomous territory of Denmark"). A continent teaches them after its countries, and a quiz leaves them out unless "With territories" is chosen.
- The seven states whose standing is disputed also show the name each uses for itself, such as "Republic of China (Taiwan)" or "Sahrawi Arab Democratic Republic" for Western Sahara.
- A territory is included if people live there and the map data can draw it. Left out: Svalbard and Bonaire (drawn as part of Norway and the Netherlands), Christmas Island and the Cocos Islands (far outside the Oceania view), and uninhabited territories.
- The map is the 110m `world-atlas` set. The states and territories too small to be in it are added from the 50m set, and Tuvalu and Gibraltar from the 10m set. French Guiana, Guadeloupe, Martinique, Mayotte, Réunion and Tokelau are cut out of the country the map data draws them in.
- The outlines for Shapes (`generated/outlines.json`, loaded only by that game) are drawn from the 10m set, each country turned to face the viewer so that it is not stretched the way the edges of a world map are. Islands far from the main landmass are left out so the rest stays recognisable: Hawaii, the Canary Islands, the Galápagos, Easter Island, Svalbard and others. `scripts/build-map.ts` has the rule.
- Each figure is the latest one from 2010 on that is a count and not a forecast. A place with none is hatched on the map. Most figures are from the UN, the FAO, the World Bank and Copernicus by way of Our World in Data, whose own work is CC BY 4.0.
- The 23 figures added on 23 December 2026 are the ones with an open licence: the World Bank's indicators and its Poverty and Inequality Platform (CC0), the FAO, the UN Development Programme, the Global Carbon Project and SatPM. Left out because their publishers keep their rights: visitors from abroad (UN Tourism), oil, gas and coal (Energy Institute), child deaths (UNICEF), safe drinking water (WHO and UNICEF, non-commercial and share-alike) and homicides (UNODC).
- A country is landlocked if it has no coast on the open sea (`LANDLOCKED` in `countries.ts`): 45 of them, counting the three with shores on the Caspian only.
- Every figure is credited the way Our World in Data asks ("UN, World Population Prospects (2024) – processed by Our World in Data"), followed by the works the figures on the map come from and their licences: CC BY 3.0 IGO for the UN, CC BY 4.0 for the FAO, the World Bank and Copernicus, public domain for Natural Earth. The licences were checked on 3 December 2026; check them again when `pnpm data` brings in a new edition, and update the year in the Copernicus notice. The protected-land figure rests on Protected Planet data, which needs permission from UNEP-WCMC before any commercial use.
- Area is measured from the map (`generated/areas.json`), so it is the area of what the map draws: lakes and Greenland's ice included, France without French Guiana, Cyprus without Northern Cyprus, Ukraine without Crimea. The map is too coarse to measure a place under 5,000 km², so those use the World Bank's land area; a place under 1,000 km² that the World Bank does not list (Vatican City and 15 small territories) has no area.
- A country is ranked among the countries ("26th of 197"); a territory among every place on the map.
- A country too small to see gets a dot on the map, and Learn and the "name it" quiz move in closer to it.
- The states are sorted into the Census Bureau's four regions: Northeast (9), Midwest (12), South (16) and West (13). The District of Columbia is drawn on the map but is not a state, so it has no lesson and is never asked about; it is listed among the neighbours of Maryland and Virginia.
- Two states border each other when they share a length of boundary on land. Arizona and Colorado, and Utah and New Mexico, meet only at a corner and are not neighbours; neither are states that face each other across the Great Lakes.
- A state's figures are the United States' own: people from the Census Bureau's yearly estimates, land and water from its Gazetteer, age, income and schooling from its American Community Survey (a sample, so each is an estimate), the economy from the Bureau of Economic Analysis, life expectancy from the National Center for Health Statistics, and temperature and rain as 30-year averages of NOAA's yearly figures. A state is ranked among the 50; the District of Columbia has no figures. Land area leaves out water, so Michigan is smaller here than in lists that count its share of the Great Lakes.
- A state's biggest city is the city itself at the 2020 Census, not the towns around it, so it is Jacksonville for Florida and not Miami. Alaska's highest point is given as Denali (Mount McKinley): the state and the national government use different names.
- On the map of the states Alaska is drawn at about a third of the scale of the other states, as is usual, so it looks smaller than Texas; distances for a pinned capital allow for it.
- The islands of Oceania east of 180° (Samoa, Tonga, the Cook Islands, French Polynesia and others) are drawn in a strip past the right-hand edge of the map so that Oceania is in one piece. Hawaii stays on the left with the United States.
