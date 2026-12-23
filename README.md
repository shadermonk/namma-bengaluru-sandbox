# Namma Bengaluru

**Play it: https://shadermonk.github.io/namma-bengaluru-sandbox/**

A living ink-and-watercolour map of Bengaluru that you can redraw: about 36 by 36 km, Yelahanka in the north to Bannerghatta and Electronic City in the south, Kengeri in the west to Whitefield in the east, with the whole Outer Ring Road. The Namma Metro runs through it. The clock, sun and weather are the real city's. Traffic is live where city buses run, and modelled elsewhere.

- **Map**: look around. A street sign says which area the pointer is in.
- **Search**: the button at the top right opens a box that suggests areas, stations, streets, lakes and landmarks as you type, and flies there. Spelling does not have to be exact. **My location**, at the top of the list, flies to where you are if that is on the map.
- **Inspect**: point at a building, street, park or neighbourhood to see what it is. Click to keep the card open.
- **Edit**: delete, redraw streets, build, then publish. Nothing costs money.

    npm install
    npm run dev      # play at the address it prints
    npm test         # all checks
    npm run build    # static site in dist/

## How it fits together
- `scripts/` turns open data into `public/map/`. `base.json` has the parks, lakes, metro and airfields, `t/` the buildings, trees and small roads in 2 km tiles, `net.json` the main roads and the inner city's small streets, `traffic.json` the calibrated volumes, `over.png` the whole city from afar, `find.json` the search list.
- `src/traffic/engine.ts` is the traffic model: trips between zones, routes that react to congestion. Background workers share out each pass (`src/traffic/flow.ts`), and a newer change stops older work. Small streets outside the first map's area carry typical traffic for their size; those near a player's change join the model.
- `src/topo.ts` works out the street network after edits: joins, crossings, splits, turn bans. `tests/topo.test.ts` covers it.
- Outside the inner city, small streets are kept in the tiles and join the street network only while the view is near them (`Edits.streets`, `swap` in `src/topo.ts`). They are numbered from 1,000,000 up.
- `src/world.ts` loads tiles nearest first, draws them in full close up and as plain blocks far away, and drops the furthest to save memory unless a change needs them, `src/metro.ts` draws the metro and runs its trains, `src/edits.ts` draws player changes, `src/game.ts` holds the list of changes.
- `src/parts.ts` lists the building blocks and how they stack, `src/partmesh.ts` draws them, `src/studio.ts` is the building studio.
- `src/ink.ts` gives the ink-and-watercolour look: border lines, paper grain and uneven pigment, added after the 3D scene is drawn.
- `src/live.ts` works out Bengaluru's time and the sun's position, and reads the weather. `src/places.ts` answers "what is here?" from `public/map/places.json`.
- `src/search.ts` is the search box, `src/find.ts` ranks the suggestions. `src/here.ts` reads the player's position for "My location": only when chosen, and it is never saved or put in a published city. Browsers allow it only on https pages and localhost.
- `src/hud.ts` is the live card, hover card, icons and the intro popup shown over the map. `src/title-art.ts` draws its picture; `vite.config.ts` puts it in the page.
- A city is only the list of changes, never the map. Nothing is stored in the browser: publishing is what keeps a city.
- `src/share.ts` packs a city into a short code and reads the gallery, `src/gallery.ts` is the publish, gallery and visiting screens.

## Publishing and remixing
- **Publish** opens a filled-in GitHub post in this repo. Posts labelled `city` that are open make up the gallery. The form in `.github/ISSUE_TEMPLATE/city.yml` adds the label.
- **Take a city down:** its author or the repo owner closes the post. The owner can also delete it.
- **Visit** never touches the player's own city. **Remix** copies the city, credits the original and opens it for editing.
- **Copy link** puts the whole city in the link, with no account and nothing stored online.
- The gallery uses GitHub's public API, which allows 60 requests an hour per network.
- Running your own copy? Change `REPO` and `SITE` in `src/share.ts` and create a `city` label.

## Live traffic
Speeds come from [reclaim.city's traffic API](https://api.reclaim.city/docs/), which measures them from the GPS of BMTC buses. It is open data (CC BY 4.0) and needs no key.
- `src/livetraffic.ts` asks for our area only (about 350 KB) every 10 minutes while the page is visible, and lays each stretch over our streets by place and direction. Overlapping routes are averaged by number of buses. It is a small service, so please keep requests this light.
- Speeds are medians over the last hour and include time at stops, so they are lower than car speeds. A road's colour is its bus speed against the buses' own best speed there. The city average applies that ratio to the model's traffic speeds.
- On 22 December 2026 at about 2 pm this covered 90% of the length of the biggest roads in the first map's area, 56% of the next class, and hardly any side streets. Expect less at night.
- A player's changes shift the measured speed by as much as the model says they would. Vehicle counts, streets without buses and small streets are always modelled.
- In an outage, or when too few buses run, the game goes back to the model and labels it "modelled".

**TomTom instead (optional).** Make a key at https://developer.tomtom.com, limit it to your site's domain (it ends up in the public page), put `VITE_TOMTOM_KEY=your-key` in `.env.local`, which git ignores, and deploy. This path has only been tested with made-up tiles. TomTom's terms do not allow storing or passing on results, so keep them out of published cities, the repo and any server.

## Putting a new version online
`npm run deploy` runs the tests, builds, and pushes the result to the `gh-pages` branch, which GitHub Pages serves.

## Rebuilding the map
`npm run area` fetches OpenStreetMap extracts to `data/raw`. Run it again until nothing is missing; `scripts/fetch_quarters.sh roads_20` gets a cell that keeps timing out. The outer areas come from one file: put `karnataka-latest.osm.pbf` from download.openstreetmap.fr at `data/raw/pbf/karnataka.osm.pbf` (124 MB, read by `scripts/osm.mjs`). Then run `npm run data`, `npm run map` and `npm run places`, in that order: `places` adds building facts to the tiles that `map` writes.
Rerunning `npm run map` renumbers streets. Cities remember which map they were made on, and `old.json` holds tables from the earlier maps' street numbers to today's, so older cities still open. The map's edges and its name (`MAP`) are in `scripts/area.mjs`; the game reads the name from `base.json`. Changing the map again needs a new name there and another such table in `scripts/build_map.mjs`.
The edges now reach 14 km further north, to take in Kempegowda International Airport. The map in `public/map` was built before that, so the airport, and the runways at HAL, Jakkur and Yelahanka, appear after the next rebuild. Keep the same `karnataka.osm.pbf` for it, so that streets in older cities can be matched.

## What is real and what is estimated
- Live: time, daylight and sun position (calculated), weather and air quality (Open-Meteo's current estimates, not station readings, every 15 minutes). Only Bengaluru's position is sent.
- Real: street layout, building outlines, parks, metro lines and stations (OpenStreetMap, 22 Dec 2026 in the inner city, 9 Dec 2026 outside it). About 93% of heights are from Google Open Buildings 2.5D (2023).
- Filled in: where OpenStreetMap has no buildings yet but Google's data sees something built, about 76,000 plain houses stand in, lined up with the nearest street. Bannerghatta is mostly these. Inspect says so.
- Metro: the Purple, Green, Yellow and Pink lines as open to passengers in December 2026. The Pink Line's underground part is not drawn because it has not opened. Deck heights, station shapes and train times are estimated.
- Calibrated: 9 am and 6 pm weekday travel times, to TomTom Traffic Index 2025 city averages.
- Estimated: the 15% gain in junction capacity when right turns are banned, other hours, weekends, job locations, lane counts where unmapped, all facades, and the kind of building where the map does not say. Neighbourhoods have no official borders, so the sign names the nearest one. No traffic from outside the city yet.

## Licences
Map data © OpenStreetMap contributors, ODbL. Building heights: Google Open Buildings 2.5D Temporal, CC BY 4.0. Live bus speeds: reclaim.city, CC BY 4.0, from BMTC's public tracking. Weather: Open-Meteo, CC BY 4.0; its free service is for non-commercial use. Descriptions: Wikidata, CC0.
`public/map/*.json` derive from OpenStreetMap, so ODbL share-alike is likely to apply to them. Check before selling the game.
