# Namma Bengaluru

**Play it: https://shadermonk.github.io/namma-bengaluru-sandbox/**

A living ink-and-watercolour map of central Bengaluru, Vidhana Soudha to MG Road, that you can redraw. The clock, sun and weather are the real city's. Traffic is live where city buses run, and modelled elsewhere.

- **Map**: look around. A street sign says which area the pointer is in.
- **Inspect**: point at a building, street, park or neighbourhood to see what it is. Click to keep the card open.
- **Edit**: delete, redraw streets, build, then publish. Nothing costs money.

    npm install
    npm run dev      # play at the address it prints
    npm test         # all checks
    npm run build    # static site in dist/

## How it fits together
- `scripts/` turns open data into `public/map/`. `core.json` is the detailed centre, `net.json` the city road network, `traffic.json` the calibrated volumes.
- `src/traffic/engine.ts` is the traffic model: trips between 243 zones, routes that react to congestion. It runs in background workers.
- `src/topo.ts` works out the street network after edits: joins, crossings, splits, turn bans. `tests/topo.test.ts` covers it.
- `src/world.ts` builds the 3D city, `src/edits.ts` draws player changes, `src/game.ts` holds the list of changes and saves.
- `src/parts.ts` lists the building blocks and how they stack, `src/partmesh.ts` draws them, `src/studio.ts` is the building studio.
- `src/ink.ts` gives the ink-and-watercolour look: border lines, paper grain and uneven pigment, added after the 3D scene is drawn.
- `src/live.ts` works out Bengaluru's time and the sun's position, and reads the weather. `src/places.ts` answers "what is here?" from `public/map/places.json`.
- `src/hud.ts` is the live card, hover card, icons and title screen. `src/title-art.ts` draws the title picture; `vite.config.ts` puts it in the page.
- A save is only the list of changes, never the map.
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
- `src/livetraffic.ts` asks for our area only (about 18 KB) every 5 minutes while the page is visible, and lays each stretch over our streets by place and direction. Overlapping routes are averaged by number of buses. It is a small service, so please keep requests this light.
- Speeds are medians over the last hour and include time at stops, so they are lower than car speeds. A road's colour is its bus speed against the buses' own best speed there. The city average applies that ratio to the model's traffic speeds.
- On 22 December 2026 at about 2 pm this covered 90% of the length of the biggest roads in the centre, 56% of the next class, and hardly any side streets. Expect less at night.
- A player's changes shift the measured speed by as much as the model says they would. Vehicle counts, streets without buses and roads outside the centre are always modelled.
- In an outage, or when too few buses run, the game goes back to the model and labels it "modelled".

**TomTom instead (optional).** Make a key at https://developer.tomtom.com, limit it to your site's domain (it ends up in the public page), put `VITE_TOMTOM_KEY=your-key` in `.env.local`, which git ignores, and deploy. This path has only been tested with made-up tiles. TomTom's terms do not allow storing or passing on results, so keep them out of saves, the repo and any server.

## Putting a new version online
`npm run deploy` runs the tests, builds, and pushes the result to the `gh-pages` branch, which GitHub Pages serves.

## Rebuilding the map
`scripts/fetch_osm.sh <name> "<overpass query>"` fetches OpenStreetMap extracts to `data/raw`; then `npm run data` and `npm run map`.
Rerunning `npm run map` renumbers streets, so saves made on the old map will not line up. Raise the save version when you do this.
`npm run places` rebuilds the names and facts only, and does not affect saves. It needs a `core_places` extract as well.

## What is real and what is estimated
- Live: time, daylight and sun position (calculated), weather and air quality (Open-Meteo's current estimates, not station readings, every 15 minutes). Only Bengaluru's position is sent.
- Real: street layout, building outlines, parks, metro line (OpenStreetMap, 22 Dec 2026). About 93% of heights are from Google Open Buildings 2.5D (2023).
- Calibrated: 9 am and 6 pm weekday travel times, to TomTom Traffic Index 2025 city averages.
- Estimated: the 15% gain in junction capacity when right turns are banned, other hours, weekends, job locations, lane counts where unmapped, all facades, and the kind of building where the map does not say. Neighbourhoods have no official borders, so the sign names the nearest one. No traffic from outside the city yet.

## Licences
Map data © OpenStreetMap contributors, ODbL. Building heights: Google Open Buildings 2.5D Temporal, CC BY 4.0. Live bus speeds: reclaim.city, CC BY 4.0, from BMTC's public tracking. Weather: Open-Meteo, CC BY 4.0; its free service is for non-commercial use. Descriptions: Wikidata, CC0.
`public/map/*.json` derive from OpenStreetMap, so ODbL share-alike is likely to apply to them. Check before selling the game.
