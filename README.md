# Namma Bengaluru sandbox (prototype)

**Play it: https://shadermonk.github.io/namma-bengaluru-sandbox/**

A city sandbox on the real map of central Bengaluru, Vidhana Soudha to MG Road, with traffic modelled across the whole city.

    npm install
    npm run dev      # play at the address it prints
    npm test         # traffic model checks
    npm run build    # static site in dist/

## How it fits together
- `scripts/` turns open data into `public/map/`. `core.json` is the detailed centre, `net.json` the city road network, `traffic.json` the calibrated volumes.
- `src/traffic/engine.ts` is the traffic model: trips between 243 zones, routes that react to congestion. It runs in background workers.
- `src/topo.ts` works out the street network after edits: joins, crossings, splits, turn bans. `tests/topo.test.ts` covers it.
- `src/world.ts` builds the 3D city, `src/edits.ts` draws player changes, `src/game.ts` holds money, costs and saves.
- `src/parts.ts` lists the building blocks and how they stack, `src/partmesh.ts` draws them, `src/studio.ts` is the building studio.
- `src/ink.ts` gives the ink-and-watercolour look: border lines, paper grain and uneven pigment, added after the 3D scene is drawn.
- A save is only the list of changes, never the map.
- `src/share.ts` packs a city into a short code and reads the gallery, `src/gallery.ts` is the publish, gallery and visiting screens.

## Publishing and remixing
- **Publish** opens a filled-in GitHub post in this repo. Posts labelled `city` that are open make up the gallery. The form in `.github/ISSUE_TEMPLATE/city.yml` adds the label.
- **Take a city down:** its author or the repo owner closes the post. The owner can also delete it.
- **Visit** never touches the player's own city. **Remix** copies the city, credits the original and starts with a full budget.
- **Copy link** puts the whole city in the link, with no account and nothing stored online.
- The gallery uses GitHub's public API, which allows 60 requests an hour per network.
- Running your own copy? Change `REPO` and `SITE` in `src/share.ts` and create a `city` label.

## Putting a new version online
`npm run deploy` runs the tests, builds, and pushes the result to the `gh-pages` branch, which GitHub Pages serves.

## Rebuilding the map
`scripts/fetch_osm.sh <name> "<overpass query>"` fetches OpenStreetMap extracts to `data/raw`; then `npm run data` and `npm run map`.
Rerunning `npm run map` renumbers streets, so saves made on the old map will not line up. Raise the save version when you do this.

## What is real and what is estimated
- Real: street layout, building outlines, parks, metro line (OpenStreetMap, 22 Dec 2026). About 93% of heights are from Google Open Buildings 2.5D (2023).
- Calibrated: 9 am and 6 pm weekday travel times, to TomTom Traffic Index 2025 city averages.
- Estimated: the 15% gain in junction capacity when right turns are banned, other hours, weekends, job locations, lane counts where unmapped, all costs, all facades. No traffic from outside the city yet.

## Licences
Map data © OpenStreetMap contributors, ODbL. Building heights: Google Open Buildings 2.5D Temporal, CC BY 4.0.
`public/map/*.json` derive from OpenStreetMap, so ODbL share-alike is likely to apply to them. Check before selling the game.
