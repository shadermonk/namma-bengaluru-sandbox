# Namma Bengaluru sandbox (prototype)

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
- `src/parts.ts` lists the building blocks and how they stack, `src/partmesh.ts` draws them, `src/studio.ts` is the building studio. The studio is new: its rules are tested, but dragging, resizing and saved designs still need a play-test.
- `src/ink.ts` gives the ink-and-watercolour look: border lines, paper grain and uneven pigment, added after the 3D scene is drawn.
- A save is only the list of changes, never the map.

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
