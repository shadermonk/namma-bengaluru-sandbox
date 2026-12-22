#!/bin/bash
# Fetch OpenStreetMap extracts (ODbL). Usage: fetch_osm.sh <name> <query>
cd "$(dirname "$0")/../data/raw" || exit 1
name=$1; query=$2
for ep in https://maps.mail.ru/osm/tools/overpass/api/interpreter https://overpass-api.de/api/interpreter https://maps.mail.ru/osm/tools/overpass/api/interpreter; do
  curl -s -m 150 -A "osm-extract-script" --data-urlencode "data=$query" "$ep" -o "$name.tmp"
  if head -c 300 "$name.tmp" | grep -q '"version"' && tail -c 20 "$name.tmp" | grep -q '}'; then mv "$name.tmp" "$name.json"; echo "$name ok $(wc -c <"$name.json") $ep"; exit 0; fi
  echo "$name retry: $(head -c 80 "$name.tmp" | tr '\n' ' ')"; sleep 12
done
echo "$name FAILED"; exit 1
