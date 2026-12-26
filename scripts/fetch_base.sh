#!/bin/bash
# Fetches the two big downloads a rebuild needs besides `npm run area`: OpenStreetMap for Karnataka, and Google's list of its height images
# (UTM zone 43, 2023). Files already there are kept, so street numbers stay comparable with the map they were made for.
set -e
cd "$(dirname "$0")/.."; O=data/raw; mkdir -p $O/pbf
get(){ [ -s "$1" ] || { curl -fsSL --retry 4 -o "$1.tmp" "$2" && mv "$1.tmp" "$1"; }; ls -l "$1"; }
get $O/pbf/karnataka.osm.pbf https://download.openstreetmap.fr/extracts/asia/india/karnataka-latest.osm.pbf
get $O/manifest.json https://storage.googleapis.com/open-buildings-temporal-data/v1/manifests/3b_EPSG_32643_2023_06_30.json
# The first map's own extract of the centre. The cells from `npm run area` cover all of it, so a fresh start does without.
for k in roads land buildings places; do [ -s $O/core_$k.json ] || echo '{"elements":[]}' > $O/core_$k.json; done
